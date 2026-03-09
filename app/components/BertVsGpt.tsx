"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, Pen, ArrowRight, ArrowLeftRight } from "lucide-react";

export default function BertVsGpt() {
  const [modelo, setModelo] = useState<"bert" | "gpt" | null>(null);

  return (
    <div className="space-y-8">
      {/* Selector */}
      <div className="flex justify-center gap-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setModelo(modelo === "bert" ? null : "bert")}
          className={`px-6 py-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 min-w-[160px] ${
            modelo === "bert"
              ? "bg-blue-500/20 border-blue-500/50 text-blue-300"
              : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10"
          }`}
        >
          <Eye className="w-8 h-8" />
          <span className="font-bold text-lg">BERT</span>
          <span className="text-xs opacity-70">Google, 2018</span>
        </motion.button>

        <div className="flex items-center text-gray-600">
          <ArrowLeftRight className="w-6 h-6" />
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setModelo(modelo === "gpt" ? null : "gpt")}
          className={`px-6 py-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 min-w-[160px] ${
            modelo === "gpt"
              ? "bg-green-500/20 border-green-500/50 text-green-300"
              : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10"
          }`}
        >
          <Pen className="w-8 h-8" />
          <span className="font-bold text-lg">GPT</span>
          <span className="text-xs opacity-70">OpenAI, 2018</span>
        </motion.button>
      </div>

      {/* Tabla comparativa */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="text-left p-3 text-gray-500 text-sm font-normal">
                Caracteristica
              </th>
              <th
                className={`p-3 text-sm font-semibold transition-colors ${
                  modelo === "bert" ? "text-blue-400" : "text-gray-400"
                }`}
              >
                BERT
              </th>
              <th
                className={`p-3 text-sm font-semibold transition-colors ${
                  modelo === "gpt" ? "text-green-400" : "text-gray-400"
                }`}
              >
                GPT
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {[
              {
                feat: "Objetivo principal",
                bert: "Entender texto",
                gpt: "Generar texto",
              },
              {
                feat: "Direccion de lectura",
                bert: "Bidireccional (lee todo a la vez)",
                gpt: "Unidireccional (izquierda a derecha)",
              },
              {
                feat: "Parte del Transformer",
                bert: "Solo Codificador (Encoder)",
                gpt: "Solo Decodificador (Decoder)",
              },
              {
                feat: "Entrenamiento",
                bert: "Predecir palabras ocultas (masking)",
                gpt: "Predecir la siguiente palabra",
              },
              {
                feat: "Casos de uso tipicos",
                bert: "QA, clasificacion, NER",
                gpt: "Chatbots, escritura, codigo",
              },
              {
                feat: "Ejemplo conocido",
                bert: "Google Search (mejora de busquedas)",
                gpt: "ChatGPT",
              },
            ].map((row, i) => (
              <tr key={i} className="hover:bg-white/5 transition-colors">
                <td className="p-3 text-gray-300 text-sm font-medium">
                  {row.feat}
                </td>
                <td
                  className={`p-3 text-sm transition-all ${
                    modelo === "bert"
                      ? "text-blue-300 bg-blue-500/10"
                      : "text-gray-400"
                  }`}
                >
                  {row.bert}
                </td>
                <td
                  className={`p-3 text-sm transition-all ${
                    modelo === "gpt"
                      ? "text-green-300 bg-green-500/10"
                      : "text-gray-400"
                  }`}
                >
                  {row.gpt}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Analogia visual */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.div
          animate={{
            borderColor:
              modelo === "bert"
                ? "rgba(59,130,246,0.5)"
                : "rgba(255,255,255,0.1)",
          }}
          className="bg-white/5 rounded-xl p-5 border-2 transition-all"
        >
          <h4 className="text-blue-400 font-bold mb-2">
            BERT = Un lector experto
          </h4>
          <p className="text-gray-400 text-sm">
            Como alguien que lee un documento completo y luego puede responder
            cualquier pregunta sobre el. Lee en <strong>todas las direcciones</strong>,
            entendiendo el contexto completo.
          </p>
          <div className="mt-3 flex items-center gap-2 text-blue-400 text-xs">
            <ArrowLeftRight className="w-4 h-4" />
            <span>Lee &larr; palabra &rarr; en ambas direcciones</span>
          </div>
        </motion.div>

        <motion.div
          animate={{
            borderColor:
              modelo === "gpt"
                ? "rgba(34,197,94,0.5)"
                : "rgba(255,255,255,0.1)",
          }}
          className="bg-white/5 rounded-xl p-5 border-2 transition-all"
        >
          <h4 className="text-green-400 font-bold mb-2">
            GPT = Un escritor creativo
          </h4>
          <p className="text-gray-400 text-sm">
            Como un escritor que va creando un texto palabra por palabra,
            donde cada nueva palabra depende de las anteriores.
            Ideal para <strong>generar</strong> contenido nuevo.
          </p>
          <div className="mt-3 flex items-center gap-2 text-green-400 text-xs">
            <ArrowRight className="w-4 h-4" />
            <span>Escribe palabra &rarr; palabra &rarr; palabra</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
