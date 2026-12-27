import { Fragment, Suspense, lazy, useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router";
import { Footer } from "./containers";
import { Navbar, Preloader, RouteScroll } from "./components";
import { startSmoothScroll } from "./lib/smoothScroll";
import Home from "./pages/home/Home";
import NotFound from "./pages/notFound/NotFound";
import "./App.css";

const GetStarted = lazy(() => import("./pages/getStarted/GetStarted"));
const SignIn = lazy(() => import("./pages/auth/SignIn"));
const SignUp = lazy(() => import("./pages/auth/SignUp"));
const Account = lazy(() => import("./pages/account/Account"));
const About = lazy(() => import("./pages/about/About"));
const Robot = lazy(() => import("./pages/robot/Robot"));
const CaseStudies = lazy(() => import("./pages/caseStudies/CaseStudies"));
const Library = lazy(() => import("./pages/library/Library"));
const LibraryArticle = lazy(() => import("./pages/library/LibraryArticle"));

const App = () => {
  const { pathname } = useLocation();
  // the boot sequence only plays when the visit starts on the landing page
  const [playPreloader] = useState(pathname === "/");
  const [booted, setBooted] = useState(!playPreloader);

  useEffect(() => startSmoothScroll(), []);

  return (
    <div className="app">
      {playPreloader && <Preloader onReveal={() => setBooted(true)} />}
      <div className="app__grain" aria-hidden="true" />
      <Navbar />
      <main>
        <Suspense fallback={<div className="app__loading" />}>
          <Fragment key={pathname}>
            <Routes>
              <Route path="/" element={<Home booted={booted} />} />
              <Route path="/about" element={<About />} />
              <Route path="/robot" element={<Robot />} />
              <Route path="/case-studies" element={<CaseStudies />} />
              <Route path="/library" element={<Library />} />
              <Route path="/library/:slug" element={<LibraryArticle />} />
              <Route path="/get-started" element={<GetStarted />} />
              <Route path="/sign-in" element={<SignIn />} />
              <Route path="/sign-up" element={<SignUp />} />
              <Route path="/account" element={<Account />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            <RouteScroll />
          </Fragment>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};

export default App;
