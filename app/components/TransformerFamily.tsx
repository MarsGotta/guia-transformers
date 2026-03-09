"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, Pen, ArrowLeftRight } from "lucide-react";

interface ModelInfo {
  nombre: string;
  creador: string;
  year: string;
  params: string;
  innovacion: string;
  detalle: string;
  color: string;
}

const familias: {
  nombre: string;
  tipo: string;
  icon: typeof Eye;
  color: string;
  bg: string;
  border: string;
  desc: string;
  modelos: ModelInfo[];
}[] = [
  {
    nombre: "Solo Encoder",
    tipo: "Comprension",
    icon: Eye,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    desc: "Modelos diseñados para entender texto. Ideales para clasificacion, NER, QA extractivo.",
    modelos: [
      {
        nombre: "BERT",
        creador: "Google",
        year: "2018",
        params: "110M / 340M",
        innovacion: "Atencion bidireccional + Masked Language Model",
        detalle:
          "El primero en demostrar que preentrenar un encoder bidireccional y luego hacer fine-tuning supera a todos los modelos previos. Usa dos tareas: MLM (predecir palabras ocultas) y NSP (predecir si dos frases son consecutivas).",
        color: "text-blue-400",
      },
      {
        nombre: "RoBERTa",
        creador: "Facebook/Meta",
        year: "2019",
        params: "125M / 355M",
        innovacion: "BERT optimizado: mas datos, mas tiempo, sin NSP",
        detalle:
          "Demostro que BERT estaba sub-entrenado. Entrena con 10x mas datos, elimina la tarea NSP, usa batches mas grandes y BPE en lugar de WordPiece. Supera a BERT en casi todas las tareas.",
        color: "text-orange-400",
      },
      {
        nombre: "ALBERT",
        creador: "Google",
        year: "2019",
        params: "12M - 235M",
        innovacion: "Factorizacion de embeddings + parametros compartidos",
        detalle:
          "Reduce drasticamente el numero de parametros compartiendo pesos entre capas y factorizando la matriz de embeddings. ALBERT-xxlarge con 235M params iguala a modelos de 1.5B.",
        color: "text-teal-400",
      },
      {
        nombre: "DistilBERT",
        creador: "HuggingFace",
        year: "2019",
        params: "66M",
        innovacion: "Destilacion de conocimiento: 40% menor, 60% mas rapido, 97% rendimiento",
        detalle:
          "Usa 'destilacion de conocimiento': un modelo grande (teacher) entrena a uno pequeno (student). Conserva el 97% del rendimiento de BERT con la mitad de capas. Ideal para produccion.",
        color: "text-green-400",
      },
      {
        nombre: "XLNet",
        creador: "Google/CMU",
        year: "2019",
        params: "340M",
        innovacion: "Modelado de lenguaje con permutaciones",
        detalle:
          "Combina lo mejor de BERT (bidireccional) y GPT (autoregresivo). Entrena con todas las permutaciones posibles de las palabras, capturando dependencias bidireccionales sin usar masking.",
        color: "text-purple-400",
      },
    ],
  },
  {
    nombre: "Solo Decoder",
    tipo: "Generacion",
    icon: Pen,
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/20",
    desc: "Modelos diseñados para generar texto. La base de los chatbots y LLMs actuales.",
    modelos: [
      {
        nombre: "GPT-2",
        creador: "OpenAI",
        year: "2019",
        params: "1.5B",
        innovacion: "Generacion de texto largo y coherente sin fine-tuning",
        detalle:
          "Demostro que un modelo grande entrenado con suficientes datos puede realizar multiples tareas sin fine-tuning (zero-shot). OpenAI inicialmente no lo publico por miedo a su mal uso.",
        color: "text-green-400",
      },
      {
        nombre: "GPT-3",
        creador: "OpenAI",
        year: "2020",
        params: "175B",
        innovacion: "Few-shot learning: aprende de pocos ejemplos en el prompt",
        detalle:
          "Con 175B parametros, demostro capacidades emergentes: traduce, programa, razona, todo con solo unos pocos ejemplos en el prompt. Dio origen a la era del 'prompting'.",
        color: "text-emerald-400",
      },
      {
        nombre: "LLaMA",
        creador: "Meta",
        year: "2023",
        params: "7B - 70B",
        innovacion: "LLM abierto y eficiente, competitivo con modelos mucho mayores",
        detalle:
          "Demostro que con datos de calidad y mas tiempo de entrenamiento, modelos mas pequeños pueden competir con los mas grandes. Base de la explosion de modelos open-source (Alpaca, Vicuna, etc.).",
        color: "text-blue-400",
      },
      {
        nombre: "Mistral",
        creador: "Mistral AI",
        year: "2023",
        params: "7B",
        innovacion: "Sliding Window Attention + Grouped Query Attention",
        detalle:
          "Con solo 7B parametros supera a LLaMA 2 13B. Usa Sliding Window Attention (atencion eficiente con ventana deslizante) y Grouped Query Attention para mayor velocidad de inferencia.",
        color: "text-orange-400",
      },
    ],
  },
  {
    nombre: "Encoder-Decoder",
    tipo: "Secuencia a Secuencia",
    icon: ArrowLeftRight,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
    desc: "Modelos que transforman una secuencia en otra. Ideales para traduccion, resumen y tareas texto-a-texto.",
    modelos: [
      {
        nombre: "T5",
        creador: "Google",
        year: "2019",
        params: "220M - 11B",
        innovacion: "Todo es texto-a-texto: unifica todas las tareas de NLP",
        detalle:
          "Reformula todas las tareas como texto-a-texto. Clasificacion: 'classify: I love this' → 'positive'. QA: 'question: ... context: ...' → 'respuesta'. Traduccion: 'translate English to French: ...' → texto en frances.",
        color: "text-purple-400",
      },
      {
        nombre: "BART",
        creador: "Facebook/Meta",
        year: "2019",
        params: "140M / 400M",
        innovacion: "Preentrenamiento con corrupcion de texto + reconstruccion",
        detalle:
          "Combina encoder bidireccional (como BERT) con decoder autoregresivo (como GPT). Se preentrena corrompiendo texto (eliminando, reordenando, insertando) y aprendiendo a reconstruirlo. Excelente para resumen y generacion.",
        color: "text-pink-400",
      },
      {
        nombre: "mBART",
        creador: "Facebook/Meta",
        year: "2020",
        params: "680M",
        innovacion: "BART multilingue: preentrenado en 25 idiomas",
        detalle:
          "Extension multilingue de BART. Preentrenado en 25 idiomas simultaneamente. Permite traduccion entre pares de idiomas que nunca vio juntos durante el entrenamiento (zero-shot cross-lingual transfer).",
        color: "text-cyan-400",
      },
    ],
  },
];

