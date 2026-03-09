"use client";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, RotateCcw, Sparkles } from "lucide-react";

interface Ejemplo {
  contexto: string;
  pregunta: string;
  respuesta: string;
  inicio: number;
  fin: number;
  confianza: number;
}

const ejemplos: Ejemplo[] = [
  {
    contexto:
      "Python fue creado por Guido van Rossum y publicado por primera vez en 1991. Es conocido por su simplicidad y legibilidad, lo que lo ha convertido en uno de los lenguajes de programacion mas populares del mundo.",
    pregunta: "Quien creo Python?",
    respuesta: "Guido van Rossum",
    inicio: 22,
    fin: 38,
    confianza: 97.3,
  },
  {
    contexto:
      "La inteligencia artificial es un campo de estudio que se centra en la creacion de sistemas que pueden realizar tareas que normalmente requieren inteligencia humana. Estas tareas incluyen el reconocimiento de patrones, la toma de decisiones y el procesamiento del lenguaje natural.",
    pregunta: "Que tareas puede realizar la IA?",
    respuesta:
      "el reconocimiento de patrones, la toma de decisiones y el procesamiento del lenguaje natural",
    inicio: 164,
    fin: 265,
    confianza: 91.8,
  },
  {
    contexto:
      'En 2017, un equipo de investigadores de Google publico el paper "Attention is All You Need" que introdujo la arquitectura Transformer. Este modelo revoluciono el campo del procesamiento del lenguaje natural al eliminar la necesidad de procesamiento secuencial.',
    pregunta: "Que paper introdujo los Transformers?",
    respuesta: "Attention is All You Need",
    inicio: 62,
    fin: 87,
    confianza: 98.1,
  },
];

const pasos = [
  {
    label: "Tokenizando",
    desc: "Dividiendo el texto en tokens (subpalabras)",
    duracion: 1200,
  },
  {
    label: "Calculando atencion",
    desc: "Cada token evalua su relacion con todos los demas",
    duracion: 1500,
  },
  {
    label: "Buscando respuesta",
    desc: "Prediciendo posiciones de inicio y fin",
    duracion: 1000,
  },
  {
    label: "Respuesta encontrada",
    desc: "Extrayendo el fragmento del contexto",
    duracion: 0,
  },
];

