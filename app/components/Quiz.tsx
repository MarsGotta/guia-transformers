"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, Trophy, RotateCcw } from "lucide-react";

interface Question {
  pregunta: string;
  opciones: string[];
  correcta: number;
  explicacion: string;
}

const preguntas: Question[] = [
  {
    pregunta:
      "Cual fue la innovacion principal de los Transformers frente a las RNNs?",
    opciones: [
      "Usar mas capas ocultas",
      "Procesar todas las palabras simultaneamente con mecanismos de atencion",
      "Eliminar las funciones de activacion",
      "Usar solo embeddings estaticos",
    ],
    correcta: 1,
    explicacion:
      "Los Transformers eliminan el procesamiento secuencial gracias al mecanismo de atencion, permitiendo procesar todas las palabras en paralelo.",
  },
  {
    pregunta:
      "Que componentes principales forman la arquitectura del Transformer?",
    opciones: [
      "Solo un codificador",
      "Codificador y decodificador",
      "Solo un decodificador",
      "Redes recurrentes y convolucionales",
    ],
    correcta: 1,
    explicacion:
      "El Transformer original se compone de un codificador (encoder) que procesa la entrada y un decodificador (decoder) que genera la salida.",
  },
  {
    pregunta: "Que diferencia fundamental hay entre BERT y GPT?",
    opciones: [
      "BERT es mas rapido que GPT",
      "GPT usa el codificador y BERT el decodificador",
      "BERT lee bidireccionalmente (comprension), GPT genera texto de izquierda a derecha (generacion)",
      "No hay diferencia, son el mismo modelo",
    ],
    correcta: 2,
    explicacion:
      "BERT usa solo el encoder con atencion bidireccional para comprender texto. GPT usa solo el decoder con atencion causal para generar texto.",
  },
  {
    pregunta:
      "En Question Answering extractivo, como encuentra el modelo la respuesta?",
    opciones: [
      "Genera texto nuevo como respuesta",
      "Busca en internet la respuesta",
      "Predice las posiciones de inicio y fin de la respuesta dentro del contexto",
      "Traduce la pregunta a otro idioma",
    ],
    correcta: 2,
    explicacion:
      "En QA extractivo, el modelo predice que fragmento del contexto contiene la respuesta, marcando tokens de inicio y fin.",
  },
  {
    pregunta: "Que es HuggingFace en el contexto de NLP?",
    opciones: [
      "Un modelo de lenguaje",
      "Una plataforma con modelos preentrenados, datasets y la libreria Transformers",
      "Un tipo de red neuronal",
      "Un algoritmo de entrenamiento",
    ],
    correcta: 1,
    explicacion:
      "HuggingFace es un ecosistema que ofrece miles de modelos preentrenados, datasets como SQuAD, y la libreria transformers para usarlos facilmente.",
  },
  {
    pregunta:
      "Que dataset se usa en el caso practico para entrenar el modelo de QA?",
    opciones: ["IMDB Reviews", "ImageNet", "SQuAD", "CIFAR-10"],
    correcta: 2,
    explicacion:
      "SQuAD (Stanford Question Answering Dataset) contiene miles de pares pregunta-contexto-respuesta, ideal para entrenar modelos de QA.",
  },
  {
    pregunta: "Que mide el F1 Score en Question Answering?",
    opciones: [
      "La velocidad del modelo",
      "El solapamiento de palabras entre la prediccion y la respuesta real",
      "El numero de parametros del modelo",
      "La longitud de la respuesta",
    ],
    correcta: 1,
    explicacion:
      "F1 combina precision y recall a nivel de palabras. Mide cuantas palabras de la prediccion coinciden con la respuesta real.",
  },
  {
    pregunta: "Que es el fine-tuning?",
    opciones: [
      "Entrenar un modelo desde cero",
      "Ajustar un modelo preentrenado con datos especificos de una tarea",
      "Reducir el tamano del modelo",
      "Eliminar capas del modelo",
    ],
    correcta: 1,
    explicacion:
      "Fine-tuning toma un modelo que ya aprendio sobre lenguaje (preentrenamiento) y lo especializa en una tarea concreta como QA.",
  },
  {
    pregunta:
      "Que tipo de tokenizacion usa BERT?",
    opciones: [
      "Tokenizacion por caracteres",
      "BPE (Byte Pair Encoding)",
      "WordPiece",
      "SentencePiece",
    ],
    correcta: 2,
    explicacion:
      "BERT usa WordPiece, que divide las palabras en subpalabras frecuentes. Los fragmentos continuacion se marcan con '##'. GPT usa BPE y T5 usa SentencePiece.",
  },
  {
    pregunta:
      "Para que sirven los vectores Query (Q), Key (K) y Value (V) en la atencion?",
    opciones: [
      "Para comprimir el texto",
      "Para traducir entre idiomas",
      "Para calcular cuanta atencion presta cada palabra a las demas",
      "Para generar imagenes",
    ],
    correcta: 2,
    explicacion:
      "Q representa 'que busco', K 'que ofrezco' y V 'mi informacion'. Se usa la formula Attention(Q,K,V) = softmax(QK^T / sqrt(d)) * V para calcular pesos de atencion.",
  },
  {
    pregunta:
      "Que ventaja tiene DistilBERT sobre BERT?",
    opciones: [
      "Es mas preciso",
      "Tiene mas parametros",
      "Es ~60% mas rapido y ~40% mas pequeño, manteniendo ~97% del rendimiento",
      "Puede generar texto",
    ],
    correcta: 2,
    explicacion:
      "DistilBERT usa destilacion de conocimiento para crear un modelo compacto que conserva la mayoria del rendimiento de BERT con la mitad de capas.",
  },
  {
    pregunta:
      "Cual es la diferencia principal entre SQuAD v1.1 y SQuAD v2.0?",
    opciones: [
      "v2.0 tiene menos preguntas",
      "v2.0 incluye preguntas sin respuesta posible (unanswerable)",
      "v1.1 es para traduccion y v2.0 para QA",
      "No hay diferencia",
    ],
    correcta: 1,
    explicacion:
      "SQuAD v2.0 añade ~53,000 preguntas sin respuesta. El modelo debe aprender a decir 'no se puede responder', lo cual es mas realista.",
  },
  {
    pregunta:
      "Que modelo usarias para resumir un articulo largo?",
    opciones: [
      "BERT (solo encoder)",
      "GPT-2 (solo decoder)",
      "T5 o BART (encoder-decoder)",
      "DistilBERT",
    ],
    correcta: 2,
    explicacion:
      "T5 y BART son modelos encoder-decoder diseñados para tareas secuencia-a-secuencia como resumen, donde hay que entender la entrada y generar una salida diferente.",
  },
  {
    pregunta:
      "Que es Transfer Learning en NLP?",
    opciones: [
      "Transferir datos entre servidores",
      "Usar conocimiento aprendido en una tarea para mejorar el rendimiento en otra",
      "Traducir texto de un idioma a otro",
      "Copiar los pesos de un modelo a otro diferente",
    ],
    correcta: 1,
    explicacion:
      "Transfer Learning permite reutilizar un modelo preentrenado (con conocimiento general del lenguaje) y especializarlo en tareas concretas con poco datos, ahorrando tiempo y recursos.",
  },
  {
    pregunta:
      "Antes de hacer inferencia con un modelo de PyTorch, que debes hacer?",
    opciones: [
      "Llamar model.train()",
      "Llamar model.eval() y usar torch.no_grad()",
      "Reiniciar los pesos del modelo",
      "Desinstalar CUDA",
    ],
    correcta: 1,
    explicacion:
      "model.eval() desactiva dropout y normaliza batch normalization. torch.no_grad() ahorra memoria al no calcular gradientes. Olvidar esto produce resultados inconsistentes.",
  },
];

