import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, animate } from "framer-motion";

// ─────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────

const slides = [
  "hook",        // Pregunta retórica — ¿Cuántos PEPs se escapan?
  "pain",        // El dolor actual (As-Is)
  "solution",    // Ecosistema Híbrido (To-Be)
  "uipath",      // UiPath — el brazo mecánico
  "gemini",      // Gemini — el cerebro cognitivo
  "chat",        // Interfaz de consulta
  "lifecycle",   // Ciclo de vida — Dev, QA, Prod
  "close",       // Cierre — Cumplimiento Inteligente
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

function AmbientGlow({ color = "#FFB300", size = 600, opacity = "0A" }) {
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

function Label({ children, color = "#FFB300", custom = 0 }) {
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

// Floating particle component for visual flair
function FloatingParticles({ color = "#FFB300", count = 6 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: [0, 0.3, 0],
            y: [20, -60, -120],
            x: [0, (i % 2 === 0 ? 15 : -15), 0],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            delay: i * 0.8,
            ease: "easeInOut",
          }}
          style={{
            position: "absolute",
            width: 4,
            height: 4,
            borderRadius: "50%",
            background: color,
            left: `${15 + i * 12}%`,
            bottom: "20%",
            pointerEvents: "none",
          }}
        />
      ))}
    </>
  );
}

// ─────────────────────────────────────────────
// SLIDES
// ─────────────────────────────────────────────

// SLIDE 1 — Hook: pregunta retórica sobre PEPs
function HookSlide() {
  const [startSecond, setStartSecond] = useState(false);

  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"100vh", width:"100%", position:"relative", overflow:"hidden" }}>
      <AmbientGlow color="#FFB300" size={700} opacity="08" />
      <GridBg opacity={0.025} />
      <FloatingParticles color="#FFB300" count={5} />

      <Label color="#FFB300" custom={0}>SARLAF · AUTOMATIZACIÓN PEP</Label>

      <BigTitle custom={1} style={{ marginBottom: 32, fontWeight: 300, minHeight: "clamp(50px, 8vw, 100px)" }}>
        <Typewriter
          text="¿Cuántos PEPs se escapan"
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
              color: "#FF6B6B", textAlign: "center",
              letterSpacing: "-0.02em", lineHeight: 1.1,
              maxWidth: 820, marginBottom: 0,
            }}>
            <Typewriter
              text="de la revisión manual?"
              speed={50}
              delay={200}
              showCursor={true}
            />
          </motion.h1>
        )}
      </div>

      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={4}
        style={{ marginTop: 48, display: "flex", gap: 16, alignItems: "center" }}>
        {["Decreto 830/2021", "SARLAF", "Debida Diligencia"].map((t) => (
          <span key={t} style={{ padding: "6px 16px", border: "1px solid rgba(255,179,0,0.25)", borderRadius: 100, fontSize: 11, fontFamily: "'DM Mono', monospace", color: "rgba(255,179,0,0.5)", letterSpacing: "0.08em" }}>{t}</span>
        ))}
      </motion.div>

      <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={5}
        style={{ position:"absolute", bottom:40, fontFamily:"'DM Mono', monospace", fontSize:11, color:"rgba(255,255,255,0.18)", letterSpacing:"0.2em" }}>
        PRESIONA → PARA CONTINUAR
      </motion.p>
    </div>
  );
}

