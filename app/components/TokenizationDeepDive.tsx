"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const metodos = [
  {
    nombre: "Tokenizacion por Palabras",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    desc: "Divide el texto simplemente por espacios y puntuacion.",
    ejemplo: {
      entrada: "Me gusta el procesamiento del lenguaje",
      tokens: ["Me", "gusta", "el", "procesamiento", "del", "lenguaje"],
    },
    ventajas: ["Simple e intuitiva", "Facil de implementar"],
    desventajas: [
      "Vocabulario enorme (cada palabra unica es un token)",
      "No maneja palabras desconocidas (OOV - Out of Vocabulary)",
      "No captura relaciones entre variantes: 'correr', 'corriendo', 'corri'",
    ],
    usadoPor: "Modelos clasicos (Word2Vec, GloVe)",
  },
  {
    nombre: "WordPiece",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
    desc: "Divide las palabras en subpalabras frecuentes. Los fragmentos que continuan una palabra se marcan con '##'.",
    ejemplo: {
      entrada: "Me gusta el procesamiento del lenguaje",
      tokens: ["me", "gust", "##a", "el", "proceso", "##amiento", "del", "lengu", "##aje"],
    },
    ventajas: [
      "Vocabulario mas compacto (~30K tokens)",
      "Maneja palabras nuevas descomponiendolas",
      "Captura raices y sufijos comunes",
    ],
    desventajas: [
      "Los tokens no siempre son intuitivos",
      "Requiere entrenamiento previo del tokenizador",
    ],
    usadoPor: "BERT, DistilBERT, Electra",
  },
  {
    nombre: "BPE (Byte Pair Encoding)",
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/20",
    desc: "Comienza con caracteres individuales y fusiona los pares mas frecuentes iterativamente hasta alcanzar el tamano de vocabulario deseado.",
    ejemplo: {
      entrada: "Me gusta el procesamiento del lenguaje",
      tokens: ["Me", "\u0120gust", "a", "\u0120el", "\u0120proces", "amiento", "\u0120del", "\u0120leng", "uaje"],
    },
    ventajas: [
      "Muy flexible con cualquier idioma",
      "Equilibrio optimo entre vocabulario y cobertura",
      "Algoritmo simple y eficiente",
    ],
    desventajas: [
      "Las fusiones dependen del corpus de entrenamiento",
      "Puede ser suboptimo para idiomas con morfologia rica",
    ],
    usadoPor: "GPT-2, GPT-3, GPT-4, RoBERTa, LLaMA",
  },
  {
    nombre: "SentencePiece",
    color: "text-orange-400",
    bg: "bg-orange-500/10",
    border: "border-orange-500/20",
    desc: "Trata el texto como una secuencia de bytes/caracteres sin depender de pre-tokenizacion por espacios. Ideal para idiomas sin separacion de palabras.",
    ejemplo: {
      entrada: "Me gusta el procesamiento del lenguaje",
      tokens: ["\u2581Me", "\u2581gusta", "\u2581el", "\u2581procesa", "miento", "\u2581del", "\u2581lenguaje"],
    },
    ventajas: [
      "Independiente del idioma (chino, japones, etc.)",
      "No requiere pre-tokenizacion",
      "Tokenizacion reversible (se puede reconstruir el texto original)",
    ],
    desventajas: [
      "Puede generar tokens poco intuitivos",
      "Configuracion mas compleja",
    ],
    usadoPor: "T5, ALBERT, XLNet, mBART, LLaMA",
  },
];

const tokensEspeciales = [
  {
    token: "[CLS]",
    desc: "Se anade al inicio. Su representacion final se usa para tareas de clasificacion.",
    color: "text-cyan-400",
  },
  {
    token: "[SEP]",
    desc: "Separa dos secuencias (ej. pregunta y contexto en QA).",
    color: "text-yellow-400",
  },
  {
    token: "[PAD]",
    desc: "Relleno para igualar la longitud de secuencias en un batch.",
    color: "text-gray-400",
  },
  {
    token: "[MASK]",
    desc: "Usado en BERT para ocultar palabras durante el preentrenamiento (MLM).",
    color: "text-pink-400",
  },
  {
    token: "[UNK]",
    desc: "Representa tokens desconocidos que no estan en el vocabulario.",
    color: "text-red-400",
  },
];

