import Button from "@/components/Button";
import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";
import Typewriter from 'typewriter-effect';

function Hero() {
  return (
    <div className="hero">
      <motion.h1
        className="hero-title"
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.3,
          ease: "easeInOut",
          delay: 0.6,
        }}
      >
        Hi, my name is
      </motion.h1>
      <motion.h2
        className="hero-title-large"
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.3,
          ease: "easeInOut",
          delay: 0.75,
        }}
      >
       Michael Maher
      </motion.h2>
      <motion.h3
        className="hero-title-large hero-title-sub"
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.3,
          ease: "easeInOut",
          delay: 1.05,
        }}
      >
       I build for the web
       
      </motion.h3>
      <motion.p
        className="hero-text"
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.3,
          ease: "easeInOut",
          delay: 1.35,
        }}
      >
        I&apos;m an APM Engineer with four years of experience in application
        performance and a Dynatrace Certified Developer. Through personal and
        community projects, I&apos;ve been building web development experience
        with React and Node.js.
 
      </motion.p>
      
    
  
     <motion.p
        className="hero-text"
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.3,
          ease: "easeInOut",
          delay: 1.35,
        }}
      >
      
             <Typewriter
            
      
      options={{
      
          strings: [
            "APM Engineer | Dynatrace Certified Developer",
            "Building web projects with React and Node.js",
            "Focused on full-stack web development",
            "Interested in React Native development",
          ],
          autoStart: true,
          delay:100,
          loop: true,
         
      cursor:"|"
       }}
  />
 
      </motion.p>  
  
 
      <motion.div
        className="hero-button"
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.3,
          ease: "easeInOut",
          delay: 1.65,
        }}
      >
        <Button
          text="View my resume"
           link="https://michael-maher-milad.web.app/michael-maher-milad.pdf"
        />
      </motion.div>
    </div>
  );
}

export default Hero;
