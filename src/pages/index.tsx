import Head from "next/head";
import Email from "@/components/Email";
import Loader from "@/components/Loader";
import SocialIcons from "@/components/SocialIcons";
import Footer from "@/sections/Footer";
import Hero from "@/sections/Hero";
import Navbar from "@/sections/Navbar";
import React, { useEffect, useState } from "react";
import About from "@/sections/About";
import Contact from "@/sections/Contact";
import Projects from "@/sections/Projects";
import Experience from "@/sections/Experience";
import New from "@/sections/New";
import Contact1 from "@/sections/Contact1";

function Index() {
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    if (!showContent || !window.location.hash) return;

    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView();
  }, [showContent]);

  const handleLoaderLoaded = () => {
    setIsLoading(false);
    setTimeout(() => setShowContent(true), 50);
  };

  return (
    <div className="app">
      <Head>
        <title>Michael Maher Portfolio</title>
        <link rel="shortcut icon" href="/portfolio/favicon.ico" />
        
      </Head>
      {showContent && (
        <>
          <Navbar />
          <SocialIcons />
          <Email />
          <main>
            <Hero />
          
          
            <Experience />
            <About />
            <Projects />
            <Contact /> 
            <Contact1 /> 
             <Footer /> 

          </main>
         
        </>
      )}
      <Loader isLoading={isLoading} setIsLoading={handleLoaderLoaded} />
    </div>
  );
}

export default Index;
