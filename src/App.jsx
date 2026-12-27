import { Fragment, Suspense, useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router";
import { Footer } from "./containers";
import { Navbar, Preloader, RouteScroll } from "./components";
import { startSmoothScroll } from "./lib/smoothScroll";
import Home from "./pages/home/Home";
import NotFound from "./pages/notFound/NotFound";
import "./App.css";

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
