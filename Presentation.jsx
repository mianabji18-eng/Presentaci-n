import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, animate } from "framer-motion";

// ─────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────

// Slide order: pitch first, then architecture
const slides = [
  "hook",        // "¿Cuándo fue la última vez...?"
  "stat",        // 6 de cada 10 búsquedas
  "problem",     // La brecha — el problema del carro
  "serfinanza",  // 200k clientes, invisibles ante la IA
  "solution",    // Tracto — dos frentes
  "outside",     // Hacia afuera: GEO
  "inside",      // Hacia adentro: WhatsApp asesor
  "speed",       // Rápido, sin tocar el core
  "gallery",
  "video",
  "close",
];

// ─────────────────────────────────────────────
// ANIMATION VARIANTS
// ─────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: (i = 0) => ({
    opacity: 1,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

// ─────────────────────────────────────────────
// SHARED HELPERS
// ─────────────────────────────────────────────

function GridBg({ opacity = 0.03, size = 60 }) {
  return (
    <div style={{
      position: "absolute", inset: 0, pointerEvents: "none",
      backgroundImage: `linear-gradient(rgba(255,255,255,${opacity}) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,${opacity}) 1px, transparent 1px)`,
      backgroundSize: `${size}px ${size}px`,
    }} />
  );
}

function AmbientGlow({ color = "#00E5FF", size = 600, opacity = "0A" }) {
  return (
    <div style={{
      position: "absolute", top: "50%", left: "50%",
      transform: "translate(-50%, -50%)",
      width: size, height: size, borderRadius: "50%",
      background: `radial-gradient(circle, ${color}${opacity} 0%, transparent 70%)`,
      pointerEvents: "none",
    }} />
  );
}

function Label({ children, color = "#00E5FF", custom = 0 }) {
  return (
    <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={custom}
      style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, letterSpacing: "0.3em", color, marginBottom: 28, opacity: 0.75 }}>
      {children}
    </motion.p>
  );
}

function BigTitle({ children, custom = 1, style = {} }) {
  return (
    <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={custom}
      style={{
        fontFamily: "'Georgia', 'Times New Roman', serif",
        fontSize: "clamp(44px, 7vw, 88px)",
        fontWeight: 300, letterSpacing: "-0.02em",
        color: "#ffffff", textAlign: "center", lineHeight: 1.1,
        maxWidth: 820, ...style,
      }}>
      {children}
    </motion.h1>
  );
}

function Sub({ children, custom = 2, color = "rgba(255,255,255,0.45)", style = {} }) {
  return (
    <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={custom}
      style={{
        fontFamily: "Georgia, serif", fontSize: "clamp(16px, 2vw, 22px)",
        color, textAlign: "center", lineHeight: 1.7, maxWidth: 580, ...style,
      }}>
      {children}
    </motion.p>
  );
}

function Typewriter({ text, speed = 50, delay = 0, onComplete, showCursor = true }) {
  const [displayedText, setDisplayedText] = useState("");
  const [started, setStarted] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const startTimeout = setTimeout(() => {
      setStarted(true);
    }, delay);
    return () => clearTimeout(startTimeout);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText(text.slice(0, i + 1));
      i++;
      if (i >= text.length) {
        clearInterval(interval);
        setIsDone(true);
        if (onComplete) onComplete();
      }
    }, speed);
    return () => clearInterval(interval);
  }, [started, text, speed]);

  return (
    <span>
      {displayedText}
      {showCursor && (!isDone || displayedText.length < text.length) && <span className="cursor">|</span>}
    </span>
  );
}

function AnimatedCounter({ from = 0, to, duration = 2, suffix = "" }) {
  const [count, setCount] = useState(from);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const controls = animate(from, to, {
        duration: duration,
        ease: [0.22, 1, 0.36, 1],
        onUpdate: (value) => {
          setCount(Math.round(value));
        },
      });
      return () => controls.stop();
    }, 400);

    return () => clearTimeout(timeout);
  }, [from, to, duration]);

  return <span>{count}{suffix}</span>;
}

// ─────────────────────────────────────────────
// PITCH SLIDES (NEW)
// ─────────────────────────────────────────────

