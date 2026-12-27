import { ArrowLink, PageHero } from "../../components";
import { usePageTitle } from "../../lib/usePageTitle";
import { useReveals } from "../../lib/useReveals";
import { featured, studies } from "./caseStudies.data";
import "./CaseStudies.css";

const CaseStudies = () => {
  const scope = useReveals();
  usePageTitle("Case Studies");

  return (
    <div className="cases" ref={scope}>
      <PageHero
        eyebrow="Case Studies"
        title="Where he has already made himself useful"
        intro="A kitchen, a school, a clinic, a family and a bookshop gave him a job. Here is what changed after he started."
      />

      <article className="cases__featured section__margin" data-reveal>
        <div className="cases__featured-copy">
          <p className="cases__client">
            <strong>{featured.name}</strong> {featured.kind}
          </p>
          <h2 className="display-heading">{featured.title}</h2>
          {featured.text.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <figure>
            <blockquote>{featured.quote}</blockquote>
            <figcaption>
              {featured.role}, {featured.name}
            </figcaption>
          </figure>
        </div>
        <dl className="cases__results">
          {featured.results.map(([value, label]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </article>

      <div className="cases__list section__padding">
        {studies.map((study) => (
          <article className="cases__item" key={study.name} data-reveal>
            <p className="cases__client">
              <strong>{study.name}</strong> {study.kind}
            </p>
            <div>
              <h2>{study.title}</h2>
              <p>{study.text}</p>
            </div>
            <p className="cases__result">
              <strong>{study.result[0]}</strong> {study.result[1]}
            </p>
          </article>
        ))}
        <p className="cases__note">
          GPT-Bot is a concept, so these customers and their results are
          invented.
        </p>
        <ArrowLink to="/library" data-reveal>
          Read more in the library
        </ArrowLink>
      </div>
    </div>
  );
};

export default CaseStudies;
