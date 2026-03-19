import { useEffect, useState } from 'react'

// ============================================================
// ANIMATION STYLES — Yahan saari @keyframes define hain
// Tailwind ke paas custom keyframes define karne ka tarika nahi
// isliye ek alag component mein <style> tag use kiya hai
// ============================================================
const AnimationStyles = () => (
  <style>{`
    /* Google Font import — Orbitron = sci-fi/digital clock style font */
    @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&display=swap');

    /* Custom utility class — Tailwind mein Google fonts directly nahi aate */
    .font-orbitron { font-family: 'Orbitron', monospace; }

    /* ── ORB ANIMATIONS ──────────────────────────────────────
       Har orb ka alag keyframe hai taaki sab ek saath ek
       direction mein na jayein — random floating feel aaye.
       translate  = position change (X, Y pixels mein)
       scale      = size change (1 = normal, 1.1 = 10% bada)
       opacity    = visibility (0 = invisible, 1 = fully visible)
       Teen keyframes (0%, 33%, 66%, 100%) se movement
       straight line ki jagah curve jaisi lagti hai
    ─────────────────────────────────────────────────────── */
    @keyframes floatOrb1 {
      0%,100% { transform: translate(0,0) scale(1);         opacity: .35; }
      33%     { transform: translate(80px,60px) scale(1.1); opacity: .55; }
      66%     { transform: translate(30px,120px) scale(.9); opacity: .28; }
    }
    @keyframes floatOrb2 {
      0%,100% { transform: translate(0,0) scale(1);             opacity: .4; }
      50%     { transform: translate(-100px,-80px) scale(1.15); opacity: .6; }
    }
    @keyframes floatOrb3 {
      0%,100% { transform: translate(0,0);       opacity: .3; }
      50%     { transform: translate(60px,-40px); opacity: .5; }
    }
    @keyframes floatOrb4 {
      0%,100% { transform: translate(0,0);        opacity: .35; }
      50%     { transform: translate(-50px,70px); opacity: .5;  }
    }

    /* ── SHOOTING STAR ANIMATION ─────────────────────────────
       translateX(-120vw) = screen ki width se bhi zyada
       left move karo taaki completely bahar nikal jaaye.
       linear = constant speed (ease nahi, straight movement)
       opacity 0 pe end hota hai taaki smoothly gayab ho
    ─────────────────────────────────────────────────────── */
    @keyframes shoot {
      0%   { transform: translateX(0) translateY(0); opacity: 1; }
      70%  { opacity: 1; }
      100% { transform: translateX(-120vw) translateY(30px); opacity: 0; }
    }

    /* ── STAR TWINKLE ────────────────────────────────────────
       Sirf opacity change hoti hai — stars fade in/out karte
       hain. 'alternate' matlab animation aage-peeche chalti
       hai (0.5 → 1 → 0.5 → 1...) ek loop ki tarah
    ─────────────────────────────────────────────────────── */
    @keyframes twinkle {
      0%   { opacity: .5; }
      100% { opacity: 1;  }
    }

    /* ── COLON BLINK ─────────────────────────────────────────
       'step-end' timing function use kiya — gradual fade nahi
       hota, hard cut hota hai (on/off). Classic digital clock
       effect ke liye yahi chahiye hota hai
    ─────────────────────────────────────────────────────── */
    @keyframes blink {
      0%,100% { opacity: 1;   }
      50%     { opacity: .15; }
    }

    /* ── TIMER DIGITS GLOW ───────────────────────────────────
       drop-shadow filter ka blur-radius pulse karta hai.
       Jab timer running ho tab digits "breathe" karti hain.
       drop-shadow(X Y blur color) — X:0 Y:0 = centered glow
    ─────────────────────────────────────────────────────── */
    @keyframes pulseGlow {
      0%,100% { filter: drop-shadow(0 0 10px rgba(139,92,246,.5)); }
      50%     { filter: drop-shadow(0 0 35px rgba(139,92,246,1))
                        drop-shadow(0 0 70px rgba(99,102,241,.5)); }
    }

    /* ── STATUS DOT PULSE ────────────────────────────────────
       Sirf scale change — dot bada-chota hota rehta hai.
       Running state mein green dot "heartbeat" jaisi feel deta
    ─────────────────────────────────────────────────────── */
    @keyframes statusPulse {
      0%,100% { transform: scale(1);   opacity: 1;  }
      50%     { transform: scale(1.5); opacity: .6; }
    }

    /* ── ANIMATION CLASSES ───────────────────────────────────
       Har orb ko uska apna keyframe assign kiya hai alag
       duration ke saath taaki sab sync mein na lage
    ─────────────────────────────────────────────────────── */
    .orb1 { animation: floatOrb1 18s ease-in-out infinite; }
    .orb2 { animation: floatOrb2 22s ease-in-out infinite; }
    .orb3 { animation: floatOrb3 15s ease-in-out infinite; }
    .orb4 { animation: floatOrb4 20s ease-in-out infinite; }

    /* ── SHOOTING STAR STRUCTURE ─────────────────────────────
       .shooting-star = ek chota dot (2x2 px)
       ::after pseudo-element = dot ke peeche ka trail (80px line)
       Trail ek gradient hai jo right se left fade hota hai
       Dono milke shooting star ka illusion create karte hain
    ─────────────────────────────────────────────────────── */
    .shooting-star {
      position: absolute;
      width: 2px; height: 2px;
      background: white;
      border-radius: 9999px;     /* circle shape */
      animation: shoot linear infinite;
    }
    .shooting-star::after {
      content: '';
      position: absolute;
      top: 50%; right: 0;
      transform: translateY(-50%);
      width: 80px; height: 1px;
      /* Left side transparent, right side white — tail effect */
      background: linear-gradient(to left, rgba(255,255,255,.8), transparent);
    }

    /* Teen alag shooting stars — alag positions aur delays
       taaki ek saath na aayein, random feel aaye */
    .ss1 { top: 15%; left: 100%; animation-duration: 6s; animation-delay: 1s; }
    .ss2 { top: 40%; left: 100%; animation-duration: 8s; animation-delay: 4s; }
    .ss3 { top: 65%; left: 100%; animation-duration: 7s; animation-delay: 7s; }

    /* Utility classes — React elements pe directly apply karne ke liye */
    .twinkle       { animation: twinkle 4s ease-in-out infinite alternate; }
    .blink         { animation: blink 1s step-end infinite; }
    .pulse-running { animation: pulseGlow 1s ease-in-out infinite; }
    .status-pulse  { animation: statusPulse 2s ease-in-out infinite; }
  `}</style>
)

