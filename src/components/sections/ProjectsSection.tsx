import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, Github } from 'lucide-react';
import AnimatedText from '../common/AnimatedText';

// Project data fetched from https://github.com/ASWINKUMAR-AE?tab=repositories
const projects = [
  {
    id: 1,
    title: 'Aavin Smart Cattle Passport',
    category: 'App Development',
    description: 'Full-stack dairy management ecosystem for the Aavin milk collection network in Madurai District, featuring digital cattle identification, milk safety analysis, and farmer payments.',
    image: './image/aavin-card.svg',
    technologies: ['TypeScript', 'React', 'Node.js', 'IoT', 'Tailwind CSS'],
    githubLink: 'https://github.com/ASWINKUMAR-AE/AAVIN_SMART_CATTLE_PASSPORT',
  },
  {
    id: 2,
    title: 'Voice Invoice — AI Billing',
    category: 'AI & Machine Learning',
    description: 'An intelligent, real-time voice-driven invoice generator that converts spoken words into structured digital invoices seamlessly using speech recognition.',
    image: 'https://images.unsplash.com/photo-1589254065878-42c9da997008?q=80&w=1000&auto=format&fit=crop',
    technologies: ['React', 'TypeScript', 'AssemblyAI', 'Express', 'Tailwind CSS'],
    githubLink: 'https://github.com/ASWINKUMAR-AE/voice-invoice',
  },
  {
    id: 3,
    title: 'Tamil OCR REST API',
    category: 'AI & Machine Learning',
    description: 'High-accuracy Optical Character Recognition (OCR) model and FastAPI testing web application for digitizing printed and handwritten Tamil documents.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop',
    technologies: ['Python', 'FastAPI', 'OCR', 'OpenCV', 'REST API'],
    githubLink: 'https://github.com/ASWINKUMAR-AE/ocr_Tamil',
  },
  {
    id: 4,
    title: 'AI Desktop Assistant (ai_os)',
    category: 'AI & Machine Learning',
    description: 'A full-featured AI-powered desktop operating system assistant built with Electron.js featuring modern UI/UX, voice control, task automation, and intelligent chat.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop',
    technologies: ['Electron.js', 'JavaScript', 'Node.js', 'AI', 'Tailwind CSS'],
    githubLink: 'https://github.com/ASWINKUMAR-AE/ai_os',
  },
  {
    id: 5,
    title: 'AI Crop Recommendation System',
    category: 'AI & Machine Learning',
    description: 'End-to-end intelligent agricultural decision support platform analyzing soil and climate metrics to recommend optimal crops with automated report generation.',
    image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=1000&auto=format&fit=crop',
    technologies: ['Vue.js', 'Python', 'Machine Learning', 'Flask', 'Data Science'],
    githubLink: 'https://github.com/ASWINKUMAR-AE/AI_Farmer_Crop_Recommendation_System_',
  },
  {
    id: 6,
    title: 'AI Resume Analyzer & Job Matcher',
    category: 'AI & Machine Learning',
    description: 'Enterprise-grade full-stack recruitment platform with an explainable NLP matching engine that parses resumes, extracts candidate skills, and pairs them with ideal jobs.',
    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=1000&auto=format&fit=crop',
    technologies: ['Vue 3', 'Python', 'Flask', 'NLP', 'MySQL'],
    githubLink: 'https://github.com/ASWINKUMAR-AE/AI-Resume-Analyzer-Job-Matcher',
  },
  {
    id: 7,
    title: 'Karuppu Tours & Travels',
    category: 'Web Development',
    description: 'Online travel booking and tourism platform showcasing destinations, adventure safari expeditions, cultural experiences, and custom tour packages.',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1000&auto=format&fit=crop',
    technologies: ['TypeScript', 'React', 'Tailwind CSS', 'Vite'],
    githubLink: 'https://github.com/ASWINKUMAR-AE/Karuppu-Tours-Travels-',
  },
  {
    id: 8,
    title: 'AE Editor',
    category: 'Web Development',
    description: 'A web-based online code editor with real-time preview, syntax highlighting, image conversion utilities, and code refactoring.',
    image: './image/p1.png',
    technologies: ['Vue', 'AOS Animation', 'Bootstrap', 'JavaScript'],
    liveLink: 'https://ae-editor1.vercel.app',
    githubLink: 'https://github.com/ASWINKUMAR-AE/AE-editor1',
  },
  {
    id: 9,
    title: 'ZET HUB Official Platform',
    category: 'Web Development',
    description: 'Official ZET HUB platform and profile ecosystem where users can build developer profiles, collaborate on client projects, and track tech events.',
    image: './image/p5.png',
    technologies: ['Vue', 'AOS', 'Bootstrap', 'PHP', 'MySQL'],
    liveLink: 'https://zethub.in/',
    githubLink: 'https://github.com/ASWINKUMAR-AE/zethub',
  },
  {
    id: 10,
    title: 'Zenith Engineering Solutions',
    category: 'Web Development',
    description: 'Corporate web application and profile platform for Zenith Engineering Solutions, showcasing 3D architectural models and engineering services.',
    image: './image/p3.png',
    technologies: ['React', 'TypeScript', 'Bootstrap', 'Node.js'],
    liveLink: 'https://zenithenggsolutions.com/',
    githubLink: 'https://github.com/ASWINKUMAR-AE/ZES',
  },
  {
    id: 11,
    title: 'ZETHUB CRM & Milestone System',
    category: 'App Development',
    description: 'Cross-platform Client Relationship Management (CRM) and milestone tracking system tailored for digital agencies, freelance squads, and client portals.',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1000&auto=format&fit=crop',
    technologies: ['TypeScript', 'React Native', 'React', 'Node.js', 'Tailwind'],
    githubLink: 'https://github.com/ASWINKUMAR-AE/zethub_crm',
  },
  {
    id: 12,
    title: 'HOSIT — AI Healthcare Platform',
    category: 'App Development',
    description: 'Personalized preventive healthcare system leveraging AI rule-based diagnostic logic to provide patient health risk predictions and medical recommendations.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1000&auto=format&fit=crop',
    technologies: ['React Native', 'Expo', 'Python', 'Flask', 'AI'],
    githubLink: 'https://github.com/ASWINKUMAR-AE/hosit_ai',
  },
  {
    id: 13,
    title: 'Browser Linux Studio',
    category: 'Web Development',
    description: 'Cloud-based in-browser Linux terminal and interactive development environment supporting command execution and code management.',
    image: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?q=80&w=1000&auto=format&fit=crop',
    technologies: ['TypeScript', 'React', 'Tailwind CSS', 'Vite'],
    githubLink: 'https://github.com/ASWINKUMAR-AE/browser-linux-studio',
  },
  {
    id: 14,
    title: 'Yellow Tree Academy Portal',
    category: 'Web Development',
    description: 'The official website for Yellow Tree Academy developed and maintained by Zethub, showcasing academic programs, student achievements, and admissions.',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1000&auto=format&fit=crop',
    technologies: ['React', 'JavaScript', 'Bootstrap', 'CSS'],
    githubLink: 'https://github.com/ASWINKUMAR-AE/YTA-ZETHUB',
  },
  {
    id: 15,
    title: 'VulnScan — Security Scanner',
    category: 'App Development',
    description: 'Automated cybersecurity vulnerability scanner and security assessment tool for identifying open attack vectors and server weaknesses.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1000&auto=format&fit=crop',
    technologies: ['Python', 'Cybersecurity', 'CLI', 'Network Security'],
    githubLink: 'https://github.com/ASWINKUMAR-AE/VulnScan',
  },
  {
    id: 16,
    title: 'Bio-Data Digital Portfolio',
    category: 'Web Development',
    description: 'Interactive modern bio-data and personal profile application with responsive layout, dynamic skill sections, and instant contact.',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1000&auto=format&fit=crop',
    technologies: ['Vue.js', 'Tailwind CSS', 'Vercel'],
    liveLink: 'https://bio-data-liart.vercel.app',
    githubLink: 'https://github.com/ASWINKUMAR-AE/bio-data',
  },
  {
    id: 17,
    title: 'Elite Hotel',
    category: 'Web Development',
    description: 'Online hotel reservation portal allowing guests to browse luxury suites, check dates, and manage room bookings seamlessly.',
    image: './image/p4.png',
    technologies: ['Vue', 'AOS', 'Bootstrap', 'PHP', 'MySQL'],
    liveLink: 'https://zenithenggsolutions.com/',
  },
  {
    id: 18,
    title: 'Visiting card for ZETHUB',
    category: 'Canva Design',
    description: 'Design and creation of a unique visiting card for ZETHUB, showcasing the brand\'s identity and values.',
    image: './image/c1.png',
    technologies: ['Canva', 'Illustrator', 'Photoshop'],
  },
  {
    id: 19,
    title: 'Brand Identity Visiting Card',
    category: 'Canva Design',
    description: 'Clean minimalist business card identity design crafted for high-impact personal branding and executive networking.',
    image: './image/c2.png',
    technologies: ['Canva', 'Photoshop'],
    liveLink: '#',
  },
];

