"use client";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Term {
  termino: string;
  definicion: string;
  categoria: string;
  ejemplo?: string;
}

const terminos: Term[] = [
  // Arquitectura
  {
    termino: "Transformer",
    definicion: "Arquitectura de red neuronal basada en mecanismos de atencion, presentada en 'Attention is All You Need' (2017). Procesa todas las palabras en paralelo.",
    categoria: "Arquitectura",
    ejemplo: "BERT, GPT y T5 son todos modelos basados en la arquitectura Transformer.",
  },
  {
    termino: "Encoder (Codificador)",
    definicion: "Parte del Transformer que procesa la secuencia de entrada y genera representaciones internas ricas. Usa atencion bidireccional.",
    categoria: "Arquitectura",
    ejemplo: "BERT usa solo el encoder para entender texto.",
  },
  {
    termino: "Decoder (Decodificador)",
    definicion: "Parte del Transformer que genera la secuencia de salida token por token. Usa mascara causal para no 'ver el futuro'.",
    categoria: "Arquitectura",
    ejemplo: "GPT usa solo el decoder para generar texto.",
  },
  {
    termino: "Self-Attention (Auto-Atencion)",
    definicion: "Mecanismo que permite a cada token de una secuencia 'prestar atencion' a todos los demas tokens, calculando pesos de relevancia.",
    categoria: "Arquitectura",
    ejemplo: "En 'El banco esta junto al rio', self-attention ayuda a entender que 'banco' se refiere a un asiento.",
  },
  {
    termino: "Multi-Head Attention",
    definicion: "Ejecutar multiples mecanismos de atencion en paralelo ('cabezas'), cada uno capturando diferentes tipos de relaciones entre tokens.",
    categoria: "Arquitectura",
    ejemplo: "BERT-base usa 12 cabezas de atencion; cada una puede enfocarse en relaciones sintacticas, semanticas, etc.",
  },
  {
    termino: "Query, Key, Value (Q, K, V)",
    definicion: "Tres vectores que cada token genera para el calculo de atencion. Query = 'que busco', Key = 'que ofrezco', Value = 'mi informacion'.",
    categoria: "Arquitectura",
    ejemplo: "Attention(Q,K,V) = softmax(QK^T / sqrt(d_k)) * V",
  },
  {
    termino: "Codificacion Posicional",
    definicion: "Vectores que se suman a los embeddings para indicar la posicion de cada token. Necesarios porque el Transformer procesa todo en paralelo.",
    categoria: "Arquitectura",
    ejemplo: "Sin codificacion posicional, 'el gato come' y 'come gato el' serian identicos para el modelo.",
  },
  {
    termino: "Feed-Forward Network (FFN)",
    definicion: "Red neuronal de dos capas lineales con activacion ReLU que procesa la salida de la capa de atencion.",
    categoria: "Arquitectura",
    ejemplo: "FFN(x) = max(0, xW1 + b1)W2 + b2",
  },
  {
    termino: "Conexion Residual",
    definicion: "Tecnica que suma la entrada de una capa con su salida (skip connection). Facilita el flujo del gradiente y la estabilidad del entrenamiento.",
    categoria: "Arquitectura",
    ejemplo: "output = LayerNorm(x + Sublayer(x))",
  },
  {
    termino: "Mascara Causal",
    definicion: "Mascara que impide que el decoder vea tokens futuros durante la generacion. Esencial para modelos autoregresivos como GPT.",
    categoria: "Arquitectura",
    ejemplo: "Al generar 'El gato come', al predecir 'come' solo puede ver 'El gato', no lo que viene despues.",
  },
  // Tokenizacion
  {
    termino: "Token",
    definicion: "Unidad minima de texto que procesa el modelo. Puede ser una palabra, subpalabra o caracter.",
    categoria: "Tokenizacion",
    ejemplo: "'procesamiento' puede tokenizarse como ['proceso', '##amiento'] en WordPiece.",
  },
  {
    termino: "Tokenizador",
    definicion: "Componente que convierte texto en secuencias de tokens (numeros) que el modelo puede procesar.",
    categoria: "Tokenizacion",
    ejemplo: "tokenizer.encode('Hola mundo') → [101, 7592, 2088, 102]",
  },
  {
    termino: "BPE (Byte Pair Encoding)",
    definicion: "Algoritmo de tokenizacion que comienza con caracteres y fusiona iterativamente los pares mas frecuentes.",
    categoria: "Tokenizacion",
    ejemplo: "Usado por GPT-2, GPT-3, GPT-4, RoBERTa.",
  },
  {
    termino: "WordPiece",
    definicion: "Algoritmo de tokenizacion similar a BPE pero que maximiza la probabilidad del corpus. Los fragmentos continuacion se marcan con '##'.",
    categoria: "Tokenizacion",
    ejemplo: "Usado por BERT y DistilBERT. 'jugando' → ['jugan', '##do'].",
  },
  {
    termino: "Embedding",
    definicion: "Representacion vectorial (lista de numeros) de un token que captura su significado. Palabras similares tienen embeddings cercanos.",
    categoria: "Tokenizacion",
    ejemplo: "Los embeddings de 'rey' y 'reina' estan cercanos en el espacio vectorial.",
  },
  {
    termino: "Vocabulario",
    definicion: "Conjunto fijo de todos los tokens que el modelo conoce. Definido durante el entrenamiento del tokenizador.",
    categoria: "Tokenizacion",
    ejemplo: "BERT tiene un vocabulario de ~30,000 tokens. GPT-2 tiene ~50,000.",
  },
  // Entrenamiento
  {
    termino: "Pre-entrenamiento",
    definicion: "Fase inicial donde el modelo aprende conocimientos generales del lenguaje a partir de enormes cantidades de texto no etiquetado.",
    categoria: "Entrenamiento",
    ejemplo: "BERT se preentrena prediciendo palabras ocultas (MLM) en Wikipedia y BookCorpus.",
  },
  {
    termino: "Fine-tuning",
    definicion: "Ajuste de un modelo preentrenado para una tarea especifica usando un conjunto de datos etiquetado mas pequeño.",
    categoria: "Entrenamiento",
    ejemplo: "Tomar BERT preentrenado y entrenarlo con SQuAD para QA.",
  },
  {
    termino: "Transfer Learning",
    definicion: "Tecnica de usar conocimiento aprendido en una tarea para mejorar el rendimiento en otra tarea relacionada.",
    categoria: "Entrenamiento",
    ejemplo: "Un modelo que aprendio lenguaje general puede transferir ese conocimiento a clasificacion de sentimiento.",
  },
  {
    termino: "MLM (Masked Language Model)",
    definicion: "Tarea de preentrenamiento de BERT: ocultar el 15% de las palabras con [MASK] y predecirlas usando el contexto completo.",
    categoria: "Entrenamiento",
    ejemplo: "'El [MASK] persigue al raton' → el modelo predice 'gato'.",
  },
  {
    termino: "CLM (Causal Language Model)",
    definicion: "Tarea de preentrenamiento de GPT: predecir la siguiente palabra basandose solo en las palabras anteriores (izquierda a derecha).",
    categoria: "Entrenamiento",
    ejemplo: "'El gato persigue' → el modelo predice 'al'.",
  },
  {
    termino: "Epoch",
    definicion: "Una pasada completa por todos los datos de entrenamiento. Normalmente se entrenan entre 2-5 epochs para fine-tuning.",
    categoria: "Entrenamiento",
    ejemplo: "Si tienes 10,000 ejemplos y batch_size=10, un epoch tiene 1,000 pasos.",
  },
  {
    termino: "Learning Rate",
    definicion: "Hiperparametro que controla cuanto se actualizan los pesos en cada paso. Valores tipicos para fine-tuning: 2e-5 a 5e-5.",
    categoria: "Entrenamiento",
    ejemplo: "Un learning rate muy alto causa inestabilidad; muy bajo, el modelo no aprende.",
  },
  {
    termino: "LoRA (Low-Rank Adaptation)",
    definicion: "Tecnica de fine-tuning eficiente que solo entrena matrices de bajo rango añadidas al modelo original, reduciendo drasticamente los parametros entrenables.",
    categoria: "Entrenamiento",
    ejemplo: "En vez de entrenar 175B parametros de GPT-3, LoRA entrena solo ~1M de parametros adicionales.",
  },
  // QA y Evaluacion
  {
    termino: "Question Answering Extractivo",
    definicion: "Tarea de NLP donde el modelo extrae la respuesta directamente del texto dado (no la genera).",
    categoria: "QA y Evaluacion",
    ejemplo: "Contexto: 'Python fue creado en 1991.' Pregunta: 'Cuando?' → Respuesta: '1991'",
  },
  {
    termino: "SQuAD",
    definicion: "Stanford Question Answering Dataset. Conjunto de datos de referencia para QA con ~100K+ pares pregunta-respuesta sobre articulos de Wikipedia.",
    categoria: "QA y Evaluacion",
    ejemplo: "SQuAD v1.1 tiene 87,599 pares. SQuAD v2.0 añade 53,775 preguntas sin respuesta.",
  },
  {
    termino: "Exact Match (EM)",
    definicion: "Metrica que vale 1 si la prediccion es identica a la respuesta real, 0 en caso contrario. Estricta pero clara.",
    categoria: "QA y Evaluacion",
    ejemplo: "Gold: 'Guido van Rossum', Pred: 'van Rossum' → EM = 0",
  },
  {
    termino: "F1 Score",
    definicion: "Media armonica de precision y recall a nivel de tokens. Mide el solapamiento entre prediccion y respuesta real.",
    categoria: "QA y Evaluacion",
    ejemplo: "Gold: 'Guido van Rossum', Pred: 'van Rossum' → Precision=1.0, Recall=0.67, F1=0.80",
  },
  {
    termino: "Softmax",
    definicion: "Funcion que convierte un vector de numeros en probabilidades (valores entre 0 y 1 que suman 1).",
    categoria: "QA y Evaluacion",
    ejemplo: "softmax([2.0, 1.0, 0.1]) ≈ [0.66, 0.24, 0.10]",
  },
  // Herramientas
  {
    termino: "HuggingFace",
    definicion: "Ecosistema y plataforma con miles de modelos preentrenados, datasets y la libreria transformers de Python.",
    categoria: "Herramientas",
    ejemplo: "from transformers import pipeline; qa = pipeline('question-answering')",
  },
  {
    termino: "Pipeline",
    definicion: "Abstraccion de HuggingFace que simplifica el uso de modelos: tokenizacion, inferencia y post-procesamiento en una sola llamada.",
    categoria: "Herramientas",
    ejemplo: "pipeline('question-answering', model='...')(question='...', context='...')",
  },
  {
    termino: "LLM (Large Language Model)",
    definicion: "Modelo de lenguaje con miles de millones de parametros, capaz de realizar multiples tareas de NLP sin fine-tuning especifico.",
    categoria: "Herramientas",
    ejemplo: "GPT-4, LLaMA 2, Claude y Mistral son LLMs.",
  },
  {
    termino: "RAG (Retrieval Augmented Generation)",
    definicion: "Tecnica que combina busqueda de informacion con generacion de texto para dar respuestas precisas basadas en documentos externos.",
    categoria: "Herramientas",
    ejemplo: "Buscar documentos relevantes en una base de datos y usar un LLM para generar una respuesta basada en ellos.",
  },
  {
    termino: "Destilacion de Conocimiento",
    definicion: "Tecnica para crear modelos pequeños (student) que aprenden del comportamiento de modelos grandes (teacher), conservando la mayor parte del rendimiento.",
    categoria: "Herramientas",
    ejemplo: "DistilBERT es un modelo destilado de BERT: 40% mas pequeño, 60% mas rapido, 97% rendimiento.",
  },
];