export default function Quiz() {
  const [actual, setActual] = useState(0);
  const [seleccion, setSeleccion] = useState<number | null>(null);
  const [puntuacion, setPuntuacion] = useState(0);
  const [terminado, setTerminado] = useState(false);

  const pregunta = preguntas[actual];
  const respondida = seleccion !== null;
  const esCorrecta = seleccion === pregunta?.correcta;
  const progress = ((actual + (respondida ? 1 : 0)) / preguntas.length) * 100;

  const seleccionar = (idx: number) => {
    if (respondida) return;
    setSeleccion(idx);
    if (idx === pregunta.correcta) {
      setPuntuacion((p) => p + 1);
    }
  };

  const siguiente = () => {
    if (actual < preguntas.length - 1) {
      setActual((a) => a + 1);
      setSeleccion(null);
    } else {
      setTerminado(true);
    }
  };

  const reiniciar = () => {
    setActual(0);
    setSeleccion(null);
    setPuntuacion(0);
    setTerminado(false);
  };

  const getMessage = () => {
    const pct = (puntuacion / preguntas.length) * 100;
    if (pct === 100) return "Perfecto! Dominas el tema completamente.";
    if (pct >= 80) return "Excelente! Tienes un dominio muy solido del tema.";
    if (pct >= 60) return "Muy bien! Tienes una buena base, repasa los conceptos que fallaste.";
    if (pct >= 40) return "No esta mal, pero repasa varios conceptos antes del caso practico.";
    return "Necesitas repasar la guia a fondo antes del caso practico.";
  };

  if (terminado) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center space-y-6 py-8"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
        >
          <Trophy className="w-16 h-16 text-yellow-400 mx-auto" />
        </motion.div>
        <h3 className="text-2xl font-bold text-white">Resultado</h3>
        <div className="text-5xl font-bold">
          <span className="text-indigo-400">{puntuacion}</span>
          <span className="text-gray-600"> / {preguntas.length}</span>
        </div>
        <p className="text-gray-300 max-w-md mx-auto">{getMessage()}</p>
        <div className="flex justify-center gap-3">
          <button
            onClick={reiniciar}
            className="flex items-center gap-2 px-6 py-3 bg-indigo-500 text-white rounded-xl hover:bg-indigo-600 transition-all font-medium"
          >
            <RotateCcw className="w-4 h-4" />
            Reintentar
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress */}
      <div className="flex items-center justify-between text-sm text-gray-400 mb-1">
        <span>
          Pregunta {actual + 1} de {preguntas.length}
        </span>
        <span>{puntuacion} correctas</span>
      </div>
      <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
        <motion.div
          className="h-full bg-indigo-500 rounded-full"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4 }}
        />
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={actual}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.3 }}
          className="space-y-4"
        >
          <h3 className="text-lg font-bold text-white leading-relaxed">
            {pregunta.pregunta}
          </h3>

          <div className="space-y-3">
            {pregunta.opciones.map((opcion, idx) => {
              let estilo =
                "bg-white/5 border-white/10 hover:bg-white/10 text-gray-300";

              if (respondida) {
                if (idx === pregunta.correcta) {
                  estilo =
                    "bg-green-500/20 border-green-500/40 text-green-300";
                } else if (idx === seleccion && !esCorrecta) {
                  estilo = "bg-red-500/20 border-red-500/40 text-red-300";
                } else {
                  estilo = "bg-white/5 border-white/5 text-gray-600";
                }
              }

              return (
                <motion.button
                  key={idx}
                  whileHover={!respondida ? { scale: 1.01 } : undefined}
                  whileTap={!respondida ? { scale: 0.99 } : undefined}
                  onClick={() => seleccionar(idx)}
                  className={`w-full text-left px-4 py-3 rounded-xl border transition-all flex items-center gap-3 ${estilo}`}
                >
                  <span className="w-7 h-7 rounded-full border border-current flex items-center justify-center text-xs font-bold flex-shrink-0">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="text-sm">{opcion}</span>
                  {respondida && idx === pregunta.correcta && (
                    <CheckCircle className="w-5 h-5 text-green-400 ml-auto flex-shrink-0" />
                  )}
                  {respondida &&
                    idx === seleccion &&
                    !esCorrecta &&
                    idx !== pregunta.correcta && (
                      <XCircle className="w-5 h-5 text-red-400 ml-auto flex-shrink-0" />
                    )}
                </motion.button>
              );
            })}
          </div>

          {/* Explanation */}
          {respondida && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`rounded-xl p-4 border ${
                esCorrecta
                  ? "bg-green-500/10 border-green-500/20"
                  : "bg-orange-500/10 border-orange-500/20"
              }`}
            >
              <p
                className={`text-sm ${
                  esCorrecta ? "text-green-200" : "text-orange-200"
                }`}
              >
                {pregunta.explicacion}
              </p>
            </motion.div>
          )}

          {/* Next button */}
          {respondida && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-end"
            >
              <button
                onClick={siguiente}
                className="px-6 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-all text-sm font-medium"
              >
                {actual < preguntas.length - 1
                  ? "Siguiente pregunta"
                  : "Ver resultado"}
              </button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
