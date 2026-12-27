import PropTypes from "prop-types";
import robot from "../../assets/ai_robot.png";
import "./RobotLayout.css";

/** Form on one side, GPT-Bot saying something on the other. */
const RobotLayout = ({ title, intro, says, filter, children }) => (
  <section className="robot-layout section__padding">
    <div className="robot-layout__panel">
      <h1 className="display-heading">{title}</h1>
      <p className="robot-layout__intro">{intro}</p>
      {children}
    </div>
    <div className="robot-layout__visual" aria-hidden="true">
      <img src={robot} alt="" style={{ filter }} />
      <p className="robot-layout__bubble">{says}</p>
    </div>
  </section>
);

RobotLayout.propTypes = {
  title: PropTypes.string.isRequired,
  intro: PropTypes.node.isRequired,
  says: PropTypes.string.isRequired,
  /** CSS filter for one of the robot's finishes */
  filter: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export default RobotLayout;
