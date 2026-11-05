import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

/* ============================================================
   DATA
============================================================ */
const timeline = [
  {
    id: "wabtec",
    year: "May 2026 to Present",
    label: "NOW",
    role: "Mechatronics Engineering Intern",
    org: "Wabtec Corporation · London, ON",
    type: "work",
    bullets: [
      "Built and deployed a Python based automated validation platform integrated with custom test hardware, cutting electrical test time from hours to 6 to 8 minutes per unit",
      "Leading the electrical redesign of 16 production PCB assemblies in Altium Designer: schematic capture, component integration, and layout updates on boards with 50 to 100+ components",
      "Developed internal engineering tools in C, SQL, ASP, and HTML that give 50+ engineers faster access to engineering data",
      "Work with electronics, controls, and software teams to carry designs from schematic through hardware validation",
    ],
  },
  {
    id: "gundrilling",
    year: "May 2025 to Aug 2025",
    label: "",
    role: "Engineering Intern",
    org: "Canadian Gundrilling Company · Brampton, ON",
    type: "work",
    bullets: [
      "Developed CNC programs and validated precision components on automated manufacturing systems",
      "Designed mechanical components and production tooling in SolidWorks for precision manufacturing",
    ],
  },
];

const education = [
  {
    id: "mcmaster",
    school: "McMaster University",
    degree: "B.Eng. Mechatronics Engineering",
    year: "2023 to Present",
    location: "Hamilton, ON",
    color: "#FFD700",
    details: ["3.6 GPA", "Embedded Systems", "Microprocessor Systems", "Digital Systems Design", "Control Systems", "Signals and Systems", "Data Structures & Algorithms"],
  },
  {
    id: "centralpeel",
    school: "Central Peel Secondary School",
    degree: "Advanced Placement Program",
    year: "Graduated 2023",
    location: "Brampton, ON",
    color: "#3B82F6",
    details: ["Gold Standard 4.0 GPA", "AP Scholar Award"],
  },
];

const achievements = [
  { id: "nasa", color: "#F59E0B", tag: "2024", title: "NASA/NSS O'Neill Space Settlement Contest", text: "First Prize among 29,000+ students from 28+ countries. Presented the winning design at the International Space Development Conference." },
  { id: "dance", color: "#EC4899", tag: "12+ YEARS", title: "Certified Indian Classical Dancer", text: "Formal training and performance experience through Omkara Academy of Dance." },
];

const projects = [
  {
    id: "jasper",
    title: "Jasper",
    short: "Wearable engineering assistant",
    year: "Jun 2026 to Present",
    status: "IN DEVELOPMENT",
    color: "#FFD700",
    tags: ["STM32", "C/C++", "UART", "Python", "OpenCV", "Altium"],
    detail:
      "A wearable perception system that identifies tools and objects in real time and gives the user context aware help. I am writing C/C++ firmware for a custom STM32 sensor node and designed a UART protocol that streams sensor and vision data from the node to a computer. The detection and classification pipeline targets 10+ tool classes.",
  },
  {
    id: "harness",
    title: "Automated Harness Tester",
    short: "Manufacturing test automation at Wabtec",
    year: "2026",
    color: "#3B82F6",
    tags: ["Python", "C/C++", "Test Automation", "Embedded Systems", "Electrical Validation"],
    detail:
      "Designed and deployed an automated validation platform integrated with custom test hardware. A manual process that took about four hours now runs as a repeatable 6 to 8 minute workflow per unit, with the embedded software and test sequencing built for accuracy and repeatability on the production line.",
  },
  {
    id: "baggage",
    title: "Autonomous Baggage Handling System",
    short: "Robotic arm, vision, and sorting logic",
    year: "Oct 2025",
    color: "#10B981",
    tags: ["Raspberry Pi", "Python", "Quanser QArm", "Robotics", "Autodesk Inventor"],
    detail:
      "Built a robotic baggage handling prototype that combines embedded control, manipulation, and autonomous sorting. Python decision software on a Raspberry Pi drives a Quanser QArm to classify and route objects using operational and passenger data. Designed and manufactured the custom mechanical components in Inventor and PrusaSlicer.",
  },
  {
    id: "qes",
    title: "QES III Locomotive Control Redesign",
    short: "Multi PCB electronics platform",
    year: "2026",
    color: "#A855F7",
    tags: ["Altium", "KiCAD", "PCB Design", "Schematic Capture", "Hardware Validation"],
    detail:
      "Contributed to the redesign and acquisition of the QES III locomotive control system, a multi PCB platform handling digital I/O, processing, power distribution, and system communications. Owned schematics, layout, component selection, documentation, and validation while working with electrical, software, manufacturing, and quality teams.",
  },
  {
    id: "lockout",
    title: "Lockout",
    short: "Embedded access control",
    year: "2025",
    color: "#E3000B",
    tags: ["Arduino", "C/C++", "State Machines"],
    detail:
      "Embedded access control system for robotics and automation. A state machine on an Arduino handles sequence based authentication with debounced real time input, time constrained validation, and lockout protection.",
  },
  {
    id: "bcd",
    title: "BCD to Seven Segment Decoder",
    short: "FPGA digital design",
    year: "Jan 2026 to Mar 2026",
    color: "#06B6D4",
    tags: ["Verilog", "Intel MAX 10 FPGA", "Multisim", "Digital Design"],
    detail:
      "Designed a BCD to seven segment decoder in Verilog HDL. Minimized the Boolean expressions with Karnaugh maps, implemented the design on an Intel MAX 10 FPGA, and validated the display on real hardware.",
  },
  {
    id: "nirvana",
    title: "Nirvana Space Settlement",
    short: "NASA/NSS First Prize",
    year: "2024",
    color: "#F59E0B",
    tags: ["Systems Engineering", "Technical Design", "Research", "Project Leadership"],
    detail:
      "Led the design of a sustainable space settlement, evaluating energy generation, life support, artificial gravity, transportation, and radiation protection. Won First Prize in the NASA/NSS Gerard K. O'Neill Space Settlement Contest among 29,000+ students and presented at the International Space Development Conference.",
  },
  {
    id: "allspark",
    title: "Allspark Team 4939",
    short: "Design team member",
    year: "Team",
    color: "#EC4899",
    tags: ["Design Team"],
    detail: "Design team member on Allspark Team 4939.",
  },
];

