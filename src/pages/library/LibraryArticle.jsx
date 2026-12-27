import PropTypes from "prop-types";
import { useParams } from "react-router";
import { Article, ArrowLink } from "../../components";
import { articles } from "../../containers/blog/blog.data";
import { usePageTitle } from "../../lib/usePageTitle";
import { useReveals } from "../../lib/useReveals";
import NotFound from "../notFound/NotFound";
import { bodies } from "./articleBodies";
import "./LibraryArticle.css";

const WORDS_PER_MINUTE = 200;

const minutesToRead = (sections) => {
  const words = sections.flatMap(({ text }) => text).join(" ").split(" ");
  return Math.ceil(words.length / WORDS_PER_MINUTE);
};

const ArticleView = ({ index }) => {
  const scope = useReveals();
  const article = articles[index];
  const sections = bodies[article.slug];
  const next = articles[(index + 1) % articles.length];
  usePageTitle(article.title);

  return (
    <div className="article-page" ref={scope}>
      <article>
        <header className="article-page__header">
          <ArrowLink to="/library" back>
            All articles
          </ArrowLink>
          <h1 className="display-heading" data-split>
            {article.title}
          </h1>
          <p className="article-page__summary" data-reveal>
            {article.summary}
          </p>
          <p className="article-page__meta" data-reveal>
            <time dateTime={article.date}>{article.date}</time>
            <span>{article.topic}</span>
            <span>{minutesToRead(sections)} min read</span>
          </p>
        </header>
        <img className="article-page__cover" src={article.imgUrl} alt="" />
        <div className="article-page__body">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.text.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>
      </article>
      <aside className="article-page__next" aria-label="Read next">
        <h2>Read next</h2>
        <Article {...next} />
      </aside>
    </div>
  );
};

ArticleView.propTypes = {
  index: PropTypes.number.isRequired,
};

const LibraryArticle = () => {
  const { slug } = useParams();
  const index = articles.findIndex((article) => article.slug === slug);

  return index === -1 ? <NotFound /> : <ArticleView index={index} />;
};

export default LibraryArticle;
