import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Link as ScrollLink } from "react-scroll";

import { BiHomeAlt, BiUser } from "react-icons/bi";
import { BsClipboardData } from "react-icons/bs";
import { FaRegHandshake } from "react-icons/fa";
import { BiMessageSquareDetail } from "react-icons/bi";

const Nav = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isContactPage = location.pathname === "/contact";

  const baseBtn =
    "cursor-pointer hover:text-white transition-all duration-300 hover:scale-125 flex items-center justify-center w-[50px] h-[50px]";

  // Smooth scroll after navigating from contact page
  const handleNavClick = (section) => {
    if (isContactPage) {
      navigate("/");
      setTimeout(() => {
        const el = document.getElementById(section);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 450);
    }
  };

  return (
    <nav className="fixed bottom-4 lg:bottom-8 w-full overflow-hidden z-50">
      <div className="container mx-auto">
        <div className="w-full glass h-[80px] rounded-full max-w-[460px] mx-auto px-5 flex justify-between items-center text-2xl text-white/60">
          
          {/* HOME */}
          {isContactPage ? (
            <button onClick={() => handleNavClick("home")} className={baseBtn}>
              <BiHomeAlt />
            </button>
          ) : (
            <ScrollLink
              to="home"
              smooth={true}
              spy={true}
              hashSpy={true}
              duration={1300}
              offset={-200}
              activeClass="active"
              className={baseBtn}
            >
              <BiHomeAlt />
            </ScrollLink>
          )}

          {/* ABOUT */}
          {isContactPage ? (
            <button onClick={() => handleNavClick("about")} className={baseBtn}>
              <BiUser />
            </button>
          ) : (
            <ScrollLink
              to="about"
              smooth={true}
              spy={true}
              hashSpy={true}
              duration={1300}
              offset={-50}
              activeClass="active"
              className={baseBtn}
            >
              <BiUser />
            </ScrollLink>
          )}

          {/* SERVICES */}
          {isContactPage ? (
            <button onClick={() => handleNavClick("services")} className={baseBtn}>
              <BsClipboardData />
            </button>
          ) : (
            <ScrollLink
              to="services"
              smooth={true}
              spy={true}
              hashSpy={true}
              duration={1300}
              offset={-60}
              activeClass="active"
              className={baseBtn}
            >
              <BsClipboardData />
            </ScrollLink>
          )}

          {/* WORK */}
          {isContactPage ? (
            <button onClick={() => handleNavClick("work")} className={baseBtn}>
              <FaRegHandshake />
            </button>
          ) : (
            <ScrollLink
              to="work"
              smooth={true}
              spy={true}
              hashSpy={true}
              duration={1300}
              offset={-60}
              activeClass="active"
              className={baseBtn}
            >
              <FaRegHandshake />
            </ScrollLink>
          )}

          {/* CONTACT */}
          <button
            onClick={() => navigate("/contact")}
            className={`${baseBtn} ${isContactPage ? "active" : ""}`}
          >
            <BiMessageSquareDetail />
          </button>

        </div>
      </div>
    </nav>
  );
};


export default Nav;
