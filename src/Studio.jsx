import { useEffect, useState } from "react";
import { Rocket, RotateCcw } from "lucide-react";
import { motion as Motion, useReducedMotion } from "framer-motion";

export function Badge() {
  const reduced = useReducedMotion();
  return (
    <div className="hanger">
      <Motion.figure
        className="pass"
        drag
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        dragElastic={0.26}
        dragMomentum={false}
        initial={{ rotate: -5 }}
        whileHover={{ rotate: 0 }}
        whileDrag={{ rotate: 8, scale: 1.04 }}
        transition={{ type: "spring", stiffness: 210, damping: 12 }}
        whileTap={reduced ? {} : { scale: 1.03 }}
      >
        <div className="slot" />
        <div className="portrait">
          <img
            draggable="false"
            src="/het-avatar.jpg"
            alt="Het Shah wearing a light blazer and glasses"
          />
        </div>
        <figcaption>
          Het Shah <span>HS–188</span>
        </figcaption>
        <div className="barcode" />
      </Motion.figure>
      <span className="pull">↖ Drag me</span>
    </div>
  );
}

export function Clock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <time>
      Ahmedabad ·{" "}
      {time.toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata" })} IST
    </time>
  );
}

export function Launch() {
  const [flight, setFlight] = useState(false);
  return (
    <div className={"scene" + (flight ? " flying" : "")}>
      <div
        className="art"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.transform =
            "rotate(" + ((e.clientX - r.left) / r.width - 0.5) * 10 + "deg)";
        }}
        onPointerLeave={(e) => (e.currentTarget.style.transform = "")}
      >
        {flight ? (
          <svg
            className="ship"
            viewBox="0 0 560 510"
            role="img"
            aria-label="Het piloting a rocket through space"
          >
            <defs>
              <clipPath id="port">
                <circle cx="280" cy="211" r="85" />
              </clipPath>
            </defs>
            <g
              fill="#fffaf1"
              stroke="#181715"
              strokeWidth="6"
              strokeLinejoin="round"
              transform="rotate(28 280 250)"
            >
              <path
                fill="#ff602b"
                d="M212 283Q94 300 110 427L215 374M348 283Q466 300 450 427L345 374"
              />
              <path
                fill="#ff602b"
                className="fire"
                d="M228 364Q215 427 280 505Q345 427 332 364Z"
              />
              <path
                fill="#ffcf55"
                stroke="none"
                d="M250 374Q235 411 280 466Q325 411 310 374Z"
              />
              <path fill="#797480" d="M224 346L211 384H349L336 346Z" />
              <path d="M204 355Q99 142 280 12Q461 142 356 355Z" />
              <path
                fill="#ff602b"
                d="M206 87Q232 46 280 12Q328 46 354 87Q280 118 206 87Z"
              />
              <circle cx="280" cy="211" r="96" fill="#ff602b" />
              <image
                href="/het.svg"
                x="74"
                y="91"
                width="405"
                height="369"
                clipPath="url(#port)"
              />
              <circle cx="280" cy="211" r="85" fill="none" />
              <path d="M200 339H360" />
            </g>
          </svg>
        ) : (
          <img
            src="/het.svg"
            alt="Cartoon of Het coding in an orange hoodie and headphones"
          />
        )}
      </div>
      <button
        className="launch"
        aria-pressed={flight}
        onClick={() => setFlight(!flight)}
      >
        {flight ? (
          <>
            <RotateCcw />
            Back to Earth
          </>
        ) : (
          <>
            <Rocket />
            Launch me
          </>
        )}
      </button>
    </div>
  );
}