// SLIDE 2 — El dolor actual (As-Is)
function PainSlide() {
  const painPoints = [
    { icon: "🔍", title: "Búsqueda manual", desc: "Google y portales gubernamentales. Descentralizada y sin trazabilidad.", color: "#FF6B6B" },
    { icon: "📄", title: "Lectura humana de PDFs", desc: "Extensos manuales de funciones, decretos y resoluciones desde 2020.", color: "#FF8A65" },
    { icon: "⚠️", title: "Falsos negativos", desc: "Error humano al identificar Cargo, Dependencia y Entrada.", color: "#FFD54F" },
  ];

  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"100vh", position:"relative", overflow:"hidden" }}>
      <AmbientGlow color="#FF6B6B" size={550} opacity="07" />
      <GridBg opacity={0.02} />
      <Label color="#FF6B6B" custom={0}>EL DOLOR ACTUAL · AS-IS</Label>

      <BigTitle custom={1} style={{ fontWeight: 300, marginBottom: 8, maxWidth: 700 }}>
        Proceso manual,
      </BigTitle>
      <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={1.5}
        style={{ fontFamily: "'Georgia', serif", fontSize: "clamp(36px, 5.5vw, 68px)", fontWeight: 700, fontStyle: "italic", color: "#FF6B6B", textAlign: "center", letterSpacing: "-0.02em", marginBottom: 48 }}>
        riesgo permanente.
      </motion.h1>

      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={2}
        style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, maxWidth: 720, width: "100%", padding: "0 24px" }}>
        {painPoints.map((p, i) => (
          <motion.div key={p.title}
            variants={fadeUp} initial="hidden" animate="visible" custom={2.5 + i * 0.2}
            whileHover={{ scale: 1.04, borderColor: p.color + "66" }}
            style={{ border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: "28px 18px", background: "rgba(255,255,255,0.02)", textAlign: "center", transition: "border-color 0.2s ease" }}>
            <div style={{ fontSize: 32, marginBottom: 14 }}>{p.icon}</div>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: p.color, letterSpacing: "0.15em", marginBottom: 10 }}>{p.title.toUpperCase()}</p>
            <p style={{ fontFamily: "Georgia, serif", fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>{p.desc}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Desgaste visual */}
      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={4}
        style={{ marginTop: 36, border: "1px solid #FF6B6B33", borderRadius: 100, padding: "10px 28px", background: "rgba(255,107,107,0.04)" }}>
        <p style={{ fontFamily: "Georgia, serif", fontSize: 14, color: "rgba(255,255,255,0.5)" }}>
          Documentos desde <span style={{ color: "#FF6B6B", fontWeight: 600 }}>2020</span> hasta hoy — revisión interminable
        </p>
      </motion.div>
    </div>
  );
}

