import PropTypes from "prop-types";
import "./PageHero.css";

/** Opening block of an inner page: label, big title, intro and extras. */
const PageHero = ({ eyebrow, title, intro, children }) => (
  <header className="page-hero">
    <div className="floor floor--static" aria-hidden="true">
      <div className="floor__grid" />
    </div>
    <div className="page-hero__inner">
      <p className="eyebrow" data-reveal>
        {eyebrow}
      </p>
      <h1 className="display-heading page-hero__title" data-split>
        {title}
      </h1>
      <p className="page-hero__intro" data-reveal>
        {intro}
      </p>
      {children}
    </div>
  </header>
);

PageHero.propTypes = {
  eyebrow: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  intro: PropTypes.string.isRequired,
  children: PropTypes.node,
};

export default PageHero;
