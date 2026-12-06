import '../styles/article-visuals.css';

export default function ArticleSpotlight({ slug }: { slug: string }) {
  if (slug !== 'perbedaan-lvmdp-mdp-sdp') return null;

  return (
    <aside className="simetri-spotlight" aria-label="Catatan membaca penawaran">
      <strong>Dua LVMDP bisa sama fungsinya, tetapi berbeda sistem kabinet.</strong>
      <p>Cek dulu apakah tender menetapkan BlokSeT, Matrix, atau sistem lain yang memenuhi persyaratan.</p>
      <a href="/apa-itu-panel-blokset">Kenali fungsi dan lima tipe BlokSeT <span aria-hidden="true">→</span></a>
    </aside>
  );
}