// SLIDE 3 — La solución: Ecosistema Híbrido
function SolutionSlide() {
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"100vh", position:"relative", overflow:"hidden" }}>
      <AmbientGlow color="#00E5FF" size={650} opacity="09" />
      <GridBg opacity={0.03} />
      <FloatingParticles color="#00E5FF" count={4} />
      <Label color="#00E5FF" custom={0}>LA SOLUCIÓN · TO-BE</Label>

      <BigTitle custom={1} style={{ fontWeight: 300, marginBottom: 8 }}>
        Ecosistema
      </BigTitle>
      <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={1.5}
        style={{ fontFamily: "'Georgia', serif", fontSize: "clamp(44px, 7vw, 88px)", fontWeight: 700, fontStyle: "italic", color: "#00E5FF", textAlign: "center", letterSpacing: "-0.02em", marginBottom: 20 }}>
        Automatizado Híbrido
      </motion.h1>

      <Sub custom={2} style={{ fontSize: "clamp(16px, 2vw, 22px)", marginBottom: 48 }}>
        Segmentamos las tareas según la tecnología más eficiente.
      </Sub>

      {/* Three pillars */}
      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={3}
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, maxWidth: 780, width: "100%", padding: "0 24px" }}>
        {[
          { icon: "🤖", label: "UiPath RPA", desc: "Scraping web, descarga de PDFs, gestión de excepciones y orquestación en BD.", color: "#FF9100" },
          { icon: "🧠", label: "Google Gemini", desc: "OCR avanzado y análisis semántico. Lee y abstrae PEPs sin importar el formato.", color: "#B388FF" },
          { icon: "💬", label: "Chat de Consulta", desc: "Busca primero en BD local. Si no existe, activa al robot en tiempo real.", color: "#69FF94" },
        ].map((item) => (
          <motion.div key={item.label}
            whileHover={{ scale: 1.03, borderColor: item.color }}
            style={{ border: `1px solid ${item.color}33`, borderRadius: 14, padding: "28px 18px", background: `${item.color}08`, transition: "border-color 0.2s ease", textAlign: "center" }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>{item.icon}</div>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: item.color, letterSpacing: "0.12em", marginBottom: 10 }}>{item.label.toUpperCase()}</p>
            <p style={{ fontFamily: "Georgia, serif", fontSize: 13, color: "rgba(255,255,255,0.55)", lineHeight: 1.6 }}>{item.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

// SLIDE 4 — UiPath: el brazo mecánico
function UipathSlide() {
  const steps = [
    { step: "01", action: "Navega a portales gubernamentales", detail: "Función Pública, DAFP, SIGEP" },
    { step: "02", action: "Descarga PDFs automáticamente", detail: "Manuales de funciones, decretos, resoluciones" },
    { step: "03", action: "Gestiona excepciones", detail: "Reintentos, logs, alertas al equipo" },
    { step: "04", action: "Orquesta la base de datos", detail: "Almacena, indexa y actualiza registros" },
  ];

  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"100vh", position:"relative", overflow:"hidden" }}>
      <AmbientGlow color="#FF9100" size={500} opacity="08" />
      <GridBg opacity={0.025} />
      <Label color="#FF9100" custom={0}>COMPONENTE 1 · RPA TRADICIONAL</Label>

      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.5}
        style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 12 }}>
        <span style={{ fontSize: 44 }}>🤖</span>
        <span style={{ fontFamily: "'Georgia', serif", fontSize: "clamp(48px, 8vw, 80px)", fontWeight: 700, color: "#FF9100", lineHeight: 1 }}>UiPath</span>
      </motion.div>

      <Sub custom={1.5} style={{ marginBottom: 40, fontSize: 18 }}>
        El brazo mecánico. Scraping, descargas y orquestación.
      </Sub>

      {/* Pipeline steps */}
      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={2}
        style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 560, width: "100%", padding: "0 24px" }}>
        {steps.map((s, i) => (
          <motion.div key={s.step}
            variants={fadeUp} initial="hidden" animate="visible" custom={2.2 + i * 0.15}
            whileHover={{ x: 8, borderColor: "#FF910055" }}
            style={{
              display: "flex", alignItems: "center", gap: 16,
              border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12,
              padding: "14px 18px", background: "rgba(255,145,0,0.03)",
              transition: "all 0.2s ease",
            }}>
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 20, fontWeight: 700, color: "#FF9100", opacity: 0.5, minWidth: 36 }}>{s.step}</span>
            <div>
              <p style={{ fontFamily: "Georgia, serif", fontSize: 15, color: "#fff", marginBottom: 2 }}>{s.action}</p>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.3)" }}>{s.detail}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

