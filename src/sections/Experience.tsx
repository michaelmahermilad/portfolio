import Link from "next/link";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
function Experience() {
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    const transformSelected = () => {
      const underline = document.querySelector<HTMLElement>(".underline");
      underline!.style.top = `${selected * 2.5}rem`;
    };
    transformSelected();
  }, [selected]);

  const expereinces = [
    {
      name: "Giza Systems",
      role: "APM Engineer",
      url: "https://gizasystems.com/",
      start: "January 2023",
      end: "Present",
      shortDescription: [
        "Monitored application performance in enterprise environments, including an ADNOC client engagement, and notified incident managers of critical events.",
        "Earned the Dynatrace Certified Developer certification.",
        "Used APM data to investigate performance issues and help teams understand application behavior.",
        "Developed familiarity with Docker, Kubernetes, and AWS deployment and infrastructure concepts.",
        "Participated in English-language client meetings.",
      ],
    },
    {
      name: "Truemega",
      role: "APM Engineer",
      url: "https://www.adnoc.ae/",
      start: "September 2022",
      end: "January 2023",
      shortDescription: [
        "Earned the Dynatrace Associate certification and developed an interest in application performance monitoring.",
      ],

    }
    ,
    {
      name: "Independent",
      role: "Web Development Projects",
      url: "",
      start: "2019",
      end: "Present",
      shortDescription: [
        "Developed independent web projects alongside my APM career.",
        "Built websites for personal practice and community use, including a site for my church and this portfolio.",
    

      ],
    },
  ];
  return (
    <>
    <div  style={{height:".4rem"}}  id="experience" >

    </div>
    <motion.div
      className="experience"
   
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
        <h2>Experience &amp; Projects</h2>
      </div>
      <div className="container">
        <ul className="exp-slider">
          <div className="underline"></div>
          {expereinces.map((expereince, index) => {
            return (
              <li
                className={`exp-slider-item ${
                  index === selected && "exp-slider-item-selected"
                }`}
                onClick={() => setSelected(index)}
                key={expereince.name}
              >
                <span>{expereince.name}</span>
              </li>
            );
          })}
        </ul>
        <div className="exp-details">
          <div className="exp-details-position">
            <h3>
              <span>{expereinces[selected].role}</span>
              <span className="exp-details-position-company">
                &nbsp;@&nbsp;
                <Link href={expereinces[selected].url} className="link">
                  {expereinces[selected].name}
                </Link>
              </span>
            </h3>
            <p className="exp-details-range">
              {expereinces[selected].start} - {expereinces[selected].end}
            </p>
            <ul className="exp-details-list">
              {expereinces[selected].shortDescription.map(
                (description, index) => (
                  <li key={index} className="exp-details-list-item">
                    {description}
                  </li>
                )
              )}
            </ul>
          </div>
        </div>
      </div>
    </motion.div></>
  );
}

export default Experience;