// Filter categories
const categories = [
  'All',
  'Web Development',
  'AI & Machine Learning',
  'App Development',
  'Canva Design',
];

const ProjectsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  // Filter projects based on active category
  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(project => project.category === activeCategory);

  return (
    <section id="projects" className="py-24 bg-background relative overflow-hidden">
      {/* Subtle animated grayscale background */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 0.03 } : { opacity: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center filter grayscale -z-10"
      />
      
      <div ref={ref} className="section-container">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className="text-secondary uppercase tracking-widest text-sm mb-2"
          >
            My Portfolio
          </motion.p>
          <AnimatedText
            text="Featured Projects"
            el="h2"
            className="heading-lg text-gradient"
            once
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-secondary max-w-2xl mx-auto"
          >
            Explore my latest projects showcasing my expertise in web development and design.
          </motion.p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category, index) => (
            <motion.button
              key={category}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors interactive ${
                activeCategory === category
                  ? 'bg-primary text-background'
                  : 'bg-accent text-secondary hover:text-primary'
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </motion.button>
          ))}
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              className="glass rounded-xl overflow-hidden group"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <div className="flex gap-3">
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-primary rounded-full text-background hover:bg-primary-hover transition-colors interactive"
                        aria-label="View live project"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-accent rounded-full text-primary hover:bg-accent-hover transition-colors interactive"
                        aria-label="View code on GitHub"
                      >
                        <Github size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
              <div className="p-6">
                <span className="text-xs text-secondary uppercase tracking-wider">{project.category}</span>
                <h3 className="text-xl font-bold mt-1 mb-2">{project.title}</h3>
                <p className="text-secondary text-sm mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="px-2 py-1 bg-accent text-xs rounded-md">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;