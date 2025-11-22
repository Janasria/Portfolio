// ----------------------------------------------------------
// FINAL INTERACTIVE PORTFOLIO – SNOW + DARK MODE FIXED
// ----------------------------------------------------------

import React, { useEffect, useState, useRef } from "react";
import AchievementModal from "./components/AchievementModal";
import CursorTrail from "./components/CursorTrail";
import { motion, useAnimation, useInView } from "framer-motion";
import { Github, Linkedin, Sun, Moon } from "lucide-react";

/* ---------------------------------------------------------
   TYPEWRITER
--------------------------------------------------------- */
const useTypewriter = (text, speed = 55) => {
  const [output, setOutput] = useState("");
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      setOutput(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return output;
};

/* ---------------------------------------------------------
   REVEAL ANIMATION
--------------------------------------------------------- */
function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const controls = useAnimation();
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) controls.start({ opacity: 1, y: 0 });
  }, [inView]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={controls}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}

/* ---------------------------------------------------------
   PERFECT SNOW PARTICLES
--------------------------------------------------------- */
function SnowParticles() {
  const COLORS = ["#C9B6FF", "#A678FF", "#e69ebd", "#FFFFFF"];
  const COUNT = 65;

  return (
    <div className="pointer-events-none fixed inset-0 z-[5] overflow-hidden">
      {Array.from({ length: COUNT }).map((_, i) => {
        const size = Math.random() * 4 + 3;
        const x = Math.random() * window.innerWidth;

        const color = COLORS[Math.floor(Math.random() * COLORS.length)];

        return (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: size,
              height: size,
              background: color,
              filter:
                `drop-shadow(0 0 6px ${color}) drop-shadow(0 0 14px ${color})`,
              opacity: 1,
            }}
            initial={{ x, y: -60 }}
            animate={{
              y: window.innerHeight + 60,
              x: x + (Math.random() - 0.5) * 200,
              opacity: 1,
            }}
            transition={{
              duration: 11 + Math.random() * 9,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        );
      })}
    </div>
  );
}


/* ---------------------------------------------------------
   EXPERIENCE
--------------------------------------------------------- */
function Experience() {
  const items = [
    {
      title: "Full Stack Developer",
      org: "ShelfSmart",
      period: "2024 - Present",
      bullets: [
        "Built Inventory & Sales System",
        "Designed Dashboard & UI",
        "Optimized SQL & data flow",
      ],
    },
    {
      title: "Developer Intern",
      org: "SkyneTBee AI",
      period: "2023 - 2024",
      bullets: ["Frontend development", "Automation tools", "Team collaboration"],
    },
  ];

  return (
    <section id="experience" className="mt-28">
      <h2 className="text-3xl md:text-4xl font-bold text-light-text dark:text-white mb-10">
        Experience
      </h2>

      <div className="grid md:grid-cols-2 gap-8">

        {/* LEFT CARD */}
        <div className="p-6 rounded-2xl bg-light-card dark:bg-[#13131a] border dark:border-gray-700">
          <h3 className="font-semibold text-xl dark:text-white">{items[0].title}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">{items[0].org} ({items[0].period})</p>
          <ul className="mt-3 ml-5 list-disc text-sm dark:text-gray-200">
            {items[0].bullets.map((b,i)=> <li key={i}>{b}</li>)}
          </ul>
        </div>

        {/* RIGHT CARD */}
        <div className="p-6 rounded-2xl bg-light-card dark:bg-[#13131a] border dark:border-gray-700">
          <h3 className="font-semibold text-xl dark:text-white">{items[1].title}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">{items[1].org} ({items[1].period})</p>
          <ul className="mt-3 ml-5 list-disc text-sm dark:text-gray-200">
            {items[1].bullets.map((b,i)=> <li key={i}>{b}</li>)}
          </ul>
        </div>

      </div>
    </section>
  );
}


/* ---------------------------------------------------------
   ACHIEVEMENTS
--------------------------------------------------------- */
function Achievements({ openModal }) {
  return (
    <section id="achievements" className="mt-20">
      <h2 className="text-3xl font-bold text-light-text dark:text-white mb-6">
        Achievements
      </h2>

      <div className="p-5 rounded-2xl bg-light-card dark:bg-[#13131a] border dark:border-gray-700">
        <h3 className="text-xl font-semibold">🏆 Hackathon Winner – 2023</h3>
        <p className="text-gray-600 dark:text-gray-300 mt-2">
          Built JobTown – a job searching platform that won First Prize.
        </p>
      </div>

      <button
        onClick={openModal}
        className="mt-5 px-5 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
      >
        Load More
      </button>
    </section>
  );
}

