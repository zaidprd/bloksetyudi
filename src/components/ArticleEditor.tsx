import ArticleFrame from './ArticleFrame';
import ArticleSpotlight from './ArticleSpotlight';
import { useEffect, useState } from 'react';
import { parseDocument } from 'yaml';
import type { PartialBlock } from '@blocknote/core';
import { useCreateBlockNote } from '@blocknote/react';
import { BlockNoteView } from '@blocknote/mantine';
import '@blocknote/mantine/style.css';
import '@blocknote/core/fonts/inter.css';
import '../styles/article-editor.css';
import { bloksetImage } from '../data/catalog';

const storageKey = 'simetri:article-prototype:v1';

const example = [
  '## Apa itu BlokSeT tipe Dc?',
  '',
  'BlokSeT tipe Dc adalah panel kapasitor bank untuk membantu kompensasi daya reaktif dan koreksi faktor daya.',
  '',
  '| Data | Keterangan |',
  '| --- | --- |',
  '| Profil beban | Catat kondisi operasi dan titik pengukuran. |',
  '| Target faktor daya | Gunakan target dari perencana proyek. |',
  '| Harmonisa | Sertakan hasil ukur jika tersedia. |',
  '',
  '[Baca artikel tipe Dc](/panel-blokset-tipe-dc)',
].join('\n');

type Metadata = { title: string; description: string; slug: string; author: string; cover: string; coverAlt: string };
type ArticleSummary = { slug: string; title: string; publishedAt: string; updatedAt?: string; unpublishedAt?: string };
const articlesPerPage = 5;
type ManagedArticle = Metadata & ArticleSummary & { html: string };
type Draft = Partial<Metadata> & { blocks: PartialBlock[]; editing?: ArticleSummary; scheduleAt?: string };

const scheduleLabel = new Intl.DateTimeFormat('id-ID', { timeZone: 'Asia/Jakarta', dateStyle: 'medium', timeStyle: 'short' });
function isScheduled(article?: ArticleSummary, now = Date.now()) {
  return Boolean(article && !article.unpublishedAt && Date.parse(article.publishedAt) > now);
}

async function articleRequest(input: object) {
  const response = await fetch('/__local-publish', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message);
  return result;
}

function loadDraft(): Draft | undefined {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return;
    const draft = JSON.parse(raw) as Draft;
    if (typeof draft.title === 'string' && Array.isArray(draft.blocks) && draft.blocks.length) return draft;
  } catch {
    // A corrupt or unavailable local draft must not block the editor.
  }
}

const localImageTypes = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif']);
const maxLocalImageBytes = 1024 * 1024;

function readLocalImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener('load', () => {
      if (typeof reader.result === 'string') resolve(reader.result);
      else reject(new Error('Foto tidak bisa dibaca.'));
    });
    reader.addEventListener('error', () => reject(new Error('Foto tidak bisa dibaca.')));
    reader.readAsDataURL(file);
  });
}