const skillCategories = [
  { label: "Languages", icon: "💻", color: "#FFD700", items: ["C/C++", "Embedded C/C++", "Python", "Rust", "SQL", "HTML", "MATLAB"] },
  { label: "Embedded", icon: "🔌", color: "#3B82F6", items: ["STM32", "Arduino", "Raspberry Pi", "UART", "I2C/SPI", "RTOS (Foundational)", "x86 Architecture (Foundational)"] },
  { label: "Robotics & Automation", icon: "🤖", color: "#10B981", items: ["ROS2", "OpenCV", "Sensors & Actuators", "System Integration", "PLC Fundamentals"] },
  { label: "Debugging Tools", icon: "🔬", color: "#E3000B", items: ["Git", "Linux", "Oscilloscope Waveform Analysis", "FPGA"] },
  { label: "EDA & CAD", icon: "📐", color: "#A855F7", items: ["Altium", "KiCAD", "Multisim", "SolidWorks", "Autodesk Inventor", "AutoCAD", "OnShape"] },
];


if (typeof document !== "undefined") {
  document.documentElement.style.background = "#04060a";
  document.body.style.background = "#04060a";
  document.body.style.margin = "0";
}
/* ============================================================
   COMPONENTS
============================================================ */

function BlueprintBg() {
  return (
    <div style={{ position:"fixed", inset:0, zIndex:-10, pointerEvents:"none", overflow:"hidden" }}>
      <div style={{ position:"absolute", inset:0, background:"#04060a" }} />
      <div
        style={{ position:"absolute", inset:0,
          backgroundImage: `
            linear-gradient(rgba(80,180,255,0.10) 1px, transparent 1px),
            linear-gradient(90deg, rgba(80,180,255,0.10) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
          transform: "perspective(1000px) rotateX(60deg) translateY(240px) scale(1.4)",
          animation: "gridMove 14s linear infinite",
        }}
      />
      <div
        style={{ position:"absolute", inset:0,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: "20px 20px",
        }}
      />
      <div style={{ position:"absolute", top:"-10%", left:"20%", width:"700px", height:"700px", borderRadius:"50%" }}
        style={{ background: "radial-gradient(circle, rgba(255,215,0,0.07) 0%, transparent 70%)" }} />
      <div style={{ position:"absolute", bottom:"-10%", right:"15%", width:"600px", height:"600px", borderRadius:"50%" }}
        style={{ background: "radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)" }} />
      <style>{`
        @keyframes gridMove {
          0%   { transform: perspective(1000px) rotateX(60deg) translateY(240px) scale(1.4) translateY(0px); }
          100% { transform: perspective(1000px) rotateX(60deg) translateY(240px) scale(1.4) translateY(-80px); }
        }
      `}</style>
    </div>
  );
}

function gearPath(n, ro, rr) {
  const p = (2 * Math.PI) / n;
  const pt = (r, a) => `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;
  let d = "";
  for (let i = 0; i < n; i++) {
    const a = i * p;
    d += (i === 0 ? "M" : "L") + pt(rr, a - 0.30 * p) + " L" + pt(ro, a - 0.15 * p) + " L" + pt(ro, a + 0.15 * p) + " L" + pt(rr, a + 0.30 * p) + ` A${rr} ${rr} 0 0 1 ` + pt(rr, a + 0.70 * p) + " ";
  }
  return d + "Z";
}

function Gear({ cx, cy, n, m, tone, offset, dur, dir, opacity }) {
  const rp = (n * m) / 2, ro = rp + 0.8 * m, rr = rp - 1.0 * m, s = rr * 0.05;
  const edge = tone === "y" ? "#5c4600" : "#0b2a66";
  const holes = Array.from({ length: 6 }, (_, i) => {
    const a = (i * Math.PI) / 3 + Math.PI / 6;
    return [Math.cos(a) * rr * 0.55, Math.sin(a) * rr * 0.55];
  });
  return (
    <g transform={`translate(${cx},${cy})`} opacity={opacity}>
      <g transform={`rotate(${offset})`}>
        <g style={{ transformOrigin: "0px 0px", animation: `${dir > 0 ? "spinCW" : "spinCCW"} ${dur}s linear infinite` }}>
          <path d={gearPath(n, ro, rr)} fill={`url(#g-${tone})`} stroke={edge} strokeWidth="1.5" strokeLinejoin="round" />
          <circle r={rr * 0.82} fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
          <circle r={rr * 0.30} fill="none" stroke="rgba(0,0,0,0.35)" strokeWidth="3" />
          {holes.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={rr * 0.17} fill="#04060a" stroke="rgba(0,0,0,0.6)" strokeWidth="2" />
          ))}
          <circle r={rr * 0.24} fill={`url(#g-${tone})`} stroke={edge} strokeWidth="1.5" />
          <rect x={-3 * s} y={-s} width={6 * s} height={2 * s} fill="#04060a" />
          <rect x={-s} y={-3 * s} width={2 * s} height={6 * s} fill="#04060a" />
        </g>
      </g>
    </g>
  );
}

function GearSVGBg() {
  /* meshed pairs: tooth of A centred on the line to B, gap of B centred on the line back to A */
  const pair = (ax, ay, nA, nB, m, theta, tone, dur, op) => {
    const dist = ((nA + nB) * m) / 2, t = (theta * Math.PI) / 180;
    return (
      <>
        <Gear cx={ax} cy={ay} n={nA} m={m} tone={tone} offset={theta} dur={dur} dir={1} opacity={op} />
        <Gear cx={ax + dist * Math.cos(t)} cy={ay + dist * Math.sin(t)} n={nB} m={m} tone={tone}
          offset={theta + 180 - 180 / nB} dur={(dur * nB) / nA} dir={-1} opacity={op} />
      </>
    );
  };
  return (
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
      viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="g-y" cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#FFE866" /><stop offset="55%" stopColor="#D9A800" /><stop offset="100%" stopColor="#7a5c00" />
        </radialGradient>
        <radialGradient id="g-b" cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#6aa8ff" /><stop offset="55%" stopColor="#2563c9" /><stop offset="100%" stopColor="#12306b" />
        </radialGradient>
      </defs>
      <style>{`
        @keyframes spinCW  { to { transform: rotate(360deg); } }
        @keyframes spinCCW { to { transform: rotate(-360deg); } }
      `}</style>
      {pair(-10, 300, 24, 12, 16, 25, "y", 48, 0.5)}
      {pair(1110, 300, 28, 14, 16, 135, "b", 70, 0.36)}
      <line x1="0" y1="2" x2="1200" y2="2" stroke="#FFD700" strokeWidth="1.5" opacity="0.15" />
    </svg>
  );
}

function GearIcon({ size = 22, spin = false }) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5"
      style={spin ? { animation: "spin 6s linear infinite" } : {}}
    >
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/>
      <path d="M19.622 10.395l-1.097-2.65L20 6l-2-2-1.735 1.483-2.707-1.113L12.935 2h-1.954l-.632 2.401-2.645 1.115L6 4 4 6l1.453 1.789-1.08 2.657L2 11v2l2.401.655L5.516 16.3 4 18l2 2 1.791-1.46 2.606 1.072L11 22h2l.604-2.387 2.651-1.098C16.697 19.48 18 20 18 20l2-2-1.484-1.75 1.098-2.652 2.386-.62V11l-2.378-.605Z"/>
    </svg>
  );
}

