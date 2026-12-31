import { useState } from "react";
import {
  Cloud,
  Terminal,
  Server,
  PanelsTopLeft,
  Database,
  Cpu,
  ShieldCheck,
  GitBranch,
  Workflow,
  Network,
  Boxes,
  Monitor,
  ChartColumn,
  Waypoints,
  ChevronRight,
} from "lucide-react";
import {
  FaAws,
  FaReact,
  FaNodeJs,
  FaPython,
  FaGitAlt,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaWindows,
} from "react-icons/fa";
import {
  SiTerraform,
  SiGooglecloud,
  SiGithubactions,
  SiNginx,
  SiExpress,
  SiFastapi,
  SiTailwindcss,
  SiMongodb,
  SiPostgresql,
  SiMysql,
} from "react-icons/si";
import { skills } from "./data/resumeData";

const groups = [
  [Cloud, FaAws, SiGooglecloud, FaWindows, ShieldCheck],
  [Terminal, SiTerraform, SiGithubactions, FaGitAlt, Workflow, SiNginx],
  [Server, FaPython, FaNodeJs, Network, SiExpress, SiFastapi],
  [PanelsTopLeft, FaReact, FaJs, FaHtml5, FaCss3Alt, SiTailwindcss],
  [Database, SiMongodb, SiPostgresql, SiMysql, ChartColumn],
  [Cpu, Waypoints, Boxes, Workflow, Network, Monitor],
];
const names = Object.keys(skills);
export function Toolkit() {
  const [selected, set] = useState(0);
  const name = names[selected];
  return (
    <div className="console">
      <div className="chrome">
        <i />
        <i />
        <i />
        <b>het@portfolio ~ /toolkit</b>
      </div>
      <div className="browser">
        <div className="folders">
          {names.map((n, i) => {
            const Icon = groups[i][0];
            return (
              <button
                key={n}
                aria-pressed={selected === i}
                onClick={() => set(i)}
              >
                <Icon />
                {n}
                <ChevronRight />
              </button>
            );
          })}
        </div>
        <div className="screen" aria-live="polite">
          <div className="readout">
            <span>0{selected + 1} / 06</span>
            {name}
          </div>
          <div className="keys" key={name}>
            {skills[name].map((tool, i) => {
              const Icon = groups[selected][i + 1];
              const [label, extra] = tool.split(" (");
              return (
                <div key={tool} style={{ animationDelay: i * 45 + "ms" }}>
                  <Icon />
                  <b>{label}</b>
                  {extra && <small>{extra.slice(0, -1)}</small>}
                </div>
              );
            })}
          </div>
          <div className="prompt">
            ❯ <span>loaded {skills[name].length} skills</span> ▮
          </div>
        </div>
      </div>
    </div>
  );
}

export function Poster({ id }) {
  return (
    <svg
      className="mascot"
      viewBox="0 0 360 220"
      fill="#fffaf1"
      stroke="#191815"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <ellipse cx="180" cy="190" rx="79" ry="8" fill="#191815" />
      <path d="M63 66Q65 87 81 88Q65 88 63 110Q61 88 45 88Q61 87 63 66ZM293 122Q295 140 309 141Q295 142 293 160Q291 142 277 141Q291 140 293 122Z" />
      <path
        d="M87 46L98 59M110 30L115 46M264 63L282 49M270 76L290 72"
        fill="none"
      />
      <g className="buddy">
        {id === 3 ? (
          <>
            <rect
              x="111"
              y="139"
              width="138"
              height="38"
              rx="10"
              fill="#ff692e"
            />
            <path d="M129 162h32M222 161h4" strokeWidth="7" />
            <path d="M118 145C61 140 72 68 124 76C139 9 231 12 235 78C291 71 294 144 244 145Z" />
          </>
        ) : id === 1 ? (
          <>
            <path
              fill="#ff493c"
              d="M180 16C165 51 110 89 110 128A70 60 0 0 0 250 128C250 89 195 51 180 16Z"
            />
            <path stroke="white" strokeWidth="9" d="M135 102L154 78" />
            <path
              fill="white"
              d="M260 28h18v17h17v18h-17v17h-18V63h-17V45h17Z"
            />
          </>
        ) : id === 4 ? (
          <>
            <path d="M180 61V37" />
            <circle cx="180" cy="30" r="10" fill="#ff692e" />
            <rect
              x="81"
              y="89"
              width="198"
              height="43"
              rx="13"
              fill="#ffce54"
            />
            <path d="M130 56H230Q260 56 260 86V132Q260 160 230 160H163L131 180V160Q100 160 100 132V86Q100 56 130 56Z" />
            <rect
              x="116"
              y="76"
              width="128"
              height="68"
              rx="27"
              fill="#9de9ff"
            />
          </>
        ) : (
          <>
            <path
              d="M182 111Q111 115 98 41Q170 32 182 111Q185 19 259 24Q261 100 182 111Z"
              fill="#58bd62"
            />
            <path d="M128 63L182 108L228 53" fill="none" />
            <path d="M111 104H249L231 182H129Z" fill="#ff8245" />
            <rect x="99" y="89" width="162" height="27" rx="9" fill="#ffda65" />
          </>
        )}
        <g
          transform={
            "translate(180 " +
            { 1: 125, 2: 141, 3: 100, 4: 113 }[id] +
            ") rotate(-6)"
          }
        >
          <path d="M-24 -10v10M24 -10v10" strokeWidth="11" />
          <path d="M-17 11Q0 32 17 11" fill="none" />
          <path
            d="M-42 6h8M34 6h8"
            stroke={id === 3 ? "#ff8551" : "#fff0bb"}
            strokeWidth="7"
          />
        </g>
      </g>
    </svg>
  );
}
