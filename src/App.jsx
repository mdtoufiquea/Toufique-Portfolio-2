import { useEffect, useState } from 'react'
import { Routes, Route, Link } from 'react-router'
import { motion, useScroll, useSpring } from 'framer-motion'
import { me, nav, skills, training, projects, education } from './data'
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaArrowUp,
  FaExternalLinkAlt,
  FaBars,
  FaTimes,
  FaFileAlt,
  FaCode,
  FaDatabase,
  FaLock,
  FaCss3Alt,
} from 'react-icons/fa'

import {
  SiHtml5,
  SiJavascript,
  SiReact,
  SiReactrouter,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPython,
  SiDjango,
  SiSqlite,
  SiPostgresql,
  SiGit,
  SiGithub,
  SiPostman,
  SiDocker,
  SiVercel,
  SiNetlify,
} from 'react-icons/si'


const id = (s) => s.toLowerCase()
const Logo = () => <a href="#home" aria-label="Home" className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-bg2 font-mono text-sm font-medium text-cyan">TA</a>

function Reveal({ children, delay = 0, className = '' }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.5, delay }}>{children}</motion.div>
}
function Heading({ n, title, sub }) {
  return <Reveal className="mb-12"><p className="font-mono text-sm text-cyan">0{n} / {title}</p>
    <h2 className="mt-2 font-display text-3xl font-bold sm:text-5xl">{sub}</h2></Reveal>
}
const Section = ({ name, children }) => <section id={id(name)} className="mx-auto max-w-6xl px-5 py-24">{children}</section>

function Navbar() {
  const [open, setOpen] = useState(false), [active, setActive] = useState('home')
  const { scrollYProgress } = useScroll(), w = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-40% 0px -55% 0px' })
    nav.forEach((n) => { const el = document.getElementById(id(n)); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/80 backdrop-blur">
      <motion.div style={{ scaleX: w }} className="absolute inset-x-0 top-0 h-0.5 origin-left bg-gradient-to-r from-cyan to-violet" />
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo />
        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => <li key={n}><a href={`#${id(n)}`} aria-current={active === id(n) ? 'true' : undefined}
            className={`rounded-md px-3 py-2 text-sm transition ${active === id(n) ? 'text-cyan' : 'text-mute hover:text-ink'}`}>{n}</a></li>)}
          <li><a href={me.resume} target="_blank" rel="noreferrer" className="ml-2 rounded-md border border-cyan px-4 py-2 text-sm text-cyan transition hover:bg-cyan hover:text-bg">Resume</a></li>
        </ul>
        <button className="p-2 lg:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <FaTimes /> : <FaBars />}</button>
      </nav>
      {open && <ul className="border-t border-line bg-bg px-5 pb-4 lg:hidden">
        {[...nav].map((n) => <li key={n}><a onClick={() => setOpen(false)} href={`#${id(n)}`} className="block py-3 text-mute">{n}</a></li>)}
        <li><a href={me.resume} target="_blank" rel="noreferrer" className="block py-3 text-cyan">Resume</a></li></ul>}
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-5 pb-16 pt-28 lg:grid-cols-[1.4fr_1fr]">
      <div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-mono text-sm text-cyan">{me.title} · {me.stack}</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="mt-4 font-display text-3xl font-bold leading-[1.05] sm:text-5xl">Building modern digital experiences through <span className="bg-gradient-to-r from-cyan to-violet bg-clip-text text-transparent">full-stack engineering.</span></motion.h1>
        <p className="mt-6 max-w-xl text-l text-mute">I'm {me.name}, a Full-Stack Developer passionate about building responsive, scalable, and user-focused web applications using the MERN Stack and Python Django.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="rounded-md bg-cyan px-6 py-3 font-medium text-bg transition hover:-translate-y-0.5">View Projects</a>
          <a href="#contact" className="rounded-md border border-line px-6 py-3 transition hover:border-violet hover:-translate-y-0.5">Contact Me</a>
          <a href={me.resume} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-md px-4 py-3 text-mute hover:text-ink"><FaFileAlt /> Resume</a>
        </div>
        <div className="mt-8 flex gap-5 text-2xl text-mute">
          <a href={me.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-cyan"><FaGithub /></a>
          <a href={me.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-cyan"><FaLinkedin /></a>
        </div>
      </div>
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="relative mx-auto w-full max-w-sm">
        <div className="absolute -inset-3 translate-x-3 translate-y-3 rounded-2xl border border-violet/60" aria-hidden />
        <img src={me.photo} alt="Portrait of Md Toufique Alam" fetchPriority="high" className="relative aspect-[4/5] w-full rounded-2xl border border-line object-cover" />
        <span className="absolute -bottom-4 -left-4 rounded-md border border-line bg-bg2 px-3 py-2 font-mono text-xs text-cyan">{me.location}</span>
      </motion.div>
    </section>
  )
}

const About = () => (
  <Section name="About"><Heading n={1} title="About" sub="Practical web apps, end to end." />
    <div className="grid gap-8 md:grid-cols-2">
      <Reveal><p className="text-lg leading-relaxed text-mute">I'm a Full-Stack Developer focused on the MERN Stack and Python Django. I enjoy working across the whole application: building responsive interfaces, designing REST APIs, and managing databases.</p></Reveal>
      <Reveal delay={0.1}><p className="text-lg leading-relaxed text-mute">I build practical web applications with authentication, data models and clean, maintainable code, and I keep learning to sharpen both my frontend and backend skills.</p></Reveal>
    </div></Section>
)



const Statistics = () => {
  const totalProjects = projects.length

  const totalTechnologies = new Set(
    Object.values(skills).flat()
  ).size

  const totalTraining = training.length

  return (
    <section className="mx-auto max-w-6xl px-5 pb-20">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

        {[
          {
            number: '20+',
            label: 'Projects Completed',
            icon: '01',
          },
          {
            number: '35+',
            label: 'Technologies & Tools',
            icon: '02',
          },
          {
            number: `${totalTraining}+`,
            label: 'Training & Attachment',
            icon: '03',
          },
          {
            number: education.year,
            label: 'Expected Graduation',
            icon: '04',
          },
        ].map((item) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="rounded-xl border border-line bg-bg2/70 p-5 transition duration-300 hover:border-cyan/60 sm:p-7"
          >
            <p className="font-mono text-xs text-violet">
              / {item.icon}
            </p>

            <h3 className="mt-4 font-display text-3xl font-bold text-cyan sm:text-4xl">
              {item.number}
            </h3>

            <p className="mt-2 text-sm text-mute">
              {item.label}
            </p>
          </motion.div>
        ))}

      </div>
    </section>
  )
}



