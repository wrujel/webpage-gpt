import { ArrowLink, Faq, Feature, PageHero } from "../../components";
import { usePageTitle } from "../../lib/usePageTitle";
import { useReveals } from "../../lib/useReveals";
import possibilityImage from "../../assets/possibility.webp";
import { milestones, questions, steps } from "./about.data";
import "./About.css";

const About = () => {
  const scope = useReveals();
  usePageTitle("What is GPT-Bot");

  return (
    <div className="about" ref={scope}>
      <PageHero
        eyebrow="What is GPT-Bot"
        title="An assistant you can look in the eye"
        intro="GPT-Bot is a small robot that hovers beside you and helps. He hears you, sees what you see, and answers like someone who was paying attention."
      />

      <section className="about__story section__padding">
        <img
          className="about__image"
          src={possibilityImage}
          alt="A woman reaching for floating controls while wearing a headset"
          data-reveal
        />
        <div className="about__copy">
          <h2 className="display-heading" data-split>
            Help shouldn&apos;t live behind glass
          </h2>
          <p data-reveal>
            Every assistant we had tried lived in a phone. To ask it anything
            you stopped what you were doing, found the phone, and looked down.
          </p>
          <p data-reveal>
            So we built one that comes to you. GPT-Bot floats at eye level,
            keeps up when you walk, and stays out of the way when you
            don&apos;t need him. You talk, he helps, and your hands stay free.
          </p>
          <ArrowLink to="/robot" data-reveal>
            See how he is built
          </ArrowLink>
        </div>
      </section>

      <section className="section__padding">
        <h2 className="display-heading" data-split>
          From your voice to his answer
        </h2>
        <ol className="about__steps" data-reveal-group>
          {steps.map((step) => (
            <li key={step.title}>
              <Feature title={step.title} text={step.text} />
            </li>
          ))}
        </ol>
      </section>

      <section className="about__history section__padding">
        <h2 className="display-heading" data-split>
          Four years to get him off the ground
        </h2>
        <ol className="about__timeline">
          {milestones.map((milestone) => (
            <li key={milestone.year} data-reveal>
              <span className="about__year">{milestone.year}</span>
              <div>
                <h3>{milestone.title}</h3>
                <p>{milestone.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="about__faq section__padding">
        <h2 className="display-heading" data-split>
          Things people ask first
        </h2>
        <Faq items={questions} />
      </section>
    </div>
  );
};

export default About;