// SLIDE 5 — Google Gemini: el cerebro cognitivo
function GeminiSlide() {
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowResult(true), 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"100vh", position:"relative", overflow:"hidden" }}>
      <AmbientGlow color="#B388FF" size={550} opacity="09" />
      <GridBg opacity={0.025} />
      <FloatingParticles color="#B388FF" count={4} />
      <Label color="#B388FF" custom={0}>COMPONENTE 2 · IA COGNITIVA</Label>

      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.5}
        style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 12 }}>
        <span style={{ fontSize: 44 }}>🧠</span>
        <span style={{ fontFamily: "'Georgia', serif", fontSize: "clamp(48px, 8vw, 80px)", fontWeight: 700, color: "#B388FF", lineHeight: 1 }}>Gemini</span>
      </motion.div>

      <Sub custom={1.5} style={{ marginBottom: 36, fontSize: 18 }}>
        OCR avanzado + análisis semántico. Lee cualquier formato.
      </Sub>

      {/* Simulated AI processing */}
      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={2}
        style={{ width: "100%", maxWidth: 520, border: "1px solid rgba(179,136,255,0.2)", borderRadius: 16, overflow: "hidden", background: "rgba(179,136,255,0.04)" }}>
        {/* Input section */}
        <div style={{ padding: "14px 20px", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 14, opacity: 0.4 }}>📄</span>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "rgba(255,255,255,0.4)" }}>decreto_830_2021_manual_funciones.pdf</span>
        </div>

        {/* Processing */}
        <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
          <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, color: "#B388FF", letterSpacing: "0.2em", marginBottom: 10 }}>ANÁLISIS SEMÁNTICO</p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["Cargo", "Dependencia", "Fecha Entrada"].map((tag, i) => (
              <motion.span key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + i * 0.3, duration: 0.4 }}
                style={{
                  padding: "4px 12px", borderRadius: 6,
                  background: "rgba(179,136,255,0.15)",
                  border: "1px solid rgba(179,136,255,0.3)",
                  fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#B388FF",
                }}>
                {tag}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Result */}
        <AnimatePresence>
          {showResult && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              style={{ padding: "16px 20px", background: "rgba(179,136,255,0.06)" }}>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, color: "#69FF94", letterSpacing: "0.2em", marginBottom: 10 }}>✓ PEP IDENTIFICADO</p>
              <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "4px 12px", fontFamily: "Georgia, serif", fontSize: 13 }}>
                <span style={{ color: "rgba(255,255,255,0.3)" }}>Cargo:</span>
                <span style={{ color: "#fff" }}>Director General</span>
                <span style={{ color: "rgba(255,255,255,0.3)" }}>Dependencia:</span>
                <span style={{ color: "#fff" }}>Min. de Hacienda</span>
                <span style={{ color: "rgba(255,255,255,0.3)" }}>Entrada:</span>
                <span style={{ color: "#fff" }}>2023-03-15</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <Sub custom={4} style={{ marginTop: 24, fontSize: 13 }}>
        Sin importar la estructura del documento. <span style={{ color: "#B388FF" }}>Precisión cognitiva.</span>
      </Sub>
    </div>
  );
}

