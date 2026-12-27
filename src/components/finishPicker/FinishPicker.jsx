import PropTypes from "prop-types";
import robot from "../../assets/ai_robot.png";
import "./FinishPicker.css";

/** Radio group of robot finishes, each shown on the robot itself. */
const FinishPicker = ({ finishes, value, onChange }) => (
  <fieldset className="finish-picker">
    <legend>Finish</legend>
    {finishes.map((finish) => (
      <label className="finish-picker__option" key={finish.id}>
        <input
          type="radio"
          name="finish"
          value={finish.id}
          checked={value === finish.id}
          onChange={() => onChange(finish.id)}
        />
        <span className="finish-picker__swatch" aria-hidden="true">
          <img src={robot} alt="" style={{ filter: finish.filter }} />
        </span>
        {finish.name}
      </label>
    ))}
  </fieldset>
);

FinishPicker.propTypes = {
  finishes: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      filter: PropTypes.string.isRequired,
    }),
  ).isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};

export default FinishPicker;
