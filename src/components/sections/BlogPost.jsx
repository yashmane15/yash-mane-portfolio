import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { usePortfolioContent } from '../../context/PortfolioContentContext.jsx';

export default function BlogPost() {
  const { id } = useParams();
  const { content } = usePortfolioContent();

  const blogs = Array.isArray(content?.blogs) ? content.blogs : [];

  const post = blogs.find(
    (entry) => entry?.id === id && entry?.visible !== false
  );

  /*
   * IMPORTANT:
   * Do not implicitly return window.scrollTo() from useEffect.
   * React interprets an effect return value as its cleanup function.
   */
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center font-mono text-red">
        404: POST_NOT_FOUND
      </div>
    );
  }

  // Defensive handling for CMS / legacy content
  const authors = Array.isArray(post.authors)
    ? post.authors
    : typeof post.authors === 'string' && post.authors.trim()
      ? [post.authors.trim()]
      : [];

  const sections = Array.isArray(post.sections)
    ? post.sections
    : [];

  const institution =
    typeof post.institution === 'string' ? post.institution : '';

  const summary =
    typeof post.summary === 'string' ? post.summary : '';

  const type =
    typeof post.type === 'string' ? post.type : 'BLOG';

  const category =
    typeof post.category === 'string' ? post.category : '';

  const title =
    typeof post.title === 'string' ? post.title : 'Untitled';

  const pdfUrl =
    typeof post.pdfUrl === 'string' ? post.pdfUrl : '';

  return (
    <div className="bg-primary text-accent min-h-screen pt-24 md:pt-32 pb-20 px-4">
      <div className="container-custom max-w-4xl mx-auto">
        <Link
          to="/#blogs"
          className="font-mono text-[10px] text-muted hover:text-red"
        >
          &lt; RETURN_TO_PERSONAL_BLOGS
        </Link>

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-10"
        >
          <div className="flex gap-4 mb-7">
            <span className="font-mono text-xs text-red border border-red px-2 py-1">
              [{type}]
            </span>

            {category && (
              <span className="font-mono text-xs text-muted">
                {category}
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-6xl font-black mb-8 font-mono uppercase leading-[.95] tracking-tighter">
            {title}
          </h1>

          {(authors.length > 0 || institution) && (
            <div className="border-y border-border-strong py-5 mb-10 font-mono text-sm text-muted">
              {authors.length > 0 && (
                <p className="text-accent mb-1">
                  {authors.join(' // ')}
                </p>
              )}

              {institution && <p>{institution}</p>}
            </div>
          )}

          <div className="neo-card border-2 border-border-strong p-5 md:p-7 mb-14 shadow-[6px_6px_0px_var(--color-border-strong)]">
            <p className="font-mono text-[10px] tracking-[.25em] text-red mb-3">
              // OVERVIEW
            </p>

            <p className="font-mono text-sm md:text-base text-muted leading-relaxed">
              {summary}
            </p>
          </div>

          <div className="space-y-12">
            {sections.map((section, index) => {
              const sectionId =
                section?.id ||
                `section-${index}`;

              const heading =
                typeof section?.heading === 'string'
                  ? section.heading
                  : `Section ${index + 1}`;

              const body =
                typeof section?.body === 'string'
                  ? section.body
                  : '';

              return (
                <section
                  key={sectionId}
                  className="grid md:grid-cols-[70px_1fr] gap-4 border-t border-border-strong pt-7"
                >
                  <span className="font-mono text-red text-sm">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <div>
                    <h2 className="text-2xl font-bold mb-4">
                      {heading}
                    </h2>

                    {body ? (
                      <div className="font-mono text-sm md:text-base text-muted leading-8 whitespace-pre-wrap">
                        {body}
                      </div>
                    ) : (
                      <p className="font-mono text-muted">
                        Content pending.
                      </p>
                    )}
                  </div>
                </section>
              );
            })}
          </div>

          {pdfUrl && (
            <a
              href={pdfUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex mt-14 border-2 border-red text-red px-5 py-3 font-mono text-xs"
            >
              OPEN ORIGINAL PDF ↗
            </a>
          )}
        </motion.article>
      </div>
    </div>
  );
}