const skillIcons = {
  'HTML5': SiHtml5,
  'HTML': SiHtml5,
  'CSS3': FaCss3Alt,
  'CSS': FaCss3Alt,
  'JavaScript': SiJavascript,
  'JavaScript (ES6+)': SiJavascript,
  'React': SiReact,
  'React.js': SiReact,
  'React Router': SiReactrouter,
  'Tailwind CSS': SiTailwindcss,
  'Node.js': SiNodedotjs,
  'Node.js (Express)': SiNodedotjs,
  'Express.js': SiExpress,
  'Express': SiExpress,
  'MongoDB': SiMongodb,
  'Mongoose': FaDatabase,
  'Python': SiPython,
  'Django': SiDjango,
  'SQLite': SiSqlite,
  'PostgreSQL': SiPostgresql,
  'Git': SiGit,
  'GitHub': SiGithub,
  'Postman': SiPostman,
  'Docker': SiDocker,
  'Vercel': SiVercel,
  'Netlify': SiNetlify,
  'JWT': FaLock,
}

const Skills = () => (
  <Section name="Skills">
    <Heading n={2} title="Skills" sub="Tools I work with." />

    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {Object.entries(skills).map(([cat, list], i) => (
        <Reveal key={cat} delay={i * 0.05}>
          <div className="h-full rounded-xl border border-line bg-bg2/70 p-6 transition duration-300 hover:border-cyan/60 hover:-translate-y-1">

            <h3 className="font-display text-lg font-bold">
              {cat}
            </h3>

            <ul className="mt-4 flex flex-wrap gap-2">
              {list.map((s) => {
                const Icon = skillIcons[s] || FaCode

                return (
                  <li
                    key={s}
                    className="flex items-center gap-2 rounded-md border border-line bg-bg px-3 py-2 font-mono text-xs text-mute transition duration-300 hover:border-cyan hover:text-ink"
                  >
                    <Icon className="text-base text-cyan" />
                    <span>{s}</span>
                  </li>
                )
              })}
            </ul>

          </div>
        </Reveal>
      ))}
    </div>
  </Section>
)

