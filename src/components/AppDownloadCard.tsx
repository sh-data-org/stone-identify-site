import { Download } from './Download';

type Props = {
  placement: 'article' | 'article-middle' | 'article-end' | 'sidebar' | 'footer';
  compact?: boolean;
};

export function AppDownloadCard({ placement, compact = false }: Props) {
  return (
    <section data-nosnippet="" className={`app-download-card${compact ? ' app-download-card--compact' : ''}`}>
      <div className="app-download-identity">
        <img
          className="app-icon"
          src="/images/app-icon.jpg"
          alt=""
          width="64"
          height="64"
          loading="lazy"
        />
        <span>ROCK SCAN</span>
      </div>
      <h2>Identify your rocks</h2>
      <p>Take a photo to explore a possible match.</p>
      <Download placement={placement} />
      <p className="app-download-note">iPhone and Android · In-app purchases</p>
    </section>
  );
}
