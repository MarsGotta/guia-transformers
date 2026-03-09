"use client";
import { useState } from "react";
import { motion } from "framer-motion";

const versiones = [
  {
    version: "GPT-1",
    year: "2018",
    params: "117M",
    color: "bg-emerald-500",
    barWidth: "w-[8%]",
    highlights: [
      "Primer modelo GPT",
      "Entrenado con corpus de libros",
      "Demostro viabilidad del preentrenamiento generativo",
    ],
  },
  {
    version: "GPT-2",
    year: "2019",
    params: "1.5B",
    color: "bg-blue-500",
    barWidth: "w-[15%]",
    highlights: [
      "10x mas parametros que GPT-1",
      "Generacion de texto largo y coherente",
      "Entrenado con texto web diverso",
    ],
  },
  {
    version: "GPT-3",
    year: "2020",
    params: "175B",
    color: "bg-purple-500",
    barWidth: "w-[50%]",
    highlights: [
      "100x mas parametros que GPT-2",
      "Few-shot learning (aprende con pocos ejemplos)",
      "Versatilidad sin precedentes",
    ],
  },
  {
    version: "GPT-3.5",
    year: "2022",
    params: "~175B",
    color: "bg-pink-500",
    barWidth: "w-[55%]",
    highlights: [
      "Optimizacion de eficiencia",
      "Base de ChatGPT",
      "Mejor comprension contextual",
    ],
  },
  {
    version: "GPT-4",
    year: "2023",
    params: ">1T",
    color: "bg-red-500",
    barWidth: "w-full",
    highlights: [
      "Capacidad multimodal (texto + imagen)",
      "Contexto extendido (128K tokens)",
      "Reduccion de sesgos y alucinaciones",
    ],
  },
];

export default function TimelineGPT() {
  const [activo, setActivo] = useState<number | null>(null);

  return (
    <div className="space-y-4">
      {versiones.map((v, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
        >
          <button
            onClick={() => setActivo(activo === i ? null : i)}
            className="w-full text-left"
          >
            <div className="flex items-center gap-4 mb-1">
              <span className="text-gray-500 text-sm w-12">{v.year}</span>
              <span className="text-white font-bold text-sm w-16">
                {v.version}
              </span>
              <div className="flex-1 h-8 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.2 }}
                  className={`h-full rounded-full ${v.barWidth}`}
                >
                  <div
                    className={`h-full ${v.color} rounded-full flex items-center justify-end pr-3`}
                  >
                    <span className="text-white text-xs font-bold">
                      {v.params}
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>
          </button>

          {activo === i && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="ml-32 mb-4"
            >
              <ul className="space-y-1">
                {v.highlights.map((h, j) => (
                  <li key={j} className="text-sm text-gray-400 flex items-start gap-2">
                    <span className={`${v.color.replace("bg-", "text-")} mt-1`}>
                      &bull;
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </motion.div>
      ))}

      <div className="text-center mt-4">
        <p className="text-xs text-gray-600">
          Las barras representan el tamano relativo de cada modelo en parametros
        </p>
      </div>
    </div>
  );
}