const Training = () => (
  <Section name="Training"><Heading n={3} title="Training" sub="Training & industrial attachment." />
    <ol className="relative space-y-6 border-l border-line pl-8">
      {training.map((t, i) => (
        <Reveal key={t.org} delay={i * 0.1}><li className="relative rounded-xl border border-line bg-bg2/70 p-6">
          <span className="absolute -left-[41px] top-8 h-4 w-4 rounded-full border-2 border-cyan bg-bg" aria-hidden />
          <p className="font-mono text-xs text-violet">{t.program}</p>
          <h3 className="mt-1 font-display text-2xl font-bold">{t.org}</h3>
          <p className="mt-2 text-mute">Specialization: <span className="text-ink">{t.focus}</span></p>
        </li></Reveal>))}
    </ol></Section>
)


function Projects() {
  return (
    <Section name="Projects">
      <Heading
        n={4}
        title="Projects"
        sub="Featured work."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal
            key={p.name}
            delay={i * 0.08}
            className="h-full"
          >
            <motion.article
              whileHover={{ y: -6 }}
              className="flex h-full min-h-[22rem] flex-col rounded-xl border border-line bg-bg2/70 p-6 transition hover:border-cyan/60"
            >
              <p className="font-mono text-xs text-cyan">
                PROJECT 0{i + 1}
              </p>

              <h3 className="mt-2 font-display text-2xl font-bold">
                {p.name}
              </h3>

              <p className="mt-3 flex-1 text-mute">
                {p.summary}
              </p>

              {p.tech.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded border border-line px-2 py-1 font-mono text-xs text-mute"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-6 flex gap-4 text-sm">
                {p.repo && (
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-ink hover:text-cyan"
                  >
                    <FaGithub /> Code
                  </a>
                )}

                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-ink hover:text-cyan"
                  >
                    <FaExternalLinkAlt /> Live site
                  </a>
                )}
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>

      {/* View More Projects Button */}
      <div className="mt-12 flex justify-center">
        <a
          href="https://github.com/mdtoufiquea"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-3 rounded-lg border border-cyan px-7 py-3 font-medium text-cyan transition duration-300 hover:bg-cyan hover:text-bg hover:-translate-y-1"
        >
          <FaGithub className="text-lg" />
          View More Projects
          <FaExternalLinkAlt className="text-xs" />
        </a>
      </div>
    </Section>
  )
}



const Education = () => (
  <Section name="Education">
    <Heading
      n={5}
      title="Education"
      sub="Academic background."
    />

    <div className="grid gap-5 md:grid-cols-2">

      {/* Diploma Education */}
      <Reveal>
        <div className="h-full rounded-xl border border-line bg-bg2/70 p-8 transition duration-300 hover:border-cyan/60">
          <p className="font-mono text-xs text-violet">
            DIPLOMA IN ENGINEERING
          </p>

          <h3 className="mt-3 font-display text-2xl font-bold">
            {education.degree}
          </h3>

          <p className="mt-3 text-mute">
            {education.school}
          </p>

          <p className="mt-5 text-sm">
            <span className="text-cyan">
              {education.status}
            </span>
            {' '}· Expected Passing Year {education.year}
          </p>
        </div>
      </Reveal>

      {/* SSC Education */}
      <Reveal delay={0.1}>
        <div className="h-full rounded-xl border border-line bg-bg2/70 p-8 transition duration-300 hover:border-violet/60">
          <p className="font-mono text-xs text-violet">
            SECONDARY SCHOOL CERTIFICATE (SSC)
          </p>

          <h3 className="mt-3 font-display text-2xl font-bold">
            Science
          </h3>

          <p className="mt-3 text-mute">
            Baritalyhat High School
          </p>

          <div className="mt-5 space-y-2 text-sm text-mute">
            <p>
              Board: <span className="text-ink">Rajshahi</span>
            </p>

            <p>
              Group: <span className="text-ink">Science</span>
            </p>

            <p>
              GPA: <span className="text-cyan">4.94</span>
            </p>

            <p>
              Passing Year: <span className="text-ink">2022</span>
            </p>
          </div>
        </div>
      </Reveal>

    </div>
  </Section>
)