export default function TransformerFamily() {
  const [familiaActiva, setFamiliaActiva] = useState(0);
  const [modeloActivo, setModeloActivo] = useState<number | null>(null);

  const familia = familias[familiaActiva];

  return (
    <div className="space-y-6">
      {/* Family selector */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {familias.map((f, i) => {
          const Icon = f.icon;
          return (
            <motion.button
              key={i}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setFamiliaActiva(i);
                setModeloActivo(null);
              }}
              className={`p-4 rounded-xl border-2 transition-all text-left ${
                familiaActiva === i
                  ? `${f.bg} ${f.border} ${f.color}`
                  : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10"
              }`}
            >
              <Icon className="w-6 h-6 mb-2" />
              <p className="font-bold text-sm">{f.nombre}</p>
              <p className="text-xs opacity-70">{f.tipo}</p>
            </motion.button>
          );
        })}
      </div>

      {/* Family description */}
      <div className={`rounded-xl p-4 border ${familia.bg} ${familia.border}`}>
        <p className="text-sm text-gray-300">{familia.desc}</p>
      </div>

      {/* Models grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {familia.modelos.map((modelo, i) => (
          <motion.button
            key={`${familiaActiva}-${i}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => setModeloActivo(modeloActivo === i ? null : i)}
            className={`p-4 rounded-xl border text-left transition-all ${
              modeloActivo === i
                ? `bg-white/10 border-white/20`
                : "bg-white/5 border-white/10 hover:bg-white/10"
            }`}
          >
            <div className="flex items-baseline gap-2 mb-1">
              <span className={`font-bold ${modelo.color}`}>{modelo.nombre}</span>
              <span className="text-xs text-gray-500">{modelo.year}</span>
            </div>
            <p className="text-xs text-gray-500 mb-2">
              {modelo.creador} &middot; {modelo.params} params
            </p>
            <p className="text-xs text-gray-400">{modelo.innovacion}</p>
          </motion.button>
        ))}
      </div>

      {/* Model detail */}
      <AnimatePresence>
        {modeloActivo !== null && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-3">
              <h4 className={`font-bold text-lg ${familia.modelos[modeloActivo].color}`}>
                {familia.modelos[modeloActivo].nombre}
              </h4>
              <p className="text-sm text-gray-300 leading-relaxed">
                {familia.modelos[modeloActivo].detalle}
              </p>
              <div className="flex flex-wrap gap-3 text-xs">
                <span className="px-2 py-1 bg-white/5 rounded-full text-gray-400 border border-white/10">
                  {familia.modelos[modeloActivo].creador}
                </span>
                <span className="px-2 py-1 bg-white/5 rounded-full text-gray-400 border border-white/10">
                  {familia.modelos[modeloActivo].year}
                </span>
                <span className="px-2 py-1 bg-white/5 rounded-full text-gray-400 border border-white/10">
                  {familia.modelos[modeloActivo].params} parametros
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