export default function App() {
  const [second, setsecond] = useState(0)
  const [isrunning, setisrunning] = useState(false)

  const starttimer = () => setisrunning(true)
  const stoptimer  = () => setisrunning(false)
  const resettimer = () => { setsecond(0); setisrunning(false) }

  useEffect(() => {
    let interval = null
    if (isrunning) interval = setInterval(() => setsecond(p => p + 1), 1000)
    return () => clearInterval(interval)
  }, [isrunning])

  const mins = Math.floor(second / 60)
  const secs = second % 60

  return (
    <>
      <AnimationStyles />

      {/* ── BACKGROUND SCENE ──────────────────────────────────
          4 layers stack hoti hain ek ke upar ek:
          1. Dark base color  (#07070f)
          2. Subtle grid lines (2 gradients cross karke)
          3. Star dots         (multiple radial-gradients)
          4. Blurry orbs       (divs + blur filter)
          fixed inset-0 = position:fixed, top/right/bottom/left = 0
          overflow-hidden = orbs screen ke bahar na jayein
      ─────────────────────────────────────────────────────── */}
      <div className="fixed inset-0 overflow-hidden bg-[#07070f]">

        {/* LAYER 2 — Grid
            Do backgroundImage gradients combine kiye:
            - Pehla: horizontal lines (0deg)
            - Doosra: vertical lines (90deg)
            Dono milke chess-board jaisi grid bana dete hain.
            Opacity .05 = barely visible, sirf depth ke liye */}
        <div className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(99,102,241,.05) 1px, transparent 1px),' +
              'linear-gradient(90deg, rgba(99,102,241,.05) 1px, transparent 1px)',
            backgroundSize: '60px 60px'   /* har grid cell 60x60px */
          }} />

        {/* LAYER 3 — Stars
            Har radial-gradient ek star/dot hai.
            Syntax: radial-gradient(SIZE at X% Y%, COLOR, transparent)
            SIZE = 1px matlab ek pixel ka dot
            Sab dots ek hi div ke backgroundImage mein hain
            twinkle class = opacity slowly aata-jaata rehta hai */}
        <div className="twinkle absolute inset-0"
          style={{
            backgroundImage: [
              'radial-gradient(1px 1px at 10% 15%, rgba(255,255,255,.8), transparent)',
              'radial-gradient(1px 1px at 25% 40%, rgba(200,220,255,.6), transparent)',
              'radial-gradient(1.5px 1.5px at 40% 10%, rgba(255,255,255,.9), transparent)',
              'radial-gradient(1px 1px at 55% 70%, rgba(255,255,255,.5), transparent)',
              'radial-gradient(1px 1px at 70% 25%, rgba(200,220,255,.7), transparent)',
              'radial-gradient(1.5px 1.5px at 85% 55%, rgba(255,255,255,.8), transparent)',
              'radial-gradient(1px 1px at 15% 80%, rgba(255,255,255,.4), transparent)',
              'radial-gradient(1px 1px at 90% 85%, rgba(200,220,255,.6), transparent)',
              'radial-gradient(1px 1px at 78% 8%,  rgba(200,220,255,.9), transparent)',
              'radial-gradient(1px 1px at 48% 30%, rgba(255,255,255,.6), transparent)',
            ].join(',')
          }} />

        {/* LAYER 4 — Floating Orbs
            Formula: div + rounded-full + blur = glowing blob
            rounded-full = border-radius 50% (circle shape)
            filter blur(60px) = edges completely smooth ho jaate hain
            radial-gradient = center bright, edges fade
            Har orb ka alag color, size, position aur animation duration
            taaki sab alag-alag float karein */}

        {/* Orb 1 — Purple/Indigo — top-left corner */}
        <div className="orb1 absolute -top-20 -left-20 w-72 h-72 rounded-full"
          style={{ background: 'radial-gradient(circle, #7c3aed, #4f46e5)', filter: 'blur(60px)', opacity: .4 }} />

        {/* Orb 2 — Cyan/Blue — bottom-right corner */}
        <div className="orb2 absolute -bottom-16 -right-16 w-64 h-64 rounded-full"
          style={{ background: 'radial-gradient(circle, #06b6d4, #3b82f6)', filter: 'blur(60px)', opacity: .4 }} />

        {/* Orb 3 — Pink/Purple — left-middle */}
        <div className="orb3 absolute top-[40%] left-[8%] w-44 h-44 rounded-full"
          style={{ background: 'radial-gradient(circle, #ec4899, #8b5cf6)', filter: 'blur(50px)', opacity: .3 }} />

        {/* Orb 4 — Teal/Cyan — right-top area */}
        <div className="orb4 absolute top-[20%] right-[12%] w-48 h-48 rounded-full"
          style={{ background: 'radial-gradient(circle, #14b8a6, #06b6d4)', filter: 'blur(50px)', opacity: .3 }} />

        {/* Shooting Stars
            Har star screen ke right bahar se start hota hai (left: 100%)
            aur left side ki taraf jaata hai translateX(-120vw)
            animation-delay alag-alag taaki ek saath na aayein */}
        <div className="shooting-star ss1" />
        <div className="shooting-star ss2" />
        <div className="shooting-star ss3" />
      </div>

      {/* ── MAIN CONTENT ──────────────────────────────────────
          z-10 = background ke upar render ho
          min-h-screen + flex + items-center + justify-center
          = poori screen vertically + horizontally center
      ─────────────────────────────────────────────────────── */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center gap-6 px-4">

        {/* ── GLASSMORPHISM CARD ───────────────────────────────
            Glass effect 3 cheezein milke banate hain:
            1. backdrop-blur-xl   = card ke PEECHE ka scene blur ho
            2. bg rgba(.78 alpha) = semi-transparent dark background
            3. inset box-shadow   = top edge pe white line (glass reflection)
            border rgba(.3 alpha) = subtle purple outline
        ─────────────────────────────────────────────────────── */}
        <div className="relative rounded-3xl p-10 text-center min-w-[360px] backdrop-blur-xl"
          style={{
            background: 'rgba(12,12,28,0.78)',
            border: '1px solid rgba(139,92,246,.3)',
            boxShadow:
              '0 0 60px rgba(99,102,241,.15),' +      /* outer purple glow */
              '0 0 120px rgba(139,92,246,.08),' +     /* wider soft glow   */
              'inset 0 1px 0 rgba(255,255,255,.07)'   /* top glass edge    */
          }}>

          {/* Title
              tracking-[.5em] = wide letter spacing (spaced out feel)
              textShadow = title ke around bhi purple glow */}
          <p className="font-orbitron text-xs font-bold tracking-[.5em] uppercase text-violet-400 mb-8"
            style={{ textShadow: '0 0 20px rgba(139,92,246,.6)' }}>
            ⏱ Chrono
          </p>

          {/* ── TIME DISPLAY (MM : SS) ───────────────────────────
              GRADIENT TEXT TRICK:
              1. bg-gradient-to-br  = diagonal gradient background banao
              2. bg-clip-text       = wo gradient sirf text shape mein clip karo
              3. text-transparent   = original text color hatao
              Result: text ke andar gradient dikhta hai!

              pulse-running class tabhi add hoti hai jab isrunning=true
              = timer chalne par digits glow karne lagti hain
          ─────────────────────────────────────────────────────── */}
          <div className="flex items-center justify-center gap-3 mb-2">

            {/* Minutes block */}
            <div className="flex flex-col items-center gap-1">
              <span className={`font-orbitron text-8xl font-black leading-none tabular-nums
                bg-gradient-to-br from-slate-200 via-violet-300 to-blue-400
                bg-clip-text text-transparent
                ${isrunning ? 'pulse-running' : ''}`}>
                {String(mins).padStart(2, '0')}  {/* padStart = "5" ko "05" banao */}
              </span>
              <span className="text-[.6rem] tracking-[.3em] uppercase text-slate-500">min</span>
            </div>

            {/* Blinking colon separator
                blink class = step-end timing se hard on/off effect */}
            <span className="blink font-orbitron text-6xl font-black text-violet-500 leading-none -mt-4">:</span>

            {/* Seconds block */}
            <div className="flex flex-col items-center gap-1">
              <span className={`font-orbitron text-8xl font-black leading-none tabular-nums
                bg-gradient-to-br from-slate-200 via-violet-300 to-blue-400
                bg-clip-text text-transparent
                ${isrunning ? 'pulse-running' : ''}`}>
                {String(secs).padStart(2, '0')}
              </span>
              <span className="text-[.6rem] tracking-[.3em] uppercase text-slate-500">sec</span>
            </div>
          </div>

          {/* Total seconds counter — small subtle text */}
          <p className="text-slate-600 text-sm tracking-widest mt-3">{second} seconds elapsed</p>

          {/* ── STATUS INDICATOR ────────────────────────────────
              Ek chota dot jo running/stopped state dikhata hai.
              Running = green + status-pulse animation + green glow
              Stopped = red + no animation + red glow
              boxShadow = dot ke around colored glow (not blur, glow)
          ─────────────────────────────────────────────────────── */}
          <div className="flex items-center justify-center gap-2 mt-4">
            <div
              className={`w-2 h-2 rounded-full ${isrunning ? 'bg-green-400 status-pulse' : 'bg-red-500'}`}
              style={{ boxShadow: isrunning ? '0 0 8px #4ade80' : '0 0 8px rgba(239,68,68,.8)' }}
            />
            <span className="text-slate-500 text-[.7rem] tracking-[.25em] uppercase font-orbitron">
              {isrunning ? 'Running' : 'Standby'}
            </span>
          </div>
        </div>

        {/* ── BUTTONS ───────────────────────────────────────────
            hover:-translate-y-0.5 = hover pe thoda upar uthta hai
            active:scale-95        = click pe thoda chota hota hai
            transition-all         = sab changes smoothly animate hon

            START  — solid violet gradient + violet shadow
            STOP   — transparent bg + red border + red text
            RESET  — transparent bg + slate border + slate text
        ─────────────────────────────────────────────────────── */}
        <div className="flex gap-4">

          {/* Start Button — most prominent, solid fill */}
          <button onClick={starttimer}
            className="font-orbitron text-[.6rem] font-bold tracking-[.2em] uppercase
              px-7 py-3.5 rounded-xl text-white cursor-pointer
              transition-all duration-200 hover:-translate-y-0.5 active:scale-95
              bg-gradient-to-br from-violet-600 to-indigo-600
              hover:from-violet-500 hover:to-indigo-500
              shadow-lg shadow-violet-900/50">
            Start
          </button>

          {/* Stop Button — ghost style with red accent */}
          <button onClick={stoptimer}
            className="font-orbitron text-[.6rem] font-bold tracking-[.2em] uppercase
              px-7 py-3.5 rounded-xl text-red-400 hover:text-red-300 cursor-pointer
              transition-all duration-200 hover:-translate-y-0.5 active:scale-95
              border border-red-500/30 hover:border-red-400/60
              bg-slate-950/80">
            Stop
          </button>

          {/* Reset Button — most subtle, slate color */}
          <button onClick={resettimer}
            className="font-orbitron text-[.6rem] font-bold tracking-[.2em] uppercase
              px-7 py-3.5 rounded-xl text-slate-400 hover:text-slate-200 cursor-pointer
              transition-all duration-200 hover:-translate-y-0.5 active:scale-95
              border border-slate-700/40 hover:border-slate-500/60
              bg-slate-950/80">
            Reset
          </button>
        </div>
      </div>
    </>
  )
}