function Contact() {
  const [f, setF] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [err, setErr] = useState({});

  const submit = (e) => {
    e.preventDefault();

    const x = {};

    if (f.name.trim().length < 2) {
      x.name = 'Please enter your name.';
    }

    if (!/^\S+@\S+\.\S+$/.test(f.email)) {
      x.email = 'Enter a valid email.';
    }

    if (f.message.trim().length < 10) {
      x.message = 'Message should be at least 10 characters.';
    }

    setErr(x);

    if (Object.keys(x).length > 0) return;

    const body = `${f.message}\n\nFrom: ${f.name} (${f.email})`;

    const gmailURL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      me.email
    )}&su=${encodeURIComponent(
      'Portfolio inquiry from ' + f.name
    )}&body=${encodeURIComponent(body)}`;

    window.open(gmailURL, '_blank', 'noopener,noreferrer');
  };

  const field =
    'mt-1 w-full rounded-md border border-line bg-bg2 px-4 py-3 text-ink focus:border-cyan focus:outline-none';

  const info = [
    [FaEnvelope, me.email, `mailto:${me.email}`],
    [FaPhone, me.phone, `tel:${me.phone}`],
    [FaMapMarkerAlt, me.location],
    [FaGithub, 'mdtoufiquea', me.github],
    [FaLinkedin, 'LinkedIn', me.linkedin]
  ];

  return (
    <Section name="Contact">
      <Heading n={6} title="Contact" sub="Let's build something together." />

      <div className="grid gap-10 md:grid-cols-2">
        <ul className="space-y-4">
          {info.map(([I, t, h]) => (
            <li key={t} className="flex items-center gap-4">
              <I className="text-cyan" />
              {h ? (
                <a
                  href={h}
                  target={h.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="text-mute hover:text-ink"
                >
                  {t}
                </a>
              ) : (
                <span className="text-mute">{t}</span>
              )}
            </li>
          ))}
        </ul>

        <form onSubmit={submit} noValidate className="space-y-4">
          <div>
            <label htmlFor="name" className="text-sm text-mute">Name</label>
            <input
              id="name"
              type="text"
              placeholder="Your name"
              autoComplete="name"
              className={field}
              value={f.name}
              onChange={(e) => {
                setF({ ...f, name: e.target.value });
                setErr({ ...err, name: '' });
              }}
            />
            {err.name && <p className="text-sm text-red-400">{err.name}</p>}
          </div>

          <div>
            <label htmlFor="email" className="text-sm text-mute">Email</label>
            <input
              id="email"
              type="email"
              placeholder="Your email"
              autoComplete="email"
              className={field}
              value={f.email}
              onChange={(e) => {
                setF({ ...f, email: e.target.value });
                setErr({ ...err, email: '' });
              }}
            />
            {err.email && <p className="text-sm text-red-400">{err.email}</p>}
          </div>

          <div>
            <label htmlFor="message" className="text-sm text-mute">Message</label>
            <textarea
              id="message"
              rows={6}
              placeholder="Write your message..."
              className={`${field} resize-y`}
              value={f.message}
              onChange={(e) => {
                setF({ ...f, message: e.target.value });
                setErr({ ...err, message: '' });
              }}
            />
            {err.message && <p className="text-sm text-red-400">{err.message}</p>}
          </div>

          <button
            type="submit"
            className="rounded-md bg-cyan px-6 py-3 font-medium text-bg transition hover:-translate-y-0.5"
          >
            Send via email app
          </button>

          <p className="text-xs text-mute">
            This opens your email app with the message prefilled.
          </p>
        </form>
      </div>
    </Section>
  );
}




const Footer = () => (
  <footer className="border-t border-line py-10"><div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 sm:flex-row">
    <div className="flex items-center gap-3"><Logo /><div><p className="font-display font-bold">{me.name}</p><p className="text-sm text-mute">{me.title}</p></div></div>
    <ul className="flex flex-wrap justify-center gap-4 text-sm text-mute">{nav.map((n) => <li key={n}><a href={`#${id(n)}`} className="hover:text-ink">{n}</a></li>)}</ul>
    <div className="flex items-center gap-4 text-xl text-mute">
      <a href={me.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
      <a href={me.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
      <a href="#home" aria-label="Back to top" className="rounded-md border border-line p-2 hover:border-cyan"><FaArrowUp /></a></div>
  </div><p className="mt-8 text-center text-xs text-mute">© {new Date().getFullYear()} {me.name}. All rights reserved.</p></footer>
)


const Home = () => (
  <>
    <Navbar />
    <main>
      <Hero />
      <About />
      <Statistics />
      <Skills />
      <Training />
      <Projects />
      <Education />
      <Contact />
    </main>
    <Footer />
  </>
)

const NotFound = () => <div className="grid min-h-screen place-items-center text-center"><div><h1 className="font-display text-5xl">404</h1><Link to="/" className="mt-4 inline-block text-cyan">Back home</Link></div></div>

export default function App() { return <Routes><Route path="/" element={<Home />} /><Route path="*" element={<NotFound />} /></Routes> }
