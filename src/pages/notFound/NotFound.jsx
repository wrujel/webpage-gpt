import { Link } from "react-router";
import robot from "../../assets/ai_robot.png";
import { usePageTitle } from "../../lib/usePageTitle";
import "./NotFound.css";

const NotFound = () => {
  usePageTitle("Page not found");

  return (
    <section className="not-found section__padding">
      <img src={robot} alt="" className="not-found__robot" />
      <div className="not-found__content">
        <p className="eyebrow">Error 404</p>
        <h1>He floated off somewhere</h1>
        <p>
          There is no page at this address. It may have moved, or the link may
          have a typo.
        </p>
        <Link to="/" className="button">
          Back to the home page
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
