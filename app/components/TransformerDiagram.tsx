"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const pasos = [
  {
    id: "input",
    label: "Entrada",
    color: "bg-blue-500",
    textColor: "text-blue-300",
    borderColor: "border-blue-500/30",
    description:
      "El texto se divide en tokens (fragmentos de palabras). Por ejemplo: \"Me gusta el NLP\" -> [\"me\", \"gust\", \"##a\", \"el\", \"nl\", \"##p\"]",
    detalle:
      "Los Transformers usan tokenizacion por sub-palabras. No dividen por palabras completas, sino por fragmentos frecuentes. Esto permite manejar palabras nuevas que nunca haya visto.",
  },
  {
    id: "embedding",
    label: "Embeddings",
    color: "bg-cyan-500",
    textColor: "text-cyan-300",
    borderColor: "border-cyan-500/30",
    description:
      "Cada token se convierte en un vector numerico (una lista de numeros) que captura su significado.",
    detalle:
      "Palabras con significados similares tendran vectores cercanos. Por ejemplo, 'rey' y 'reina' estaran mas cerca entre si que 'rey' y 'mesa'.",
  },
  {
    id: "positional",
    label: "Codificacion Posicional",
    color: "bg-teal-500",
    textColor: "text-teal-300",
    borderColor: "border-teal-500/30",
    description:
      "Se anade informacion sobre la posicion de cada palabra en la frase. Sin esto, el modelo no sabria el orden.",
    detalle:
      "Como el Transformer procesa todas las palabras a la vez (en paralelo), necesita saber que 'El gato persigue al raton' es diferente de 'El raton persigue al gato'. Las codificaciones posicionales resuelven esto.",
  },
  {
    id: "attention",
    label: "Atencion (Attention)",
    color: "bg-indigo-500",
    textColor: "text-indigo-300",
    borderColor: "border-indigo-500/30",
    description:
      "Cada palabra calcula cuanta atencion debe prestar a todas las demas palabras de la frase.",
    detalle:
      "Se usan 3 vectores por token: Query (que busco), Key (que ofrezco) y Value (mi informacion). La atencion se calcula como: Attention(Q,K,V) = softmax(QK^T / sqrt(d)) * V. Ademas, se usan multiples 'cabezas' de atencion (Multi-Head) para capturar diferentes tipos de relaciones.",
  },
  {
    id: "ffn",
    label: "Red Feed-Forward",
    color: "bg-purple-500",
    textColor: "text-purple-300",
    borderColor: "border-purple-500/30",
    description:
      "Una red neuronal que procesa la salida de la atencion para capturar patrones mas complejos.",
    detalle:
      "Consiste en dos capas lineales con una activacion ReLU en medio. Ademas, se usan conexiones residuales (se suma la entrada con la salida) y normalizacion por capas para estabilizar el entrenamiento.",
  },
  {
    id: "output",
    label: "Salida",
    color: "bg-pink-500",
    textColor: "text-pink-300",
    borderColor: "border-pink-500/30",
    description:
      "El modelo produce una representacion rica de cada token que captura su significado en contexto.",
    detalle:
      "Esta representacion contextualizada se puede usar para distintas tareas: clasificacion, QA, traduccion, etc. La capa final depende de la tarea especifica.",
  },
];

export default function TransformerDiagram() {
  const [pasoActivo, setPasoActivo] = useState<number | null>(null);

  return (
    <div className="space-y-8">
      <p className="text-center text-gray-400 text-sm">
        Haz clic en cada paso para ver la explicacion detallada
      </p>

      {/* Diagrama vertical */}
      <div className="flex flex-col items-center gap-2">
        {pasos.map((paso, idx) => (
          <div key={paso.id} className="flex flex-col items-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={() =>
                setPasoActivo(idx === pasoActivo ? null : idx)
              }
              className={`w-full max-w-sm px-6 py-3 rounded-xl border-2 transition-all text-left ${
                pasoActivo === idx
                  ? `${paso.color}/20 ${paso.borderColor} ring-1 ring-offset-1 ring-offset-transparent`
                  : "bg-white/5 border-white/10 hover:bg-white/10"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full ${paso.color} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}
                >
                  {idx + 1}
                </div>
                <span
                  className={`font-medium ${
                    pasoActivo === idx ? paso.textColor : "text-white"
                  }`}
                >
                  {paso.label}
                </span>
              </div>
            </motion.button>

            {/* Flecha */}
            {idx < pasos.length - 1 && (
              <div className="w-0.5 h-4 bg-white/20 my-1" />
            )}
          </div>
        ))}
      </div>

      {/* Detalle del paso seleccionado */}
      <AnimatePresence mode="wait">
        {pasoActivo !== null && (
          <motion.div
            key={pasoActivo}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`border rounded-2xl p-6 space-y-3 ${pasos[pasoActivo].borderColor} bg-white/5`}
          >
            <h4
              className={`font-bold text-lg ${pasos[pasoActivo].textColor}`}
            >
              {pasos[pasoActivo].label}
            </h4>
            <p className="text-gray-300">{pasos[pasoActivo].description}</p>
            <div className="bg-black/20 rounded-lg p-4 border border-white/5">
              <p className="text-sm text-gray-400 leading-relaxed">
                <span className="text-yellow-400 font-medium">
                  Detalle tecnico:{" "}
                </span>
                {pasos[pasoActivo].detalle}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