export default function ArticleEditor() {
  const [draft] = useState(loadDraft);
  const [metadata, setMetadata] = useState<Metadata>({
    title: draft?.title ?? '',
    description: draft?.description ?? '',
    slug: draft?.slug ?? '',
    author: draft?.author?.trim() || 'Admin',
    cover: draft?.cover ?? '',
    coverAlt: draft?.coverAlt ?? '',
  });
  const [markdown, setMarkdown] = useState('');
  const [preview, setPreview] = useState(false);
  const [status, setStatus] = useState(draft ? 'Draf lokal dipulihkan.' : '');
  const [importing, setImporting] = useState(false);
  const [imageStatus, setImageStatus] = useState('');
  const [publishing, setPublishing] = useState(false);
  const [publishedUrl, setPublishedUrl] = useState('');
  const [editing, setEditing] = useState<ArticleSummary | undefined>(draft?.editing);
  const [articles, setArticles] = useState<ArticleSummary[]>([]);
  const [articlePage, setArticlePage] = useState(1);
  const [listTime, setListTime] = useState(Date.now);
  useEffect(() => {
    const interval = window.setInterval(() => setListTime(Date.now()), 15_000);
    return () => window.clearInterval(interval);
  }, []);
  const articleGroup = (article: ArticleSummary) => isScheduled(article, listTime) ? 0 : article.unpublishedAt ? 1 : 2;
  const orderedArticles = [...articles].sort((a, b) =>
    articleGroup(a) - articleGroup(b) ||
    Date.parse(a.publishedAt) - Date.parse(b.publishedAt) ||
    a.title.localeCompare(b.title, 'id'));
  const pageCount = Math.max(1, Math.ceil(articles.length / articlesPerPage));
  const visiblePage = Math.min(articlePage, pageCount);
  const firstArticle = (visiblePage - 1) * articlesPerPage;
  const visibleArticles = orderedArticles.slice(firstArticle, firstArticle + articlesPerPage);
  const [scheduleAt, setScheduleAt] = useState(draft?.scheduleAt ?? '');
  const scheduled = isScheduled(editing);
  const canSchedule = !editing || scheduled || Boolean(editing.unpublishedAt);
  const editor = useCreateBlockNote({
    initialContent: draft?.blocks,
    uploadFile: async file => {
      setImageStatus('');
      try {
        if (!localImageTypes.has(file.type)) throw new Error('Pilih foto JPG, PNG, WebP, GIF, atau AVIF.');
        if (file.size > maxLocalImageBytes) throw new Error('Ukuran foto maksimal 1 MB untuk draf lokal.');
        const url = await readLocalImage(file);
        // Include existing draft contents so the upload cannot silently exceed local storage.
        const currentSize = JSON.stringify(editor.document).length;
        if (currentSize + url.length > 4_000_000) throw new Error('Ruang draf lokal hampir penuh. Pakai foto yang lebih kecil.');
        return url;
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Foto tidak bisa ditambahkan.';
        setImageStatus(message);
        throw new Error(message);
      }
    },
  });

  useEffect(() => {
    function saveDraft() {
      try {
        localStorage.setItem(storageKey, JSON.stringify({ ...metadata, blocks: editor.document, editing, scheduleAt }));
      } catch {
        setStatus('Penyimpanan browser tidak tersedia. Salin draf sebelum menutup halaman.');
      }
    }

    saveDraft();
    return editor.onChange(saveDraft);
  }, [editor, metadata, editing, scheduleAt]);

  async function refreshArticles() {
    const result = await articleRequest({ action: 'list' });
    setArticles(result.articles);
  }

  useEffect(() => {
    refreshArticles().catch(() => setStatus('Daftar artikel lokal belum bisa dimuat.'));
  }, []);

  async function openArticle(item: ArticleSummary) {
    if (publishing) return;
    if (editor.document.some(block => block.type !== 'paragraph' || (Array.isArray(block.content) && block.content.length))
      && !window.confirm('Buka artikel ini dan ganti draf yang sedang terbuka?')) return;
    setPublishing(true);
    try {
      const { article } = await articleRequest({ action: 'open', slug: item.slug }) as { article: ManagedArticle };
      const blocks = await editor.tryParseHTMLToBlocks(article.html);
      if (!blocks.length) throw new Error('Isi artikel belum bisa dimuat.');
      editor.replaceBlocks(editor.document, blocks);
      setMetadata({
        title: article.title, slug: article.slug, description: article.description,
        author: article.author || 'Admin', cover: article.cover, coverAlt: article.coverAlt,
      });
      setEditing(article);
      setScheduleAt(isScheduled(article) ? new Date(Date.parse(article.publishedAt) + 7 * 60 * 60 * 1000).toISOString().slice(0, 16) : '');
      setPublishedUrl(article.unpublishedAt || isScheduled(article) ? '' : '/' + article.slug);
      setPreview(false);
      setStatus('Artikel dibuka untuk diedit. URL tetap sama.');
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Artikel gagal dibuka.');
    } finally {
      setPublishing(false);
    }
  }

  async function unpublishArticle(cancelSchedule = false) {
    if (!editing || editing.unpublishedAt || publishing ||
        !window.confirm(cancelSchedule ? 'Batalkan jadwal ini? Isi artikel tetap tersimpan di admin.' : 'Tarik artikel ini dari daftar publik? Isinya tetap tersimpan di admin.')) return;
    setPublishing(true);
    try {
      const result = await articleRequest({ action: cancelSchedule ? 'cancelSchedule' : 'unpublish', slug: editing.slug, version: editing.updatedAt ?? editing.publishedAt });
      setEditing(result.article);
      setPublishedUrl('');
      setScheduleAt('');
      setStatus(cancelSchedule ? 'Jadwal dibatalkan. Isi artikel tetap tersimpan.' : 'Artikel ditarik dari publikasi.');
      await refreshArticles();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Artikel belum ditarik.');
    } finally {
      setPublishing(false);
    }
  }

  function resetEditor() {
    if (!window.confirm('Kosongkan draf yang sedang terbuka? Perubahan yang belum disimpan akan hilang.')) return;
    editor.replaceBlocks(editor.document, [{ type: 'paragraph' }]);
    setMetadata({ title: '', description: '', slug: '', author: 'Admin', cover: '', coverAlt: '' });
    setEditing(undefined);
    setScheduleAt('');
    setPublishedUrl('');
    setMarkdown('');
    setPreview(false);
    setStatus('Editor siap untuk artikel baru.');
  }

  async function importMarkdown(replace = false) {
    if (!markdown.trim() || importing) return;
    setImporting(true);
    try {
      const source = markdown.trim().replace(/^```(?:markdown|md)?\s*\n([\s\S]*?)\n```\s*$/i, '$1');
      const frontMatter = source.match(/^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/);
      const imported: Partial<Metadata> = {};
      if (frontMatter) {
        const document = parseDocument(frontMatter[1], { schema: 'failsafe' });
        if (document.errors.length) {
          setStatus('Metadata YAML belum valid. Periksa bagian di antara tanda --- lalu coba lagi.');
          return;
        }
        for (const key of ['title', 'description', 'slug'] as const) {
          const value = document.get(key);
          if (typeof value === 'string' && value.trim()) imported[key] = value.trim();
        }
      }

      const body = source.slice(frontMatter?.[0].length ?? 0).trim();
      const blocks = await editor.tryParseMarkdownToBlocks(body);
      if (blocks[0]?.type === 'heading' && blocks[0].props.level === 1) {
        const heading = blocks[0].content.map(part => part.type === 'text' ? part.text : '').join('').trim();
        if (!imported.title && heading && (replace || !metadata.title)) imported.title = heading;
        if (heading && heading === imported.title) blocks.shift();
      }
      if (!body || !blocks.length) {
        setStatus('Markdown belum menghasilkan isi artikel.');
        return;
      }
      const insertionPoint = editor.document.at(-1)!;
      const emptyDocument = editor.document.length === 1 && insertionPoint.type === 'paragraph'
        && Array.isArray(insertionPoint.content) && insertionPoint.content.length === 0;
      if (replace && !emptyDocument && !window.confirm('Ganti seluruh isi draf di editor dengan Markdown ini?')) return;
      if (emptyDocument || replace) {
        editor.replaceBlocks(editor.document, blocks);
        setMetadata(replace
          ? { title: '', description: '', slug: '', author: 'Admin', cover: '', coverAlt: '', ...imported, ...(editing && { slug: editing.slug }) }
          : { ...metadata, ...imported });
      } else {
        editor.insertBlocks(blocks, insertionPoint, 'after');
        setMetadata({
          ...metadata,
          title: metadata.title || imported.title || '',
          description: metadata.description || imported.description || '',
          slug: metadata.slug || imported.slug || '',
        });
      }
      const tables = blocks.filter(block => block.type === 'table').length;
      setStatus(`${blocks.length} blok diimpor, termasuk ${tables} tabel.`);
      setMarkdown('');
      setPreview(false);
    } catch {
      setStatus('Markdown gagal diimpor. Draf di editor masih tersedia.');
    } finally {
      setImporting(false);
    }
  }

  async function publish(schedule = false) {
    if (publishing) return;
    if (schedule && (!scheduleAt || Date.parse(scheduleAt + ':00+07:00') <= Date.now())) {
      setStatus('Pilih tanggal dan waktu terbit WIB yang masih akan datang.');
      return;
    }
    if (!metadata.title.trim() || !metadata.description.trim() || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(metadata.slug.trim())) {
      setStatus('Isi judul, deskripsi, dan slug. Pakai huruf kecil, angka, dan tanda hubung untuk slug.');
      return;
    }
    if (metadata.cover && !metadata.coverAlt.trim()) {
      setStatus('Isi teks alternatif untuk foto sampul.');
      return;
    }
    setPublishing(true);
    setPublishedUrl('');
    try {
      const result = await articleRequest({
        ...metadata,
        action: schedule ? 'schedule' : editing ? 'update' : 'create',
        ...(schedule && { publishAt: scheduleAt + ':00+07:00' }),
        version: editing?.updatedAt ?? editing?.publishedAt,
        html: editor.blocksToHTMLLossy(editor.document),
      });
      setEditing(result.article);
      setPublishedUrl(result.href);
      if (!schedule) setScheduleAt('');
      setStatus(schedule ? 'Artikel dijadwalkan pada ' + scheduleLabel.format(new Date(result.article.publishedAt)) + ' WIB.' : editing ? 'Perubahan tersimpan di URL yang sama.' : 'Artikel terbit di website.');
      await refreshArticles();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Artikel belum terbit.');
    } finally {
      setPublishing(false);
    }
  }

  async function chooseCover(file?: File) {
    if (!file) return;
    if (!localImageTypes.has(file.type) || file.size > maxLocalImageBytes) {
      setImageStatus('Pilih foto JPG, PNG, WebP, GIF, atau AVIF maksimal 1 MB.');
      return;
    }
    try {
      const cover = await readLocalImage(file);
      if (JSON.stringify(editor.document).length + cover.length > 4_000_000) {
        setImageStatus('Ruang draf lokal hampir penuh. Pakai foto yang lebih kecil.');
        return;
      }
      setImageStatus('');
      setMetadata(current => ({ ...current, cover }));
    } catch {
      setImageStatus('Foto sampul tidak bisa dibaca.');
    }
  }

  return (
    <main className="editor-shell">
      <header className="editor-header">
        <div><p>Simetri BlokSeT Panel</p><h1>Editor artikel</h1></div>
        <div className="editor-actions"><a href="/artikel">Lihat daftar artikel</a><button type="button" onClick={() => publish()} disabled={publishing}>{publishing ? 'Memproses…' : scheduled ? 'Terbitkan sekarang' : editing?.unpublishedAt ? 'Terbitkan kembali' : editing ? 'Simpan perubahan' : 'Terbitkan sekarang'}</button></div>
      </header>
            <section className="editor-card manage-articles" aria-label="Kelola artikel lokal">
        <div className="editor-toolbar"><h2>Kelola artikel lokal</h2><button type="button" className="secondary" onClick={resetEditor} disabled={publishing}>Draf baru</button></div>
        {articles.length ? <div className="article-list-scroll" key={visiblePage} tabIndex={0} role="region" aria-label="Daftar artikel">
          <ul>{visibleArticles.map(item => <li key={item.slug}>
          <button type="button" className="secondary" disabled={publishing} onClick={() => openArticle(item)}>{item.title}</button>
          <span>{isScheduled(item, listTime) ? 'Terjadwal · ' + scheduleLabel.format(new Date(item.publishedAt)) + ' WIB' : item.unpublishedAt ? 'Belum tayang' : 'Terbit'}</span>
          </li>)}</ul>
        </div> : <p>Artikel yang disimpan di server akan tampil di sini.</p>}
        {pageCount > 1 && <nav className="article-pagination editor-actions" aria-label="Halaman daftar artikel">
          <button type="button" className="secondary" disabled={visiblePage === 1} onClick={() => setArticlePage(visiblePage - 1)}>Sebelumnya</button>
          <span role="status">Halaman {visiblePage} dari {pageCount} · {articles.length} artikel</span>
          <button type="button" className="secondary" disabled={visiblePage === pageCount} onClick={() => setArticlePage(visiblePage + 1)}>Berikutnya</button>
        </nav>}
        {canSchedule && <div className="editor-actions">
          <label className="title-label">Waktu terbit (WIB)<input type="datetime-local" value={scheduleAt} onChange={event => setScheduleAt(event.target.value)} /></label>
          <button type="button" onClick={() => publish(true)} disabled={publishing}>{scheduled ? 'Simpan jadwal' : 'Jadwalkan terbit'}</button>
        </div>}
        {editing && !editing.unpublishedAt && <div className="editor-actions"><button type="button" className="secondary" onClick={() => unpublishArticle(scheduled)} disabled={publishing}>{scheduled ? 'Batalkan jadwal' : 'Tarik dari publikasi'}</button></div>}
      </section>
      <p className="editor-note">Draf yang belum dijadwalkan tersimpan di browser ini. Artikel terjadwal tersimpan di server dan akan tampil sesuai waktu WIB yang dipilih.</p>
      <div className="editor-grid">
        <section className="editor-card markdown-card" aria-labelledby="markdown-label">
          <h2 id="markdown-label">Impor Markdown</h2>
          <label htmlFor="source-markdown">Tempel tulisan dari AI</label>
          <textarea id="source-markdown" rows={12} value={markdown} onChange={event => setMarkdown(event.target.value)} placeholder="Tempel heading, isi, tabel, dan tautan. Gunakan satu gagasan dan 2–3 kalimat per paragraf." />
          <div className="editor-actions">
            <button type="button" onClick={() => importMarkdown()} disabled={!markdown.trim() || importing}>Impor ke editor</button>
            <button type="button" className="secondary" onClick={() => importMarkdown(true)} disabled={!markdown.trim() || importing}>Ganti isi draf</button>
            <button type="button" className="secondary" onClick={() => setMarkdown(example)}>Isi contoh tipe Dc</button>
          </div>
          <p role="status">{status}</p>{publishedUrl && <p><a href={publishedUrl}>Buka artikel yang terbit</a></p>}
        </section>
        <section className="editor-card writing-card" aria-labelledby="writing-label">
          <div className="editor-toolbar">
            <h2 id="writing-label">{preview ? 'Pratinjau isi' : 'Draf artikel'}</h2>
            <button type="button" className="secondary" aria-pressed={preview} onClick={() => setPreview(!preview)}>{preview ? 'Kembali mengedit' : 'Pratinjau'}</button>
          </div>
          {preview
            ? <ArticleFrame title={metadata.title.trim() || 'Artikel tanpa judul'} image={metadata.cover || bloksetImage} alt={metadata.coverAlt} />
            : <>
                <label className="title-label">Judul artikel<input value={metadata.title} onChange={event => setMetadata({ ...metadata, title: event.target.value })} placeholder="Judul artikel" /></label>
                <label className="title-label">Deskripsi pencarian<textarea rows={2} value={metadata.description} onChange={event => setMetadata({ ...metadata, description: event.target.value })} /></label>
                <label className="title-label">Slug artikel<input value={metadata.slug} readOnly={Boolean(editing)} onChange={event => setMetadata({ ...metadata, slug: event.target.value })} placeholder="contoh: panel-listrik" /></label>
                <label className="title-label">Nama penulis<input value={metadata.author} onChange={event => setMetadata({ ...metadata, author: event.target.value })} placeholder="Isi jika nama penulis akan ditampilkan" /></label>
                <label className="title-label">Foto sampul<input type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" onChange={event => { void chooseCover(event.target.files?.[0]); event.currentTarget.value = ''; }} /></label>
                {metadata.cover && <div className="cover-field"><img src={metadata.cover} alt="" /><button type="button" className="secondary" onClick={() => setMetadata({ ...metadata, cover: '', coverAlt: '' })}>Lepas sampul</button></div>}
                {metadata.cover && <label className="title-label">Teks alternatif sampul<input value={metadata.coverAlt} onChange={event => setMetadata({ ...metadata, coverAlt: event.target.value })} /></label>}
              </>
          }
          <details className="seo-preview" open={preview || undefined}>
            <summary>Pratinjau hasil pencarian</summary>
            <small>simetribloksetpanel.com/{metadata.slug.trim()}</small>
            <strong>{metadata.title.trim() || 'Judul artikel'}</strong>
            <p>{metadata.description.trim() || 'Isi deskripsi pencarian untuk melihat cuplikannya.'}</p>
          </details>
          {!preview && <p className="image-help">Untuk menambah foto, ketik /image di isi artikel dan pilih Upload. Maksimal 1 MB per foto.</p>}
          {imageStatus && <p role="alert">{imageStatus}</p>}
          {preview && <ArticleSpotlight slug={metadata.slug} />}
          <div className={preview ? 'block-editor simetri-article-media' : 'block-editor'}><BlockNoteView editor={editor} editable={!preview} theme="light" /></div>
        </section>
      </div>
    </main>
  );
}
