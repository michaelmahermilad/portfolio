import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { motion } from "framer-motion";

function Projects() {
  const projectsData = [
   
    {
      image: "/portfolio/2.png",
      projectName: "Space Invaders",
      projectLink: "https://games-coded.vercel.app",
      projectDescription:
        "A browser-based Space Invaders game built with vanilla JavaScript and the Canvas API.",
      projectTech: [
        "JavaScript",
        "Canvas API",
       
      ],
      projectExternalLinks: {
        github: "",
        externalLink: "https://games-coded.vercel.app",
      },
    },
    {
      image: "/portfolio/11.png",
      projectName: "Medical E-commerce App",
      projectLink: "https://medical-products-michaelmahermilad.vercel.app/",
      projectDescription:
        "An e-commerce app for medical products featuring custom authentication and MongoDB storage. The frontend and backend are deployed separately.",
      projectTech: [
        "React",
        "Node.js",
        "Express",
        "Redux ",
    
      ],
      projectExternalLinks: {
        github: "",
        externalLink: "https://medical-products-michaelmahermilad.vercel.app/",
      },
    },
    {
      image: "/portfolio/uu.png",
      projectName: "Church Study Platform",
      projectLink: "https://stmarychurch-elmoleha.vercel.app/form",
      projectDescription:
        "A church platform with QR-based attendance, an admin upload area, an Excel-based quiz system, and Authentication , Whatsapp integration.",
      projectTech: [
        "Next.js" ,"Styled components" , "Tailwind CSS"  ,     "React QR"
     
      ],
      projectExternalLinks: {
        github: "",
        externalLink: "https://stmarychurch-elmoleha.vercel.app/form",
      },
    },
    
    {
      image: "/portfolio/4.png",
      projectName: "Shoppy Assets",
      projectLink: "https://charts-code.vercel.app/orders",
      projectDescription:
        "An interactive React dashboard demonstrating data visualizations built with the Sysfusion library.",
      projectTech: [
        "React",        "JavaScript", "Sysfusion"
       
      ],
      projectExternalLinks: {
        github: "",
        externalLink: "https://charts-code.vercel.app/orders",
      },
    },
  
    {
      image: "/portfolio/UI.png",
      projectName: "Nike Store",
      projectLink: "https://michaelmahermilad.github.io/Nike/#reviews",
      projectDescription:
        "A Nike-inspired storefront UI built with Sass, Swiper.js, and JavaScript.",
      projectTech: [
        "HTML",
        "Sass",
        "Swiper.js",
        "JavaScript"
      
      ],
      projectExternalLinks: {
        github: "",
        externalLink: "https://michaelmahermilad.github.io/Nike/#reviews",
      },
    }
   
    
  
  ];
  return (
    <>
    <div    id="work" style={{height:".01rem"}}>

    </div>
    <div className="projects"   >
      <motion.div
        className="title"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        variants={{
          visible: { opacity: 1, y: -50 },
          hidden: { opacity: 0, y: 0 },
        }}
      >
        <h2>Some Things I’ve Built</h2>
      </motion.div>
      <div className="projects-container">
        {projectsData.map(
          ({
            image,
            projectDescription,
            projectLink,
            projectExternalLinks,
            projectName,
            projectTech,
          }) => {
            return (
              <motion.div
                className="project"
                key={projectName}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                variants={{
                  visible: { opacity: 1, y: -50 },
                  hidden: { opacity: 0, y: 0 },
                }}
              >
                <div className="project-image">
                  <div className="project-image-overlay"></div>
                  <div className="project-image-container">
                    <Image src={image} fill alt={projectName} quality={100} />
                  </div>
                </div>
                <div className="project-info">
                  <p className="project-info-overline">Featured Project</p>
                  <h3 className="project-info-title">{projectName}</h3>
                  <div className="project-info-description">
                    <p style={{textAlign:"left"}}>{projectDescription}</p>
                  </div>
                  <ul className="project-info-tech-list">
                    {projectTech.map((tech) => (
                      <li className="project-info-tech-list-item" key={tech}>
                        {tech}
                      </li>
                    ))}
                  </ul>
                  <ul className="project-info-links">
                    
                    <li className="project-info-links-item">
                      <Link
                      target="_blank"
                        href={projectExternalLinks.externalLink}
                        className="project-info-links-item-link"
                      >
                        <FiExternalLink />
                      </Link>
                    </li>
                  </ul>
                </div>
              </motion.div>
            );
          }
        )}
      </div>
    </div></>
  );
}

export default Projects;
