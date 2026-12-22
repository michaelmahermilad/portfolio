import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef } from "react";
import { useInView, motion } from "framer-motion";
import {find} from '../Javascript.js'

import Typewriter from 'typewriter-effect';

function About() {
  const ref = useRef(null);
  const isInView = useInView(ref);
  useEffect(() => {
    console.log("Element is in view: ", isInView);
  }, [isInView]);
  return (<>
    <div id="about"  >
 
    </div>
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
            Hello! My name is Michael, and I am passionate about tecnology
           and web. My interest in web development was
            sparked after graduating from Computer science ain shams university when I created my first project for someone of my relatives,
            and here the story is born.
          </p>
          <p className="about-grid-info-text">
            Fast-forward to today, I am tending to increase my abillity of gaining Knowledge about designing and implementing
            high-quality solutions that delight me and clients and exceed 
            expectations.
          </p>
 
  
     <motion.p
      className="about-grid-info-text"
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.3,
          ease: "easeInOut",
          delay: 1.35,
        }}
      >
       
      </motion.p>  
 
       
          
          <ul className="about-grid-info-list">
            <li className="about-grid-info-list-item">React</li>
            <li className="about-grid-info-list-item">AI untilization</li>
            <li className="about-grid-info-list-item">Dynatrace</li>
             <li className="about-grid-info-list-item">Node.js</li>
             <li className="about-grid-info-list-item">Express</li>
            <li className="about-grid-info-list-item">React Native</li>
            <li className="about-grid-info-list-item">Next.js</li>
             <li className="about-grid-info-list-item">Redux</li>
            <li className="about-grid-info-list-item">GraphQL</li>
            <li className="about-grid-info-list-item">MongoDb</li>
            <li className="about-grid-info-list-item">Sql</li>
            <li className="about-grid-info-list-item">Firebase</li>
             
           
            <li className="about-grid-info-list-item">Aws</li>
  
          </ul>
        </div>
        <div className="about-grid-photo">
          <div className="overlay"></div>
          <div className="overlay-border"></div>
          <div className="about-grid-photo-container">
            <Image src="/portfolio/YY.webp" alt="profile" fill />
          </div>
        </div>
      </div>
    </motion.div></>
  );
}

export default About;
