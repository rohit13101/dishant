/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Code2, 
  User, 
  Briefcase, 
  GraduationCap, 
  Mail, 
  Github, 
  Linkedin, 
  ExternalLink, 
  ChevronRight,
  Menu,
  X,
  Terminal,
  Cpu,
  Globe
} from "lucide-react";

const NavItem = ({ href, label, onClick }: { href: string; label: string; onClick?: () => void }) => (
  <a 
    href={href} 
    onClick={onClick}
    className="text-gray-300 hover:text-red-500 transition-colors font-medium text-sm uppercase tracking-widest"
  >
    {label}
  </a>
);

const SectionHeading = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="mb-12">
    <motion.h2 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="text-4xl md:text-5xl font-bold text-white mb-4 flex items-center gap-4"
    >
      <span className="text-red-600">/</span> {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="text-gray-400 max-w-2xl"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

const SkillCard = ({ name, icon: Icon, level }: { name: string; icon: any; level: number }) => (
  <motion.div 
    whileHover={{ scale: 1.05, y: -5 }}
    className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl hover:border-red-600/50 transition-all group"
  >
    <div className="flex items-center gap-4 mb-4">
      <div className="p-3 bg-red-600/10 rounded-lg group-hover:bg-red-600/20 transition-colors">
        <Icon className="w-6 h-6 text-red-500" />
      </div>
      <h3 className="text-xl font-semibold text-white">{name}</h3>
    </div>
    <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="h-full bg-red-600 shadow-[0_0_10px_rgba(220,38,38,0.5)]"
      />
    </div>
    <span className="text-xs text-gray-500 mt-2 block text-right">{level}% Proficiency</span>
  </motion.div>
);

const ProjectCard = ({ title, description, tags }: { title: string; description: string; tags: string[] }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden group hover:border-red-600/30 transition-all"
  >
    <div className="h-48 bg-zinc-800 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent opacity-60" />
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-sm">
        <button className="px-6 py-2 bg-red-600 text-white rounded-full font-semibold flex items-center gap-2 hover:bg-red-700 transition-colors">
          View Project <ExternalLink className="w-4 h-4" />
        </button>
      </div>
      <div className="absolute top-4 left-4 flex gap-2">
        {tags.map(tag => (
          <span key={tag} className="px-3 py-1 bg-black/50 backdrop-blur-md text-red-400 text-[10px] uppercase font-bold tracking-tighter rounded-md border border-red-900/30">
            {tag}
          </span>
        ))}
      </div>
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-red-500 transition-colors">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    </div>
  </motion.div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-red-600 selection:text-white">
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-black/80 backdrop-blur-md border-b border-zinc-800 py-4" : "bg-transparent py-6"}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#" className="text-2xl font-black tracking-tighter flex items-center gap-2">
            <span className="text-red-600">D</span>ISHANT
          </a>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8">
            <NavItem href="#about" label="About" />
            <NavItem href="#skills" label="Skills" />
            <NavItem href="#projects" label="Work" />
            <NavItem href="#education" label="Education" />
            <NavItem href="#contact" label="Contact" />
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-zinc-900 border-b border-zinc-800 overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-4">
                <NavItem href="#about" label="About" onClick={() => setIsMenuOpen(false)} />
                <NavItem href="#skills" label="Skills" onClick={() => setIsMenuOpen(false)} />
                <NavItem href="#projects" label="Work" onClick={() => setIsMenuOpen(false)} />
                <NavItem href="#education" label="Education" onClick={() => setIsMenuOpen(false)} />
                <NavItem href="#contact" label="Contact" onClick={() => setIsMenuOpen(false)} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden px-6">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-900/10 rounded-full blur-[120px] animate-pulse delay-700" />
        </div>

        <div className="relative z-10 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-red-500 font-mono text-sm tracking-widest uppercase mb-4 block">Hello, I'm</span>
            <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter">
              DISHANT <span className="text-red-600">.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 mb-8 font-light">
              BCA Student <span className="text-red-600 mx-2">|</span> Aspiring Software Developer
            </p>
            <p className="text-gray-500 max-w-xl mx-auto mb-10 leading-relaxed">
              Passionate about coding, learning new technologies, and building real-world projects. 
              Currently exploring the depths of programming one line at a time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#projects" 
                className="px-8 py-4 bg-red-600 text-white font-bold rounded-full hover:bg-red-700 transition-all hover:shadow-[0_0_20px_rgba(220,38,38,0.4)] flex items-center justify-center gap-2 group"
              >
                View My Work <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#contact" 
                className="px-8 py-4 border border-zinc-700 text-white font-bold rounded-full hover:border-red-600 transition-all flex items-center justify-center"
              >
                Let's Talk
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-600"
        >
          <div className="w-6 h-10 border-2 border-zinc-800 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-red-600 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
        <SectionHeading 
          title="About Me" 
          subtitle="A quick look into who I am and what drives me as a developer."
        />
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 text-gray-400 text-lg leading-relaxed"
          >
            <p>
              Hey there! I'm a fresher developer currently pursuing my <span className="text-white font-semibold">BCA (Bachelor of Computer Applications)</span>. 
              My journey into the world of technology started with a simple curiosity about how things work behind the screen.
            </p>
            <p>
              I'm deeply interested in <span className="text-red-500">problem-solving</span> and the logic that powers modern software. 
              As a student, I spend most of my time experimenting with different languages and trying to build things that are both functional and visually appealing.
            </p>
            <p className="italic">
              "I believe that every great software starts with a small, messy piece of code and a lot of persistence."
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square bg-zinc-900 rounded-3xl border border-zinc-800 flex items-center justify-center overflow-hidden group">
              <div className="absolute inset-0 bg-red-600/5 group-hover:bg-red-600/10 transition-colors" />
              <User className="w-32 h-32 text-red-600/20 group-hover:text-red-600/40 transition-all group-hover:scale-110" />
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-black/50 backdrop-blur-md border border-zinc-800 rounded-xl">
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Current Status</p>
                <p className="text-white font-bold">Learning & Building 🚀</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            title="My Toolkit" 
            subtitle="The languages and technologies I'm currently mastering."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <SkillCard name="Java" icon={Cpu} level={75} />
            <SkillCard name="C Programming" icon={Terminal} level={80} />
            <SkillCard name="Python" icon={Code2} level={60} />
            <SkillCard name="Web Dev" icon={Globe} level={70} />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
        <SectionHeading 
          title="Recent Work" 
          subtitle="A few projects I've worked on during my studies."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ProjectCard 
            title="Student Management System" 
            description="A Python-based application to manage student records, grades, and attendance with a clean CLI interface."
            tags={["Python", "File Handling"]}
          />
          <ProjectCard 
            title="Basic Calculator" 
            description="A robust calculator built in C that handles basic arithmetic operations with error handling."
            tags={["C", "Logic"]}
          />
          <ProjectCard 
            title="Personal Portfolio" 
            description="A modern, responsive portfolio website built with React and Tailwind CSS to showcase my skills."
            tags={["React", "Tailwind"]}
          />
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-24 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            title="Education" 
            subtitle="My academic background and learning path."
          />
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <GraduationCap className="w-32 h-32" />
            </div>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Bachelor of Computer Applications (BCA)</h3>
                <p className="text-red-500 font-medium mb-4">Current Student</p>
                <p className="text-gray-400 max-w-xl">
                  Focusing on core computer science concepts, programming fundamentals, and software engineering principles. 
                  Actively participating in coding workshops and technical seminars.
                </p>
              </div>
              <div className="px-6 py-3 bg-zinc-800 rounded-full text-sm font-bold text-gray-300 border border-zinc-700">
                2023 - Present
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <SectionHeading 
              title="Get In Touch" 
              subtitle="Have a question or want to work together? Feel free to reach out!"
            />
            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center group-hover:border-red-600 transition-colors">
                  <Mail className="text-red-500" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest">Email Me</p>
                  <p className="text-white font-bold">hello@dishant.dev</p>
                </div>
              </div>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center justify-center hover:bg-red-600 hover:border-red-600 transition-all">
                  <Github className="w-5 h-5" />
                </a>
                <a href="#" className="w-12 h-12 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center justify-center hover:bg-red-600 hover:border-red-600 transition-all">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:border-red-600 transition-colors text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Email</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:border-red-600 transition-colors text-white"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Message</label>
                <textarea 
                  rows={4}
                  placeholder="Your message here..."
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:border-red-600 transition-colors text-white resize-none"
                />
              </div>
              <button className="w-full py-4 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition-all hover:shadow-[0_0_20px_rgba(220,38,38,0.3)]">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-zinc-900 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-2xl font-black tracking-tighter mb-2">
              <span className="text-red-600">D</span>ISHANT
            </p>
            <p className="text-gray-500 text-sm">© 2024 Rohit Arya (Dishant). All rights reserved.</p>
          </div>
          <div className="flex gap-8 text-gray-500 text-sm uppercase tracking-widest font-bold">
            <a href="#" className="hover:text-red-500 transition-colors">Privacy</a>
            <a href="#" className="hover:text-red-500 transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
