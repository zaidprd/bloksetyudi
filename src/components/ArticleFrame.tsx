import '@fontsource-variable/dm-sans';
import '../styles/article-visuals.css';

export default function ArticleFrame({ title, image, alt = '' }: { title: string; image: string; alt?: string }) {
  const shortTitle = (title.length > 85 ? title.split(':', 1)[0].trim() : title) || title;
  return (
    <figure className="simetri-frame">
      <div className="simetri-frame-inner">
        <div className="simetri-frame-text">
          <span className="simetri-frame-signature">Simetri <span>BlokSeT Panel</span></span>
          <span className="simetri-frame-title">{shortTitle}</span>
        </div>
        <div className="simetri-frame-photo"><img src={image} alt={alt} loading="lazy" /></div>
      </div>
    </figure>
  );
}
