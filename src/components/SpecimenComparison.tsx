import assets from '../../content/assets.json';
import type { ArticleContent } from '../features/articles/schema';

type Props = { photos: NonNullable<ArticleContent['comparisonPhotos']> };

export function SpecimenComparison({ photos }: Props) {
  return (
    <section className="specimen-comparison" aria-label="Compare specimen photos">
      {photos.map(({ path, label, clue, anchor }) => {
        const asset = assets.find((image) => image.path === path && image.reviewed);
        if (!asset) throw new Error(`Missing reviewed specimen photo: ${path}`);
        return (
          <figure key={path}>
            <a href={`#${anchor}`}>
              <img src={path} alt={asset.alt} width="960" height="640" />
              <strong>{label}</strong>
            </a>
            <figcaption>{clue}</figcaption>
          </figure>
        );
      })}
      <a className="specimen-credits" href="/credits/">Photo credits and licenses</a>
    </section>
  );
}
