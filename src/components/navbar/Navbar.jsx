import { useRef, useState } from "react";
import { Link, NavLink } from "react-router";
import { RiMenu3Line, RiCloseLine } from "react-icons/ri";
import {
  gsap,
  ScrollTrigger,
  useGSAP,
  isReducedMotion,
} from "../../lib/gsapSetup";
import { signOut, useUser } from "../../lib/accounts";
import AccountMenu from "../accountMenu/AccountMenu";
import "./Navbar.css";

const Menu = () => (
  <>
    <ul>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <NavLink to="/about">What is GPT-Bot</NavLink>
      </li>
      <li>
        <NavLink to="/robot">The Robot</NavLink>
      </li>
      <li>
        <NavLink to="/case-studies">Case Studies</NavLink>
      </li>
      <li>
        <NavLink to="/library">Library</NavLink>
      </li>
    </ul>
  </>
);

const SignLinks = () => (
  <ul>
    <li>
      <Link to="/sign-in">Sign in</Link>
    </li>
    <li>
      <Link to="/sign-up" className="navbar__sign-up">
        Sign up
      </Link>
    </li>
  </ul>
);

const Navbar = () => {
  const [toggleMenu, setToggleMenu] = useState(false);
  const scope = useRef(null);
  const user = useUser();

  // hide on scroll down, reveal on scroll up
  useGSAP(
    () => {
      if (isReducedMotion()) return;
      let hidden = false;
      const st = ScrollTrigger.create({
        start: "top top",
        end: "max",
        onUpdate: (self) => {
          const hide = self.direction === 1 && self.scroll() > 120;
          if (hide === hidden) return; // one tween per change, not per frame
          hidden = hide;
          gsap.to(scope.current, {
            yPercent: hide ? -140 : 0,
            duration: 0.45,
            ease: "power3.out",
            overwrite: "auto",
          });
        },
      });
      return () => st.kill();
    },
    { scope },
  );

  // mobile menu entrance
  useGSAP(
    () => {
      if (!toggleMenu || isReducedMotion()) return;
      gsap.from(".navbar__mobile", {
        y: -16,
        autoAlpha: 0,
        duration: 0.35,
        ease: "power3.out",
      });
      gsap.from(".navbar__mobile li", {
        y: 14,
        autoAlpha: 0,
        stagger: 0.05,
        duration: 0.3,
        ease: "power2.out",
      });
    },
    { scope, dependencies: [toggleMenu] },
  );

  return (
    <header className="navbar" ref={scope}>
      <nav className="navbar__pill">
        <Link to="/" className="navbar__logo">
          GPT<span>-Bot</span>
        </Link>
        <div className="navbar__links">
          <Menu />
        </div>
        <div className="navbar__sign">
          {user ? <AccountMenu user={user} /> : <SignLinks />}
        </div>
        <button
          type="button"
          className="navbar__toggle"
          aria-label={toggleMenu ? "Close menu" : "Open menu"}
          aria-expanded={toggleMenu}
          onClick={() => setToggleMenu(!toggleMenu)}
        >
          {toggleMenu ? (
            <RiCloseLine color="#fff" size={27} />
          ) : (
            <RiMenu3Line color="#fff" size={27} />
          )}
        </button>
      </nav>
      {toggleMenu && (
        <div className="navbar__mobile" onClick={() => setToggleMenu(false)}>
          <div>
            <Menu />
          </div>
          <div className="navbar__mobile-sign">
            {user ? (
              <ul>
                <li>
                  <Link to="/account">Your account</Link>
                </li>
                <li>
                  <button type="button" onClick={signOut}>
                    Sign out
                  </button>
                </li>
              </ul>
            ) : (
              <SignLinks />
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
