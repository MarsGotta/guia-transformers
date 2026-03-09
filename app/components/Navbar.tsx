"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Brain,
  Zap,
  Layers,
  Scissors,
  Calculator,
  GitCompare,
  Network,
  ArrowRightLeft,
  AppWindow,
  HelpCircle,
  FlaskConical,
  Package,
  ClipboardList,
  AlertTriangle,
  Dumbbell,
  BookOpenCheck,
  GraduationCap,
  Home,
} from "lucide-react";

interface SeccionInfo {
  id: string;
  label: string;
  icon: React.ElementType;
  grupo: string;
}

const secciones: SeccionInfo[] = [
  { id: "inicio", label: "Inicio", icon: Home, grupo: "" },
  // Fundamentos
  { id: "transformers", label: "Transformers", icon: Zap, grupo: "Fundamentos" },
  { id: "arquitectura", label: "Arquitectura", icon: Layers, grupo: "Fundamentos" },
  { id: "tokenizacion", label: "Tokenizacion", icon: Scissors, grupo: "Deep Dive" },
  { id: "atencion-math", label: "Atencion", icon: Calculator, grupo: "Deep Dive" },
  // Modelos
  { id: "bert-vs-gpt", label: "BERT vs GPT", icon: GitCompare, grupo: "Modelos" },
  { id: "familia-transformers", label: "Familia", icon: Network, grupo: "Modelos" },
  { id: "transfer-learning", label: "Transfer Learning", icon: ArrowRightLeft, grupo: "Modelos" },
  // Aplicaciones
  { id: "aplicaciones", label: "Aplicaciones", icon: AppWindow, grupo: "Aplicaciones" },
  { id: "question-answering", label: "Question Answering", icon: HelpCircle, grupo: "Aplicaciones" },
  { id: "qa-demo", label: "Demo QA", icon: FlaskConical, grupo: "Aplicaciones" },
  // Practico
  { id: "huggingface", label: "HuggingFace", icon: Package, grupo: "Practico" },
  { id: "caso-practico", label: "Caso Practico", icon: ClipboardList, grupo: "Practico" },
  { id: "errores-comunes", label: "Tips y Errores", icon: AlertTriangle, grupo: "Practico" },
  // Evaluacion
  { id: "ejercicios", label: "Ejercicios", icon: Dumbbell, grupo: "Evaluacion" },
  { id: "glosario", label: "Glosario", icon: BookOpenCheck, grupo: "Evaluacion" },
  { id: "quiz", label: "Quiz", icon: GraduationCap, grupo: "Evaluacion" },
];

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);
  const [seccionActiva, setSeccionActiva] = useState("inicio");

  useEffect(() => {
    const handleScroll = () => {
      const sectionElements = secciones.map((s) => ({
        id: s.id,
        el: document.getElementById(s.id),
      }));

      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const el = sectionElements[i].el;
        if (el && el.getBoundingClientRect().top <= 150) {
          setSeccionActiva(sectionElements[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setAbierto(false);
  };

  // Group sections by grupo
  const grupos: { nombre: string; items: SeccionInfo[] }[] = [];
  let currentGroup: string | null = null;
  secciones.forEach((s) => {
    if (s.grupo !== currentGroup) {
      currentGroup = s.grupo;
      grupos.push({ nombre: s.grupo, items: [] });
    }
    grupos[grupos.length - 1].items.push(s);
  });

  // Find current section info for the top bar
  const currentSection = secciones.find((s) => s.id === seccionActiva);
  const CurrentIcon = currentSection?.icon || Brain;

  // Calculate progress
  const currentIdx = secciones.findIndex((s) => s.id === seccionActiva);
  const progress = ((currentIdx + 1) / secciones.length) * 100;

  return (
    <>
      {/* ====== Top bar (always visible) ====== */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-[#0f0f1a]/90 backdrop-blur-xl border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14">
            {/* Left: toggle + logo */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setAbierto(!abierto)}
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all"
              >
                {abierto ? <X size={18} /> : <Menu size={18} />}
              </button>
              <div className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-indigo-400" />
                <span className="font-bold text-sm hidden sm:inline">
                  <span className="text-indigo-400">NLP</span>{" "}
                  <span className="text-white">Guide</span>
                </span>
              </div>
            </div>

            {/* Center: current section */}
            <div className="flex items-center gap-2 text-sm">
              <CurrentIcon className="w-4 h-4 text-indigo-400" />
              <span className="text-gray-300 font-medium truncate max-w-[200px]">
                {currentSection?.label || "Inicio"}
              </span>
            </div>

            {/* Right: progress */}
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-500 hidden sm:inline">
                {currentIdx + 1}/{secciones.length}
              </span>
              <div className="w-16 sm:w-24 h-1.5 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-indigo-500 rounded-full"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                />
              </div>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* ====== Sidebar overlay ====== */}
      <AnimatePresence>
        {abierto && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
              onClick={() => setAbierto(false)}
            />

            {/* Sidebar */}
            <motion.aside
              initial={{ x: -320, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -320, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="fixed top-0 left-0 bottom-0 z-50 w-72 bg-[#0c0c18] border-r border-white/10 flex flex-col"
            >
              {/* Sidebar header */}
              <div className="flex items-center justify-between px-5 h-14 border-b border-white/10 flex-shrink-0">
                <div className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-indigo-400" />
                  <span className="font-bold text-sm">
                    <span className="text-indigo-400">NLP</span>{" "}
                    <span className="text-white">Guide</span>
                  </span>
                </div>
                <button
                  onClick={() => setAbierto(false)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:text-white hover:bg-white/10 transition-all"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Progress bar */}
              <div className="px-5 py-3 border-b border-white/5 flex-shrink-0">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] text-gray-500 uppercase tracking-wider">
                    Progreso
                  </span>
                  <span className="text-[10px] text-gray-500">
                    {currentIdx + 1} de {secciones.length}
                  </span>
                </div>
                <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-indigo-500 rounded-full"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
              </div>

              {/* Navigation items */}
              <div className="flex-1 overflow-y-auto py-2 px-3 space-y-1 scrollbar-thin">
                {grupos.map((grupo, gi) => (
                  <div key={gi}>
                    {grupo.nombre && (
                      <p className="text-[10px] uppercase tracking-wider text-gray-600 font-medium px-3 pt-4 pb-1">
                        {grupo.nombre}
                      </p>
                    )}
                    {grupo.items.map((s, i) => {
                      const Icon = s.icon;
                      const isActive = seccionActiva === s.id;
                      const globalIdx = secciones.indexOf(s);
                      const isPast = secciones.findIndex((sec) => sec.id === seccionActiva) > globalIdx;

                      return (
                        <motion.button
                          key={s.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.02 + gi * 0.05 }}
                          onClick={() => scrollTo(s.id)}
                          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all group relative ${
                            isActive
                              ? "bg-indigo-500/15 text-indigo-300"
                              : isPast
                              ? "text-gray-400 hover:text-white hover:bg-white/5"
                              : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
                          }`}
                        >
                          {/* Active indicator */}
                          {isActive && (
                            <motion.div
                              layoutId="activeIndicator"
                              className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-indigo-500 rounded-r-full"
                              transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            />
                          )}

                          <Icon
                            className={`w-4 h-4 flex-shrink-0 ${
                              isActive
                                ? "text-indigo-400"
                                : isPast
                                ? "text-gray-500"
                                : "text-gray-600"
                            }`}
                          />
                          <span className="truncate">{s.label}</span>

                          {isPast && !isActive && (
                            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500/40 ml-auto flex-shrink-0" />
                          )}
                        </motion.button>
                      );
                    })}
                  </div>
                ))}
              </div>

              {/* Sidebar footer */}
              <div className="px-5 py-3 border-t border-white/5 flex-shrink-0">
                <p className="text-[10px] text-gray-600 text-center">
                  Unidad 3 &middot; NLP con Transformers
                </p>
                <p className="text-[10px] text-gray-700 text-center">
                  Instituto Europeo de Posgrado
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
