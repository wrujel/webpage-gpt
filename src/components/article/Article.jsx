import PropTypes from "prop-types";
import { Link } from "react-router";
import { RiArrowRightUpLine } from "react-icons/ri";
import "./Article.css";

const Article = ({ slug, imgUrl, date, title }) => {
  return (
    <article className="article">
      <div className="article__image">
        <img src={imgUrl} alt="" />
      </div>
      <div className="article__content">
        <p className="article__date">{date}</p>
        <h3>
          {/* stretched over the whole card in CSS */}
          <Link to={`/library/${slug}`}>{title}</Link>
        </h3>
        <p className="article__link" aria-hidden="true">
          Read Full Article
          <RiArrowRightUpLine />
        </p>
      </div>
    </article>
  );
};

Article.propTypes = {
  slug: PropTypes.string.isRequired,
  imgUrl: PropTypes.string.isRequired,
  date: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
};

export default Article;
