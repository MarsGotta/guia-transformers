"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const etapas = [
  {
    titulo: "Pre-entrenamiento",
    subtitulo: "El modelo aprende el lenguaje",
    color: "text-blue-400",
    bg: "bg-blue-500",
    bgLight: "bg-blue-500/10",
    border: "border-blue-500/20",
    analogia: "Como ir a la universidad: aprendes conocimientos generales amplios",
    detalles: [
      {
        label: "Que aprende",
        value: "Gramatica, semantica, relaciones entre palabras, conocimiento del mundo",
      },
      {
        label: "Datos",
        value: "Miles de millones de palabras (Wikipedia, libros, web)",
      },
      {
        label: "Tiempo",
        value: "Dias o semanas en cientos de GPUs",
      },
      {
        label: "Coste",
        value: "Millones de dolares (GPT-3: ~$4.6M, GPT-4: ~$100M estimados)",
      },
    ],
    tareas: [
      {
        modelo: "BERT",
        tarea: "Masked Language Model (MLM)",
        ejemplo: "\"El [MASK] persigue al raton\" → \"gato\"",
        desc: "Oculta el 15% de las palabras y el modelo aprende a predecirlas usando el contexto completo.",
      },
      {
        modelo: "GPT",
        tarea: "Causal Language Model (CLM)",
        ejemplo: "\"El gato persigue\" → \"al\"",
        desc: "Predice la siguiente palabra basandose solo en las palabras anteriores (izquierda a derecha).",
      },
    ],
  },
  {
    titulo: "Fine-tuning",
    subtitulo: "El modelo se especializa en una tarea",
    color: "text-green-400",
    bg: "bg-green-500",
    bgLight: "bg-green-500/10",
    border: "border-green-500/20",
    analogia: "Como especializarte en cardiologia: ya sabes medicina general, ahora te enfocas",
    detalles: [
      {
        label: "Que aprende",
        value: "A resolver una tarea especifica (QA, clasificacion, NER, etc.)",
      },
      {
        label: "Datos",
        value: "Miles o decenas de miles de ejemplos etiquetados (ej. SQuAD: 87K ejemplos)",
      },
      {
        label: "Tiempo",
        value: "Minutos u horas en una GPU",
      },
      {
        label: "Coste",
        value: "Muy bajo comparado con pre-entrenamiento (accesible para cualquiera)",
      },
    ],
    tareas: [
      {
        modelo: "QA (Caso Practico)",
        tarea: "Fine-tuning con SQuAD",
        ejemplo: "contexto + pregunta → posicion inicio/fin de la respuesta",
        desc: "Se anade una capa de clasificacion al final de BERT que predice los tokens de inicio y fin de la respuesta.",
      },
      {
        modelo: "Clasificacion",
        tarea: "Fine-tuning con datos etiquetados",
        ejemplo: "\"Este producto es genial\" → Positivo",
        desc: "Se usa el token [CLS] y se anade una capa lineal que predice la clase (positivo/negativo/neutro).",
      },
    ],
  },
  {
    titulo: "Inferencia",
    subtitulo: "El modelo resuelve problemas reales",
    color: "text-purple-400",
    bg: "bg-purple-500",
    bgLight: "bg-purple-500/10",
    border: "border-purple-500/20",
    analogia: "Como un cardiologo en ejercicio: aplica todo lo aprendido a pacientes reales",
    detalles: [
      {
        label: "Que hace",
        value: "Procesa datos nuevos que nunca ha visto y genera predicciones",
      },
      {
        label: "Velocidad",
        value: "Milisegundos por prediccion (con GPU)",
      },
      {
        label: "Entorno",
        value: "APIs, aplicaciones web, moviles, sistemas embebidos",
      },
      {
        label: "Clave",
        value: "model.eval() para desactivar dropout y estabilizar la salida",
      },
    ],
    tareas: [
      {
        modelo: "Produccion",
        tarea: "Ejemplo con HuggingFace Pipeline",
        ejemplo: "qa(question='...', context='...') → {'answer': '...', 'score': 0.97}",
        desc: "Los pipelines de HuggingFace abstraen toda la complejidad: tokenizacion, inferencia y post-procesamiento en una sola llamada.",
      },
    ],
  },
];

export default function TransferLearningVisual() {
  const [etapaActiva, setEtapaActiva] = useState(0);

  const etapa = etapas[etapaActiva];

  return (
    <div className="space-y-8">
      {/* Pipeline visual */}
      <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2">
        {etapas.map((e, i) => (
          <div key={i} className="flex items-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setEtapaActiva(i)}
              className={`px-4 py-3 rounded-xl border-2 transition-all min-w-[140px] text-center ${
                etapaActiva === i
                  ? `${e.bgLight} ${e.border} ${e.color}`
                  : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10"
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full ${e.bg} mx-auto mb-2 flex items-center justify-center text-white text-sm font-bold`}
              >
                {i + 1}
              </div>
              <p className="font-medium text-sm">{e.titulo}</p>
            </motion.button>
            {i < etapas.length - 1 && (
              <div className="text-gray-600 mx-1 text-xl">&rarr;</div>
            )}
          </div>
        ))}
      </div>

      {/* Etapa detail */}
      <AnimatePresence mode="wait">
        <motion.div
          key={etapaActiva}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          className="space-y-4"
        >
          <div className={`rounded-xl border p-5 ${etapa.bgLight} ${etapa.border}`}>
            <h4 className={`font-bold text-lg mb-1 ${etapa.color}`}>
              {etapa.titulo}: {etapa.subtitulo}
            </h4>
            <p className="text-sm text-gray-400 italic">
              {etapa.analogia}
            </p>
          </div>

          {/* Details grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {etapa.detalles.map((d, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="bg-black/20 rounded-xl p-3 border border-white/5"
              >
                <p className="text-xs text-gray-500 mb-1">{d.label}</p>
                <p className="text-sm text-gray-300">{d.value}</p>
              </motion.div>
            ))}
          </div>

          {/* Tasks */}
          <div className="space-y-3">
            <p className="text-sm font-medium text-gray-400">
              {etapaActiva === 0
                ? "Tareas de preentrenamiento:"
                : etapaActiva === 1
                ? "Ejemplos de fine-tuning:"
                : "En la practica:"}
            </p>
            {etapa.tareas.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-2"
              >
                <div className="flex items-baseline gap-2">
                  <span className={`font-bold text-sm ${etapa.color}`}>
                    {t.modelo}
                  </span>
                  <span className="text-xs text-gray-500">{t.tarea}</span>
                </div>
                <div className="bg-black/30 rounded-lg p-3 font-mono text-xs text-gray-300 overflow-x-auto">
                  {t.ejemplo}
                </div>
                <p className="text-xs text-gray-400">{t.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Key insight */}
      <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-4">
        <p className="text-sm text-indigo-200">
          <span className="font-bold">Por que funciona Transfer Learning?</span>{" "}
          Porque el lenguaje tiene patrones universales. Un modelo que ha leido millones de textos
          ya entiende gramatica, significado y contexto. Solo necesita un pequeño ajuste para
          aplicar ese conocimiento a una tarea especifica. Es como enseñarle a un linguista
          a responder preguntas: ya entiende el idioma, solo necesita aprender la tarea.
        </p>
      </div>
    </div>
  );
}
