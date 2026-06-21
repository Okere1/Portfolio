import { useState, useEffect, useRef, useCallback } from "react";
import {
  Cpu,
  Cloud,
  Code2,
  Smartphone,
  BarChart3,
  Wifi,
  Briefcase,
  Mail,
  Phone,
  ChevronRight,
  Menu,
  X,
  Sun,
  Moon,
  Award,
  Server,
  Database,
  Layers,
  GitBranch,
  Terminal,
  Radio,
  ShieldCheck,
  Gauge,
  Workflow,
  Users,
  GraduationCap,
  CircuitBoard,
  BatteryCharging,
  Network,
  Sparkles,
} from "lucide-react";

/* ----------------------------------------------------------------------
   DATA
---------------------------------------------------------------------- */

const NAV = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "embedded", label: "Embedded" },
  { id: "ecosystem", label: "Ecosystem" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

const STATS = [
  { value: "6+", label: "Years Engineering" },
  { value: "7", label: "Layers Mastered\u2014HW\u2192Cloud" },
  { value: "12+", label: "Production Systems Shipped" },
  { value: "2nd", label: "Runner-Up, Interswitch Technovation" },
];

const SKILL_GROUPS = [
  {
    title: "Embedded & IoT",
    icon: Cpu,
    accent: "var(--accent)",
    items: [
      "ESP32",
      "STM32",
      "Arduino",
      "Raspberry Pi",
      "UART",
      "SPI",
      "I2C",
      "Modbus",
      "Firmware (C/C++)",
    ],
  },
  {
    title: "Frontend",
    icon: Code2,
    accent: "var(--accent2)",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Redux Toolkit",
      "Zustand",
      "TanStack Query",
    ],
  },
  {
    title: "Backend & Platform",
    icon: Server,
    accent: "var(--accent3)",
    items: [
      "Node.js",
      "Express.js",
      "Java Spring Boot",
      "REST APIs",
      "Auth & RBAC",
      "Socket.IO",
      "Real-Time Systems",
    ],
  },
  {
    title: "Mobile & Data",
    icon: Smartphone,
    accent: "var(--accent)",
    items: [
      "React Native",
      "Power BI",
      "Data Visualisation",
      "API-Driven Reporting",
    ],
  },
  {
    title: "AI & LLM",
    icon: Sparkles,
    accent: "var(--accent2)",
    items: [
      "Prompt Engineering",
      "Model Evaluation",
      "AI Agent Concepts",
      "Dataset Structuring",
    ],
  },
  {
    title: "DevOps & Tooling",
    icon: GitBranch,
    accent: "var(--accent3)",
    items: ["Git", "CI/CD", "ArgoCD", "SonarQube", "Postman", "PCB Design"],
  },
];

const E2E_PROJECTS = [
  {
    name: "Energy Intelligence & Subscription Management Platform",
    desc: "An IoT-enabled energy monitoring system that meters real-world consumption at the edge and turns it into a subscription-based access platform \u2014 from embedded current sensing through to billing logic and a live consumption dashboard.",
    stack: ["Embedded C", "Node.js", "React", "REST APIs"],
    layer: "Hardware \u2192 Firmware \u2192 Cloud \u2192 Web",
  },
  {
    name: "Access Control Integration Platform",
    desc: "A tamper-aware access control system unifying embedded entry hardware with a cloud backend and an operations console, built for production reliability in a live parking environment.",
    stack: ["Java Spring Boot", "Next.js", "TypeScript", "C/C++"],
    layer: "Hardware \u2192 Firmware \u2192 Cloud \u2192 Web",
  },
];

const FRONTEND_PROJECTS = [
  {
    name: "Smart Parking Management Platform",
    desc: "Operator-facing console for IoT-integrated parking infrastructure \u2014 live occupancy, tamper alerts, and access logs.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    name: "Visitor Management Platform",
    desc: "Enterprise visitor check-in and access tracking interface with role-based views for front desk and security teams.",
    stack: ["Next.js", "Ant Design", "TypeScript"],
  },
  {
    name: "Business Support Partner Portal",
    desc: "Internal operations portal for managing support requests, partner workflows, and reporting across business units.",
    stack: ["React", "Node.js", "REST APIs"],
  },
  {
    name: "Commerce Platform",
    desc: "Corporate staff e-commerce experience built with the Fusion Build hackathon team \u2014 advanced into incubation.",
    stack: ["React", "TypeScript", "REST APIs"],
  },
];

const BACKEND_PROJECTS = [
  {
    name: "Parking Access API & Tamper Logic",
    desc: "RESTful services coordinating embedded access hardware, occupancy state, and tamper-detection rules at scale.",
    stack: ["Java Spring Boot", "PostgreSQL", "REST APIs"],
  },
  {
    name: "VMS Authorization & Reporting Engine",
    desc: "Role-based authorization layer and reporting services powering the Visitor Management System.",
    stack: ["Java Spring Boot", "RBAC", "Power BI"],
  },
  {
    name: "EaaS Subscription & Metering API",
    desc: "Subscription billing and metering services that translate raw sensor telemetry into usage-based access.",
    stack: ["Node.js", "Express.js", "Socket.IO"],
  },
  {
    name: "Business Support Portal Services",
    desc: "Core REST services for the internal operations platform, built for maintainability and audit-friendly logging.",
    stack: ["Node.js", "Express.js", "REST APIs"],
  },
];

