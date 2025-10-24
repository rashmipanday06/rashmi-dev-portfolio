import React, { useContext, useState, useEffect } from "react";
import Headroom from "react-headroom";
import "./Header.scss";
import ToggleSwitch from "../ToggleSwitch/ToggleSwitch";
import StyleContext from "../../contexts/StyleContext";
import {
  greeting,
  workExperiences,
  skillsSection,
  openSource,
  blogSection,
  talkSection,
  achievementSection,
  resumeSection,
} from "../../portfolio";
function Header() {
  const { isDark } = useContext(StyleContext);

  const [activeSection, setActiveSection] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const viewExperience = workExperiences.display;
  const viewOpenSource = openSource.display;
  const viewSkills = skillsSection.display;
  const viewAchievement = achievementSection.display;
  const viewBlog = blogSection.display;
  const viewTalks = talkSection.display;
  const viewResume = resumeSection.display;
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "skills",
        "experience",
        "opensource",
        "achievements",
        "blogs",
        "talks",
        "resume",
        "contact",
      ];
      const scrollPosition = window.scrollY + 100;
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };
  return (
    <Headroom>
      <header className={isDark ? "dark-menu header" : "header"}>
        <a href="/" className="logo logo-animated">
          <span className="grey-color"> &lt;</span>
          <span className="logo-name">{greeting.username}</span>
          <span className="grey-color">/&gt;</span>
        </a>
        <ul className={isDark ? "dark-menu menu" : "menu"}>
          {viewSkills && (
            <li>
              <a
                href="#skills"
                className={`${activeSection === "skills" ? "active" : ""} u-hover--sparkle`}
                onClick={handleLinkClick}
              >
                Skills
              </a>
            </li>
          )}
          {viewExperience && (
            <li>
              <a
                href="#experience"
                className={`${activeSection === "experience" ? "active" : ""}u-hover--sparkle`}
                onClick={handleLinkClick}
              >
                Work Experiences
              </a>
            </li>
          )}
          {viewOpenSource && (
            <li>
              <a
                href="#opensource"
                className={activeSection === "opensource" ? "active" : ""}
                onClick={handleLinkClick}
              >
                Open Source
              </a>
            </li>
          )}
          {viewAchievement && (
            <li>
              <a
                href="#achievements"
                className={activeSection === "achievements" ? "active" : ""}
                onClick={handleLinkClick}
              >
                Achievements
              </a>
            </li>
          )}
          {viewBlog && (
            <li>
              <a
                href="#blogs"
                className={activeSection === "blogs" ? "active" : ""}
                onClick={handleLinkClick}
              >
                Blogs
              </a>
            </li>
          )}
          {viewTalks && (
            <li>
              <a
                href="#talks"
                className={activeSection === "talks" ? "active" : ""}
                onClick={handleLinkClick}
              >
                Talks
              </a>
            </li>
          )}
          {viewResume && (
            <li>
              <a
                href="#resume"
                className={activeSection === "resume" ? "active" : ""}
                onClick={handleLinkClick}
              >
                Resume
              </a>
            </li>
          )}
          <li>
            <a
              href="#contact"
              className={`${activeSection === "contact" ? "active" : ""} u-hover--sparkle`}
              onClick={handleLinkClick}
            >
              Contact Me
            </a>
          </li>
        </ul>
      </header>
    </Headroom>
  );
}
export default Header;
