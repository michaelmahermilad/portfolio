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
      role: "APM Engineer / Developer",
      url: "https://gizasystems.com/",
      start: "January 2023",
      end: "Present",
      shortDescription: [
        "I had experience working in corporate settings like ADNOC where process is driving environment work , my role was to monitor applications performance and contact with Incident managers to notifty about Critical events.",
        "In  addition to my past experience as a developer , I had the opportunity to gain Development Certification form Dynatrace Platform.",
        "Throughout my work, I've utilized various knowledges to understand Application Performance issues and how to enhance apps.",
        "I've understood Deployments of Docker and kubernetes , AWS and many infra aspects .",
         "Additionally, I've joined the client meetings who are mainly communicating in Engilsh .",
      ],
    },
    {
      name: "Truemega",
      role: "APM Engineer",
      url: "https://www.adnoc.ae/",
      start: " Sept 2022",
      end: "Jan 2023",
      shortDescription: [
        "I got Dynatrace Associate certification after joining where I found it so interesting to view stacks from the APM Engineer wide range prespective .",
      ],

    }
    ,
    {
      name: "Self Studies",
      role: " Developer",
      url: "",
      start: "2019",
      end: "2055",
      shortDescription: [
        "Upon graduating from Computer science Ain shams , I began creating content on Web, with the aim of leveraging my skills to cope with the age technologies",
        "I learned how to implement Advanced Authentication: Implement JWT, Firebase, and Google OAuth for secure and seamless user access"
         ,"Real-world CRUD Operations: Create, read, update, and delete property listings using Node- MongoDB.",
        "💡 User-friendly Features: Enhance the user experience with image uploads, property listing management, and more.",
        "I dived deep into the wold of Javascript Games , Objects Physics , Animations , Three Dimensions libraries."
    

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
        <h2>Where I&apos;ve Worked</h2>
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
