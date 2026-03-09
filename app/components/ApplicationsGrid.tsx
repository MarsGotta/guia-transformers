"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  Search,
  Languages,
  FileText,
  Tag,
  BarChart3,
  Bot,
  Shield,
} from "lucide-react";

const aplicaciones = [
  {
    icon: Tag,
    titulo: "Clasificacion de Texto",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    resumen: "Categorizar textos automaticamente en clases predefinidas.",
    ejemplos: [
      "Filtrado de spam en emails",
      "Clasificacion de noticias por tema",
      "Analisis de sentimiento en redes sociales",
      "Deteccion de fake news",
    ],
    modelo: "BERT es muy efectivo para estas tareas gracias a su comprension bidireccional del texto.",
  },
  {
    icon: Search,
    titulo: "Recuperacion de Informacion",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
    resumen: "Buscar y recuperar informacion relevante de grandes volumenes de datos.",
    ejemplos: [
      "Motores de busqueda (Google)",
      "RAG (Retrieval Augmented Generation)",
      "Reranking de resultados",
      "Busqueda semantica en documentos",
    ],
    modelo: "RAG combina recuperacion de informacion con generacion de texto para dar respuestas precisas y actualizadas.",
  },
  {
    icon: Languages,
    titulo: "Traduccion Automatica",
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/20",
    resumen: "Convertir texto de un idioma a otro preservando el significado.",
    ejemplos: [
      "Google Translate",
      "Traduccion de documentos empresariales",
      "Subtitulado automatico",
      "Comunicacion internacional en tiempo real",
    ],
    modelo: "Los modelos Seq2Seq con Transformers (como MarianMT) son el estado del arte en traduccion.",
  },
  {
    icon: FileText,
    titulo: "Sintesis de Documentos",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
    resumen: "Condensar textos largos en resumenes que capturan la informacion esencial.",
    ejemplos: [
      "Resumenes de noticias",
      "Resumen de informes empresariales",
      "Resumen de articulos cientificos",
      "Generacion de abstracts",
    ],
    modelo: "Modelos como BART y T5 son especialmente buenos para tareas de generacion texto-a-texto.",
  },
  {
    icon: MessageSquare,
    titulo: "Question Answering",
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/20",
    resumen: "Responder preguntas extrayendo la respuesta de un texto dado.",
    ejemplos: [
      "Asistentes de busqueda",
      "FAQ automatizadas",
      "Comprension de documentos",
      "Sistemas educativos inteligentes",
    ],
    modelo: "BERT fine-tuned con SQuAD es la aproximacion clasica. Es el tema central de nuestro caso practico.",
  },
  {
    icon: BarChart3,
    titulo: "NER y Bases de Conocimiento",
    color: "text-orange-400",
    bg: "bg-orange-500/10",
    border: "border-orange-500/20",
    resumen: "Identificar y clasificar entidades (personas, lugares, organizaciones) en textos.",
    ejemplos: [
      "Extraccion de entidades en documentos legales",
      "Construccion automatica de grafos de conocimiento",
      "Analisis de informes medicos",
      "Indexacion inteligente de contenido",
    ],
    modelo: "Modelos como BERT-NER pueden identificar entidades con alta precision gracias a su comprension contextual.",
  },
  {
    icon: Bot,
    titulo: "Chatbots y Asistentes",
    color: "text-pink-400",
    bg: "bg-pink-500/10",
    border: "border-pink-500/20",
    resumen: "Sistemas que interactuan con usuarios en lenguaje natural.",
    ejemplos: [
      "Atencion al cliente automatizada",
      "Asistentes virtuales (Siri, Alexa)",
      "ChatGPT y similares",
      "Automatizacion de procesos de negocio",
    ],
    modelo: "Los modelos GPT destacan aqui por su capacidad de generar respuestas coherentes y contextuales.",
  },
  {
    icon: Shield,
    titulo: "Deteccion de Contenido Danino",
    color: "text-red-400",
    bg: "bg-red-500/10",
    border: "border-red-500/20",
    resumen: "Identificar y filtrar contenido nocivo, falso o inapropiado.",
    ejemplos: [
      "Deteccion de discurso de odio",
      "Identificacion de fake news",
      "Moderacion automatica de contenido",
      "Deteccion de phishing",
    ],
    modelo: "Clasificadores basados en BERT pueden detectar patrones linguisticos sutiles asociados a contenido danino.",
  },
];

export default function ApplicationsGrid() {
  const [appActiva, setAppActiva] = useState<number | null>(null);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {aplicaciones.map((app, i) => {
          const Icon = app.icon;
          return (
            <motion.button
              key={i}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setAppActiva(appActiva === i ? null : i)}
              className={`p-4 rounded-xl border transition-all text-left ${
                appActiva === i
                  ? `${app.bg} ${app.border}`
                  : "bg-white/5 border-white/10 hover:bg-white/10"
              }`}
            >
              <Icon
                className={`w-6 h-6 mb-2 ${
                  appActiva === i ? app.color : "text-gray-500"
                }`}
              />
              <p
                className={`text-sm font-medium ${
                  appActiva === i ? app.color : "text-gray-300"
                }`}
              >
                {app.titulo}
              </p>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {appActiva !== null && (
          <motion.div
            key={appActiva}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div
              className={`rounded-2xl border p-6 space-y-4 ${aplicaciones[appActiva].bg} ${aplicaciones[appActiva].border}`}
            >
              <div>
                <h4
                  className={`font-bold text-lg ${aplicaciones[appActiva].color}`}
                >
                  {aplicaciones[appActiva].titulo}
                </h4>
                <p className="text-gray-300 mt-1">
                  {aplicaciones[appActiva].resumen}
                </p>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-400 mb-2">
                  Ejemplos de uso:
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {aplicaciones[appActiva].ejemplos.map((ej, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-2 text-sm text-gray-300"
                    >
                      <span className={aplicaciones[appActiva].color}>
                        &bull;
                      </span>
                      {ej}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-black/20 rounded-lg p-3 border border-white/5">
                <p className="text-sm text-gray-400">
                  <span className="text-yellow-400 font-medium">
                    Modelo recomendado:{" "}
                  </span>
                  {aplicaciones[appActiva].modelo}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