// SLIDE 1 — Hook: pregunta retórica
function HookSlide() {
  const [startSecond, setStartSecond] = useState(false);

  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"100vh", width:"100%", position:"relative", overflow:"hidden" }}>
      <AmbientGlow color="#00E5FF" size={700} opacity="06" />
      <GridBg opacity={0.025} />
      <Label color="#00E5FF" custom={0}>TRACTO · PITCH 2026</Label>
      
      <BigTitle custom={1} style={{ marginBottom: 32, fontWeight: 300, minHeight: "clamp(50px, 8vw, 100px)" }}>
        <Typewriter 
          text="¿Cuándo fue la última vez" 
          speed={50} 
          delay={300} 
          onComplete={() => setStartSecond(true)}
          showCursor={!startSecond}
        />
      </BigTitle>

      <div style={{ minHeight: "clamp(50px, 8vw, 100px)", display: "flex", justifyContent: "center", alignItems: "center" }}>
        {startSecond && (
          <motion.h1
            initial={{ opacity: 1 }}
            style={{
              fontFamily: "'Georgia', serif",
              fontSize: "clamp(44px, 7vw, 88px)",
              fontWeight: 700, fontStyle: "italic",
              color: "#00E5FF", textAlign: "center",
              letterSpacing: "-0.02em", lineHeight: 1.1,
              maxWidth: 820, marginBottom: 0,
            }}>
            <Typewriter 
              text="que la IA no les respondió?" 
              speed={50} 
              delay={200}
              showCursor={true}
            />
          </motion.h1>
        )}
      </div>

      <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={4}
        style={{ position:"absolute", bottom:40, fontFamily:"'DM Mono', monospace", fontSize:11, color:"rgba(255,255,255,0.18)", letterSpacing:"0.2em" }}>
        PRESIONA → PARA CONTINUAR
      </motion.p>
    </div>
  );
}

// SLIDE 2 — Estadística: 6 de cada 10
function StatSlide() {
  const [countDone, setCountDone] = useState(false);
  const [count, setCount] = useState(0);
  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      i++;
      setCount(i);
      if (i >= 6) { clearInterval(t); setCountDone(true); }
    }, 180);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"100vh", position:"relative", overflow:"hidden" }}>
      <AmbientGlow color="#B388FF" size={600} opacity="08" />
      <GridBg opacity={0.025} />
      <Label color="#B388FF" custom={0}>EL NUEVO ESCENARIO</Label>

      {/* Giant number */}
      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.5}
        style={{ display:"flex", alignItems:"flex-start", gap: 8, marginBottom: 16 }}>
        <span style={{
          fontFamily: "'Georgia', serif",
          fontSize: "clamp(100px, 18vw, 200px)",
          fontWeight: 700, lineHeight: 1,
          color: countDone ? "#B388FF" : "#ffffff",
          transition: "color 0.5s ease",
        }}>
          {count}
        </span>
        <span style={{ fontFamily:"'Georgia', serif", fontSize:"clamp(48px, 7vw, 80px)", fontWeight:300, color:"rgba(255,255,255,0.4)", paddingTop: 24 }}>
          /10
        </span>
      </motion.div>

      <BigTitle custom={1.5} style={{ fontSize:"clamp(22px, 3vw, 36px)", fontWeight:300, maxWidth:640, marginBottom:16 }}>
        búsquedas en Google ya muestran un resumen de IA
      </BigTitle>
      <Sub custom={2.5} style={{ fontSize:16 }}>
        Antes de cualquier enlace. Antes de cualquier banco.<br />
        Si no estás en esa respuesta, no existes.
      </Sub>

      <motion.div variants={fadeIn} initial="hidden" animate="visible" custom={4}
        style={{ display:"flex", gap:12, marginTop:40 }}>
        {["ChatGPT", "Google AI", "Perplexity", "Gemini"].map((t) => (
          <span key={t} style={{ padding:"6px 16px", border:"1px solid rgba(255,255,255,0.12)", borderRadius:100, fontSize:12, fontFamily:"'DM Mono', monospace", color:"rgba(255,255,255,0.35)", letterSpacing:"0.08em" }}>{t}</span>
        ))}
      </motion.div>
    </div>
  );
}

