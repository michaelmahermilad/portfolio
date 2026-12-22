import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";

function About() {
  const technologies = [
    "Node.js",
    "React",
    "Next.js",
    "Dynatrace",
    "AppDynamics",
    "ZEDEDA",
    "AWS",
    "Azure",
    "Kubernetes",
    "Docker",
    "Vercel",
    "GitHub",
  ];

  return (
    <>
      <div id="about"></div>
      <motion.div
        className="about"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        variants={{
          visible: { opacity: 1, y: -50 },
          hidden: { opacity: 0, y: 0 },
        }}
      >
        <div className="title">
          <h2>About Me</h2>
        </div>
        <div className="about-grid">
          <div className="about-grid-info">
            <p className="about-grid-info-text">
              With four years of experience as an APM Engineer, I have worked
              with Dynatrace, AppDynamics, and ZEDEDA. I&apos;m a Dynatrace
              Certified Developer and a Computer Science graduate of Ain Shams
              University. My APM background gives me a production-minded
              approach to software performance and reliability.
            </p>
            <p className="about-grid-info-text">
              Alongside my APM work, I&apos;ve built websites, including one for
              my church and this portfolio. These hands-on projects let me
              apply web development skills to real needs. I&apos;m pursuing
              full-stack roles centered on Node.js and React/Next.js, and
              I&apos;m interested in React Native development.
            </p>
            <p className="about-grid-info-text">
              My additional areas of knowledge include Microservices, AWS,
              Azure, Kubernetes, and Docker. I use Vercel and GitHub in my
              projects.
            </p>
            <h3 className="about-grid-info-heading">Tools &amp; technologies</h3>
            <ul className="about-grid-info-list">
              {technologies.map((technology) => (
                <li className="about-grid-info-list-item" key={technology}>
                  {technology}
                </li>
              ))}
            </ul>
          </div>
          <div className="about-grid-photo">
            <div className="overlay"></div>
            <div className="overlay-border"></div>
            <div className="about-grid-photo-container">
              <Image src="/portfolio/YY.webp" alt="Michael Maher" fill />
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
}

export default About;
