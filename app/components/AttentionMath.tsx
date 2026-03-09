"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const pasos = [
  {
    titulo: "1. Entrada: Embeddings de las palabras",
    color: "text-blue-400",
    borderColor: "border-blue-500/20",
    contenido: (
      <div className="space-y-3">
        <p className="text-sm text-gray-300">
          Supongamos una frase de 3 palabras: <strong>&quot;yo como pizza&quot;</strong>. Cada palabra
          se convierte en un vector (embedding) de dimension d=4:
        </p>
        <div className="bg-black/30 rounded-lg p-4 font-mono text-sm space-y-1 overflow-x-auto">
          <p className="text-blue-300">
            yo    = [1.0, 0.5, 0.3, 0.1]
          </p>
          <p className="text-green-300">
            como  = [0.2, 1.0, 0.8, 0.4]
          </p>
          <p className="text-purple-300">
            pizza = [0.1, 0.3, 1.0, 0.9]
          </p>
        </div>
        <p className="text-xs text-gray-500">
          En la realidad, BERT usa vectores de 768 dimensiones (BERT-base) o 1024 (BERT-large).
          Aqui usamos 4 dimensiones para simplificar.
        </p>
      </div>
    ),
  },
  {
    titulo: "2. Calcular Q, K, V con matrices de pesos",
    color: "text-cyan-400",
    borderColor: "border-cyan-500/20",
    contenido: (
      <div className="space-y-3">
        <p className="text-sm text-gray-300">
          Cada embedding se multiplica por 3 matrices de pesos aprendidas (W<sub>Q</sub>,
          W<sub>K</sub>, W<sub>V</sub>) para obtener los vectores Query, Key y Value:
        </p>
        <div className="bg-black/30 rounded-lg p-4 font-mono text-xs space-y-3 overflow-x-auto">
          <div>
            <p className="text-gray-500 mb-1"># Q = X * W_Q (que busca cada palabra)</p>
            <p className="text-cyan-300">Q_yo    = [0.8, 0.2]</p>
            <p className="text-cyan-300">Q_como  = [0.3, 0.9]</p>
            <p className="text-cyan-300">Q_pizza = [0.1, 0.7]</p>
          </div>
          <div>
            <p className="text-gray-500 mb-1"># K = X * W_K (que ofrece cada palabra)</p>
            <p className="text-yellow-300">K_yo    = [0.7, 0.1]</p>
            <p className="text-yellow-300">K_como  = [0.2, 0.8]</p>
            <p className="text-yellow-300">K_pizza = [0.5, 0.6]</p>
          </div>
          <div>
            <p className="text-gray-500 mb-1"># V = X * W_V (informacion de cada palabra)</p>
            <p className="text-pink-300">V_yo    = [1.0, 0.3]</p>
            <p className="text-pink-300">V_como  = [0.4, 0.8]</p>
            <p className="text-pink-300">V_pizza = [0.2, 1.0]</p>
          </div>
        </div>
        <p className="text-xs text-gray-500">
          Las matrices W<sub>Q</sub>, W<sub>K</sub>, W<sub>V</sub> se aprenden durante el entrenamiento.
          Son los parametros que el modelo ajusta.
        </p>
      </div>
    ),
  },
  {
    titulo: "3. Calcular puntuaciones de atencion (Q * K^T)",
    color: "text-yellow-400",
    borderColor: "border-yellow-500/20",
    contenido: (
      <div className="space-y-3">
        <p className="text-sm text-gray-300">
          Para saber cuanta atencion presta una palabra a las demas, multiplicamos su Query
          por las Keys de todas las palabras (producto punto):
        </p>
        <div className="bg-black/30 rounded-lg p-4 font-mono text-xs space-y-2 overflow-x-auto">
          <p className="text-gray-500"># Puntuaciones para &quot;como&quot; (Q_como * cada K):</p>
          <p className="text-gray-300">
            como→yo:    Q_como · K_yo    = (0.3*0.7) + (0.9*0.1) = <span className="text-yellow-300">0.30</span>
          </p>
          <p className="text-gray-300">
            como→como:  Q_como · K_como  = (0.3*0.2) + (0.9*0.8) = <span className="text-yellow-300">0.78</span>
          </p>
          <p className="text-gray-300">
            como→pizza: Q_como · K_pizza = (0.3*0.5) + (0.9*0.6) = <span className="text-yellow-300">0.69</span>
          </p>
        </div>
        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3">
          <p className="text-sm text-yellow-200">
            Puntuaciones mas altas = mayor relevancia. &quot;como&quot; presta mas atencion
            a si misma (0.78) y a &quot;pizza&quot; (0.69), lo cual tiene sentido semanticamente!
          </p>
        </div>
      </div>
    ),
  },
  {
    titulo: "4. Escalar y aplicar Softmax",
    color: "text-orange-400",
    borderColor: "border-orange-500/20",
    contenido: (
      <div className="space-y-3">
        <p className="text-sm text-gray-300">
          Dividimos las puntuaciones por &radic;d<sub>k</sub> (raiz de la dimension de K)
          para evitar valores muy grandes, y luego aplicamos softmax para obtener probabilidades:
        </p>
        <div className="bg-black/30 rounded-lg p-4 font-mono text-xs space-y-2 overflow-x-auto">
          <p className="text-gray-500"># Escalar (d_k = 2, sqrt(2) = 1.41):</p>
          <p className="text-gray-300">
            [0.30, 0.78, 0.69] / 1.41 = [<span className="text-orange-300">0.21, 0.55, 0.49</span>]
          </p>
          <p className="text-gray-500 mt-2"># Softmax (convertir a probabilidades):</p>
          <p className="text-gray-300">
            softmax([0.21, 0.55, 0.49]) = [<span className="text-orange-300">0.26, 0.38, 0.36</span>]
          </p>
        </div>
        <div className="flex gap-2 mt-2">
          {[
            { palabra: "yo", peso: "26%", color: "bg-blue-500" },
            { palabra: "como", peso: "38%", color: "bg-green-500" },
            { palabra: "pizza", peso: "36%", color: "bg-purple-500" },
          ].map((item, i) => (
            <div key={i} className="flex-1 text-center">
              <div className="h-2 rounded-full bg-white/10 overflow-hidden mb-1">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: item.peso }}
                  transition={{ duration: 0.8, delay: i * 0.15 }}
                  className={`h-full ${item.color} rounded-full`}
                />
              </div>
              <p className="text-xs text-gray-400">{item.palabra}: {item.peso}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-500">
          Ahora &quot;como&quot; distribuye su atencion: 38% a si misma, 36% a &quot;pizza&quot;, 26% a &quot;yo&quot;.
          Las probabilidades siempre suman 100%.
        </p>
      </div>
    ),
  },
  {
    titulo: "5. Salida: Suma ponderada de Values",
    color: "text-green-400",
    borderColor: "border-green-500/20",
    contenido: (
      <div className="space-y-3">
        <p className="text-sm text-gray-300">
          Finalmente, multiplicamos cada peso de atencion por su Value correspondiente
          y sumamos. Esto produce la nueva representacion contextualizada:
        </p>
        <div className="bg-black/30 rounded-lg p-4 font-mono text-xs space-y-2 overflow-x-auto">
          <p className="text-gray-500"># Salida para &quot;como&quot;:</p>
          <p className="text-gray-300">
            = 0.26 * V_yo + 0.38 * V_como + 0.36 * V_pizza
          </p>
          <p className="text-gray-300">
            = 0.26 * [1.0, 0.3] + 0.38 * [0.4, 0.8] + 0.36 * [0.2, 1.0]
          </p>
          <p className="text-gray-300">
            = [0.26, 0.08] + [0.15, 0.30] + [0.07, 0.36]
          </p>
          <p className="text-green-300 font-bold">
            = [0.48, 0.74]  &larr; nuevo embedding de &quot;como&quot;
          </p>
        </div>
        <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
          <p className="text-sm text-green-200">
            El nuevo vector de &quot;como&quot; ya no es solo la palabra aislada: ahora contiene informacion
            de &quot;pizza&quot; y &quot;yo&quot;, ponderada por su relevancia. Esto es la representacion
            <strong> contextualizada</strong>.
          </p>
        </div>
      </div>
    ),
  },
  {
    titulo: "6. Multi-Head: Multiples perspectivas",
    color: "text-indigo-400",
    borderColor: "border-indigo-500/20",
    contenido: (
      <div className="space-y-3">
        <p className="text-sm text-gray-300">
          En la practica, el Transformer no usa una sola atencion, sino varias &quot;cabezas&quot;
          en paralelo (Multi-Head Attention). Cada cabeza aprende a enfocarse en diferentes
          tipos de relaciones:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { head: "Cabeza 1", focus: "Relaciones sintacticas", ejemplo: "sujeto ↔ verbo", color: "text-blue-400" },
            { head: "Cabeza 2", focus: "Relaciones semanticas", ejemplo: "verbo ↔ complemento", color: "text-green-400" },
            { head: "Cabeza 3", focus: "Correferencia", ejemplo: "'el' ↔ referente", color: "text-purple-400" },
            { head: "Cabeza 4", focus: "Proximidad posicional", ejemplo: "palabras adyacentes", color: "text-orange-400" },
          ].map((h, i) => (
            <div key={i} className="bg-black/20 rounded-lg p-3 border border-white/5">
              <p className={`${h.color} font-medium text-sm`}>{h.head}</p>
              <p className="text-xs text-gray-400">{h.focus}</p>
              <p className="text-xs text-gray-500 mt-1">Ej: {h.ejemplo}</p>
            </div>
          ))}
        </div>
        <div className="bg-black/30 rounded-lg p-4 font-mono text-xs overflow-x-auto">
          <p className="text-gray-500"># BERT-base tiene 12 cabezas de atencion</p>
          <p className="text-gray-500"># BERT-large tiene 16 cabezas</p>
          <p className="text-gray-500"># GPT-3 tiene 96 cabezas</p>
          <p className="text-indigo-300 mt-2">MultiHead = Concat(head_1, ..., head_h) * W_O</p>
        </div>
        <p className="text-xs text-gray-500">
          Las salidas de todas las cabezas se concatenan y se proyectan con una matriz W<sub>O</sub>
          para obtener la salida final de la capa de atencion.
        </p>
      </div>
    ),
  },
];