// SLIDE 6 — Chat de búsqueda: la interfaz del usuario
function ChatSlide() {
  const messages = [
    { from: "user", text: "Buscar: Carlos Pérez Gómez — CC 1.023.456.789" },
    { from: "bot", text: "⚡ Verificando base de datos local...", delay: 600 },
    { from: "bot", text: "No encontrado en BD local. Activando robot UiPath para búsqueda en tiempo real...", delay: 1200 },
    { from: "bot", text: "✅ PEP confirmado — Cargo: Viceministro, Dependencia: MinInterior, Entrada: 2022-08-01. Registro indexado en BD.", delay: 1800 },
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
      <AmbientGlow color="#69FF94" size={500} opacity="08" />
      <GridBg opacity={0.025} />
      <Label color="#69FF94" custom={0}>COMPONENTE 3 · INTERFAZ DE USUARIO</Label>

      <BigTitle custom={1} style={{ fontWeight: 300, marginBottom: 4, fontSize: "clamp(36px, 5vw, 64px)" }}>
        Consulta instantánea
      </BigTitle>
      <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={1.5}
        style={{ fontFamily: "'Georgia', serif", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 700, fontStyle: "italic", color: "#69FF94", textAlign: "center", letterSpacing: "-0.02em", marginBottom: 32 }}>
        en tiempo real.
      </motion.h1>

      {/* Chat mock */}
      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={2}
        style={{ width: "100%", maxWidth: 440, border: "1px solid rgba(255,255,255,0.1)", borderRadius: 18, overflow: "hidden", background: "#0a0a0a" }}>
        {/* Header */}
        <div style={{ padding: "12px 16px", borderBottom: "1px solid rgba(255,255,255,0.07)", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,#69FF94,#00E5FF)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🔎</div>
          <div>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#fff", fontWeight: 600 }}>Consulta PEP · SARLAF</p>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, color: "#69FF94" }}>● sistema activo</p>
          </div>
        </div>
        {/* Messages */}
        <div style={{ padding: "12px 12px", display: "flex", flexDirection: "column", gap: 8, minHeight: 220 }}>
          {messages.slice(0, visible).map((msg, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              style={{
                alignSelf: msg.from === "user" ? "flex-end" : "flex-start",
                maxWidth: "85%", padding: "8px 12px", borderRadius: 12,
                background: msg.from === "user" ? "rgba(105,255,148,0.15)" : "rgba(255,255,255,0.07)",
                border: msg.from === "user" ? "1px solid rgba(105,255,148,0.25)" : "1px solid rgba(255,255,255,0.08)",
              }}>
              <p style={{ fontFamily: "Georgia, serif", fontSize: 12, color: "rgba(255,255,255,0.8)", lineHeight: 1.5 }}>{msg.text}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <Sub custom={4} style={{ marginTop: 20, fontSize: 13 }}>
        Primero BD local. Si no existe, <span style={{ color: "#69FF94" }}>el robot busca en vivo.</span>
      </Sub>
    </div>
  );
}

// SLIDE 7 — Ciclo de vida: Dev → QA → Prod
function LifecycleSlide() {
  const envs = [
    { name: "Desarrollo", icon: "🛠️", desc: "Construcción de flujos, conexión a fuentes, pruebas unitarias.", color: "#00E5FF", status: "BUILD" },
    { name: "QA / Pruebas", icon: "🧪", desc: "Validación de datos, pruebas de regresión, compliance check.", color: "#FFB300", status: "TEST" },
    { name: "Producción", icon: "🚀", desc: "Ejecución en vivo, monitoreo 24/7, alertas automáticas.", color: "#69FF94", status: "LIVE" },
  ];

  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"100vh", position:"relative", overflow:"hidden" }}>
      <AmbientGlow color="#00E5FF" size={500} opacity="07" />
      <GridBg opacity={0.025} />
      <Label color="#00E5FF" custom={0}>METODOLOGÍA · CICLO DE VIDA</Label>

      <BigTitle custom={1} style={{ fontWeight: 300, marginBottom: 8, fontSize: "clamp(36px, 5.5vw, 68px)", maxWidth: 700 }}>
        Tres ambientes
      </BigTitle>
      <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={1.5}
        style={{ fontFamily: "'Georgia', serif", fontSize: "clamp(32px, 5vw, 64px)", fontWeight: 700, fontStyle: "italic", color: "#00E5FF", textAlign: "center", letterSpacing: "-0.02em", marginBottom: 48 }}>
        aislados y seguros.
      </motion.h1>

      {/* Pipeline */}
      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={2.5}
        style={{ display: "flex", gap: 0, maxWidth: 780, width: "100%", padding: "0 24px", alignItems: "stretch" }}>
        {envs.map((env, i) => (
          <div key={env.name} style={{ display: "flex", alignItems: "stretch", flex: 1 }}>
            <motion.div
              variants={fadeUp} initial="hidden" animate="visible" custom={2.5 + i * 0.2}
              whileHover={{ scale: 1.03, borderColor: env.color }}
              style={{
                flex: 1,
                border: `1px solid ${env.color}33`,
                borderRadius: 14,
                padding: "28px 18px",
                background: `${env.color}06`,
                textAlign: "center",
                transition: "all 0.2s ease",
                position: "relative",
              }}>
              <div style={{ fontSize: 32, marginBottom: 10 }}>{env.icon}</div>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, color: env.color, letterSpacing: "0.2em", marginBottom: 6 }}>{env.status}</p>
              <p style={{ fontFamily: "Georgia, serif", fontSize: 18, color: "#fff", fontWeight: 600, marginBottom: 8 }}>{env.name}</p>
              <p style={{ fontFamily: "Georgia, serif", fontSize: 12, color: "rgba(255,255,255,0.4)", lineHeight: 1.5 }}>{env.desc}</p>
            </motion.div>
            {/* Arrow between cards */}
            {i < envs.length - 1 && (
              <div style={{ display: "flex", alignItems: "center", padding: "0 8px" }}>
                <motion.span
                  variants={fadeIn} initial="hidden" animate="visible" custom={3 + i * 0.3}
                  style={{ fontSize: 20, color: "rgba(255,255,255,0.15)" }}>→</motion.span>
              </div>
            )}
          </div>
        ))}
      </motion.div>

      <Sub custom={4} style={{ marginTop: 32, fontSize: 14, maxWidth: 500 }}>
        Segregación estricta para garantizar la <span style={{ color: "#00E5FF" }}>seguridad de la información</span> y el cumplimiento normativo.
      </Sub>
    </div>
  );
}

