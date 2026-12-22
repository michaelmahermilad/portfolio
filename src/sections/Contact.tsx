import Button from "@/components/Button";
import React from "react";
import Contact1 from './Contact1'
import { motion } from "framer-motion";
function Contact() {
  return (
    <>
    <div id="contact" style={{height:"2rem"}}>

    </div>
    <motion.div
      className="contact"
      
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      variants={{
        visible: { opacity: 1, y: -50 },
        hidden: { opacity: 0, y: 0 },
      }}
    >
      <h2 className="contact-title">What&apos;s Next?</h2>
      <h2 className="contact-sub-title">Get in touch</h2>
      <p className="contact-text">
        I&apos;m open to discussing software development opportunities and web
        projects. If you&apos;re hiring for a role in Node.js and React/Next.js,
        I&apos;d welcome a conversation.
      </p>
      <div className="contact-cta">
        <Button link="mailto:mikaelmaaher2017@gmail.com" text="Say Hello" />
      </div>
      </motion.div></>
  );
}

export default Contact;