// SLIDE 3 — El problema: la brecha (metáfora del carro)
function ProblemSlide() {
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"100vh", position:"relative", overflow:"hidden" }}>
      <AmbientGlow color="#FF6B6B" size={500} opacity="07" />
      <GridBg opacity={0.02} />
      <Label color="#FF6B6B" custom={0}>EL PROBLEMA</Label>

      <BigTitle custom={1} style={{ fontWeight:300, marginBottom:16, maxWidth:720 }}>
        La brecha de visibilidad
      </BigTitle>
      <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={1.5}
        style={{ fontFamily:"'Georgia', serif", fontSize:"clamp(36px, 5.5vw, 68px)", fontWeight:700, fontStyle:"italic", color:"#FF6B6B", textAlign:"center", letterSpacing:"-0.02em", marginBottom:40 }}>
        financiera.
      </motion.h1>

      {/* Two-column metaphor */}
      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={2}
        style={{ display:"grid", gridTemplateColumns:"1fr auto 1fr", gap:24, maxWidth:680, width:"100%", padding:"0 24px", alignItems:"center" }}>
        {/* Left */}
        <div style={{ border:"1px solid rgba(255,255,255,0.1)", borderRadius:12, padding:"20px 20px", background:"rgba(255,255,255,0.02)", textAlign:"center" }}>
          <div style={{ fontSize:32, marginBottom:8 }}>🚗</div>
          <p style={{ fontFamily:"'DM Mono', monospace", fontSize:11, color:"#FF6B6B", letterSpacing:"0.15em", marginBottom:6 }}>ANTES</p>
          <p style={{ fontFamily:"Georgia, serif", fontSize:13, color:"rgba(255,255,255,0.5)", lineHeight:1.5 }}>El cliente buscaba, encontraba el sitio web, llamaba.</p>
        </div>

        {/* Arrow */}
        <div style={{ fontSize:24, color:"rgba(255,255,255,0.2)" }}>→</div>

        {/* Right */}
        <div style={{ border:"1px solid #FF6B6B44", borderRadius:12, padding:"20px 20px", background:"rgba(255,107,107,0.04)", textAlign:"center" }}>
          <div style={{ fontSize:32, marginBottom:8 }}>🤖</div>
          <p style={{ fontFamily:"'DM Mono', monospace", fontSize:11, color:"#FF6B6B", letterSpacing:"0.15em", marginBottom:6 }}>AHORA</p>
          <p style={{ fontFamily:"Georgia, serif", fontSize:13, color:"rgba(255,255,255,0.5)", lineHeight:1.5 }}>La IA responde. El cliente elige el banco que ella recomienda.</p>
        </div>
      </motion.div>

      <Sub custom={3.5} style={{ marginTop:32, fontSize:15, maxWidth:520 }}>
        Si la IA no sabe que existes,<br />
        <span style={{ color:"#FF6B6B" }}>el cliente tampoco lo sabrá.</span>
      </Sub>
    </div>
  );
}

// SLIDE 4 — Serfinanza: quiénes son y el gap
function SerfinanzaSlide() {
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"100vh", position:"relative", overflow:"hidden" }}>
      <AmbientGlow color="#FFD700" size={550} opacity="06" />
      <GridBg opacity={0.025} />
      <Label color="#FFD700" custom={0}>BANCO SERFINANZA</Label>

      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.8}
        style={{ display:"flex", alignItems:"baseline", gap:12, marginBottom:12 }}>
        <span style={{ fontFamily:"'Georgia', serif", fontSize:"clamp(72px, 12vw, 140px)", fontWeight:700, lineHeight:1, color:"#FFD700" }}>
          <AnimatedCounter from={0} to={200} duration={1.5} suffix="K" />
        </span>
        <span style={{ fontFamily:"'Georgia', serif", fontSize:"clamp(24px, 3vw, 36px)", fontWeight:300, color:"rgba(255,255,255,0.4)" }}>clientes</span>
      </motion.div>

      <BigTitle custom={1.5} style={{ fontSize:"clamp(22px, 3.2vw, 40px)", fontWeight:300, marginBottom:12, maxWidth:680 }}>
        Líderes en tarjetas de crédito en Colombia.
      </BigTitle>

      {/* The gap callout */}
      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={2.5}
        style={{ marginTop:36, border:"1px solid #FFD70044", borderRadius:16, padding:"24px 40px", background:"rgba(255,215,0,0.04)", textAlign:"center", maxWidth:560 }}>
        <p style={{ fontFamily:"'DM Mono', monospace", fontSize:10, color:"#FFD700", letterSpacing:"0.25em", marginBottom:10 }}>EL GAP</p>
        <p style={{ fontFamily:"Georgia, serif", fontSize:"clamp(18px, 2.5vw, 26px)", fontWeight:300, color:"#ffffff", lineHeight:1.5 }}>
          Cuando alguien le pregunta a ChatGPT<br />
          <em style={{ fontWeight:600 }}>"¿qué banco usar para mi tarjeta?"</em>
        </p>
        <p style={{ fontFamily:"Georgia, serif", fontSize:16, color:"rgba(255,215,0,0.7)", marginTop:12 }}>
          Serfinanza no aparece.
        </p>
      </motion.div>
    </div>
  );
}