function PartNumber({ n }) {
  return (
    <span style={{
      fontFamily: "monospace",
      fontSize: "10px",
      color: "rgba(255,215,0,0.5)",
      letterSpacing: "2px",
      marginBottom: "4px",
      display: "block"
    }}>
      PART #{String(n).padStart(4, "0")}
    </span>
  );
}

function ScanLine() {
  return (
    <div style={{
      position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", borderRadius: "inherit"
    }}>
      <div style={{
        position: "absolute", left: 0, right: 0, height: "1px",
        background: "linear-gradient(90deg, transparent, rgba(255,215,0,0.4), transparent)",
        animation: "scan 3s linear infinite",
      }} />
      <style>{`@keyframes scan { 0% { top: 0%; } 100% { top: 100%; } }`}</style>
    </div>
  );
}

/* ============================================================
   STAGES
============================================================ */
function BootScreen() {
  const lines = [
    "LOADING GEAR ASSEMBLY........",
    "INITIALIZING BLUEPRINT GRID..",
    "MOUNTING AXLE NETWORK........",
    "CALIBRATING TORQUE OUTPUT....",
    "TECHNIC GARAGE ONLINE ✓",
  ];
  return (
    <motion.div
      style={{ height:"100vh", position:"relative", overflow:"hidden", background:"#04060a" }}
      exit={{ opacity: 0 }}
    >
      <BlueprintBg />
      <GearSVGBg />
      {[["top","left"],["top","right"],["bottom","left"],["bottom","right"]].map(([v,h],i)=>(
        <div key={i} style={{
          position:"absolute", [v]:"24px", [h]:"24px",
          width:"32px", height:"32px",
          borderTop: v==="top" ? "2px solid rgba(255,215,0,0.2)" : "none",
          borderBottom: v==="bottom" ? "2px solid rgba(255,215,0,0.2)" : "none",
          borderLeft: h==="left" ? "2px solid rgba(255,215,0,0.2)" : "none",
          borderRight: h==="right" ? "2px solid rgba(255,215,0,0.2)" : "none",
        }}/>
      ))}
      <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",zIndex:20}}>
        <motion.div
          initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.4}}
          style={{fontFamily:"monospace",fontSize:"10px",letterSpacing:"5px",color:"rgba(255,215,0,0.4)",marginBottom:"32px"}}
        >
          TECHNIC GARAGE · SYSTEM START
        </motion.div>
        <div style={{display:"flex",flexDirection:"column",gap:"10px",marginBottom:"32px"}}>
          {lines.map((line,i)=>(
            <motion.div key={i}
              initial={{opacity:0,x:-16}} animate={{opacity:1,x:0}}
              transition={{delay:i*0.25, duration:0.3}}
              style={{
                fontFamily:"monospace",fontSize:"11px",letterSpacing:"2px",
                color: i===lines.length-1 ? "#FFD700" : "rgba(255,255,255,0.35)",
              }}
            >
              {line}
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{scaleX:0}} animate={{scaleX:1}}
          transition={{duration:1.3, ease:"linear"}}
          style={{height:"2px",width:"220px",background:"#FFD700",transformOrigin:"left"}}
        />
      </div>
      <div style={{position:"absolute",top:"2px",left:0,right:0,height:"2px",background:"linear-gradient(90deg,transparent,#FFD700,transparent)",opacity:0.25}}/>
    </motion.div>
  );
}