function tokenizar(texto: string): string[] {
  return texto.split(/(\s+|[.,!?;:'"()])/).filter((t) => t.trim().length > 0);
}

export default function QADemo() {
  const [ejemploIdx, setEjemploIdx] = useState(0);
  const [procesando, setProcesando] = useState(false);
  const [pasoActual, setPasoActual] = useState(-1);
  const [mostrarRespuesta, setMostrarRespuesta] = useState(false);

  const ejemplo = ejemplos[ejemploIdx];
  const tokens = tokenizar(ejemplo.contexto);

  const ejecutar = useCallback(() => {
    setProcesando(true);
    setPasoActual(0);
    setMostrarRespuesta(false);
  }, []);

  useEffect(() => {
    if (pasoActual < 0 || !procesando) return;
    if (pasoActual >= pasos.length - 1) {
      setMostrarRespuesta(true);
      setProcesando(false);
      return;
    }
    const timer = setTimeout(() => {
      setPasoActual((p) => p + 1);
    }, pasos[pasoActual].duracion);
    return () => clearTimeout(timer);
  }, [pasoActual, procesando]);

  const reiniciar = () => {
    setProcesando(false);
    setPasoActual(-1);
    setMostrarRespuesta(false);
  };

  const cambiarEjemplo = (idx: number) => {
    setEjemploIdx(idx);
    reiniciar();
  };

  return (
    <div className="space-y-6">
      {/* Example selector */}
      <div className="flex flex-wrap gap-2 justify-center">
        {ejemplos.map((ej, i) => (
          <button
            key={i}
            onClick={() => cambiarEjemplo(i)}
            className={`px-4 py-2 rounded-lg text-sm transition-all ${
              ejemploIdx === i
                ? "bg-emerald-500 text-white"
                : "bg-white/10 text-gray-400 hover:bg-white/20"
            }`}
          >
            Ejemplo {i + 1}
          </button>
        ))}
      </div>

      {/* Context */}
      <div>
        <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">
          Contexto
        </p>
        <div className="bg-black/20 rounded-xl p-4 border border-white/10">
          {pasoActual >= 0 && pasoActual < 3 && !mostrarRespuesta ? (
            <div className="flex flex-wrap gap-1">
              {tokens.map((token, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    backgroundColor:
                      pasoActual === 1
                        ? `rgba(99, 102, 241, ${Math.random() * 0.4 + 0.1})`
                        : "rgba(255,255,255,0.05)",
                  }}
                  transition={{ delay: pasoActual === 0 ? i * 0.02 : 0 }}
                  className="px-1.5 py-0.5 rounded text-sm text-gray-300 border border-white/10"
                >
                  {token}
                </motion.span>
              ))}
            </div>
          ) : mostrarRespuesta ? (
            <p className="text-sm text-gray-300 leading-relaxed">
              {ejemplo.contexto.substring(0, ejemplo.inicio)}
              <motion.span
                initial={{ backgroundColor: "rgba(34, 197, 94, 0)" }}
                animate={{ backgroundColor: "rgba(34, 197, 94, 0.3)" }}
                className="text-green-300 font-bold px-1 rounded"
              >
                {ejemplo.respuesta}
              </motion.span>
              {ejemplo.contexto.substring(ejemplo.fin)}
            </p>
          ) : (
            <p className="text-sm text-gray-300 leading-relaxed">
              {ejemplo.contexto}
            </p>
          )}
        </div>
      </div>

      {/* Question */}
      <div>
        <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">
          Pregunta
        </p>
        <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-4">
          <p className="text-indigo-200 font-medium">{ejemplo.pregunta}</p>
        </div>
      </div>

      {/* Processing steps */}
      {pasoActual >= 0 && (
        <div className="space-y-2">
          {pasos.map((paso, i) => {
            if (i > pasoActual) return null;
            const activo = i === pasoActual && procesando;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm ${
                  activo
                    ? "bg-yellow-500/10 border border-yellow-500/20"
                    : i < pasoActual || mostrarRespuesta
                    ? "bg-green-500/10 border border-green-500/20"
                    : "bg-white/5"
                }`}
              >
                {activo ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      repeat: Infinity,
                      duration: 1,
                      ease: "linear",
                    }}
                  >
                    <Sparkles className="w-4 h-4 text-yellow-400" />
                  </motion.div>
                ) : (
                  <div className="w-4 h-4 rounded-full bg-green-500/30 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-green-400" />
                  </div>
                )}
                <div>
                  <span
                    className={
                      activo ? "text-yellow-300" : "text-green-300"
                    }
                  >
                    {paso.label}
                  </span>
                  <span className="text-gray-500 ml-2">{paso.desc}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Answer */}
      <AnimatePresence>
        {mostrarRespuesta && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="bg-green-500/10 border border-green-500/20 rounded-xl p-5 text-center space-y-2"
          >
            <p className="text-gray-400 text-xs uppercase tracking-wider">
              Respuesta
            </p>
            <p className="text-green-300 text-xl font-bold">
              &quot;{ejemplo.respuesta}&quot;
            </p>
            <p className="text-gray-500 text-sm">
              Confianza: {ejemplo.confianza}%
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Action buttons */}
      <div className="flex justify-center gap-3">
        {!procesando && !mostrarRespuesta && (
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={ejecutar}
            className="flex items-center gap-2 px-6 py-3 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition-all font-medium"
          >
            <Play className="w-4 h-4" />
            Obtener respuesta
          </motion.button>
        )}
        {mostrarRespuesta && (
          <button
            onClick={reiniciar}
            className="flex items-center gap-2 px-4 py-2 bg-white/10 text-gray-300 rounded-lg hover:bg-white/20 transition-all text-sm"
          >
            <RotateCcw className="w-4 h-4" />
            Reiniciar
          </button>
        )}
      </div>
    </div>
  );
}
