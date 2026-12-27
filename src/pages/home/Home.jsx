import PropTypes from "prop-types";
import { Blog, Possibility, Features, Main, Info } from "../../containers";
import { Cta, Brand } from "../../components";
import { usePageTitle } from "../../lib/usePageTitle";

const Home = ({ booted }) => {
  usePageTitle();

  return (
    <>
      <Main booted={booted} />
      <Brand />
      <Info />
      <Features />
      <Possibility />
      <Cta />
      <Blog />
    </>
  );
};

Home.propTypes = {
  booted: PropTypes.bool.isRequired,
};

export default Home;
