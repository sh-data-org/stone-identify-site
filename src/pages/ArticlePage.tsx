import { SpecimenComparison } from '../components/SpecimenComparison';
import { Download } from '../components/Download';
import { Site } from '../components/Site';
import { AppDownloadCard } from '../components/AppDownloadCard';
import { renderArticle } from '../features/articles/render';
import { categories, type ArticleContent } from '../features/articles/schema';
import { articles } from '../features/articles/content';
import { relatedArticles } from '../features/articles/related';

export function ArticlePage({ article }: { article: ArticleContent }) {
  const { html, headings } = renderArticle(article.body);
  const inlinePhotos = article.image.placement === 'body';
  const secondSection = headings[1];
  const inlineDownloadIndex = secondSection ? html.indexOf(`<h2 id="${secondSection.id}">`) : -1;
  const hasInlineDownload = inlineDownloadIndex > 0;
  const middleHeading = headings.length >= 6 ? headings[Math.ceil(headings.length / 2)] : undefined;
  const middleOffset = middleHeading ? html.indexOf(`<h2 id="${middleHeading.id}">`) : -1;
  return (
    <Site>
      <article
        className="article-page"
        data-article-id={article.id}
        data-article-cluster={article.cluster}
      >
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <a href="/">Home</a> /{' '}
          <a href={`/${article.category}/`}>{categories[article.category]}</a>
        </nav>
        <header className="article-heading">
          <h1>{article.displayTitle ?? article.title}</h1>
          <p className="intro">{article.answer}</p>
          {article.photoLinks && (
            <nav className="article-photo-links" aria-label="Specimen photos">
              {article.photoLinks.map(({ label, anchor }) => (
                <a key={anchor} href={`#${anchor}`}>
                  {label}
                </a>
              ))}
            </nav>
          )}
          <p className="byline">
            <a href="/about/">Stone Identifier editorial team</a> · Published{' '}
            <time dateTime={article.published}>{article.published}</time>
            {article.updated !== article.published && (
              <>
                {' '}
                · Updated <time dateTime={article.updated}>{article.updated}</time>
              </>
            )}
          </p>
        </header>
        {article.comparisonPhotos && <SpecimenComparison photos={article.comparisonPhotos} />}
        <div className={inlinePhotos ? 'reading-layout reading-layout--inline' : 'reading-layout'}>
          <div>
            {!inlinePhotos && !article.comparisonPhotos && (
              <figure className="article-hero">
                <img src={article.image.path} alt={article.image.alt} width="960" height="640" />
                <figcaption>
                  {article.image.alt} · <a href="/credits/">Photo credit and license</a>
                </figcaption>
              </figure>
            )}
            <details className="article-toc" open>
              <summary>In this guide</summary>
              <ol>
                {headings.map((heading) => (
                  <li key={heading.id}>
                    <a href={`#${heading.id}`}>{heading.title}</a>
                  </li>
                ))}
              </ol>
            </details>
            {hasInlineDownload ? (
              <div className="article-reading prose">
                <div dangerouslySetInnerHTML={{ __html: html.slice(0, inlineDownloadIndex) }} />
                <div className="article-inline-download" data-nosnippet="">
                  {article.inlineDownloadLabel ? (
                    <Download placement="article" label={article.inlineDownloadLabel} />
                  ) : (
                    <AppDownloadCard placement="article" compact />
                  )}
                </div>
                <div dangerouslySetInnerHTML={{ __html: html.slice(inlineDownloadIndex, middleOffset > 0 ? middleOffset : undefined) }} />
                {middleOffset > 0 && (
                  <>
                    <AppDownloadCard placement="article-middle" compact />
                    <div dangerouslySetInnerHTML={{ __html: html.slice(middleOffset) }} />
                  </>
                )}
              </div>
            ) : (
              <div className="article-reading prose" dangerouslySetInnerHTML={{ __html: html }} />
            )}
            <section className="sources">
              <h2>Sources</h2>
              <ul>
                {article.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url}>{source.title}</a>
                  </li>
                ))}
              </ul>
            </section>
            <section className="related">
              <h2>Keep exploring</h2>
              {relatedArticles(article, articles).map((item) => (
                <p key={item.id}>
                  <a href={`/${item.category}/${item.slug}/`}>{item.title}</a>
                </p>
              ))}
              <a href="/identification-checklist/">Printable observation sheet</a>
            </section>
            <AppDownloadCard placement="article-end" />
          </div>
          {!inlinePhotos && (
            <aside className="download-aside">
              <AppDownloadCard placement="sidebar" compact />
            </aside>
          )}
        </div>
      </article>
    </Site>
  );
}