function LandingScreen({ onLaunch }) {
  return (
    <motion.div
      style={{ height:"100vh", position:"relative", overflow:"hidden", background:"#04060a" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <BlueprintBg />
      <GearSVGBg />

      {/* top gold rule */}
      <div style={{position:"absolute",top:0,left:0,right:0,height:"2px",background:"linear-gradient(90deg,transparent,#FFD700,transparent)",opacity:0.25}}/>

      {/* corner brackets */}
      {[["top","left"],["top","right"],["bottom","left"],["bottom","right"]].map(([v,h],i)=>(
        <div key={i} style={{
          position:"absolute", [v]:"24px", [h]:"24px",
          width:"40px", height:"40px",
          borderTop: v==="top" ? "2px solid rgba(255,215,0,0.25)" : "none",
          borderBottom: v==="bottom" ? "2px solid rgba(255,215,0,0.25)" : "none",
          borderLeft: h==="left" ? "2px solid rgba(255,215,0,0.25)" : "none",
          borderRight: h==="right" ? "2px solid rgba(255,215,0,0.25)" : "none",
        }}/>
      ))}

      {/* corner labels */}
      <div style={{position:"absolute",top:20,left:20,fontFamily:"monospace",fontSize:"9px",letterSpacing:"3px",color:"rgba(255,215,0,0.25)"}}>TECHNIC GARAGE</div>
      <div style={{position:"absolute",top:20,right:20,fontFamily:"monospace",fontSize:"9px",letterSpacing:"2px",color:"rgba(255,255,255,0.15)"}}>SET #2025-MEC</div>
      <div style={{position:"absolute",bottom:20,left:20,fontFamily:"monospace",fontSize:"9px",letterSpacing:"2px",color:"rgba(255,255,255,0.12)"}}>BLUEPRINT MODE ACTIVE</div>
      <div style={{position:"absolute",bottom:20,right:20,display:"flex",alignItems:"center",gap:"6px"}}>
        <motion.div animate={{opacity:[1,0.2,1]}} transition={{duration:1.5,repeat:Infinity}}
          style={{width:"6px",height:"6px",borderRadius:"50%",background:"#FFD700"}}/>
        <span style={{fontFamily:"monospace",fontSize:"9px",letterSpacing:"2px",color:"rgba(255,215,0,0.3)"}}>LIVE</span>
      </div>

      {/* centre content */}
      <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",zIndex:20,padding:"0 24px"}}>
        <motion.div
          initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} transition={{delay:0.2}}
          style={{fontFamily:"monospace",fontSize:"11px",letterSpacing:"5px",color:"rgba(255,215,0,0.45)",marginBottom:"20px"}}
        >
          PORTFOLIO · SYSTEM READY
        </motion.div>

        <div style={{overflow:"hidden",marginBottom:"32px"}}>
          <motion.h1
            initial={{y:80}} animate={{y:0}} transition={{delay:0.35,type:"spring",stiffness:120,damping:18}}
            style={{fontSize:"clamp(52px,9vw,96px)",fontWeight:900,letterSpacing:"-3px",lineHeight:1,color:"white",textAlign:"center",lineHeight:0.92}}
          >
            ANTRA<br/>PATEL
          </motion.h1>
        </div>

        <motion.div
          initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.85}}
          style={{display:"flex",gap:"20px",alignItems:"center",marginBottom:"48px",flexWrap:"wrap",justifyContent:"center"}}
        >
          {["MECHATRONICS ENG.","MCMASTER","3RD YEAR"].map((t,i)=>(
            <span key={t} style={{fontFamily:"monospace",fontSize:"10px",letterSpacing:"3px",color:"rgba(255,255,255,0.35)",display:"flex",alignItems:"center",gap:"20px"}}>
              {i>0 && <span style={{color:"rgba(255,215,0,0.25)"}}>·</span>}
              {t}
            </span>
          ))}
        </motion.div>

        <motion.button
          initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:1.05}}
          whileHover={{scale:1.04,background:"#ffe033"}}
          whileTap={{scale:0.97}}
          onClick={onLaunch}
          style={{padding:"15px 44px",background:"#FFD700",color:"#04060a",fontWeight:900,fontFamily:"monospace",letterSpacing:"4px",fontSize:"13px",border:"none",cursor:"pointer"}}
        >
          ENTER GARAGE ›
        </motion.button>
      </div>
    </motion.div>
  );
}