const categorias = Array.from(new Set(terminos.map((t) => t.categoria)));

const categoryColors: Record<string, string> = {
  Arquitectura: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  Tokenizacion: "text-purple-400 bg-purple-500/10 border-purple-500/20",
  Entrenamiento: "text-green-400 bg-green-500/10 border-green-500/20",
  "QA y Evaluacion": "text-orange-400 bg-orange-500/10 border-orange-500/20",
  Herramientas: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
};

export default function Glossary() {
  const [busqueda, setBusqueda] = useState("");
  const [categoriaActiva, setCategoriaActiva] = useState("Todas");
  const [terminoExpandido, setTerminoExpandido] = useState<number | null>(null);

  const filtrados = useMemo(() => {
    return terminos.filter((t) => {
      const matchBusqueda =
        busqueda === "" ||
        t.termino.toLowerCase().includes(busqueda.toLowerCase()) ||
        t.definicion.toLowerCase().includes(busqueda.toLowerCase());
      const matchCategoria =
        categoriaActiva === "Todas" || t.categoria === categoriaActiva;
      return matchBusqueda && matchCategoria;
    });
  }, [busqueda, categoriaActiva]);

  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="relative">
        <input
          type="text"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar termino..."
          className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30"
        />
        {busqueda && (
          <button
            onClick={() => setBusqueda("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white text-sm"
          >
            &#x2715;
          </button>
        )}
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setCategoriaActiva("Todas")}
          className={`px-3 py-1.5 rounded-lg text-xs transition-all ${
            categoriaActiva === "Todas"
              ? "bg-indigo-500 text-white"
              : "bg-white/5 text-gray-400 hover:bg-white/10"
          }`}
        >
          Todas ({terminos.length})
        </button>
        {categorias.map((cat) => {
          const colors = categoryColors[cat] || "";
          const count = terminos.filter((t) => t.categoria === cat).length;
          return (
            <button
              key={cat}
              onClick={() => setCategoriaActiva(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs transition-all border ${
                categoriaActiva === cat
                  ? colors
                  : "bg-white/5 text-gray-400 hover:bg-white/10 border-transparent"
              }`}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* Results count */}
      <p className="text-xs text-gray-500">
        {filtrados.length} termino{filtrados.length !== 1 ? "s" : ""} encontrado{filtrados.length !== 1 ? "s" : ""}
      </p>

      {/* Terms list */}
      <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
        {filtrados.map((term, i) => {
          const realIndex = terminos.indexOf(term);
          const isExpanded = terminoExpandido === realIndex;
          const colors = categoryColors[term.categoria] || "";

          return (
            <motion.div
              key={realIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.02 }}
            >
              <button
                onClick={() =>
                  setTerminoExpandido(isExpanded ? null : realIndex)
                }
                className={`w-full text-left p-3 rounded-xl border transition-all ${
                  isExpanded
                    ? "bg-white/10 border-white/20"
                    : "bg-white/5 border-white/10 hover:bg-white/10"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-white font-medium text-sm flex-1">
                    {term.termino}
                  </span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full border ${colors}`}
                  >
                    {term.categoria}
                  </span>
                </div>
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 py-3 space-y-2">
                      <p className="text-sm text-gray-300">{term.definicion}</p>
                      {term.ejemplo && (
                        <div className="bg-black/20 rounded-lg p-3 border border-white/5">
                          <p className="text-xs text-gray-400">
                            <span className="text-yellow-400 font-medium">
                              Ejemplo:{" "}
                            </span>
                            {term.ejemplo}
                          </p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}

        {filtrados.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">
              No se encontraron terminos que coincidan con tu busqueda.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
