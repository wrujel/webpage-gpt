import { useRef } from "react";
import { Article, ArrowLink } from "../../components";
import {
  gsap,
  useGSAP,
  reveals,
  isReducedMotion,
} from "../../lib/gsapSetup";
import { articles } from "./blog.data";
import "./Blog.css";

const Blog = () => {
  const scope = useRef(null);

  useGSAP(
    () => {
      reveals(scope.current);
      if (isReducedMotion()) return;

      // pinned horizontal filmstrip — desktop only
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px)", () => {
        const track = scope.current.querySelector(".blog__track");
        const getDistance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: scope.current,
            start: "top top",
            end: () => `+=${getDistance()}`,
            scrub: true, // Lenis already eases the scroll itself
            pin: true,
            invalidateOnRefresh: true,
          },
        });

        tl.to(track, { x: () => -getDistance(), ease: "none" }, 0).fromTo(
          ".blog__progress-fill",
          { scaleX: 0 },
          { scaleX: 1, ease: "none" },
          0,
        );
      });
    },
    { scope },
  );

  return (
    <section className="blog" id="blog" ref={scope}>
      <div className="blog__pin">
        <div className="blog__header">
          <p className="eyebrow" data-reveal>
            Library
          </p>
          <div className="blog__title">
            <h2 data-split>A lot is happening, We are blogging about it.</h2>
            <ArrowLink to="/library" data-reveal>
              Browse the library
            </ArrowLink>
          </div>
          <div className="blog__progress" aria-hidden="true">
            <div className="blog__progress-fill" />
          </div>
        </div>

        <div className="blog__track">
          {articles.map((article) => (
            <Article key={article.slug} {...article} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