// SLIDE 8 — Cierre
function CloseSlide() {
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"100vh", width:"100%", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:700, height:700, borderRadius:"50%", background:"radial-gradient(circle, #FFB30008 0%, #00E5FF04 40%, transparent 70%)", pointerEvents:"none" }} />
      <FloatingParticles color="#FFB300" count={6} />

      <motion.div variants={fadeIn} initial="hidden" animate="visible" custom={0}
        style={{ width: 1, height: 80, background: "linear-gradient(to bottom, transparent, rgba(255,179,0,0.3))", marginBottom: 40 }} />

      <motion.h2 variants={fadeUp} initial="hidden" animate="visible" custom={1}
        style={{ fontFamily: "'Georgia',serif", fontSize: "clamp(42px,7vw,84px)", fontWeight: 300, color: "#ffffff", textAlign: "center", letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 8 }}>
        Cumplimiento
      </motion.h2>
      <motion.h2 variants={fadeUp} initial="hidden" animate="visible" custom={2}
        style={{ fontFamily: "'Georgia',serif", fontSize: "clamp(42px,7vw,84px)", fontWeight: 700, fontStyle: "italic", color: "#FFB300", textAlign: "center", letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 52 }}>
        Inteligente.
      </motion.h2>

      <motion.div variants={fadeIn} initial="hidden" animate="visible" custom={3} style={{ display: "flex", gap: 16, alignItems: "center" }}>
        {[
          { color: "#FF9100", label: "UiPath RPA" },
          { color: "#B388FF", label: "Google Gemini" },
          { color: "#69FF94", label: "Chat PEP" },
        ].map((item) => (
          <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: item.color, boxShadow: `0 0 12px ${item.color}` }} />
            <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 12, color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em" }}>{item.label}</span>
          </div>
        ))}
      </motion.div>

      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={4}
        style={{ marginTop: 48, border: "1px solid rgba(255,179,0,0.2)", borderRadius: 100, padding: "12px 36px", background: "rgba(255,179,0,0.04)" }}>
        <p style={{ fontFamily: "'Georgia', serif", fontStyle: "italic", fontSize: "clamp(16px, 2vw, 22px)", color: "rgba(255,255,255,0.6)" }}>
          De <span style={{ color: "#FF6B6B" }}>manual y riesgoso</span> a <span style={{ color: "#69FF94" }}>automatizado y trazable</span>.
        </p>
      </motion.div>

      <motion.div variants={fadeIn} initial="hidden" animate="visible" custom={5}
        style={{ width: 1, height: 80, background: "linear-gradient(to bottom, rgba(255,179,0,0.3), transparent)", marginTop: 40 }} />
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
      case "pain":       return <PainSlide />;
      case "solution":   return <SolutionSlide />;
      case "uipath":     return <UipathSlide />;
      case "gemini":     return <GeminiSlide />;
      case "chat":       return <ChatSlide />;
      case "lifecycle":  return <LifecycleSlide />;
      case "close":      return <CloseSlide />;
      default: return null;
    }
  };

  // Segment dots: problema vs solución vs cierre
  const problemSlides  = ["hook", "pain"];
  const solutionSlides = ["solution", "uipath", "gemini", "chat"];
  const closeSlides    = ["lifecycle", "close"];

  const getSection = () => {
    const s = slides[current];
    if (problemSlides.includes(s)) return "PROBLEMA";
    if (solutionSlides.includes(s)) return "SOLUCIÓN";
    return "METODOLOGÍA";
  };

  return (
    <div style={{ background: "#000", minHeight: "100vh", position: "relative", overflow: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .cursor { animation: blink 1s step-end infinite; }
        @keyframes blink { 50% { opacity: 0; } }
      `}</style>

      <AnimatePresence mode="wait">
        <motion.div key={current}
          initial={{ opacity: 0, x: direction * 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -40 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{ width: "100%", height: "100vh" }}>
          {renderSlide(slides[current])}
        </motion.div>
      </AnimatePresence>

      {/* Section label */}
      <div style={{ position: "fixed", top: 20, left: 24, zIndex: 100, fontFamily: "'DM Mono',monospace", fontSize: 9, letterSpacing: "0.25em", color: "rgba(255,255,255,0.2)" }}>
        {getSection()} · {current + 1}/{slides.length}
      </div>

      {/* Navigation dots */}
      <div style={{ position: "fixed", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 6, alignItems: "center", zIndex: 100 }}>
        {/* Problem dots */}
        {problemSlides.map((s) => {
          const idx = slides.indexOf(s);
          return (
            <button key={s} onClick={() => { setDirection(idx > current ? 1 : -1); setCurrent(idx); }}
              style={{ width: idx === current ? 22 : 5, height: 5, borderRadius: 100, background: idx === current ? "#FF6B6B" : "rgba(255,255,255,0.2)", border: "none", cursor: "pointer", transition: "all 0.3s ease", padding: 0 }} />
          );
        })}
        {/* Divider */}
        <div style={{ width: 1, height: 16, background: "rgba(255,255,255,0.15)", margin: "0 4px" }} />
        {/* Solution dots */}
        {solutionSlides.map((s) => {
          const idx = slides.indexOf(s);
          return (
            <button key={s} onClick={() => { setDirection(idx > current ? 1 : -1); setCurrent(idx); }}
              style={{ width: idx === current ? 22 : 5, height: 5, borderRadius: 100, background: idx === current ? "#00E5FF" : "rgba(255,255,255,0.2)", border: "none", cursor: "pointer", transition: "all 0.3s ease", padding: 0 }} />
          );
        })}
        {/* Divider */}
        <div style={{ width: 1, height: 16, background: "rgba(255,255,255,0.15)", margin: "0 4px" }} />
        {/* Close dots */}
        {closeSlides.map((s) => {
          const idx = slides.indexOf(s);
          return (
            <button key={s} onClick={() => { setDirection(idx > current ? 1 : -1); setCurrent(idx); }}
              style={{ width: idx === current ? 22 : 5, height: 5, borderRadius: 100, background: idx === current ? "#FFB300" : "rgba(255,255,255,0.2)", border: "none", cursor: "pointer", transition: "all 0.3s ease", padding: 0 }} />
          );
        })}
      </div>

      {/* Arrow buttons */}
      {[{ side: "left", dir: -1, disabled: current === 0, onClick: goPrev, label: "←" },
        { side: "right", dir: 1, disabled: current === slides.length - 1, onClick: goNext, label: "→" }].map(({ side, disabled, onClick, label }) => (
        <button key={side} onClick={onClick} disabled={disabled}
          style={{ position: "fixed", [side]: 24, top: "50%", transform: "translateY(-50%)", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: disabled ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.6)", width: 40, height: 40, borderRadius: "50%", cursor: disabled ? "default" : "pointer", fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s ease", zIndex: 100 }}>
          {label}
        </button>
      ))}
    </div>
  );
}