import { useState } from "react";
import { Article, ArrowLink, PageHero } from "../../components";
import { articles } from "../../containers/blog/blog.data";
import { usePageTitle } from "../../lib/usePageTitle";
import { useReveals } from "../../lib/useReveals";
import "./Library.css";

const newestFirst = [...articles].sort((a, b) => b.date.localeCompare(a.date));
const [latest] = newestFirst;
const topics = ["All", ...new Set(newestFirst.map(({ topic }) => topic))];

const Library = () => {
  const scope = useReveals();
  const [topic, setTopic] = useState("All");
  usePageTitle("Library");

  const shown = newestFirst.filter(
    (article) => topic === "All" || article.topic === topic,
  );

  return (
    <div className="library" ref={scope}>
      <PageHero eyebrow="Library" title={latest.title} intro={latest.summary}>
        <ArrowLink to={`/library/${latest.slug}`} data-reveal>
          Read the latest article
        </ArrowLink>
      </PageHero>

      <section className="section__padding">
        <div className="library__bar">
          <h2 className="display-heading">Everything we have written</h2>
          <div className="library__topics" role="group" aria-label="Topic">
            {topics.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={name === topic}
                onClick={() => setTopic(name)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
        <div className="library__grid">
          {shown.map((article) => (
            <Article key={article.slug} {...article} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Library;
