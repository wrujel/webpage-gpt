import PropTypes from "prop-types";
import { Link } from "react-router";
import "./ArrowLink.css";

const ArrowLink = ({ to, back = false, children, ...rest }) => (
  <Link
    className={`arrow-link${back ? " arrow-link--back" : ""}`}
    to={to}
    {...rest}
  >
    <span className="arrow-link__text">{children}</span>
    <span className="arrow-link__arrow" aria-hidden="true">
      {back ? "←" : "→"}
    </span>
  </Link>
);

ArrowLink.propTypes = {
  to: PropTypes.string.isRequired,
  back: PropTypes.bool,
  children: PropTypes.node.isRequired,
};

export default ArrowLink;
