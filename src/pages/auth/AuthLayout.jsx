import PropTypes from "prop-types";
import robot from "../../assets/ai_robot.png";
import "./AuthLayout.css";

/** Form on one side, GPT-Bot saying something on the other. */
const AuthLayout = ({ title, intro, says, children }) => (
  <section className="auth section__padding">
    <div className="auth__panel">
      <h1 className="display-heading">{title}</h1>
      <p className="auth__intro">{intro}</p>
      {children}
    </div>
    <div className="auth__visual" aria-hidden="true">
      <img src={robot} alt="" />
      <p className="auth__bubble">{says}</p>
    </div>
  </section>
);

AuthLayout.propTypes = {
  title: PropTypes.string.isRequired,
  intro: PropTypes.node.isRequired,
  says: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

export default AuthLayout;