export default function TokenizationDeepDive() {
  const [metodoActivo, setMetodoActivo] = useState(0);
  const [mostrarEspeciales, setMostrarEspeciales] = useState(false);

  const metodo = metodos[metodoActivo];

  return (
    <div className="space-y-8">
      {/* Method selector */}
      <div className="flex flex-wrap gap-2 justify-center">
        {metodos.map((m, i) => (
          <button
            key={i}
            onClick={() => setMetodoActivo(i)}
            className={`px-4 py-2 rounded-lg text-sm transition-all ${
              metodoActivo === i
                ? `${m.bg} ${m.color} border ${m.border} font-medium`
                : "bg-white/5 text-gray-400 hover:bg-white/10"
            }`}
          >
            {m.nombre.split("(")[0].trim()}
          </button>
        ))}
      </div>

      {/* Method detail */}
      <AnimatePresence mode="wait">
        <motion.div
          key={metodoActivo}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="space-y-4"
        >
          <div className={`rounded-xl border p-5 ${metodo.bg} ${metodo.border}`}>
            <h4 className={`font-bold text-lg mb-2 ${metodo.color}`}>
              {metodo.nombre}
            </h4>
            <p className="text-gray-300 text-sm">{metodo.desc}</p>
          </div>

          {/* Example */}
          <div className="bg-black/20 rounded-xl p-5 border border-white/10 space-y-3">
            <p className="text-xs text-gray-500 uppercase tracking-wider">
              Ejemplo de tokenizacion
            </p>
            <div className="space-y-2">
              <p className="text-sm text-gray-400">
                <span className="text-gray-500">Entrada: </span>
                <span className="text-white font-medium">
                  &quot;{metodo.ejemplo.entrada}&quot;
                </span>
              </p>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {metodo.ejemplo.tokens.map((token, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className={`px-2.5 py-1 rounded-lg text-sm border ${metodo.bg} ${metodo.border} ${metodo.color}`}
                  >
                    {token}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>

          {/* Pros/Cons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-green-500/5 border border-green-500/10 rounded-xl p-4">
              <p className="text-green-400 font-medium text-sm mb-2">Ventajas</p>
              <ul className="space-y-1">
                {metodo.ventajas.map((v, i) => (
                  <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                    <span className="text-green-400 mt-0.5">+</span>
                    {v}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-red-500/5 border border-red-500/10 rounded-xl p-4">
              <p className="text-red-400 font-medium text-sm mb-2">Desventajas</p>
              <ul className="space-y-1">
                {metodo.desventajas.map((d, i) => (
                  <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                    <span className="text-red-400 mt-0.5">-</span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-white/5 rounded-lg p-3 border border-white/10">
            <p className="text-sm text-gray-400">
              <span className="text-yellow-400 font-medium">Usado por: </span>
              {metodo.usadoPor}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Special tokens */}
      <div>
        <button
          onClick={() => setMostrarEspeciales(!mostrarEspeciales)}
          className="w-full text-left px-5 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all flex items-center justify-between"
        >
          <span className="text-white font-medium text-sm">
            Tokens Especiales en BERT
          </span>
          <motion.span
            animate={{ rotate: mostrarEspeciales ? 180 : 0 }}
            className="text-gray-500"
          >
            &#9660;
          </motion.span>
        </button>

        <AnimatePresence>
          {mostrarEspeciales && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-3 space-y-2">
                {tokensEspeciales.map((t, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-start gap-3 bg-black/20 rounded-lg p-3 border border-white/5"
                  >
                    <code className={`${t.color} font-bold text-sm whitespace-nowrap`}>
                      {t.token}
                    </code>
                    <p className="text-sm text-gray-400">{t.desc}</p>
                  </motion.div>
                ))}

                <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-lg p-4 mt-3">
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">
                    Ejemplo de entrada tokenizada para QA
                  </p>
                  <div className="flex flex-wrap gap-1 text-xs">
                    {["[CLS]", "quien", "creo", "python", "?", "[SEP]", "python", "fue", "creado", "por", "guido", "van", "ross", "##um", "[SEP]"].map(
                      (t, i) => (
                        <span
                          key={i}
                          className={`px-2 py-1 rounded border ${
                            t.startsWith("[")
                              ? "bg-cyan-500/10 border-cyan-500/20 text-cyan-400 font-bold"
                              : "bg-white/5 border-white/10 text-gray-300"
                          }`}
                        >
                          {t}
                        </span>
                      )
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    [CLS] marca el inicio, [SEP] separa pregunta y contexto
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