const MOBILE_PROJECTS = [
  {
    name: "Visitor Management Mobile App",
    desc: "Companion app for front-desk and security staff to check in visitors, scan credentials, and flag exceptions on the move.",
    stack: ["React Native", "TypeScript"],
  },
  {
    name: "Business Support Partner Mobile App",
    desc: "Mobile companion to the BSP portal, giving field and partner teams access to requests and status updates on the go.",
    stack: ["React Native", "REST APIs"],
  },
];

const EMBEDDED_PROJECTS = [
  {
    name: "Intelligent Home Automation Ecosystem",
    desc: "A connected home system unifying lighting, climate, and security sensors under one control logic.",
    stack: ["ESP32", "MQTT", "Sensors/Actuators"],
    icon: Cpu,
  },
  {
    name: "Smart Climate Ventilation Controller",
    desc: "Sensor-driven ventilation control that automatically balances airflow against ambient temperature and humidity.",
    stack: ["Arduino", "I2C", "PID Control"],
    icon: Gauge,
  },
  {
    name: "Intelligent Traffic Management System",
    desc: "Adaptive traffic signal logic that responds to real-time vehicle density rather than fixed timing.",
    stack: ["Arduino", "Sensors", "Embedded C"],
    icon: Radio,
  },
  {
    name: "Remote Vehicle Security & Shutdown System",
    desc: "A remote immobilisation system with anti-tamper logic, built on the anti-jamming techniques developed at Concept Nova.",
    stack: ["GSM/IoT", "Embedded C", "Relay Control"],
    icon: ShieldCheck,
  },
  {
    name: "Smart Agricultural Irrigation System",
    desc: "Soil-moisture-aware irrigation scheduling that automates watering cycles to conserve water and protect yield.",
    stack: ["ESP32", "Soil Sensors", "Modbus"],
    icon: BatteryCharging,
  },
];

const ECOSYSTEM_LAYERS = [
  {
    id: "hw",
    label: "Hardware",
    sub: "Sensors \u00b7 Actuators \u00b7 PCB",
    icon: CircuitBoard,
    x: 60,
    y: 70,
  },
  {
    id: "fw",
    label: "Firmware",
    sub: "C/C++ \u00b7 RTOS \u00b7 UART/SPI/I2C",
    icon: Cpu,
    x: 220,
    y: 30,
  },
  {
    id: "iot",
    label: "IoT Gateway",
    sub: "ESP32 \u00b7 Modbus \u00b7 MQTT",
    icon: Wifi,
    x: 380,
    y: 70,
  },
  {
    id: "cloud",
    label: "Cloud & Backend",
    sub: "Node.js \u00b7 Spring Boot \u00b7 REST",
    icon: Cloud,
    x: 380,
    y: 200,
  },
  {
    id: "web",
    label: "Web",
    sub: "Next.js \u00b7 TypeScript",
    icon: Code2,
    x: 220,
    y: 240,
  },
  {
    id: "mobile",
    label: "Mobile",
    sub: "React Native",
    icon: Smartphone,
    x: 60,
    y: 200,
  },
  {
    id: "data",
    label: "Analytics",
    sub: "Power BI \u00b7 Reporting",
    icon: BarChart3,
    x: 220,
    y: 135,
  },
];

const ECOSYSTEM_EDGES = [
  ["hw", "fw"],
  ["fw", "iot"],
  ["iot", "cloud"],
  ["cloud", "data"],
  ["data", "web"],
  ["web", "mobile"],
  ["mobile", "hw"],
  ["data", "fw"],
];

const JOURNEY = [
  {
    date: "Apr 2013 \u2013 Jul 2014",
    title: "Electronic & Embedded Systems Engineer",
    org: "Podo Tech Ltd \u00b7 Atropet Automation Ltd",
    desc: "Designed power supply units and dot-matrix displays, then moved into Arduino-based automation \u2014 pump control, illumination, traffic control, and a robotic arm.",
  },
  {
    date: "Feb \u2013 Apr 2016",
    title: "Electrical Maintenance Engineer",
    org: "Nigerian National Petroleum Corporation",
    desc: "Maintained industrial electrical infrastructure \u2014 motors, breakers, distribution systems \u2014 across live operational facilities.",
  },
  {
    date: "May \u2013 Sep 2016",
    title: "C# Programmer",
    org: "Leaps Limited",
    desc: "Built and debugged business application features in C#, moving from hardware into application software.",
  },
  {
    date: "Oct 2019 \u2013 Oct 2022",
    title: "Research & Development Engineer",
    org: "Concept Nova",
    desc: "Designed IoT-based remote fuel monitoring for mobile and stationary tanks, engineered anti-jamming demobilisation logic, and built automated dispensing calibration systems.",
  },
  {
    date: "Jun 2022",
    title: "Software Engineering Program",
    org: "ALX (Remote)",
    desc: "Intensive full-stack training focused on clean architecture and disciplined debugging.",
  },
  {
    date: "Oct 2022 \u2013 Present",
    title: "Senior Software / Embedded Engineer",
    org: "Interswitch",
    desc: "Architecting full-stack, IoT-integrated enterprise platforms \u2014 Parking Management, Visitor Management, Energy-as-a-Service, and the Business Support Portal \u2014 end to end.",
  },
  {
    date: "Dec 2025 \u2013 Jan 2026",
    title: "AI Engineering, Udemy",
    org: "AI Engineer 2026 Bootcamp",
    desc: "LLM fundamentals, transformer architecture, prompt engineering, AI agents, and model evaluation \u2014 now applied toward intelligent edge and embedded systems.",
  },
];

