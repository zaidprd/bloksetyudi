#!/usr/bin/env bash
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"
exec 9>.git/simetri-deploy.lock
flock -n 9 || exit 0

if [[ $(git branch --show-current) != main ]] || ! git diff --quiet || ! git diff --cached --quiet; then
    echo "Deploy memerlukan branch main yang bersih." >&2
    exit 1
fi

git fetch origin refs/heads/main:refs/remotes/origin/main
revision=$(git rev-parse refs/remotes/origin/main)
image="simetri-simetri:${revision}"
failed_file=.git/simetri-failed-revision
if [[ -f "$failed_file" ]] && [[ $(<"$failed_file") == "$revision" ]]; then
    echo "Commit $revision sudah dikembalikan. Deploy dilanjutkan saat ada commit baru."
    exit 0
fi

docker() { sudo -n docker "$@"; }
compose() {
    sudo -n SIMETRI_IMAGE="$1" docker compose -p simetri \
        -f compose.oracle.yaml -f compose.oracle.proxy.yaml "${@:2}"
}

container=$(compose "$image" ps --status running -q simetri)
if [[ -z "$container" ]]; then
    echo "Container Simetri awal harus berjalan agar rollback tersedia." >&2
    exit 1
fi
previous=$(docker inspect --format '{{.Image}}' "$container")
running_revision=$(docker image inspect --format '{{index .Config.Labels "org.opencontainers.image.revision"}}' "$previous")
if [[ "$running_revision" == "$revision" ]]; then
    exit 0
fi

git merge --ff-only "$revision"
if [[ $(git rev-parse HEAD) != "$revision" ]]; then
    echo "Checkout lokal berbeda dengan commit main di GitHub." >&2
    exit 1
fi
docker network inspect simetri_proxy >/dev/null
compose "$image" config --quiet
docker build --label "org.opencontainers.image.revision=$revision" --tag "$image" .
docker image tag "$previous" simetri-simetri:rollback

status() {
    local url="$1" expected="$2" actual
    actual=$(curl --silent --max-time 5 --output /dev/null --write-out '%{http_code}' "$url") || return 1
    [[ "$actual" == "$expected" ]]
}
healthy() {
    for ((attempt=0; attempt<8; attempt++)); do
        if status http://127.0.0.1:4321/ 200 &&
            status http://127.0.0.1:4321/sitemap-0.xml 200 &&
            status http://127.0.0.1:4321/admin 404 &&
            status http://127.0.0.1:4322/admin 200 &&
            status https://simetribloksetpanel.com/ 200 &&
            status https://admin.simetribloksetpanel.com/__local-publish 401; then
            return 0
        fi
        sleep 2
    done
    return 1
}

if compose "$image" up -d --no-deps --no-build simetri && healthy; then
    echo "Simetri aktif pada commit $revision."
    exit 0
fi

echo "Deploy $revision gagal. Mengembalikan image sebelumnya." >&2
if compose simetri-simetri:rollback up -d --no-deps --no-build simetri && healthy; then
    printf '%s\n' "$revision" >"$failed_file"
else
    echo "Rollback belum lolos pemeriksaan. Cek log container Simetri." >&2
fi
exit 1
