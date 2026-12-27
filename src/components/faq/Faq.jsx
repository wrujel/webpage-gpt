import PropTypes from "prop-types";
import { RiAddLine } from "react-icons/ri";
import "./Faq.css";

const Faq = ({ items }) => (
  <div className="faq">
    {items.map(({ question, answer }) => (
      <details className="faq__item" key={question}>
        <summary>
          {question}
          <RiAddLine aria-hidden="true" />
        </summary>
        <p>{answer}</p>
      </details>
    ))}
  </div>
);

Faq.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      question: PropTypes.string.isRequired,
      answer: PropTypes.string.isRequired,
    }),
  ).isRequired,
};

export default Faq;