export default function AttentionMath() {
  const [pasoActivo, setPasoActivo] = useState(0);

  return (
    <div className="space-y-6">
      <p className="text-center text-gray-400 text-sm">
        Navega paso a paso por el calculo de la atencion con numeros reales
      </p>

      {/* Step navigation */}
      <div className="flex flex-wrap justify-center gap-2">
        {pasos.map((p, i) => (
          <button
            key={i}
            onClick={() => setPasoActivo(i)}
            className={`w-9 h-9 rounded-full text-xs font-bold transition-all ${
              i === pasoActivo
                ? "bg-indigo-500 text-white ring-2 ring-indigo-400/50 scale-110"
                : i < pasoActivo
                ? "bg-indigo-500/30 text-indigo-300 hover:bg-indigo-500/50"
                : "bg-white/10 text-gray-500 hover:bg-white/20"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* Active step content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={pasoActivo}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.3 }}
          className={`border rounded-2xl p-6 ${pasos[pasoActivo].borderColor} bg-white/5`}
        >
          <h4 className={`font-bold text-lg mb-4 ${pasos[pasoActivo].color}`}>
            {pasos[pasoActivo].titulo}
          </h4>
          {pasos[pasoActivo].contenido}
        </motion.div>
      </AnimatePresence>

      {/* Navigation buttons */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setPasoActivo(Math.max(0, pasoActivo - 1))}
          disabled={pasoActivo === 0}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            pasoActivo === 0
              ? "text-gray-600 cursor-not-allowed"
              : "bg-white/10 text-gray-300 hover:bg-white/20"
          }`}
        >
          Anterior
        </button>
        <span className="text-gray-500 text-sm">
          {pasoActivo + 1} / {pasos.length}
        </span>
        <button
          onClick={() => setPasoActivo(Math.min(pasos.length - 1, pasoActivo + 1))}
          disabled={pasoActivo === pasos.length - 1}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            pasoActivo === pasos.length - 1
              ? "text-gray-600 cursor-not-allowed"
              : "bg-indigo-500 text-white hover:bg-indigo-600"
          }`}
        >
          Siguiente
        </button>
      </div>

      {/* Formula summary */}
      <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-4 text-center">
        <p className="text-sm text-gray-400 mb-2">Formula completa:</p>
        <code className="text-indigo-300 text-lg">
          Attention(Q,K,V) = softmax(QK&#x1D40; / &radic;d&#x2096;) &middot; V
        </code>
      </div>
    </div>
  );
}