/* ---------------------------------------------------------
   PROJECT CARD
--------------------------------------------------------- */
function ProjectCard({ number, title, description, url, image }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="group rounded-3xl p-6 bg-light-card dark:bg-[#13131a] border dark:border-gray-700"
    >
      <div className="flex items-center gap-8">
        <div className="flex-1">
          <div className="text-6xl font-extrabold text-light-text/20 dark:text-gray-700">
            {String(number).padStart(2, "0")}
          </div>

          <h3 className="text-2xl font-bold dark:text-white">{title}</h3>
          <p className="text-sm text-gray-700 dark:text-gray-300 mt-3">{description}</p>

          <a href={url} target="_blank" className="inline-block mt-5 px-5 py-2.5 bg-indigo-600 text-white rounded-full">
            Live Preview →
          </a>
        </div>

        <div className="w-40 h-32 overflow-hidden rounded-xl">
          <img src={image} className="w-full h-full object-cover rounded-xl group-hover:scale-110 duration-500" />
        </div>
      </div>
    </motion.div>
  );
}

/* ---------------------------------------------------------
   MAIN PORTFOLIO
--------------------------------------------------------- */
export default function Portfolio() {
  const [dark, setDark] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  // Apply theme
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  // Load saved theme
  useEffect(() => {
    if (localStorage.getItem("theme") === "dark") setDark(true);
  }, []);

  // Save theme
  useEffect(() => {
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  const line1 = useTypewriter("Hi, I'm Janasri.", 50);
  const line2 = useTypewriter("Full Stack Developer crafting elegant web experiences.", 30);

  const projects = [
    { id: 1, title: "ShelfSmart — Inventory & Sales", desc: "Billing + analytics.", link: "https://shelfsmart.onrender.com", image: "/images/ShelfSmart.png" },
    { id: 2, title: "Portfolio", desc: "Portfolio", link: "#", image: "/images/ShelfSmart.png" }
  ];

  return (
    <>
      <CursorTrail />
      <SnowParticles />
      <AchievementModal open={modalOpen} onClose={() => setModalOpen(false)} />

      <div className="min-h-screen flex flex-col">


        {/* NAVBAR */}
        <header className="fixed top-0 w-full z-50 bg-light-card/70 dark:bg-[#0f0f15]/80 backdrop-blur-lg border-b border-light-border dark:border-gray-800">
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-purple-600 text-white flex justify-center items-center font-bold">J</div>
              <p className="font-semibold dark:text-white">Janasri</p>
            </div>

            <nav className="flex items-center gap-6 text-sm dark:text-gray-200">
              <a href="#projects">Projects</a>
              <a href="#about">About</a>
              <a href="#contact">Contact</a>

              <button onClick={() => setDark(!dark)} className="p-2 rounded-full bg-light-card dark:bg-[#1a1a20] shadow">
                {dark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </nav>
          </div>
        </header>

        {/* MAIN CONTENT */}
        <main className="flex-1 max-w-6xl mx-auto px-6 pt-40 pb-32">

          {/* HERO */}
          <Reveal>
            <section className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl font-extrabold text-light-text dark:text-white">
                  {line1}
                  <br />
                  <span className="text-purple-600 dark:text-purple-400">{line2}</span>
                </h1>

                <div className="mt-6 flex gap-4">
                  <a href="#projects">
                    <button className="px-5 py-2.5 bg-indigo-600 text-white rounded-lg">See Projects</button>
                  </a>
                  <button className="px-5 py-2.5 border rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-[#1a1a24]" onClick={() => window.open('/resume/janasri-resume.pdf', '_blank')}>Download Resume</button>
                </div>

                <div className="mt-6 flex items-center gap-4 text-sm dark:text-gray-300">
                  <Github size={18} /> <a href="https://github.com/janasria">github.com/janasria</a>
                  <Linkedin size={18} /> <a href="#">linkedin.com/in/profile</a>
                </div>
              </div>
            </section>
          </Reveal>

          {/* PROJECTS */}
          <Reveal delay={0.1}>
            <section id="projects" className="mt-28">
              <h2 className="text-3xl md:text-4xl font-bold dark:text-white mb-10">Featured Projects</h2>
              <div className="grid md:grid-cols-2 gap-8">
                {projects.map((p, idx) => (
                  <ProjectCard key={p.id} number={idx + 1} {...p} />
                ))}
              </div>
            </section>
          </Reveal>

          {/* EXPERIENCE */}
          <Experience />

          {/* ABOUT + ACHIEVEMENTS SIDE BY SIDE */}
          <Reveal delay={0.1}>
            <section id="about" className="mt-28 grid md:grid-cols-2 gap-10">

              {/* LEFT - ABOUT */}
              <div className="p-8 rounded-3xl bg-light-card dark:bg-[#13131a] border dark:border-gray-700">
                <h2 className="text-3xl font-bold dark:text-white mb-5">About Me</h2>

                <p className="text-light-text dark:text-gray-300 leading-relaxed">
                  I'm <span className="font-semibold text-purple-500">Janasri</span>, a Full Stack Developer creating elegant digital experiences.
                </p>

                <h3 className="mt-6 font-semibold dark:text-white">Skills</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-3">
                  {["HTML", "CSS", "JS", "Python", "Flask", "SQL"].map(s => (
                    <span
                      key={s}
                      className="px-3 py-1 rounded text-xs bg-light-card dark:bg-[#0d0d14] border dark:border-gray-700 dark:text-white"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>


              {/* RIGHT - ACHIEVEMENTS */}
              <div className="p-8 rounded-3xl bg-light-card dark:bg-[#13131a] border dark:border-gray-700">
                <h2 className="text-3xl font-bold dark:text-white mb-5">Achievements</h2>

                <div className="p-5 rounded-xl bg-light-card dark:bg-[#0d0d14] border dark:border-gray-700">
                  <h3 className="text-xl font-semibold">🏆 Hackathon Winner — 2023</h3>
                  <p className="text-gray-600 dark:text-gray-300 mt-2">
                    Built JobTown — Won 1st Prize Nationwide
                  </p>
                </div>

                <button
                  onClick={() => setModalOpen(true)}
                  className="mt-6 px-5 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  Load More
                </button>
              </div>

            </section>
          </Reveal>


          {/* CONTACT */}
          <Reveal delay={0.15}>
            <section id="contact" className="mt-36">
              <h2 className="text-4xl font-bold dark:text-white mb-8">
                Let's build something awesome
              </h2>

              <div className="grid md:grid-cols-2 gap-10">

                {/* FORM LEFT */}
                <form className="space-y-4">
                  <input className="w-full p-3 rounded-lg border bg-light-card dark:bg-[#13131a]" placeholder="Your Name" />
                  <input className="w-full p-3 rounded-lg border bg-light-card dark:bg-[#13131a]" placeholder="Your Email" />
                  <input className="w-full p-3 rounded-lg border bg-light-card dark:bg-[#13131a]" placeholder="Your Phone" />
                  <textarea rows="5" className="w-full p-3 rounded-lg border bg-light-card dark:bg-[#13131a]" placeholder="Write a message" />

                  <button className="px-5 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                    Send Message
                  </button>
                </form>

                {/* INFO RIGHT */}
                <div className="p-6 rounded-3xl bg-light-card dark:bg-[#13131a] border dark:border-gray-700 space-y-4 text-light-text dark:text-gray-200">
                  <p>📍 Address: Erode, India</p>
                  <p>📞 Phone: 98765 55555</p>
                  <p>✉️ Email: janasria@gmail.com</p>
                  <p>🔗 Website: coming soon</p>
                </div>

              </div>
            </section>

          </Reveal>

          <footer className="w-full flex flex-col justify-center items-center text-center py-8 mt-24 opacity-80">
            <p className="text-sm">
              © {new Date().getFullYear()} Janasri — All rights reserved — Made with ❤️
            </p>

            <div className="flex gap-4 mt-4 text-lg">
              <Github size={18} /> <a href="https://github.com/janasria" target="_blank">🌐</a>
              <Linkedin size={18} /> <a href="#" target="_blank">🔗</a>
              <a href="#" target="_blank">📸</a>
              <a href="#" target="_blank">🐦</a>
            </div>
          </footer>


        </main>
      </div>
    </>
  );
}