function BuildScreen() {
  const steps = [
    { icon: "🧱", text: "LOADING FRAME ASSEMBLY" },
    { icon: "⚙️", text: "MESHING GEAR SYSTEM" },
    { icon: "🔩", text: "CONNECTING AXLE NETWORK" },
    { icon: "🛞", text: "CALIBRATING SUSPENSION" },
    { icon: "🏗️", text: "GARAGE ONLINE" },
  ];
  return (
    <motion.div
      style={{ height:"100vh", display:"flex", alignItems:"center", justifyContent:"center", background:"#04060a", position:"relative", overflow:"hidden" }}
      exit={{ opacity: 0 }}
    >
      <BlueprintBg />
      <div style={{ display: "flex", flexDirection: "column", gap: "18px", zIndex: 10, position: "relative", alignItems: "flex-start" }}>
        {steps.map((s, i) => (
          <motion.div
            key={s.text}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.55, duration: 0.4 }}
            style={{
              display: "flex", alignItems: "center", gap: "14px",
              fontFamily: "monospace", letterSpacing: "3px", fontSize: "12px",
              color: i === steps.length - 1 ? "#FFD700" : "rgba(255,255,255,0.5)",
            }}
          >
            <span style={{ fontSize: "18px" }}>{s.icon}</span>
            {s.text}
            {i === steps.length - 1 && (
              <motion.span
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: steps.length * 0.55 }}
                style={{ color: "#FFD700" }}
              >✓</motion.span>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

/* ============================================================
   MAIN GARAGE
============================================================ */
function Garage({ onExit }) {
  const [project, setProject] = useState(null);
  const [activeSection, setActiveSection] = useState("about");

  const navItems = ["about", "experience", "education", "projects", "skills"];

  return (
    <div style={{ minHeight: "100vh", background: "#04060a", color: "white", overflowX: "hidden" }}>
      <BlueprintBg />

      {/* ===== NAV ===== */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 50,
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "0 40px", height: "60px",
        background: "rgba(4,6,10,0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255,215,0,0.12)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ color: "#FFD700" }}><GearIcon size={18} spin /></div>
          <span style={{ fontFamily: "monospace", fontWeight: 700, letterSpacing: "3px", fontSize: "13px", color: "#FFD700" }}>
            TECHNIC GARAGE
          </span>
        </div>
        <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
          {navItems.map(item => (
            <a
              key={item}
              href={`#${item}`}
              style={{
                fontFamily: "monospace", fontSize: "11px", letterSpacing: "2px",
                textTransform: "uppercase",
                color: activeSection === item ? "#FFD700" : "rgba(255,255,255,0.4)",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
              onClick={() => setActiveSection(item)}
            >
              {item}
            </a>
          ))}
          <button
            onClick={onExit}
            style={{
              fontFamily: "monospace", fontSize: "11px", letterSpacing: "2px",
              color: "rgba(255,255,255,0.3)", background: "none", border: "none",
              cursor: "pointer", padding: "4px 0",
            }}
          >
            EXIT ×
          </button>
        </div>
      </nav>

      {/* ===== ABOUT ===== */}
      <section id="about" style={{ padding: "100px 40px 80px", maxWidth: "1100px", margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div style={{ fontFamily: "monospace", fontSize: "11px", letterSpacing: "4px", color: "rgba(255,215,0,0.5)", marginBottom: "20px" }}>
            UNIT OVERVIEW · SECTION 01
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "start" }}>
            <div>
              <h2 style={{ fontSize: "clamp(36px,5vw,60px)", fontWeight: 900, lineHeight: 1, letterSpacing: "-2px", marginBottom: "28px" }}>
                EMBEDDED SYSTEMS<br /><span style={{ color: "#FFD700" }}>& ROBOTICS</span>
              </h2>
              <p style={{ color: "rgba(255,255,255,0.55)", lineHeight: 1.8, fontSize: "14px", marginBottom: "20px" }}>
                Mechatronics Engineering student at McMaster who writes the firmware, designs the boards it runs on, and tests it on real hardware. I work in C/C++ on STM32, lay out production PCBs in Altium, and integrate the result into robotic and vision systems.</p>
              <p style={{ color: "rgba(255,255,255,0.55)", lineHeight: 1.8, fontSize: "14px" }}>
                At Wabtec I cut an electrical test from hours to 6 to 8 minutes per unit and I am leading the electrical redesign of 16 production PCB assemblies. On my own time I am building Jasper, a wearable that recognizes tools in real time.</p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "28px" }}>
                {["McMaster University", "Firmware", "Embedded", "Robotics"].map(tag => (
                  <span key={tag} style={{
                    fontFamily: "monospace", fontSize: "10px", fontWeight: 700,
                    padding: "5px 12px", letterSpacing: "1px",
                    border: "1px solid rgba(255,215,0,0.3)",
                    color: "#FFD700", background: "rgba(255,215,0,0.06)",
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
              {[
                ["School", "McMaster University"],
                ["Program", "Mechatronics Engineering"],
                ["Focus", "Firmware, Embedded, Robotics"],
                ["Fun Fact", "Certified classical dancer, 12+ years"],
              ].map(([k, v]) => (
                <div key={k} style={{
                  display: "flex", gap: "16px",
                  padding: "11px 16px",
                  background: "rgba(255,255,255,0.025)",
                  borderLeft: "2px solid rgba(255,215,0,0.2)",
                }}>
                  <span style={{ fontFamily: "monospace", fontSize: "10px", letterSpacing: "1.5px", color: "rgba(255,215,0,0.5)", minWidth: "80px", textTransform: "uppercase", paddingTop: "1px" }}>{k}</span>
                  <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.7)" }}>{v}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "12px", marginTop: "48px" }}>
            {[
              ["6 to 8 min", "per unit test time, down from hours"],
              ["16", "production PCB assemblies in redesign"],
              ["10+", "tool classes in a real time vision pipeline"],
              ["50+", "engineers using my internal tools"],
            ].map(([big, small]) => (
              <div key={big} style={{ padding: "18px 20px", border: "1px solid rgba(255,215,0,0.2)", background: "rgba(255,215,0,0.04)" }}>
                <div style={{ fontSize: "28px", fontWeight: 900, color: "#FFD700", letterSpacing: "-1px" }}>{big}</div>
                <div style={{ fontFamily: "monospace", fontSize: "10px", letterSpacing: "1px", color: "rgba(255,255,255,0.45)", marginTop: "4px", lineHeight: 1.5 }}>{small}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ===== EXPERIENCE ===== */}
      <section id="experience" style={{ padding: "80px 40px", maxWidth: "1100px", margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <div style={{ fontFamily: "monospace", fontSize: "11px", letterSpacing: "4px", color: "rgba(255,215,0,0.5)", marginBottom: "8px" }}>
            BUILD SEQUENCE · SECTION 02
          </div>
          <h2 style={{ fontSize: "32px", fontWeight: 900, letterSpacing: "-1px", marginBottom: "48px", color: "#FFD700" }}>
            EXPERIENCE
          </h2>
        </motion.div>

        <div style={{ position: "relative", paddingLeft: "40px" }}>
          <div style={{
            position: "absolute", left: "10px", top: "12px", bottom: "12px", width: "1px",
            background: "repeating-linear-gradient(to bottom, rgba(255,215,0,0.3) 0px, rgba(255,215,0,0.3) 6px, transparent 6px, transparent 12px)",
          }} />

          {timeline.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              style={{ position: "relative", marginBottom: "40px" }}
            >
              <div style={{
                position: "absolute", left: "-36px", top: "6px",
                width: "20px", height: "20px", borderRadius: "50%",
                background: item.type === "work" ? "#FFD700" : item.type === "other" ? "#10B981" : "rgba(255,255,255,0.15)",
                border: `2px solid ${item.type === "work" ? "#FFD700" : item.type === "other" ? "#10B981" : "rgba(255,255,255,0.3)"}`,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {item.type === "work" && <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#04060a" }} />}
                {item.id === "wabtec" && (
                  <div style={{
                    position: "absolute", width: "32px", height: "32px", borderRadius: "50%",
                    border: "1px solid rgba(255,215,0,0.4)",
                    animation: "pingPulse 2s ease-out infinite",
                  }} />
                )}
              </div>

              <div style={{
                padding: "20px 24px",
                background: "rgba(255,255,255,0.03)",
                border: `1px solid ${item.type === "work" ? "rgba(255,215,0,0.2)" : "rgba(255,255,255,0.07)"}`,
                borderLeft: `3px solid ${item.type === "work" ? "#FFD700" : item.type === "other" ? "#10B981" : "rgba(255,255,255,0.2)"}`,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "6px", flexWrap: "wrap", gap: "8px" }}>
                  <div>
                    <div style={{ fontFamily: "monospace", fontSize: "10px", letterSpacing: "2px", color: "rgba(255,255,255,0.35)", marginBottom: "4px" }}>
                      {item.year}
                      {item.id === "wabtec" && <span style={{ marginLeft: "10px", background: "#FFD700", color: "#04060a", fontSize: "9px", fontWeight: 700, padding: "1px 6px", letterSpacing: "1px" }}>ACTIVE</span>}
                    </div>
                    <div style={{ fontSize: "17px", fontWeight: 800, letterSpacing: "-0.5px" }}>{item.role}</div>
                    <div style={{ fontSize: "13px", color: item.type === "work" ? "#FFD700" : item.type === "other" ? "#10B981" : "rgba(255,255,255,0.4)", marginTop: "2px" }}>{item.org}</div>
                  </div>
                  {item.label && (
                    <span style={{
                      fontFamily: "monospace", fontSize: "11px", fontWeight: 700,
                      padding: "4px 10px", background: "rgba(227,0,11,0.15)",
                      border: "1px solid rgba(227,0,11,0.4)", color: "#EF4444",
                    }}>{item.label}</span>
                  )}
                </div>
                <ul style={{ marginTop: "12px", display: "flex", flexDirection: "column", gap: "6px", paddingLeft: "0", listStyle: "none" }}>
                  {item.bullets.map((b, j) => (
                    <li key={j} style={{ fontSize: "13px", color: "rgba(255,255,255,0.45)", display: "flex", gap: "10px", lineHeight: 1.5 }}>
                      <span style={{ color: "rgba(255,215,0,0.4)", flexShrink: 0, marginTop: "1px" }}>›</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
        <style>{`@keyframes pingPulse { 0% { transform: scale(1); opacity: 0.6; } 100% { transform: scale(2.2); opacity: 0; } }`}</style>
      </section>

      {/* ===== EDUCATION ===== */}
      <section id="education" style={{ padding: "80px 40px", maxWidth: "1100px", margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <div style={{ fontFamily: "monospace", fontSize: "11px", letterSpacing: "4px", color: "rgba(255,215,0,0.5)", marginBottom: "8px" }}>
            TECHNICAL SPECS · SECTION 03
          </div>
          <h2 style={{ fontSize: "32px", fontWeight: 900, letterSpacing: "-1px", marginBottom: "48px", color: "#FFD700" }}>
            EDUCATION
          </h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "16px" }}>
          {education.map((edu, i) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              style={{
                border: `1px solid rgba(255,255,255,0.08)`,
                borderTop: `3px solid ${edu.color}`,
                background: "rgba(255,255,255,0.03)",
                overflow: "hidden",
              }}
            >
              <div style={{ padding: "20px 24px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <div style={{ fontFamily: "monospace", fontSize: "10px", letterSpacing: "2px", color: "rgba(255,255,255,0.3)", marginBottom: "6px" }}>{edu.year} · {edu.location}</div>
                <div style={{ fontSize: "18px", fontWeight: 900, letterSpacing: "-0.5px", marginBottom: "4px" }}>{edu.school}</div>
                <div style={{ fontSize: "13px", color: edu.color, fontWeight: 700 }}>{edu.degree}</div>
              </div>
              <div style={{ padding: "16px 24px", display: "flex", flexWrap: "wrap", gap: "7px" }}>
                {edu.details.map(d => (
                  <span key={d} style={{
                    fontFamily: "monospace", fontSize: "10px", padding: "4px 10px",
                    border: `1px solid ${edu.color}30`,
                    color: `${edu.color}cc`,
                    background: `${edu.color}0a`,
                    letterSpacing: "0.5px",
                  }}>{d}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "16px", marginTop: "16px" }}>
          {achievements.map(x => (
            <div key={x.id} style={{ border: "1px solid rgba(255,255,255,0.08)", borderLeft: `3px solid ${x.color}`, background: "rgba(255,255,255,0.03)", padding: "18px 22px" }}>
              <div style={{ fontFamily: "monospace", fontSize: "10px", letterSpacing: "2px", color: x.color, marginBottom: "6px" }}>{x.tag}</div>
              <div style={{ fontSize: "15px", fontWeight: 800, marginBottom: "6px" }}>{x.title}</div>
              <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.45)", lineHeight: 1.6 }}>{x.text}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== PROJECTS ===== */}
      <section id="projects" style={{ padding: "80px 40px", maxWidth: "1100px", margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <div style={{ fontFamily: "monospace", fontSize: "11px", letterSpacing: "4px", color: "rgba(255,215,0,0.5)", marginBottom: "8px" }}>
            ACTIVE MODULES · SECTION 04
          </div>
          <h2 style={{ fontSize: "32px", fontWeight: 900, letterSpacing: "-1px", marginBottom: "48px", color: "#FFD700" }}>
            PROJECTS
          </h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              onClick={() => setProject(p)}
              style={{
                cursor: "pointer",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderTop: `3px solid ${p.color}`,
                padding: "24px",
                position: "relative",
                overflow: "hidden",
                transition: "border-color 0.2s, background 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.055)"}
              onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.03)"}
            >
              {p.image && <img src={p.image} alt={p.title} style={{ display: "block", width: "calc(100% + 48px)", margin: "-24px -24px 16px", height: "160px", objectFit: "cover" }} />}
              <PartNumber n={i + 1} />
              <div style={{ fontFamily: "monospace", fontSize: "10px", letterSpacing: "2px", color: "rgba(255,255,255,0.3)", marginBottom: "10px" }}>{p.year}{p.status && <span style={{ marginLeft: "10px", background: p.color, color: "#04060a", fontSize: "9px", fontWeight: 700, padding: "1px 6px", letterSpacing: "1px" }}>{p.status}</span>}</div>
              <div style={{ fontSize: "16px", fontWeight: 800, letterSpacing: "-0.5px", marginBottom: "6px" }}>{p.title}</div>
              <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)", marginBottom: "16px" }}>{p.short}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {p.tags.map(t => (
                  <span key={t} style={{
                    fontFamily: "monospace", fontSize: "9px", letterSpacing: "1px",
                    padding: "3px 8px",
                    border: `1px solid ${p.color}40`,
                    color: p.color,
                    background: `${p.color}0d`,
                  }}>{t}</span>
                ))}
              </div>
              <div style={{
                position: "absolute", bottom: "14px", right: "16px",
                fontFamily: "monospace", fontSize: "10px", color: `${p.color}80`, letterSpacing: "1px",
              }}>
                VIEW ›
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== SKILLS ===== */}
      <section id="skills" style={{ padding: "80px 40px 120px", maxWidth: "1100px", margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <div style={{ fontFamily: "monospace", fontSize: "11px", letterSpacing: "4px", color: "rgba(255,215,0,0.5)", marginBottom: "8px" }}>
            PARTS INVENTORY · SECTION 05
          </div>
          <h2 style={{ fontSize: "32px", fontWeight: 900, letterSpacing: "-1px", marginBottom: "48px", color: "#FFD700" }}>
            SKILLS
          </h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                overflow: "hidden",
              }}
            >
              <div style={{
                padding: "12px 16px",
                background: `${cat.color}18`,
                borderBottom: `1px solid ${cat.color}30`,
                display: "flex", alignItems: "center", gap: "10px",
              }}>
                <span style={{ fontSize: "16px" }}>{cat.icon}</span>
                <span style={{ fontFamily: "monospace", fontSize: "11px", fontWeight: 700, letterSpacing: "2px", color: cat.color, textTransform: "uppercase" }}>
                  {cat.label}
                </span>
              </div>
              <div style={{ padding: "16px", display: "flex", flexWrap: "wrap", gap: "7px" }}>
                {cat.items.map(skill => (
                  <span key={skill} style={{
                    fontSize: "12px", padding: "4px 10px",
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "rgba(255,255,255,0.65)",
                  }}>{skill}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* contact */}
        <div style={{ marginTop: "60px", borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: "48px" }}>
          <div style={{ fontFamily: "monospace", fontSize: "11px", letterSpacing: "4px", color: "rgba(255,215,0,0.5)", marginBottom: "24px" }}>
            ESTABLISH COMMS
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            {[
              { label: "Email", value: "antra_patel@outlook.com", href: "mailto:antra_patel@outlook.com" },
              { label: "LinkedIn", value: "linkedin.com/in/antrapatel", href: "https://linkedin.com/in/antrapatel" },
              { label: "Phone", value: "+1 647-980-9718", href: "tel:+16479809718" },
            ].map(c => (
              <a
                key={c.label}
                href={c.href}
                style={{
                  flex: "1 1 200px",
                  padding: "16px 20px",
                  border: "1px solid rgba(255,215,0,0.2)",
                  background: "rgba(255,215,0,0.04)",
                  textDecoration: "none",
                  display: "flex", flexDirection: "column", gap: "4px",
                  transition: "background 0.2s",
                }}
                onMouseEnter={e => e.currentTarget.style.background = "rgba(255,215,0,0.08)"}
                onMouseLeave={e => e.currentTarget.style.background = "rgba(255,215,0,0.04)"}
              >
                <span style={{ fontFamily: "monospace", fontSize: "9px", letterSpacing: "2px", color: "rgba(255,215,0,0.5)", textTransform: "uppercase" }}>{c.label}</span>
                <span style={{ fontSize: "13px", color: "#FFD700", fontWeight: 600 }}>{c.value}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer style={{
        borderTop: "1px solid rgba(255,255,255,0.07)",
        padding: "24px 40px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        flexWrap: "wrap", gap: "12px",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#FFD700" }}>
          <GearIcon size={14} spin /> 
          <span style={{ fontFamily: "monospace", fontSize: "10px", letterSpacing: "3px", color: "rgba(255,215,0,0.5)" }}>TECHNIC GARAGE SYSTEM</span>
        </div>
        <span style={{ fontFamily: "monospace", fontSize: "10px", letterSpacing: "2px", color: "rgba(255,255,255,0.2)" }}>
          BLUEPRINT MODE ACTIVE · ANTRA PATEL © 2026
        </span>
      </footer>

      {/* ===== PROJECT MODAL ===== */}
      <AnimatePresence>
        {project && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setProject(null)}
            style={{
              position: "fixed", inset: 0, zIndex: 100,
              background: "rgba(4,6,10,0.92)",
              display: "flex", alignItems: "center", justifyContent: "center",
              padding: "40px",
              backdropFilter: "blur(8px)",
            }}
          >
            <motion.div
              initial={{ scale: 0.88, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 10 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              onClick={e => e.stopPropagation()}
              style={{
                background: "#07090e",
                border: `1px solid ${project.color}40`,
                borderTop: `3px solid ${project.color}`,
                maxWidth: "560px", width: "100%",
                padding: "36px",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <ScanLine />
              {project.image && <img src={project.image} alt={project.title} style={{ display: "block", width: "100%", maxHeight: "240px", objectFit: "cover", marginBottom: "20px" }} />}
              <div style={{ fontFamily: "monospace", fontSize: "10px", letterSpacing: "3px", color: `${project.color}80`, marginBottom: "8px" }}>
                MODULE DETAIL · {project.year}
              </div>
              <h3 style={{ fontSize: "22px", fontWeight: 900, letterSpacing: "-0.5px", color: project.color, marginBottom: "16px" }}>
                {project.title}
              </h3>
              <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.55)", lineHeight: 1.8, marginBottom: "24px" }}>
                {project.detail}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "7px", marginBottom: "28px" }}>
                {project.tags.map(t => (
                  <span key={t} style={{
                    fontFamily: "monospace", fontSize: "10px", padding: "4px 10px",
                    border: `1px solid ${project.color}40`, color: project.color,
                    background: `${project.color}0d`, letterSpacing: "0.5px",
                  }}>{t}</span>
                ))}
              </div>
              <button
                onClick={() => setProject(null)}
                style={{
                  fontFamily: "monospace", fontSize: "11px", letterSpacing: "2px",
                  padding: "10px 24px",
                  background: "transparent", border: "1px solid rgba(255,255,255,0.15)",
                  color: "rgba(255,255,255,0.4)", cursor: "pointer",
                }}
              >
                CLOSE ×
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ============================================================
   ROOT
============================================================ */
export default function App() {
  const [stage, setStage] = useState("boot");

  useEffect(() => {
    if (stage === "boot") {
      const t = setTimeout(() => setStage("landing"), 1600);
      return () => clearTimeout(t);
    }
  }, [stage]);

  useEffect(() => {
    if (stage === "building") {
      const t = setTimeout(() => setStage("garage"), 3200);
      return () => clearTimeout(t);
    }
  }, [stage]);

  return (
    <AnimatePresence mode="wait">
      {stage === "boot" && <BootScreen key="boot" />}
      {stage === "landing" && <LandingScreen key="landing" onLaunch={() => setStage("building")} />}
      {stage === "building" && <BuildScreen key="building" />}
      {stage === "garage" && <Garage key="garage" onExit={() => setStage("landing")} />}
    </AnimatePresence>
  );
}