/* ----------------------------------------------------------------------
   HOOKS
---------------------------------------------------------------------- */

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.7s cubic-bezier(.22,1,.36,1) ${delay}ms, transform 0.7s cubic-bezier(.22,1,.36,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------------------------------------
   SHARED UI
---------------------------------------------------------------------- */

function Eyebrow({ icon: Icon, children }) {
  return (
    <div className="eyebrow">
      {Icon ? <Icon size={13} strokeWidth={2.25} /> : null}
      <span>{children}</span>
    </div>
  );
}

function SectionHeading({ eyebrow, eyebrowIcon, title, sub }) {
  return (
    <Reveal className="section-heading">
      <Eyebrow icon={eyebrowIcon}>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {sub ? <p>{sub}</p> : null}
    </Reveal>
  );
}

function ProjectCard({ name, desc, stack, layer, icon: Icon, delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <div className="card project-card">
        <div className="project-card-top">
          <div className="project-icon">
            {Icon ? <Icon size={18} /> : <Layers size={18} />}
          </div>
          {layer ? <span className="project-layer">{layer}</span> : null}
        </div>
        <h3>{name}</h3>
        <p>{desc}</p>
        <div className="chip-row">
          {stack.map((s) => (
            <span className="chip" key={s}>
              {s}
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

/* ----------------------------------------------------------------------
   HERO CIRCUIT ANIMATION (signature element)
---------------------------------------------------------------------- */

function HeroCircuit() {
  const nodes = [
    { x: 40, y: 60, icon: CircuitBoard, label: "Hardware" },
    { x: 150, y: 20, icon: Cpu, label: "Firmware" },
    { x: 260, y: 60, icon: Wifi, label: "IoT" },
    { x: 260, y: 160, icon: Cloud, label: "Cloud" },
    { x: 150, y: 200, icon: Code2, label: "Web" },
    { x: 40, y: 160, icon: Smartphone, label: "Mobile" },
    { x: 150, y: 110, icon: BarChart3, label: "Data" },
  ];
  const edges = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 0],
    [6, 1],
    [6, 3],
  ];
  return (
    <svg viewBox="0 0 300 230" className="hero-circuit" aria-hidden="true">
      <defs>
        <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.55" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
      </defs>
      {edges.map(([a, b], i) => {
        const n1 = nodes[a],
          n2 = nodes[b];
        return (
          <g key={i}>
            <line
              x1={n1.x}
              y1={n1.y}
              x2={n2.x}
              y2={n2.y}
              className="trace-line"
            />
            <circle
              r="2.6"
              className="trace-pulse"
              style={{ animationDelay: `${i * 0.6}s` }}
            >
              <animateMotion
                dur="3.2s"
                repeatCount="indefinite"
                begin={`${i * 0.4}s`}
                path={`M${n1.x},${n1.y} L${n2.x},${n2.y}`}
              />
            </circle>
          </g>
        );
      })}
      {nodes.map((n, i) => (
        <g
          key={i}
          transform={`translate(${n.x},${n.y})`}
          className="trace-node"
          style={{ animationDelay: `${i * 0.15}s` }}
        >
          <circle r="18" fill="url(#nodeGlow)" />
          <circle r="12" className="trace-node-ring" />
        </g>
      ))}
    </svg>
  );
}

/* ----------------------------------------------------------------------
   ECOSYSTEM DIAGRAM
---------------------------------------------------------------------- */

function EcosystemDiagram() {
  const find = (id) => ECOSYSTEM_LAYERS.find((l) => l.id === id);
  return (
    <div className="ecosystem-wrap">
      <svg viewBox="0 0 440 280" className="ecosystem-svg">
        {ECOSYSTEM_EDGES.map(([a, b], i) => {
          const n1 = find(a),
            n2 = find(b);
          return (
            <g key={i}>
              <line
                x1={n1.x + 20}
                y1={n1.y + 20}
                x2={n2.x + 20}
                y2={n2.y + 20}
                className="eco-line"
              />
              <circle r="2.3" className="eco-pulse">
                <animateMotion
                  dur="4s"
                  repeatCount="indefinite"
                  begin={`${i * 0.5}s`}
                  path={`M${n1.x + 20},${n1.y + 20} L${n2.x + 20},${n2.y + 20}`}
                />
              </circle>
            </g>
          );
        })}
      </svg>
      <div className="ecosystem-nodes">
        {ECOSYSTEM_LAYERS.map((l) => (
          <div key={l.id} className="eco-node" style={{ left: l.x, top: l.y }}>
            <div className="eco-node-icon">
              <l.icon size={16} />
            </div>
            <div className="eco-node-text">
              <strong>{l.label}</strong>
              <span>{l.sub}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------------
   MAIN APP
---------------------------------------------------------------------- */

export default function PortfolioApp() {
  const [theme, setTheme] = useState("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = useCallback((id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <div data-theme={theme} className="po-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

        .po-root {
          --bg: #090C12;
          --bg-soft: #0D121B;
          --surface: rgba(20,27,40,0.55);
          --surface-solid: #121826;
          --border: rgba(255,255,255,0.09);
          --text: #E9EEF4;
          --text-muted: #8B97A8;
          --accent: #14E8A6;
          --accent-soft: rgba(20,232,166,0.12);
          --accent2: #5B8CFF;
          --accent3: #FFB454;
          --radius: 16px;
          font-family: 'Inter', sans-serif;
          background: var(--bg);
          color: var(--text);
          position: relative;
          min-height: 100vh;
          overflow-x: hidden;
          line-height: 1.5;
        }
        .po-root[data-theme="light"] {
          --bg: #F5F7FA;
          --bg-soft: #FFFFFF;
          --surface: rgba(255,255,255,0.7);
          --surface-solid: #FFFFFF;
          --border: rgba(10,16,28,0.09);
          --text: #0E1420;
          --text-muted: #5C6779;
          --accent: #00A87C;
          --accent-soft: rgba(0,168,124,0.10);
          --accent2: #2F62E0;
          --accent3: #C97E14;
        }
        .po-root * { box-sizing: border-box; }
        .po-root h1, .po-root h2, .po-root h3 {
          font-family: 'Space Grotesk', sans-serif;
          letter-spacing: -0.02em;
          margin: 0;
        }
        .po-root p { margin: 0; color: var(--text-muted); }
        .mono { font-family: 'JetBrains Mono', monospace; }

        .bg-grid {
          position: fixed; inset: 0; z-index: 0; pointer-events: none;
          background-image:
            linear-gradient(var(--border) 1px, transparent 1px),
            linear-gradient(90deg, var(--border) 1px, transparent 1px);
          background-size: 64px 64px;
          opacity: 0.35;
          -webkit-mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, black 10%, transparent 70%);
                  mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, black 10%, transparent 70%);
        }

        .nav-bar {
          position: sticky; top: 0; z-index: 50;
          display: flex; align-items: center; justify-content: space-between;
          padding: 16px 28px;
          transition: background 0.3s ease, border-color 0.3s ease, backdrop-filter 0.3s ease;
          border-bottom: 1px solid transparent;
        }
        .nav-bar.scrolled {
          background: var(--surface);
          backdrop-filter: blur(14px) saturate(160%);
          -webkit-backdrop-filter: blur(14px) saturate(160%);
          border-bottom: 1px solid var(--border);
        }
        .nav-logo { display: flex; align-items: center; gap: 10px; font-family: 'Space Grotesk', sans-serif; font-weight: 600; font-size: 15px; }
        .nav-logo-mark {
          width: 32px; height: 32px; border-radius: 9px;
          display: flex; align-items: center; justify-content: center;
          background: var(--accent-soft); color: var(--accent); border: 1px solid var(--border);
        }
        .nav-links { display: flex; align-items: center; gap: 4px; }
        .nav-link {
          font-size: 13.5px; padding: 8px 14px; border-radius: 999px; color: var(--text-muted);
          cursor: pointer; transition: color 0.2s, background 0.2s; background: none; border: none;
          font-family: 'Inter', sans-serif;
        }
        .nav-link:hover { color: var(--text); background: var(--surface); }
        .nav-actions { display: flex; align-items: center; gap: 10px; }
        .icon-btn {
          width: 38px; height: 38px; border-radius: 10px; border: 1px solid var(--border);
          background: var(--surface); color: var(--text); display: flex; align-items: center; justify-content: center;
          cursor: pointer; transition: border-color 0.2s, transform 0.15s;
        }
        .icon-btn:hover { border-color: var(--accent); transform: translateY(-1px); }
        .mobile-toggle { display: none; }
        .mobile-menu {
          position: fixed; inset: 0 0 0 auto; width: 78vw; max-width: 320px; z-index: 60;
          background: var(--surface-solid); border-left: 1px solid var(--border);
          padding: 24px; transform: translateX(100%); transition: transform 0.35s cubic-bezier(.22,1,.36,1);
          display: flex; flex-direction: column; gap: 6px;
        }
        .mobile-menu.open { transform: translateX(0); }
        .mobile-backdrop {
          position: fixed; inset: 0; z-index: 55; background: rgba(0,0,0,0.5);
          opacity: 0; pointer-events: none; transition: opacity 0.3s;
        }
        .mobile-backdrop.open { opacity: 1; pointer-events: auto; }

        .container { max-width: 1180px; margin: 0 auto; padding: 0 28px; position: relative; z-index: 1; }
        
        section { position: relative; z-index: 1; }

        .eyebrow {
          display: inline-flex; align-items: center; gap: 7px;
          font-family: 'JetBrains Mono', monospace; font-size: 11.5px; letter-spacing: 0.08em;
          text-transform: uppercase; color: var(--accent); margin-bottom: 14px;
        }

        /* HERO */
        .hero { padding: 92px 0 70px; display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 40px; align-items: center; }
        .hero-kicker { display: flex; align-items: center; gap: 8px; margin-bottom: 18px; }
        .hero-kicker .dot { width: 7px; height: 7px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 0 4px var(--accent-soft); }
        .hero h1 { font-size: clamp(34px, 5vw, 56px); line-height: 1.06; font-weight: 700; }
        .hero h1 .grad {
          background: linear-gradient(100deg, var(--accent), var(--accent2));
          -webkit-background-clip: text; background-clip: text; color: transparent;
        }
        .hero-sub { margin-top: 20px; font-size: 17px; max-width: 520px; }
        .hero-cta { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 32px; }
        .btn {
          display: inline-flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 500;
          padding: 13px 22px; border-radius: 11px; cursor: pointer; border: 1px solid transparent;
          transition: transform 0.18s, box-shadow 0.18s, border-color 0.18s, background 0.18s;
          font-family: 'Inter', sans-serif;
        }
        .btn-primary { background: linear-gradient(100deg, var(--accent), #0FCB91); color: #03110C; box-shadow: 0 8px 24px -8px var(--accent-soft); }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 12px 28px -8px rgba(20,232,166,0.4); }
        .btn-ghost { background: var(--surface); color: var(--text); border-color: var(--border); }
        .btn-ghost:hover { border-color: var(--accent); transform: translateY(-2px); }
        .hero-stats { display: flex; gap: 26px; margin-top: 44px; flex-wrap: wrap; }
        .hero-stat strong { display: block; font-family: 'Space Grotesk', sans-serif; font-size: 22px; }
        .hero-stat span { font-size: 12px; color: var(--text-muted); }
        .hero-visual { position: relative; display: flex; align-items: center; justify-content: center; }
        .hero-circuit { width: 100%; max-width: 380px; }
        .trace-line { stroke: var(--border); stroke-width: 1.4; }
        .trace-pulse { fill: var(--accent); filter: drop-shadow(0 0 4px var(--accent)); }
        .trace-node { animation: floatNode 4.5s ease-in-out infinite; }
        .trace-node-ring { fill: var(--surface-solid); stroke: var(--accent); stroke-width: 1.6; }
        @keyframes floatNode { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }

        /* CARD base */
        .card {
          background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);
          padding: 26px; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
          transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .card:hover { transform: translateY(-4px); border-color: var(--accent); box-shadow: 0 16px 32px -16px rgba(0,0,0,0.4); }

        /* ABOUT */
        .about-section { padding: 90px 0; }
        .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: start; }
        .about-text p { font-size: 16px; color: var(--text); opacity: 0.85; margin-bottom: 16px; }
        .about-text p:last-child { margin-bottom: 0; }
        .about-card-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .about-mini-card { padding: 18px; }
        .about-mini-card svg { color: var(--accent); margin-bottom: 10px; }
        .about-mini-card strong { display: block; font-size: 14px; margin-bottom: 4px; font-family: 'Space Grotesk', sans-serif; }
        .about-mini-card span { font-size: 12.5px; }

        /* SECTION HEADING */
        .section-heading { max-width: 640px; margin-bottom: 44px; }
        .section-heading h2 { font-size: clamp(26px, 3.4vw, 36px); font-weight: 700; }
        .section-heading p { margin-top: 12px; font-size: 15.5px; }

        /* ACHIEVEMENTS */
        .achievements-section { padding: 30px 0 90px; }
        .achievement-feature {
          display: grid; grid-template-columns: auto 1fr; gap: 22px; padding: 32px;
          border: 1px solid var(--border); border-radius: 20px;
          background: linear-gradient(135deg, var(--accent-soft), transparent 60%);
        }
        .achievement-icon {
          width: 56px; height: 56px; border-radius: 14px; flex-shrink: 0;
          background: var(--surface-solid); border: 1px solid var(--border);
          display: flex; align-items: center; justify-content: center; color: var(--accent3);
        }
        .achievement-feature h3 { font-size: 19px; margin-bottom: 8px; }
        .achievement-feature p { font-size: 14.5px; }
        .stat-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-top: 28px; }
        .stat-card { padding: 20px; text-align: left; }
        .stat-card strong { display: block; font-family: 'Space Grotesk', sans-serif; font-size: 26px; color: var(--accent); }
        .stat-card span { font-size: 12.5px; }

        /* SKILLS */
        .skills-section { padding: 30px 0 90px; }
        .skills-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
        .skill-card-icon {
          width: 38px; height: 38px; border-radius: 10px; display: flex; align-items: center; justify-content: center;
          margin-bottom: 14px; background: var(--surface-solid); border: 1px solid var(--border);
        }
        .skill-card h3 { font-size: 15.5px; margin-bottom: 12px; }
        .chip-row { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
        .chip {
          font-family: 'JetBrains Mono', monospace; font-size: 11.5px; padding: 5px 10px; border-radius: 7px;
          background: var(--surface-solid); border: 1px solid var(--border); color: var(--text-muted);
        }

        /* PROJECTS */
        .work-section { padding: 30px 0 90px; }
        .subgroup { margin-bottom: 56px; }
        .subgroup:last-child { margin-bottom: 0; }
        .subgroup-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; }
        .subgroup-head h3 { font-size: 18px; display: flex; align-items: center; gap: 9px; }
        .subgroup-head h3 svg { color: var(--accent2); }
        .project-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 18px; }
        .project-card-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; }
        .project-icon {
          width: 36px; height: 36px; border-radius: 9px; display: flex; align-items: center; justify-content: center;
          background: var(--accent-soft); color: var(--accent);
        }
        .project-layer { font-family: 'JetBrains Mono', monospace; font-size: 10.5px; color: var(--text-muted); }
        .project-card h3 { font-size: 15.5px; margin-bottom: 8px; line-height: 1.3; }
        .project-card p { font-size: 13.5px; }

        /* EMBEDDED */
        .embedded-section { padding: 30px 0 90px; background: var(--bg-soft); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }
        .embedded-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }

        /* ECOSYSTEM */
        .ecosystem-section { padding: 90px 0; }
        .ecosystem-wrap { position: relative; max-width: 460px; margin: 0 auto; height: 300px; }
        .ecosystem-svg { position: absolute; inset: 0; width: 100%; height: 100%; }
        .eco-line { stroke: var(--border); stroke-width: 1.3; }
        .eco-pulse { fill: var(--accent2); filter: drop-shadow(0 0 3px var(--accent2)); }
        .ecosystem-nodes { position: absolute; inset: 0; }
        .eco-node { position: absolute; display: flex; align-items: center; gap: 8px; transform: translate(0,0); width: 150px; }
        .eco-node-icon {
          width: 40px; height: 40px; border-radius: 11px; flex-shrink: 0;
          background: var(--surface-solid); border: 1px solid var(--border); color: var(--accent);
          display: flex; align-items: center; justify-content: center;
        }
        .eco-node-text { display: flex; flex-direction: column; }
        .eco-node-text strong { font-size: 12.5px; font-family: 'Space Grotesk', sans-serif; }
        .eco-node-text span { font-size: 10.5px; color: var(--text-muted); }

        /* MENTORSHIP */
        .mentor-section { padding: 30px 0 90px; }
        .mentor-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 18px; }
        .mentor-card svg { color: var(--accent3); margin-bottom: 12px; }
        .mentor-card h3 { font-size: 15.5px; margin-bottom: 8px; }
        .mentor-card p { font-size: 13.5px; }

        /* JOURNEY */
        .journey-section { padding: 30px 0 90px; }
        .timeline { position: relative; padding-left: 28px; }
        .timeline::before { content: ''; position: absolute; left: 5px; top: 6px; bottom: 6px; width: 1.5px; background: var(--border); }
        .timeline-item { position: relative; padding-bottom: 36px; }
        .timeline-item:last-child { padding-bottom: 0; }
        .timeline-dot {
          position: absolute; left: -28px; top: 3px; width: 11px; height: 11px; border-radius: 50%;
          background: var(--bg); border: 2px solid var(--accent);
        }
        .timeline-date { font-family: 'JetBrains Mono', monospace; font-size: 11.5px; color: var(--accent); margin-bottom: 6px; display: block; }
        .timeline-item h3 { font-size: 16px; margin-bottom: 3px; }
        .timeline-org { font-size: 12.5px; color: var(--text-muted); margin-bottom: 8px; display: block; font-weight: 500; }
        .timeline-item p { font-size: 14px; }

        /* TESTIMONIALS */
        .testimonial-section { padding: 30px 0 90px; background: var(--bg-soft); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }
        .testimonial-card { padding: 28px; display: flex; flex-direction: column; gap: 14px; min-height: 180px; justify-content: space-between; }
        .testimonial-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
        .testimonial-quote { font-size: 14px; font-style: italic; color: var(--text-muted); }
        .testimonial-who { display: flex; align-items: center; gap: 10px; }
        .testimonial-avatar {
          width: 34px; height: 34px; border-radius: 50%; background: var(--surface-solid); border: 1px solid var(--border);
          display: flex; align-items: center; justify-content: center; color: var(--accent); font-size: 12px; font-weight: 600;
        }
        .testimonial-who strong { font-size: 13px; display: block; }
        .testimonial-who span { font-size: 11.5px; }
        .testimonial-note { text-align: center; margin-top: 24px; font-size: 12.5px; }

        /* CONTACT */
        .contact-section { padding: 90px 0 60px; }
        .contact-panel {
          border-radius: 22px; border: 1px solid var(--border); padding: 52px;
          background: linear-gradient(135deg, var(--accent-soft), transparent 70%);
          text-align: center; position: relative; overflow: hidden;
        }
        .contact-panel h2 { font-size: clamp(26px, 4vw, 38px); margin-bottom: 14px; }
        .contact-panel p { max-width: 480px; margin: 0 auto 28px; font-size: 15.5px; }
        .contact-links { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; }
        .footer {
          padding: 28px; display: flex; justify-content: space-between; align-items: center;
          border-top: 1px solid var(--border); font-size: 12.5px; color: var(--text-muted); flex-wrap: wrap; gap: 10px;
        }

        /* RESPONSIVE */
        @media (max-width: 920px) {
          .hero { grid-template-columns: 1fr; padding-top: 64px; }
          .hero-visual { order: -1; }
          .about-grid { grid-template-columns: 1fr; }
          .skills-grid { grid-template-columns: repeat(2,1fr); }
          .project-grid { grid-template-columns: 1fr; }
          .embedded-grid { grid-template-columns: repeat(2,1fr); }
          .mentor-grid { grid-template-columns: 1fr; }
          .testimonial-grid { grid-template-columns: 1fr; }
          .stat-row { grid-template-columns: repeat(2,1fr); }
        }
        @media (max-width: 720px) {
          .nav-links { display: none; }
          .mobile-toggle { display: flex; }
          .container { padding: 0 18px; }
          .skills-grid { grid-template-columns: 1fr; }
          .embedded-grid { grid-template-columns: 1fr; }
          .achievement-feature { grid-template-columns: 1fr; }
          .contact-panel { padding: 32px 20px; }
        }
      `}</style>

      <div className="bg-grid" />

      {/* NAV */}
      <header className={`nav-bar ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-logo">
          <span className="nav-logo-mark">
            <CircuitBoard size={17} />
          </span>
          Promise Okere
        </div>
        <nav className="nav-links">
          {NAV.map((n) => (
            <button
              key={n.id}
              className="nav-link"
              onClick={() => scrollTo(n.id)}
            >
              {n.label}
            </button>
          ))}
        </nav>
        <div className="nav-actions">
          <button
            className="icon-btn"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            className="icon-btn mobile-toggle"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={16} />
          </button>
        </div>
      </header>

      <div
        className={`mobile-backdrop ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(false)}
      />
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginBottom: 18,
          }}
        >
          <button className="icon-btn" onClick={() => setMenuOpen(false)}>
            <X size={16} />
          </button>
        </div>
        {NAV.map((n) => (
          <button
            key={n.id}
            className="nav-link"
            style={{ textAlign: "left", padding: "12px 14px" }}
            onClick={() => scrollTo(n.id)}
          >
            {n.label}
          </button>
        ))}
      </div>

      {/* HERO */}
      <section className="hero container" id="hero">
        <div>
          <div className="hero-kicker">
            <span className="dot" />
            <span className="eyebrow" style={{ marginBottom: 0 }}>
              Available for select engineering engagements
            </span>
          </div>
          <h1>
            Embedded &amp; Software{" "}
            <span className="grad">Systems Engineer</span>
          </h1>
          <p className="hero-sub">
            Building complete technology solutions across Hardware, IoT, Cloud,
            Web, Mobile and Analytics &mdash; one engineer, the whole stack,
            from a sensor on a breadboard to a dashboard in production.
          </p>
          <div className="hero-cta">
            <button
              className="btn btn-primary"
              onClick={() => scrollTo("work")}
            >
              View My Work <ChevronRight size={16} />
            </button>
            <button
              className="btn btn-ghost"
              onClick={() => scrollTo("contact")}
            >
              Get In Touch
            </button>
            <a
              className="btn btn-ghost"
              href="https://www.linkedin.com/in/promise-okere-274495183"
              target="_blank"
              rel="noreferrer"
            >
              <Briefcase size={16} /> LinkedIn
            </a>
          </div>
          <div className="hero-stats">
            {STATS.map((s) => (
              <div className="hero-stat" key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-visual">
          <HeroCircuit />
        </div>
      </section>

      {/* ABOUT */}
      <section className="about-section container" id="about">
        <SectionHeading
          eyebrow="About"
          eyebrowIcon={Terminal}
          title="Engineering the whole stack, not just a layer of it"
        />
        <div className="about-grid">
          <Reveal className="about-text">
            <p>
              I'm an embedded systems and software engineer with 6+ years
              designing and shipping integrated hardware&ndash;software
              solutions across fintech, energy, and smart infrastructure. Most
              engineers specialise in one layer; I work the seam between them
              &mdash; the place where a sensor reading becomes an API call, and
              an API call becomes a decision a user can act on.
            </p>
            <p>
              At Interswitch, I architect full-stack, IoT-integrated enterprise
              platforms end to end: embedded firmware, cloud backends, and the
              interfaces people actually use. Earlier, at Concept Nova, I built
              remote fuel-monitoring systems and anti-tamper logic for field
              hardware. I'm currently extending that systems mindset into AI
              &mdash; prompt engineering, model evaluation, and applying LLMs at
              the intelligent edge.
            </p>
          </Reveal>
          <Reveal delay={120} className="about-card-grid">
            <div className="card about-mini-card">
              <Workflow size={20} />
              <strong>Full-Stack Architecture</strong>
              <span>
                From prototyping through production deployment and monitoring.
              </span>
            </div>
            <div className="card about-mini-card">
              <Cpu size={20} />
              <strong>Hardware Fluency</strong>
              <span>
                Firmware in C/C++, PCB design, and microcontroller-based
                systems.
              </span>
            </div>
            <div className="card about-mini-card">
              <Network size={20} />
              <strong>IoT Architecture</strong>
              <span>
                Real-time hardware&ndash;cloud integration at production scale.
              </span>
            </div>
            <div className="card about-mini-card">
              <Sparkles size={20} />
              <strong>Applied AI</strong>
              <span>
                LLM evaluation and prompt engineering, aimed at the embedded
                edge.
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="achievements-section container" id="achievements">
        <SectionHeading
          eyebrow="Achievements"
          eyebrowIcon={Award}
          title="Recognition for building things that work"
        />
        <Reveal>
          <div className="achievement-feature">
            <div className="achievement-icon">
              <Award size={26} />
            </div>
            <div>
              <h3>2nd Runner-Up &mdash; Interswitch Technovation Hackathon</h3>
              <p>
                As part of the Fusion Build team, helped design and develop a
                corporate-staff e-commerce platform that placed 2nd runner-up
                and advanced into Interswitch's incubation phase &mdash;
                validated by the same organisation that runs production fintech
                infrastructure at national scale.
              </p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="stat-row">
            {STATS.map((s) => (
              <div className="card stat-card" key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* SKILLS */}
      <section className="skills-section container" id="skills">
        <SectionHeading
          eyebrow="Capabilities"
          eyebrowIcon={Layers}
          title="Skills across every layer of the stack"
          sub="The same systems thinking applied from a voltage divider to a deployment pipeline."
        />
        <div className="skills-grid">
          {SKILL_GROUPS.map((g, i) => (
            <Reveal key={g.title} delay={i * 70}>
              <div className="card skill-card">
                <div className="skill-card-icon" style={{ color: g.accent }}>
                  <g.icon size={18} />
                </div>
                <h3>{g.title}</h3>
                <div className="chip-row" style={{ marginTop: 0 }}>
                  {g.items.map((it) => (
                    <span className="chip" key={it}>
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* WORK: E2E, FRONTEND, BACKEND, MOBILE */}
      <section className="work-section container" id="work">
        <SectionHeading
          eyebrow="Selected Work"
          eyebrowIcon={Workflow}
          title="Projects, end to end"
          sub="Systems that start at a sensor and end at a screen \u2014 plus the focused layers that make them up."
        />

        <div className="subgroup">
          <div className="subgroup-head">
            <h3>
              <Network size={18} />
              End-to-End Systems
            </h3>
          </div>
          <div className="project-grid">
            {E2E_PROJECTS.map((p, i) => (
              <ProjectCard key={p.name} {...p} icon={Layers} delay={i * 80} />
            ))}
          </div>
        </div>

        <div className="subgroup">
          <div className="subgroup-head">
            <h3>
              <Code2 size={18} />
              Frontend &amp; Web Applications
            </h3>
          </div>
          <div className="project-grid">
            {FRONTEND_PROJECTS.map((p, i) => (
              <ProjectCard key={p.name} {...p} icon={Code2} delay={i * 70} />
            ))}
          </div>
        </div>

        <div className="subgroup">
          <div className="subgroup-head">
            <h3>
              <Server size={18} />
              Backend &amp; Platform Services
            </h3>
          </div>
          <div className="project-grid">
            {BACKEND_PROJECTS.map((p, i) => (
              <ProjectCard key={p.name} {...p} icon={Database} delay={i * 70} />
            ))}
          </div>
        </div>

        <div className="subgroup">
          <div className="subgroup-head">
            <h3>
              <Smartphone size={18} />
              Mobile Applications
            </h3>
          </div>
          <div className="project-grid">
            {MOBILE_PROJECTS.map((p, i) => (
              <ProjectCard
                key={p.name}
                {...p}
                icon={Smartphone}
                delay={i * 70}
              />
            ))}
          </div>
        </div>
      </section>

      {/* EMBEDDED */}
      <section className="embedded-section" id="embedded">
        <div className="container">
          <SectionHeading
            eyebrow="Embedded Systems"
            eyebrowIcon={Cpu}
            title="Where the software meets the physical world"
            sub="Firmware and hardware projects built on microcontrollers, sensors, and real-time control logic."
          />
          <div className="embedded-grid">
            {EMBEDDED_PROJECTS.map((p, i) => (
              <ProjectCard key={p.name} {...p} delay={i * 60} />
            ))}
          </div>
        </div>
      </section>

      {/* ECOSYSTEM DIAGRAM */}
      <section className="ecosystem-section container" id="ecosystem">
        <SectionHeading
          eyebrow="Technology Ecosystem"
          eyebrowIcon={CircuitBoard}
          title="One continuous signal, from silicon to screen"
          sub="Every layer Promise works across, wired the way data actually moves through a production system."
        />
        <Reveal>
          <EcosystemDiagram />
        </Reveal>
      </section>

      {/* MENTORSHIP */}
      <section className="mentor-section container" id="mentorship">
        <SectionHeading
          eyebrow="Teaching & Mentorship"
          eyebrowIcon={GraduationCap}
          title="Raising the reliability bar for the people around me"
        />
        <div className="mentor-grid">
          <Reveal>
            <div className="card mentor-card">
              <Users size={20} />
              <h3>Cross-Layer Debugging Sessions</h3>
              <p>
                Led hardware-software debugging sessions at Interswitch, walking
                teams through faults that span firmware, network, and
                application layers to keep production systems reliable.
              </p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="card mentor-card">
              <GitBranch size={20} />
              <h3>Engineering Workflow Coaching</h3>
              <p>
                Shares structured approaches to prototyping, API design, and
                CI/CD with engineers moving between hardware and software
                responsibilities.
              </p>
            </div>
          </Reveal>
          <Reveal delay={160}>
            <div className="card mentor-card">
              <Sparkles size={20} />
              <h3>Applied AI Knowledge-Sharing</h3>
              <p>
                Brings LLM and prompt-engineering fundamentals from recent AI
                training into team conversations about where AI fits in embedded
                and edge systems.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* JOURNEY */}
      <section className="journey-section container" id="journey">
        <SectionHeading
          eyebrow="Career Journey"
          eyebrowIcon={GitBranch}
          title="From a soldering iron to a systems architecture"
        />
        <Reveal>
          <div className="timeline">
            {JOURNEY.map((j) => (
              <div className="timeline-item" key={j.title + j.date}>
                <span className="timeline-dot" />
                <span className="timeline-date">{j.date}</span>
                <h3>{j.title}</h3>
                <span className="timeline-org">{j.org}</span>
                <p>{j.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonial-section" id="testimonials">
        <div className="container">
          <SectionHeading
            eyebrow="Testimonials"
            eyebrowIcon={Users}
            title="What collaborators say"
          />
          <div className="testimonial-grid">
            {[1, 2, 3].map((i) => (
              <Reveal key={i} delay={i * 70}>
                <div className="card testimonial-card">
                  <p className="testimonial-quote">
                    "Add a quote from a teammate, manager, or client here once
                    you have one on record &mdash; this card is a placeholder."
                  </p>
                  <div className="testimonial-who">
                    <div className="testimonial-avatar">?</div>
                    <div>
                      <strong>Name, Role</strong>
                      <span>Company</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="testimonial-note">
            No verified testimonials were provided yet &mdash; replace these
            placeholders with real quotes from colleagues or clients.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section container" id="contact">
        <Reveal>
          <div className="contact-panel">
            <Eyebrow icon={Mail}>Contact</Eyebrow>
            <h2>Let's build something that spans hardware and software.</h2>
            <p>
              Open to senior embedded, full-stack, and systems architecture
              roles &mdash; and to conversations about applying AI at the edge.
            </p>
            <div className="contact-links">
              <a
                className="btn btn-primary"
                href="mailto:promiseokere958@gmail.com"
              >
                <Mail size={16} /> promiseokere958@gmail.com
              </a>
              <a className="btn btn-ghost" href="tel:+2348130317415">
                <Phone size={16} /> 0813 031 7415
              </a>
              <a
                className="btn btn-ghost"
                href="https://www.linkedin.com/in/promise-okere-274495183"
                target="_blank"
                rel="noreferrer"
              >
                <Briefcase size={16} /> LinkedIn
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="footer container">
        <span>
          &copy; {new Date().getFullYear()} Promise Okere &mdash; Embedded &amp;
          Software Systems Engineer.
        </span>
        <span className="mono">Lagos, Nigeria</span>
      </footer>
    </div>
  );
}
