import { useState } from "react";
import { ArrowLink, FinishPicker } from "../../components";
import { usePageTitle } from "../../lib/usePageTitle";
import { useReveals } from "../../lib/useReveals";
import robot from "../../assets/ai_robot.png";
import { finishes, parts, specs } from "./robot.data";
import "./Robot.css";

const Robot = () => {
  const scope = useReveals();
  const [partId, setPartId] = useState("visor");
  const [finishId, setFinishId] = useState("aurora");
  const finish = finishes.find(({ id }) => id === finishId);
  usePageTitle("The Robot");

  return (
    <div className="robot" ref={scope}>
      <header className="robot__hero section__padding">
        <div className="robot__intro">
          <p className="eyebrow" data-reveal>
            The Robot
          </p>
          <h1 className="display-heading" data-split>
            2.9 kilos of good manners
          </h1>
          <p className="robot__lead" data-reveal>
            Everything on him is there for a reason. Pick a part to see what it
            does.
          </p>
          <ul className="robot__parts" data-reveal>
            {parts.map((part) => (
              <li key={part.id}>
                <button
                  type="button"
                  aria-expanded={part.id === partId}
                  onClick={() => setPartId(part.id)}
                >
                  {part.name}
                </button>
                {part.id === partId && <p>{part.text}</p>}
              </li>
            ))}
          </ul>
        </div>

        <div className="robot__figure" data-reveal>
          <img
            src={robot}
            alt={`GPT-Bot in the ${finish.name} finish`}
            style={{ filter: finish.filter }}
          />
          {/* the same choice as the list, for pointers — skipped by keyboard */}
          {parts.map((part) => (
            <button
              key={part.id}
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              className={`robot__dot${part.id === partId ? " robot__dot--on" : ""}`}
              style={{ left: `${part.x}%`, top: `${part.y}%` }}
              onClick={() => setPartId(part.id)}
            />
          ))}
        </div>
      </header>

      <section className="robot__finish section__padding">
        <div>
          <h2 className="display-heading" data-split>
            Four finishes, one temperament
          </h2>
          <p className="robot__finish-text" aria-live="polite">
            {finish.text}
          </p>
          <FinishPicker
            finishes={finishes}
            value={finishId}
            onChange={setFinishId}
          />
        </div>
        <img
          className="robot__portrait"
          src={robot}
          alt=""
          style={{ filter: finish.filter }}
        />
      </section>

      <section className="section__padding">
        <h2 className="display-heading" data-split>
          The numbers
        </h2>
        <dl className="robot__specs">
          {specs.map(([name, value]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <ArrowLink to="/case-studies" data-reveal>
          See him at work
        </ArrowLink>
      </section>
    </div>
  );
};

export default Robot;
