"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "projects", "skills", "contact"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-gray-100">
      {/* Circuit Background Pattern */}
      <div className="fixed inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="circuit" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="50" cy="50" r="2" fill="#00ff88" />
              <line x1="50" y1="0" x2="50" y2="50" stroke="#00ff88" strokeWidth="0.5" />
              <line x1="50" y1="50" x2="100" y2="50" stroke="#00ff88" strokeWidth="0.5" />
              <line x1="50" y1="50" x2="0" y2="50" stroke="#00ff88" strokeWidth="0.5" />
              <circle cx="0" cy="50" r="1.5" fill="#00ff88" />
              <circle cx="100" cy="50" r="1.5" fill="#00ff88" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#circuit)" />
        </svg>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-emerald-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 border-2 border-emerald-400 rounded-sm flex items-center justify-center">
                <span className="text-emerald-400 font-bold text-sm">V</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                VLSI Portfolio
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {["home", "about", "projects", "skills", "contact"].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize transition-colors ${
                    activeSection === section
                      ? "text-emerald-400"
                      : "text-gray-300 hover:text-emerald-400"
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-emerald-400"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden pb-4">
              {["home", "about", "projects", "skills", "contact"].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`block w-full text-left py-2 capitalize ${
                    activeSection === section ? "text-emerald-400" : "text-gray-300"
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 inline-block">
            <div className="relative">
              <div className="absolute inset-0 bg-emerald-500/20 blur-3xl rounded-full"></div>
              <div className="relative w-32 h-32 mx-auto border-4 border-emerald-400 rounded-lg rotate-45 flex items-center justify-center">
                <div className="w-24 h-24 border-2 border-cyan-400 rounded-lg -rotate-45 flex items-center justify-center">
                  <span className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                    IC
                  </span>
                </div>
              </div>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Electronics & VLSI
            </span>
          </h1>
          <h2 className="text-2xl md:text-3xl text-gray-300 mb-8">
            Digital Design Engineer
          </h2>
          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
            Crafting innovative digital circuits and VLSI systems with precision and expertise
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => scrollToSection("projects")}
              className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-emerald-500/50 transition-all"
            >
              View Projects
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="px-8 py-3 border-2 border-emerald-400 rounded-lg font-semibold hover:bg-emerald-400/10 transition-all"
            >
              Get in Touch
            </button>
          </div>

          {/* Animated Circuit Lines */}
          <div className="mt-16 flex justify-center space-x-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col items-center space-y-2">
                <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
                <div className="w-0.5 h-16 bg-gradient-to-b from-emerald-400 to-transparent"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-900/50 backdrop-blur-sm border border-emerald-500/20 rounded-lg p-8">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-lg mb-4 flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-emerald-400">VLSI Design</h3>
              <p className="text-gray-400">
                Specialized in digital circuit design, RTL coding with Verilog and SystemVerilog, 
                and implementing complex sequential circuits including counters, flip-flops, and state machines.
              </p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm border border-emerald-500/20 rounded-lg p-8">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg mb-4 flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-cyan-400">Digital Systems</h3>
              <p className="text-gray-400">
                Expertise in designing and verifying digital systems using hardware description languages, 
                with a focus on synchronous design, timing analysis, and testbench development using OOP concepts.
              </p>
            </div>
          </div>

          <div className="mt-8 bg-slate-900/50 backdrop-blur-sm border border-emerald-500/20 rounded-lg p-8">
            <p className="text-gray-300 text-lg leading-relaxed">
              Passionate about creating efficient and reliable digital circuits, I specialize in VLSI design 
              and verification. My work focuses on implementing complex digital systems with emphasis on 
              Gray code counters, sequential logic, and advanced verification methodologies. I leverage 
              industry-standard tools and methodologies to deliver high-quality designs that meet stringent 
              performance and reliability requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Project 1 - Gray Code Counter */}
            <div className="bg-slate-900/50 backdrop-blur-sm border border-emerald-500/20 rounded-lg overflow-hidden hover:border-emerald-400/50 transition-all group">
              <div className="h-48 bg-gradient-to-br from-emerald-900/50 to-cyan-900/50 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                  <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                    <text x="50%" y="50%" textAnchor="middle" dy=".3em" className="text-6xl font-mono fill-emerald-400">
                      000→001
                    </text>
                  </svg>
                </div>
                <div className="relative z-10 text-center">
                  <div className="text-5xl font-bold text-emerald-400 mb-2">3-BIT</div>
                  <div className="text-xl text-cyan-400">Gray Code Counter</div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-emerald-400">3-Bit Gray Code Counter</h3>
                <p className="text-gray-400 mb-4">
                  Designed and implemented a 3-bit Gray code counter using D flip-flops with synchronous reset. 
                  Features OOP-based testbench for comprehensive verification.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-sm">Verilog</span>
                  <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-sm">SystemVerilog</span>
                  <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm">D Flip-Flops</span>
                </div>
                <div className="flex space-x-4">
                  <a href="#" className="text-emerald-400 hover:text-emerald-300 transition-colors">
                    View Details →
                  </a>
                </div>
              </div>
            </div>

            {/* Project 2 - Placeholder */}
            <div className="bg-slate-900/50 backdrop-blur-sm border border-emerald-500/20 rounded-lg overflow-hidden hover:border-emerald-400/50 transition-all group">
              <div className="h-48 bg-gradient-to-br from-purple-900/50 to-pink-900/50 flex items-center justify-center relative overflow-hidden">
                <div className="relative z-10 text-center">
                  <div className="text-5xl font-bold text-purple-400 mb-2">FSM</div>
                  <div className="text-xl text-pink-400">Finite State Machine</div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-purple-400">Finite State Machine Design</h3>
                <p className="text-gray-400 mb-4">
                  Advanced FSM implementation with Mealy and Moore architectures. Includes state encoding 
                  optimization and comprehensive timing analysis.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-sm">Verilog</span>
                  <span className="px-3 py-1 bg-pink-500/20 text-pink-400 rounded-full text-sm">FSM</span>
                  <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm">Timing</span>
                </div>
                <div className="flex space-x-4">
                  <a href="#" className="text-purple-400 hover:text-purple-300 transition-colors">
                    View Details →
                  </a>
                </div>
              </div>
            </div>

            {/* Project 3 - Placeholder */}
            <div className="bg-slate-900/50 backdrop-blur-sm border border-emerald-500/20 rounded-lg overflow-hidden hover:border-emerald-400/50 transition-all group">
              <div className="h-48 bg-gradient-to-br from-orange-900/50 to-red-900/50 flex items-center justify-center relative overflow-hidden">
                <div className="relative z-10 text-center">
                  <div className="text-5xl font-bold text-orange-400 mb-2">ALU</div>
                  <div className="text-xl text-red-400">Arithmetic Logic Unit</div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-orange-400">32-bit ALU Design</h3>
                <p className="text-gray-400 mb-4">
                  Fully functional 32-bit ALU supporting arithmetic and logical operations. 
                  Optimized for area and performance with comprehensive test coverage.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-orange-500/20 text-orange-400 rounded-full text-sm">Verilog</span>
                  <span className="px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-sm">ALU</span>
                  <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-sm">Optimization</span>
                </div>
                <div className="flex space-x-4">
                  <a href="#" className="text-orange-400 hover:text-orange-300 transition-colors">
                    View Details →
                  </a>
                </div>
              </div>
            </div>

            {/* Project 4 - Placeholder */}
            <div className="bg-slate-900/50 backdrop-blur-sm border border-emerald-500/20 rounded-lg overflow-hidden hover:border-emerald-400/50 transition-all group">
              <div className="h-48 bg-gradient-to-br from-blue-900/50 to-indigo-900/50 flex items-center justify-center relative overflow-hidden">
                <div className="relative z-10 text-center">
                  <div className="text-5xl font-bold text-blue-400 mb-2">FIFO</div>
                  <div className="text-xl text-indigo-400">Memory Buffer</div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-blue-400">Synchronous FIFO Buffer</h3>
                <p className="text-gray-400 mb-4">
                  Parameterized FIFO design with configurable depth and width. Features full/empty flags 
                  and efficient memory utilization.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm">Verilog</span>
                  <span className="px-3 py-1 bg-indigo-500/20 text-indigo-400 rounded-full text-sm">Memory</span>
                  <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-sm">FIFO</span>
                </div>
                <div className="flex space-x-4">
                  <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">
                    View Details →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Technical Skills
            </span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* HDL Skills */}
            <div className="bg-slate-900/50 backdrop-blur-sm border border-emerald-500/20 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-6 text-emerald-400">Hardware Description Languages</h3>
              <div className="space-y-4">
                {[
                  { name: "Verilog", level: 90 },
                  { name: "SystemVerilog", level: 85 },
                  { name: "VHDL", level: 75 },
                ].map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-300">{skill.name}</span>
                      <span className="text-emerald-400">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div className="bg-slate-900/50 backdrop-blur-sm border border-emerald-500/20 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-6 text-cyan-400">Design & Verification Tools</h3>
              <div className="space-y-4">
                {[
                  { name: "Vivado", level: 88 },
                  { name: "ModelSim", level: 82 },
                  { name: "Quartus", level: 78 },
                ].map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-300">{skill.name}</span>
                      <span className="text-cyan-400">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Concepts */}
            <div className="bg-slate-900/50 backdrop-blur-sm border border-emerald-500/20 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-6 text-blue-400">Core Concepts</h3>
              <div className="space-y-4">
                {[
                  { name: "Digital Design", level: 92 },
                  { name: "RTL Coding", level: 88 },
                  { name: "Verification", level: 85 },
                ].map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-300">{skill.name}</span>
                      <span className="text-blue-400">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Additional Skills */}
          <div className="mt-12 bg-slate-900/50 backdrop-blur-sm border border-emerald-500/20 rounded-lg p-8">
            <h3 className="text-2xl font-bold mb-6 text-center text-emerald-400">Additional Expertise</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                "Sequential Logic",
                "Combinational Logic",
                "State Machines",
                "Timing Analysis",
                "Clock Domain Crossing",
                "Memory Design",
                "Testbench Development",
                "OOP Verification",
                "Gray Code",
                "Synchronous Design",
                "RTL Synthesis",
                "FPGA Implementation",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 rounded-lg text-gray-300 hover:border-emerald-400 transition-all"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-4xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Get In Touch
            </span>
          </h2>

          <div className="bg-slate-900/50 backdrop-blur-sm border border-emerald-500/20 rounded-lg p-8 md:p-12">
            <p className="text-gray-300 text-lg text-center mb-12">
              Interested in collaborating on VLSI projects or discussing digital design opportunities? 
              Feel free to reach out through any of the channels below.
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Email */}
              <a
                href="mailto:your.email@example.com"
                className="flex flex-col items-center p-6 bg-slate-800/50 rounded-lg border border-emerald-500/20 hover:border-emerald-400 transition-all group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-lg mb-4 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2 text-emerald-400">Email</h3>
                <p className="text-gray-400 text-center text-sm">your.email@example.com</p>
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center p-6 bg-slate-800/50 rounded-lg border border-emerald-500/20 hover:border-emerald-400 transition-all group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg mb-4 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2 text-cyan-400">GitHub</h3>
                <p className="text-gray-400 text-center text-sm">@yourusername</p>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com/in/yourprofile"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center p-6 bg-slate-800/50 rounded-lg border border-emerald-500/20 hover:border-emerald-400 transition-all group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg mb-4 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2 text-blue-400">LinkedIn</h3>
                <p className="text-gray-400 text-center text-sm">@yourprofile</p>
              </a>
            </div>

            <div className="mt-12 text-center">
              <p className="text-gray-400 mb-4">Or send me a message directly:</p>
              <a
                href="mailto:your.email@example.com"
                className="inline-block px-8 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-emerald-500/50 transition-all"
              >
                Send Email
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-emerald-500/20 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2025 VLSI Portfolio. Designed with passion for electronics and digital design.
          </p>
          <div className="mt-4 flex justify-center space-x-2">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse delay-100"></div>
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-200"></div>
          </div>
        </div>
      </footer>
    </div>
  );
}