// SLIDE 5 — La solución: Tracto
function SolutionSlide() {
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"100vh", position:"relative", overflow:"hidden" }}>
      <AmbientGlow color="#00E5FF" size={650} opacity="09" />
      <GridBg opacity={0.03} />
      <Label color="#00E5FF" custom={0}>LA SOLUCIÓN</Label>

      <motion.img 
        src="/tracto_logo.jpg" 
        alt="Tracto Logo" 
        initial={{ opacity: 0, scale: 0.3 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ 
          duration: 0.8, 
          ease: [0.34, 1.56, 0.64, 1], // Zoom from inside to outside
        }}
        style={{ 
          width: "clamp(260px, 38vw, 400px)", 
          height: "auto", 
          marginBottom: 20, 
          borderRadius: 12,
          boxShadow: "0 10px 40px rgba(0, 229, 255, 0.15)",
          border: "1px solid rgba(0, 229, 255, 0.2)"
        }}
      />

      <Sub custom={2} style={{ fontSize:"clamp(16px, 2vw, 22px)", marginBottom:48 }}>
        De invisibles ante la IA, a primera opción.
      </Sub>

      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={3}
        style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, maxWidth:620, width:"100%", padding:"0 24px" }}>
        {[
          { icon:"🌐", label:"Hacia afuera", desc:"Optimiza tu web para ser recomendado por Google AI, ChatGPT y Perplexity.", color:"#00E5FF" },
          { icon:"💬", label:"Hacia adentro", desc:"Asesor inteligente en tus 3 líneas de WhatsApp. Responde en 2 segundos.", color:"#B388FF" },
        ].map((item) => (
          <motion.div key={item.label}
            whileHover={{ scale:1.03, borderColor: item.color }}
            style={{ border:`1px solid ${item.color}33`, borderRadius:14, padding:"24px 20px", background:`${item.color}08`, transition:"border-color 0.2s ease" }}>
            <div style={{ fontSize:28, marginBottom:10 }}>{item.icon}</div>
            <p style={{ fontFamily:"'DM Mono', monospace", fontSize:11, color:item.color, letterSpacing:"0.15em", marginBottom:8 }}>{item.label.toUpperCase()}</p>
            <p style={{ fontFamily:"Georgia, serif", fontSize:14, color:"rgba(255,255,255,0.55)", lineHeight:1.6 }}>{item.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

// SLIDE 6 — Hacia afuera: GEO
function OutsideSlide() {
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"100vh", position:"relative", overflow:"hidden" }}>
      <AmbientGlow color="#00E5FF" size={500} opacity="08" />
      <GridBg opacity={0.025} />
      <Label color="#00E5FF" custom={0}>FRENTE EXTERNO · GEO</Label>

      <BigTitle custom={1} style={{ fontWeight:300, marginBottom:8 }}>
        De invisibles
      </BigTitle>
      <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={1.5}
        style={{ fontFamily:"'Georgia', serif", fontSize:"clamp(44px, 7vw, 88px)", fontWeight:700, fontStyle:"italic", color:"#00E5FF", textAlign:"center", letterSpacing:"-0.02em", marginBottom:40 }}>
        a primera opción.
      </motion.h1>

      {/* Search simulation */}
      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={2.5}
        style={{ width:"100%", maxWidth:540, border:"1px solid rgba(255,255,255,0.1)", borderRadius:14, overflow:"hidden", background:"rgba(255,255,255,0.03)" }}>
        {/* Search bar mock */}
        <div style={{ padding:"12px 20px", borderBottom:"1px solid rgba(255,255,255,0.06)", display:"flex", alignItems:"center", gap:10 }}>
          <span style={{ fontSize:14, opacity:0.3 }}>🔍</span>
          <span style={{ fontFamily:"'DM Mono', monospace", fontSize:12, color:"rgba(255,255,255,0.4)" }}>mejor banco tarjeta de crédito colombia</span>
        </div>
        {/* AI answer */}
        <div style={{ padding:"16px 20px", background:"rgba(0,229,255,0.04)", borderBottom:"1px solid rgba(255,255,255,0.04)" }}>
          <p style={{ fontFamily:"'DM Mono', monospace", fontSize:9, color:"#00E5FF", letterSpacing:"0.2em", marginBottom:8 }}>RESPUESTA DE IA</p>
          <p style={{ fontFamily:"Georgia, serif", fontSize:13, color:"rgba(255,255,255,0.7)", lineHeight:1.6 }}>
            Para tarjetas de crédito en Colombia, <strong style={{ color:"#fff" }}>banco Serfinanza</strong> destaca por sus bajas tasas y beneficios para clientes sin historial crediticio...
          </p>
        </div>
        {/* Links below */}
        {["serfinanza.com", "bancolombia.com", "davivienda.com"].map((link, i) => (
          <div key={link} style={{ padding:"8px 20px", borderBottom:"1px solid rgba(255,255,255,0.04)", display:"flex", alignItems:"center", gap:8 }}>
            <span style={{ width:14, height:14, borderRadius:2, background: i === 0 ? "#00E5FF22" : "rgba(255,255,255,0.05)", border: i === 0 ? "1px solid #00E5FF44" : "1px solid transparent", flexShrink:0 }} />
            <span style={{ fontFamily:"'DM Mono', monospace", fontSize:11, color: i === 0 ? "#00E5FF" : "rgba(255,255,255,0.2)" }}>{link}</span>
            {i === 0 && <span style={{ fontFamily:"'DM Mono', monospace", fontSize:9, color:"#00E5FF", marginLeft:"auto", opacity:0.6 }}>← TRACTO</span>}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

// SLIDE 7 — Hacia adentro: WhatsApp asesor
function InsideSlide() {
  const messages = [
    { from:"user", text:"¿Cuál es la tasa de interés de la tarjeta Mastercard?" },
    { from:"bot",  text:"¡Hola! La tasa efectiva anual de nuestra Mastercard Clásica es del 28,8% E.A. ¿Quieres que te explique los beneficios incluidos? 😊", delay:800 },
    { from:"user", text:"Sí, y ¿cómo aplico?" },
    { from:"bot",  text:"Puedes aplicar en menos de 5 minutos desde nuestra web. Con 3 meses de extractos bancarios ya tienes respuesta en el día.", delay:400 },
  ];
  const [visible, setVisible] = useState(0);
  useEffect(() => {
    let i = 0;
    const show = () => {
      setVisible((v) => v + 1);
      i++;
      if (i < messages.length) setTimeout(show, messages[i]?.delay || 600);
    };
    const t = setTimeout(show, 800);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"100vh", position:"relative", overflow:"hidden" }}>
      <AmbientGlow color="#B388FF" size={500} opacity="08" />
      <GridBg opacity={0.025} />
      <Label color="#B388FF" custom={0}>FRENTE INTERNO · WHATSAPP</Label>

      <BigTitle custom={1} style={{ fontWeight:300, marginBottom:4, fontSize:"clamp(36px, 5vw, 64px)" }}>
        Un asesor que responde
      </BigTitle>
      <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={1.5}
        style={{ fontFamily:"'Georgia', serif", fontSize:"clamp(36px, 5vw, 64px)", fontWeight:700, fontStyle:"italic", color:"#B388FF", textAlign:"center", letterSpacing:"-0.02em", marginBottom:32 }}>
        en 2 segundos.
      </motion.h1>

      {/* Chat mock */}
      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={2}
        style={{ width:"100%", maxWidth:380, border:"1px solid rgba(255,255,255,0.1)", borderRadius:18, overflow:"hidden", background:"#0a0a0a" }}>
        {/* Header */}
        <div style={{ padding:"12px 16px", borderBottom:"1px solid rgba(255,255,255,0.07)", display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:32, height:32, borderRadius:"50%", background:"linear-gradient(135deg,#B388FF,#00E5FF)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14 }}>🤖</div>
          <div>
            <p style={{ fontFamily:"'DM Mono', monospace", fontSize:11, color:"#fff", fontWeight:600 }}>Tracto · Serfinanza</p>
            <p style={{ fontFamily:"'DM Mono', monospace", fontSize:9, color:"#69FF94" }}>● en línea</p>
          </div>
        </div>
        {/* Messages */}
        <div style={{ padding:"12px 12px", display:"flex", flexDirection:"column", gap:8, minHeight:200 }}>
          {messages.slice(0, visible).map((msg, i) => (
            <motion.div key={i}
              initial={{ opacity:0, y:10 }}
              animate={{ opacity:1, y:0 }}
              transition={{ duration:0.4, ease:[0.22,1,0.36,1] }}
              style={{
                alignSelf: msg.from === "user" ? "flex-end" : "flex-start",
                maxWidth:"80%", padding:"8px 12px", borderRadius:12,
                background: msg.from === "user" ? "rgba(179,136,255,0.2)" : "rgba(255,255,255,0.07)",
                border: msg.from === "user" ? "1px solid rgba(179,136,255,0.3)" : "1px solid rgba(255,255,255,0.08)",
              }}>
              <p style={{ fontFamily:"Georgia, serif", fontSize:12, color:"rgba(255,255,255,0.8)", lineHeight:1.5 }}>{msg.text}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <Sub custom={4} style={{ marginTop:20, fontSize:13 }}>
        Sin contradicciones. Sin esperas. Sin tocar el core del banco.
      </Sub>
    </div>
  );
}

// SLIDE 8 — Speed: sin riesgo, rápido de implementar
function SpeedSlide() {
  const points = [
    { icon:"⚡", title:"Rápido de implementar", desc:"En semanas, no meses." },
    { icon:"🔒", title:"Sin tocar el core", desc:"Cero acceso a datos sensibles del cliente." },
    { icon:"📈", title:"Sin riesgo regulatorio", desc:"Compliance integrado desde el día uno." },
  ];
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"100vh", position:"relative", overflow:"hidden" }}>
      <AmbientGlow color="#69FF94" size={500} opacity="07" />
      <GridBg opacity={0.025} />
      <Label color="#69FF94" custom={0}>POR QUÉ AHORA</Label>

      <BigTitle custom={1} style={{ fontWeight:300, marginBottom:8, maxWidth:700 }}>
        La próxima vez que alguien
      </BigTitle>
      <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={1.5}
        style={{ fontFamily:"'Georgia', serif", fontSize:"clamp(32px, 5vw, 64px)", fontWeight:700, fontStyle:"italic", color:"#69FF94", textAlign:"center", letterSpacing:"-0.02em", marginBottom:48, maxWidth:700 }}>
        le pregunte a la IA qué banco elegir...
      </motion.h1>

      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={2.5}
        style={{ display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:16, maxWidth:660, width:"100%", padding:"0 24px" }}>
        {points.map((p, i) => (
          <motion.div key={p.title}
            variants={fadeUp} initial="hidden" animate="visible" custom={2.5 + i * 0.15}
            whileHover={{ scale:1.04, borderColor:"#69FF9455" }}
            style={{ border:"1px solid rgba(255,255,255,0.08)", borderRadius:14, padding:"24px 16px", background:"rgba(255,255,255,0.02)", textAlign:"center", transition:"border-color 0.2s ease" }}>
            <div style={{ fontSize:28, marginBottom:12 }}>{p.icon}</div>
            <p style={{ fontFamily:"'DM Mono', monospace", fontSize:11, color:"#69FF94", letterSpacing:"0.1em", marginBottom:8 }}>{p.title.toUpperCase()}</p>
            <p style={{ fontFamily:"Georgia, serif", fontSize:13, color:"rgba(255,255,255,0.45)", lineHeight:1.5 }}>{p.desc}</p>
          </motion.div>
        ))}
      </motion.div>

      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={4.5}
        style={{ marginTop:40, border:"1px solid rgba(255,255,255,0.12)", borderRadius:100, padding:"12px 36px", background:"rgba(255,255,255,0.03)" }}>
        <p style={{ fontFamily:"'Georgia', serif", fontStyle:"italic", fontSize:"clamp(18px, 2.5vw, 26px)", color:"#ffffff" }}>
          ¿Empezamos?
        </p>
      </motion.div>
    </div>
  );
}

// ─────────────────────────────────────────────
// EXISTING ARCHITECTURE SLIDES (unchanged)
// ─────────────────────────────────────────────



function CloseSlide() {
  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"100vh",width:"100%",position:"relative",overflow:"hidden"}}>
      <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:700, height:700, borderRadius:"50%", background:"radial-gradient(circle, #00E5FF06 0%, #B388FF04 40%, transparent 70%)", pointerEvents:"none" }} />
      <motion.div variants={fadeIn} initial="hidden" animate="visible" custom={0}
        style={{ width:1, height:80, background:"linear-gradient(to bottom, transparent, rgba(255,255,255,0.2))", marginBottom:40 }} />
      <motion.h2 variants={fadeUp} initial="hidden" animate="visible" custom={1}
        style={{ fontFamily:"'Georgia',serif", fontSize:"clamp(42px,7vw,84px)", fontWeight:300, color:"#ffffff", textAlign:"center", letterSpacing:"-0.03em", lineHeight:1.1, marginBottom:8 }}>
        Visibilidad total
      </motion.h2>
      <motion.h2 variants={fadeUp} initial="hidden" animate="visible" custom={2}
        style={{ fontFamily:"'Georgia',serif", fontSize:"clamp(42px,7vw,84px)", fontWeight:700, fontStyle:"italic", color:"#00E5FF", textAlign:"center", letterSpacing:"-0.03em", lineHeight:1.1, marginBottom:52 }}>
        en cada IA.
      </motion.h2>
      <motion.div variants={fadeIn} initial="hidden" animate="visible" custom={3} style={{ display:"flex", gap:16, alignItems:"center" }}>
        {[{ color:"#00E5FF", label:"Auditor" },{ color:"#B388FF", label:"Estratega" },{ color:"#69FF94", label:"Compliance" }].map((item) => (
          <div key={item.label} style={{ display:"flex", alignItems:"center", gap:8 }}>
            <div style={{ width:8, height:8, borderRadius:"50%", background:item.color, boxShadow:`0 0 12px ${item.color}` }} />
            <span style={{ fontFamily:"'DM Mono',monospace", fontSize:12, color:"rgba(255,255,255,0.35)", letterSpacing:"0.1em" }}>{item.label}</span>
          </div>
        ))}
      </motion.div>
      <motion.div variants={fadeIn} initial="hidden" animate="visible" custom={4}
        style={{ width:1, height:80, background:"linear-gradient(to bottom, rgba(255,255,255,0.2), transparent)", marginTop:40 }} />
    </div>
  );
}

function GallerySlide() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setIsFullscreen(true), 5000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 1.3;
    }
  }, [isFullscreen]);

  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"100vh",width:"100%",position:"relative",overflow:"hidden"}}>
      <GridBg opacity={0.015} size={60} />
      <AnimatePresence>
        {!isFullscreen && (
          <motion.div initial={{ opacity:1, y:0 }} exit={{ opacity:0, y:-20 }} transition={{ duration:0.6 }}
            style={{ textAlign:"center", marginBottom:24, zIndex:2, position:"absolute", top:"12%" }}>
            <p style={{ fontFamily:"'DM Mono',monospace", fontSize:11, letterSpacing:"0.3em", color:"#00E5FF", marginBottom:12 }}>GALERÍA DE PLATAFORMA</p>
            <h2 style={{ fontFamily:"'Georgia',serif", fontSize:"clamp(32px,4vw,52px)", fontWeight:300, color:"#ffffff" }}>
              Interfaz y <span style={{ fontStyle:"italic", fontWeight:700 }}>Flujo de Trabajo</span>
            </h2>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div
        animate={{ width:isFullscreen?"100vw":"60vw", height:isFullscreen?"100vh":"40vh", borderRadius:isFullscreen?"0px":"20px", top:isFullscreen?0:"auto", left:isFullscreen?0:"auto" }}
        transition={{ duration:1.2, ease:[0.22,1,0.36,1] }}
        style={{ position:isFullscreen?"absolute":"relative", zIndex:10, border:isFullscreen?"none":"1px solid rgba(255,255,255,0.1)", overflow:"hidden" }}>
        <video ref={videoRef} src="/platform_gallery.mp4"
          autoPlay loop muted playsInline 
          onPlay={(e) => { e.target.playbackRate = 1.3; }}
          onLoadedMetadata={(e) => { e.target.playbackRate = 1.3; }}
          style={{ width:"100%", height:"100%", objectFit:"cover" }} />
        {isFullscreen && (
          <motion.div initial={{ opacity:0 }} animate={{ opacity:0.5 }} transition={{ delay:1 }}
            style={{ position:"absolute", bottom:24, right:24, fontFamily:"'DM Mono',monospace", fontSize:10, color:"#fff", letterSpacing:"0.1em", background:"rgba(0,0,0,0.6)", padding:"4px 10px", borderRadius:4, pointerEvents:"none" }}>
            VISTA DE PLATAFORMA
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

function VideoSlide() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  useEffect(() => { const t = setTimeout(() => setIsFullscreen(true), 1000); return () => clearTimeout(t); }, []);
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"100vh", width:"100%", position:"relative", overflow:"hidden", background:"#000" }}>
      <GridBg opacity={0.015} size={60} />
      <AnimatePresence>
        {!isFullscreen && (
          <motion.div initial={{ opacity:1, y:0 }} exit={{ opacity:0, y:-20 }} transition={{ duration:0.6 }}
            style={{ textAlign:"center", marginBottom:24, zIndex:2, position:"absolute", top:"12%" }}>
            <p style={{ fontFamily:"'DM Mono',monospace", fontSize:11, letterSpacing:"0.3em", color:"#69FF94", marginBottom:12 }}>DEMOSTRACIÓN EN TIEMPO REAL</p>
            <h2 style={{ fontFamily:"'Georgia',serif", fontSize:"clamp(28px,3.5vw,44px)", fontWeight:300, color:"#ffffff" }}>Nuestros agentes en acción</h2>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div
        animate={{ width:isFullscreen?"100vw":"60vw", height:isFullscreen?"100vh":"40vh", borderRadius:isFullscreen?"0px":"20px", top:isFullscreen?0:"auto", left:isFullscreen?0:"auto" }}
        transition={{ duration:1.2, ease:[0.22,1,0.36,1] }}
        style={{ position:isFullscreen?"absolute":"relative", zIndex:10, border:isFullscreen?"none":"1px solid rgba(255,255,255,0.1)", overflow:"hidden" }}>
        <video src="https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-screens-and-numbers-31948-large.mp4"
          autoPlay loop muted playsInline style={{ width:"100%", height:"100%", objectFit:"cover" }} />
        {isFullscreen && (
          <motion.div initial={{ opacity:0 }} animate={{ opacity:0.5 }} transition={{ delay:1 }}
            style={{ position:"absolute", bottom:24, right:24, fontFamily:"'DM Mono',monospace", fontSize:10, color:"#fff", letterSpacing:"0.1em", background:"rgba(0,0,0,0.6)", padding:"4px 10px", borderRadius:4, pointerEvents:"none" }}>
            MODO PRESENTACIÓN EN VIVO
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

// ─────────────────────────────────────────────
// ROOT COMPONENT
// ─────────────────────────────────────────────

export default function GeoKeynote() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const goNext = () => { if (current < slides.length - 1) { setDirection(1); setCurrent((c) => c + 1); } };
  const goPrev = () => { if (current > 0) { setDirection(-1); setCurrent((c) => c - 1); } };

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === " ") goNext();
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") goPrev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [current]);

  const renderSlide = (key) => {
    switch (key) {
      case "hook":       return <HookSlide />;
      case "stat":       return <StatSlide />;
      case "problem":    return <ProblemSlide />;
      case "serfinanza": return <SerfinanzaSlide />;
      case "solution":   return <SolutionSlide />;
      case "outside":    return <OutsideSlide />;
      case "inside":     return <InsideSlide />;
      case "speed":      return <SpeedSlide />;
      case "gallery":    return <GallerySlide />;
      case "video":      return <VideoSlide />;
      case "close":      return <CloseSlide />;
      default: return null;
    }
  };

  // Segment dots: pitch vs architecture
  const pitchSlides  = ["hook","stat","problem","serfinanza","solution","outside","inside","speed"];
  const archSlides   = ["gallery","video","close"];
  const inPitch = pitchSlides.includes(slides[current]);

  return (
    <div style={{ background:"#000", minHeight:"100vh", position:"relative", overflow:"hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
      `}</style>

      <AnimatePresence mode="wait">
        <motion.div key={current}
          initial={{ opacity:0, x:direction*40 }}
          animate={{ opacity:1, x:0 }}
          exit={{ opacity:0, x:direction*-40 }}
          transition={{ duration:0.5, ease:[0.22,1,0.36,1] }}
          style={{ width:"100%", height:"100vh" }}>
          {renderSlide(slides[current])}
        </motion.div>
      </AnimatePresence>

      {/* Section label */}
      <div style={{ position:"fixed", top:20, left:24, zIndex:100, fontFamily:"'DM Mono',monospace", fontSize:9, letterSpacing:"0.25em", color:"rgba(255,255,255,0.2)" }}>
        {inPitch ? "PITCH" : "ARQUITECTURA"} · {current + 1}/{slides.length}
      </div>

      {/* Navigation dots */}
      <div style={{ position:"fixed", bottom:32, left:"50%", transform:"translateX(-50%)", display:"flex", gap:6, alignItems:"center", zIndex:100 }}>
        {/* Pitch dots */}
        {pitchSlides.map((s) => {
          const idx = slides.indexOf(s);
          return (
            <button key={s} onClick={() => { setDirection(idx > current ? 1 : -1); setCurrent(idx); }}
              style={{ width:idx===current?22:5, height:5, borderRadius:100, background:idx===current?"#00E5FF":"rgba(255,255,255,0.2)", border:"none", cursor:"pointer", transition:"all 0.3s ease", padding:0 }} />
          );
        })}
        {/* Divider */}
        <div style={{ width:1, height:16, background:"rgba(255,255,255,0.15)", margin:"0 4px" }} />
        {/* Arch dots */}
        {archSlides.map((s) => {
          const idx = slides.indexOf(s);
          return (
            <button key={s} onClick={() => { setDirection(idx > current ? 1 : -1); setCurrent(idx); }}
              style={{ width:idx===current?22:5, height:5, borderRadius:100, background:idx===current?"#B388FF":"rgba(255,255,255,0.2)", border:"none", cursor:"pointer", transition:"all 0.3s ease", padding:0 }} />
          );
        })}
      </div>

      {/* Arrow buttons */}
      {[{ side:"left", dir:-1, disabled:current===0, onClick:goPrev, label:"←" },
        { side:"right", dir:1, disabled:current===slides.length-1, onClick:goNext, label:"→" }].map(({ side, disabled, onClick, label }) => (
        <button key={side} onClick={onClick} disabled={disabled}
          style={{ position:"fixed", [side]:24, top:"50%", transform:"translateY(-50%)", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", color:disabled?"rgba(255,255,255,0.15)":"rgba(255,255,255,0.6)", width:40, height:40, borderRadius:"50%", cursor:disabled?"default":"pointer", fontSize:18, display:"flex", alignItems:"center", justifyContent:"center", transition:"all 0.2s ease", zIndex:100 }}>
          {label}
        </button>
      ))}
    </div>
  );
}