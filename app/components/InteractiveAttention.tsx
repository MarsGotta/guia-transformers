"use client";
import { useState } from "react";
import { motion } from "framer-motion";

const frases = [
  {
    palabras: ["El", "gato", "persigue", "al", "raton"],
    atencion: [
      [0.1, 0.3, 0.1, 0.1, 0.4],
      [0.1, 0.2, 0.4, 0.05, 0.25],
      [0.05, 0.35, 0.1, 0.1, 0.4],
      [0.1, 0.1, 0.3, 0.1, 0.4],
      [0.05, 0.3, 0.4, 0.05, 0.2],
    ],
    titulo: "\"El gato persigue al raton\"",
    explicacion:
      "Observa como \"persigue\" presta mucha atencion a \"gato\" (quien persigue) y a \"raton\" (a quien persigue). El modelo aprende las relaciones entre las palabras.",
  },
  {
    palabras: ["El", "banco", "esta", "junto", "al", "rio"],
    atencion: [
      [0.1, 0.3, 0.1, 0.1, 0.1, 0.3],
      [0.05, 0.15, 0.1, 0.15, 0.1, 0.45],
      [0.1, 0.2, 0.1, 0.2, 0.1, 0.3],
      [0.05, 0.15, 0.1, 0.1, 0.2, 0.4],
      [0.1, 0.1, 0.1, 0.2, 0.1, 0.4],
      [0.05, 0.3, 0.1, 0.15, 0.1, 0.3],
    ],
    titulo: "\"El banco esta junto al rio\"",
    explicacion:
      "Aqui \"banco\" presta mucha atencion a \"rio\", lo que le permite al modelo entender que se refiere a un banco de asiento junto al rio, no a una institucion financiera. Asi funciona la desambiguacion contextual!",
  },
];

export default function InteractiveAttention() {
  const [fraseIdx, setFraseIdx] = useState(0);
  const [palabraSeleccionada, setPalabraSeleccionada] = useState<number | null>(
    null
  );

  const frase = frases[fraseIdx];

  const getColor = (peso: number) => {
    return `rgba(99, 102, 241, ${peso * 1.5})`;
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2 justify-center">
        {frases.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setFraseIdx(i);
              setPalabraSeleccionada(null);
            }}
            className={`px-4 py-2 rounded-lg text-sm transition-all ${
              fraseIdx === i
                ? "bg-indigo-500 text-white"
                : "bg-white/10 text-gray-400 hover:bg-white/20"
            }`}
          >
            Ejemplo {i + 1}
          </button>
        ))}
      </div>

      <p className="text-center text-gray-400 text-sm">
        Haz clic en una palabra para ver a que otras palabras presta atencion
      </p>

      {/* Palabras clickeables */}
      <div className="flex flex-wrap justify-center gap-3">
        {frase.palabras.map((palabra, idx) => (
          <motion.button
            key={idx}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() =>
              setPalabraSeleccionada(idx === palabraSeleccionada ? null : idx)
            }
            className={`px-4 py-2 rounded-xl text-lg font-medium transition-all ${
              palabraSeleccionada === idx
                ? "bg-indigo-500 text-white ring-2 ring-indigo-300"
                : palabraSeleccionada !== null
                ? "text-white"
                : "bg-white/10 text-white hover:bg-white/20"
            }`}
            style={
              palabraSeleccionada !== null && palabraSeleccionada !== idx
                ? {
                    backgroundColor: getColor(
                      frase.atencion[palabraSeleccionada][idx]
                    ),
                  }
                : undefined
            }
          >
            {palabra}
            {palabraSeleccionada !== null && palabraSeleccionada !== idx && (
              <span className="block text-xs mt-1 opacity-80">
                {(frase.atencion[palabraSeleccionada][idx] * 100).toFixed(0)}%
              </span>
            )}
          </motion.button>
        ))}
      </div>

      {/* Explicacion */}
      {palabraSeleccionada !== null && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-4 text-center"
        >
          <p className="text-indigo-200 text-sm">
            <span className="font-bold">
              &quot;{frase.palabras[palabraSeleccionada]}&quot;
            </span>{" "}
            presta mas atencion a:{" "}
            <span className="font-bold">
              &quot;
              {
                frase.palabras[
                  frase.atencion[palabraSeleccionada].indexOf(
                    Math.max(
                      ...frase.atencion[palabraSeleccionada].filter(
                        (_, i) => i !== palabraSeleccionada
                      )
                    )
                  )
                ]
              }
              &quot;
            </span>
          </p>
        </motion.div>
      )}

      <div className="bg-white/5 rounded-xl p-4 border border-white/10">
        <p className="text-sm text-gray-300">
          <span className="text-indigo-400 font-semibold">
            {frase.titulo}:
          </span>{" "}
          {frase.explicacion}
        </p>
      </div>
    </div>
  );
}
