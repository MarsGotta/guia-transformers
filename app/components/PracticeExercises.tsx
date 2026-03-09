"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Eye, EyeOff } from "lucide-react";

interface Exercise {
  titulo: string;
  tipo: string;
  color: string;
  enunciado: string;
  contenido: React.ReactNode;
  solucion: React.ReactNode;
}

const ejercicios: Exercise[] = [
  {
    titulo: "Calcula el F1 Score",
    tipo: "Calculo",
    color: "text-green-400",
    enunciado:
      "Dado un sistema de QA que produce la siguiente prediccion, calcula manualmente el Exact Match y el F1 Score.",
    contenido: (
      <div className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
            <p className="text-xs text-gray-500 mb-1">Respuesta Real (Gold)</p>
            <p className="text-blue-300 font-medium">
              &quot;Guido van Rossum en 1991&quot;
            </p>
          </div>
          <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-3">
            <p className="text-xs text-gray-500 mb-1">Prediccion del Modelo</p>
            <p className="text-purple-300 font-medium">
              &quot;Guido van Rossum&quot;
            </p>
          </div>
        </div>
        <p className="text-sm text-gray-400">
          Calcula: a) Exact Match, b) Precision, c) Recall, d) F1 Score
        </p>
      </div>
    ),
    solucion: (
      <div className="space-y-3 text-sm">
        <div className="bg-black/30 rounded-lg p-4 font-mono text-xs space-y-2 overflow-x-auto">
          <p className="text-gray-500"># Tokenizar ambas respuestas</p>
          <p className="text-blue-300">gold_tokens  = {`{"Guido", "van", "Rossum", "en", "1991"}`}  (5 tokens)</p>
          <p className="text-purple-300">pred_tokens  = {`{"Guido", "van", "Rossum"}`}  (3 tokens)</p>
          <p className="text-green-300">common       = {`{"Guido", "van", "Rossum"}`}  (3 tokens comunes)</p>
          <p className="text-gray-300 mt-2">a) Exact Match = 0 (no son identicas)</p>
          <p className="text-gray-300">b) Precision = common/pred = 3/3 = <span className="text-yellow-300">1.00</span></p>
          <p className="text-gray-300">c) Recall    = common/gold = 3/5 = <span className="text-yellow-300">0.60</span></p>
          <p className="text-gray-300">d) F1 = 2 * (P * R) / (P + R) = 2 * (1.0 * 0.6) / (1.0 + 0.6)</p>
          <p className="text-green-400 font-bold">   F1 = 1.2 / 1.6 = 0.75</p>
        </div>
        <p className="text-gray-400">
          Aunque la prediccion no es exacta (EM=0), el F1 de 0.75 indica que capturo la mayor
          parte de la respuesta correcta. Por eso F1 es una metrica mas informativa que EM.
        </p>
      </div>
    ),
  },
  {
    titulo: "Asocia Modelo con Tarea",
    tipo: "Emparejamiento",
    color: "text-blue-400",
    enunciado:
      "Asocia cada modelo con la tarea para la que es mas adecuado y justifica tu eleccion.",
    contenido: (
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <p className="text-xs text-gray-500 uppercase">Modelos</p>
            {["1. BERT fine-tuned SQuAD", "2. GPT-4", "3. T5", "4. DistilBERT"].map((m, i) => (
              <div key={i} className="bg-blue-500/10 border border-blue-500/20 rounded-lg px-3 py-2">
                <p className="text-blue-300 text-sm">{m}</p>
              </div>
            ))}
          </div>
          <div className="space-y-2">
            <p className="text-xs text-gray-500 uppercase">Tareas</p>
            {[
              "A. Chatbot conversacional",
              "B. QA extractivo en produccion (baja latencia)",
              "C. Traduccion ingles → español",
              "D. QA extractivo de alta precision",
            ].map((t, i) => (
              <div key={i} className="bg-purple-500/10 border border-purple-500/20 rounded-lg px-3 py-2">
                <p className="text-purple-300 text-sm">{t}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    solucion: (
      <div className="space-y-3 text-sm">
        <div className="space-y-2">
          {[
            {
              match: "1-D: BERT fine-tuned SQuAD → QA extractivo de alta precision",
              reason: "BERT es encoder-only con atencion bidireccional, ideal para comprension. Fine-tuned con SQuAD lo especializa en QA extractivo.",
            },
            {
              match: "2-A: GPT-4 → Chatbot conversacional",
              reason: "GPT es decoder-only, diseñado para generar texto. Su capacidad de seguir instrucciones lo hace ideal para chatbots.",
            },
            {
              match: "3-C: T5 → Traduccion ingles → español",
              reason: "T5 es encoder-decoder, diseñado para tareas secuencia-a-secuencia. La traduccion requiere entender la entrada y generar una salida diferente.",
            },
            {
              match: "4-B: DistilBERT → QA en produccion (baja latencia)",
              reason: "DistilBERT conserva 97% del rendimiento de BERT con 40% menos parametros. Ideal cuando necesitas velocidad en produccion.",
            },
          ].map((item, i) => (
            <div key={i} className="bg-black/20 rounded-lg p-3 border border-white/5">
              <p className="text-green-400 font-medium text-sm">{item.match}</p>
              <p className="text-gray-400 text-xs mt-1">{item.reason}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    titulo: "Identifica las Partes del Transformer",
    tipo: "Conceptual",
    color: "text-purple-400",
    enunciado:
      "Para cada descripcion, identifica a que componente del Transformer se refiere.",
    contenido: (
      <div className="space-y-2">
        {[
          "1. Convierte cada token en un vector numerico de alta dimension.",
          "2. Calcula cuanta relevancia tiene cada palabra respecto a las demas.",
          "3. Anade informacion sobre el orden de las palabras en la secuencia.",
          "4. Red neuronal de dos capas que procesa cada token independientemente.",
          "5. Suma la entrada con la salida de cada subcapa para estabilizar el entrenamiento.",
          "6. Transforma la secuencia de entrada en representaciones internas ricas.",
          "7. Genera la secuencia de salida token por token usando mascara causal.",
        ].map((q, i) => (
          <div key={i} className="bg-white/5 rounded-lg px-4 py-2 border border-white/10">
            <p className="text-sm text-gray-300">{q}</p>
          </div>
        ))}
      </div>
    ),
    solucion: (
      <div className="space-y-2 text-sm">
        {[
          { num: "1", resp: "Capa de Embeddings", explain: "Convierte tokens discretos en vectores continuos en un espacio de alta dimension." },
          { num: "2", resp: "Mecanismo de Self-Attention", explain: "Calcula los pesos de atencion Q·K^T/√d para determinar la relevancia entre todos los pares de tokens." },
          { num: "3", resp: "Codificacion Posicional", explain: "Vectores que se suman a los embeddings para indicar la posicion de cada token en la secuencia." },
          { num: "4", resp: "Feed-Forward Network (FFN)", explain: "Dos capas lineales con activacion ReLU: FFN(x) = max(0, xW₁+b₁)W₂+b₂" },
          { num: "5", resp: "Conexiones Residuales (Skip Connections)", explain: "Permiten que el gradiente fluya directamente a traves de las capas: output = LayerNorm(x + Sublayer(x))" },
          { num: "6", resp: "Encoder (Codificador)", explain: "Compuesto por N capas identicas, cada una con self-attention + FFN." },
          { num: "7", resp: "Decoder (Decodificador)", explain: "Similar al encoder pero con mascara causal que impide 'ver el futuro' y atencion cruzada con el encoder." },
        ].map((item, i) => (
          <div key={i} className="bg-black/20 rounded-lg px-4 py-2 border border-white/5 flex gap-3">
            <span className="text-purple-400 font-bold">{item.num}.</span>
            <div>
              <span className="text-green-400 font-medium">{item.resp}</span>
              <p className="text-xs text-gray-500 mt-0.5">{item.explain}</p>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    titulo: "Depura este Codigo",
    tipo: "Codigo",
    color: "text-orange-400",
    enunciado:
      "El siguiente codigo de QA con HuggingFace tiene 4 errores. Encuentralos y corrigelos.",
    contenido: (
      <div className="bg-[#1e1e2e] border border-white/10 rounded-lg p-4 overflow-x-auto">
        <pre className="font-mono text-xs text-gray-300 whitespace-pre leading-relaxed">
{`from transformers import pipeline

# Error 1: algo falta en la configuracion del pipeline
qa = pipeline('question-answering')

# Error 2: el formato de entrada es incorrecto
result = qa("Quien creo Python?",
    "Python fue creado por Guido van Rossum en 1991.")

# Error 3: accedemos mal al resultado
print(result['text'])
print(result['confidence'])

# Error 4: queremos comparar modelos pero...
qa2 = pipeline('question-answering',
    model='bert-base-uncased')
result2 = qa2(question="Quien creo Python?",
    context="Python fue creado por Guido van Rossum.")`}
        </pre>
      </div>
    ),
    solucion: (
      <div className="space-y-3 text-sm">
        {[
          {
            error: "Error 1: No se especifica el modelo",
            fix: "Aunque pipeline usa un modelo por defecto, es buena practica especificarlo: pipeline('question-answering', model='distilbert-base-uncased-distilled-squad')",
          },
          {
            error: "Error 2: Formato de entrada incorrecto",
            fix: "Los argumentos deben ser nombrados: qa(question='...', context='...'). Sin los nombres de parametro, el pipeline no sabe cual es la pregunta y cual el contexto.",
          },
          {
            error: "Error 3: Claves incorrectas del resultado",
            fix: "Las claves correctas son 'answer' (no 'text') y 'score' (no 'confidence'). El resultado tiene: answer, score, start, end.",
          },
          {
            error: "Error 4: Modelo no es de QA",
            fix: "'bert-base-uncased' es un modelo base sin fine-tuning para QA. Usar 'bert-base-uncased-whole-word-masking-finetuned-squad' o 'distilbert-base-uncased-distilled-squad'.",
          },
        ].map((item, i) => (
          <div key={i} className="bg-black/20 rounded-lg p-3 border border-white/5">
            <p className="text-red-400 text-xs font-medium">{item.error}</p>
            <p className="text-gray-300 text-xs mt-1">{item.fix}</p>
          </div>
        ))}

        <div className="bg-[#1e1e2e] border border-green-500/20 rounded-lg p-4 overflow-x-auto">
          <p className="text-green-400 text-xs font-medium mb-2">Codigo Corregido:</p>
          <pre className="font-mono text-xs text-green-300/80 whitespace-pre leading-relaxed">
{`from transformers import pipeline

qa = pipeline('question-answering',
    model='distilbert-base-uncased-distilled-squad')

result = qa(question="Quien creo Python?",
    context="Python fue creado por Guido van Rossum en 1991.")

print(result['answer'])   # 'Guido van Rossum'
print(result['score'])    # 0.97

qa2 = pipeline('question-answering',
    model='bert-base-uncased-whole-word-masking-finetuned-squad')
result2 = qa2(question="Quien creo Python?",
    context="Python fue creado por Guido van Rossum.")`}
          </pre>
        </div>
      </div>
    ),
  },
  {
    titulo: "Predice la Respuesta del Modelo",
    tipo: "Razonamiento",
    color: "text-cyan-400",
    enunciado:
      "Para cada par contexto-pregunta, predice que fragmento extraeria un modelo de QA extractivo y por que.",
    contenido: (
      <div className="space-y-3">
        {[
          {
            ctx: "Los Transformers fueron introducidos en 2017 por investigadores de Google en el paper 'Attention is All You Need'. Estos modelos eliminaron la necesidad de recurrencia.",
            q: "Cuando se introdujeron los Transformers?",
          },
          {
            ctx: "BERT puede entender el contexto de una palabra mirando tanto a la izquierda como a la derecha. GPT solo mira hacia la izquierda.",
            q: "Como entiende BERT el contexto?",
          },
          {
            ctx: "El dataset SQuAD contiene mas de 100,000 preguntas creadas por crowdworkers sobre articulos de Wikipedia.",
            q: "Cuantas preguntas tiene CIFAR-10?",
          },
        ].map((item, i) => (
          <div key={i} className="bg-white/5 border border-white/10 rounded-lg p-3 space-y-2">
            <p className="text-xs text-gray-500">Caso {i + 1}</p>
            <p className="text-sm text-gray-300">
              <span className="text-gray-500">Contexto: </span>{item.ctx}
            </p>
            <p className="text-sm text-cyan-300">
              <span className="text-gray-500">Pregunta: </span>{item.q}
            </p>
          </div>
        ))}
      </div>
    ),
    solucion: (
      <div className="space-y-3 text-sm">
        {[
          {
            caso: "Caso 1",
            resp: "\"en 2017\"",
            explain: "El modelo identifica que la pregunta es sobre 'cuando' y busca expresiones temporales cercanas a 'Transformers' e 'introducidos'. Extrae '2017' o 'en 2017'.",
          },
          {
            caso: "Caso 2",
            resp: "\"mirando tanto a la izquierda como a la derecha\"",
            explain: "La pregunta sobre 'como' entiende BERT se alinea con la explicacion de su mecanismo bidireccional. El modelo extrae la parte que describe el 'como'.",
          },
          {
            caso: "Caso 3",
            resp: "Sin respuesta o baja confianza",
            explain: "La pregunta es sobre CIFAR-10, que NO aparece en el contexto. Un modelo SQuAD v1 podria extraer '100,000' incorrectamente. Un modelo v2 deberia decir 'sin respuesta'. Este es un ejemplo de por que SQuAD v2 es importante!",
          },
        ].map((item, i) => (
          <div key={i} className="bg-black/20 rounded-lg p-3 border border-white/5">
            <p className="text-cyan-400 font-medium text-sm">{item.caso}: <span className="text-green-400">{item.resp}</span></p>
            <p className="text-gray-400 text-xs mt-1">{item.explain}</p>
          </div>
        ))}
      </div>
    ),
  },
];

export default function PracticeExercises() {
  const [ejercicioActivo, setEjercicioActivo] = useState(0);
  const [mostrarSolucion, setMostrarSolucion] = useState(false);

  const ejercicio = ejercicios[ejercicioActivo];

  return (
    <div className="space-y-6">
      {/* Exercise selector */}
      <div className="flex flex-wrap justify-center gap-2">
        {ejercicios.map((e, i) => (
          <button
            key={i}
            onClick={() => {
              setEjercicioActivo(i);
              setMostrarSolucion(false);
            }}
            className={`px-3 py-2 rounded-lg text-sm transition-all ${
              ejercicioActivo === i
                ? "bg-indigo-500 text-white"
                : "bg-white/5 text-gray-400 hover:bg-white/10"
            }`}
          >
            <span className="hidden sm:inline">{e.tipo}: </span>
            Ej. {i + 1}
          </button>
        ))}
      </div>

      {/* Exercise content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={ejercicioActivo}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-3">
            <span className={`text-xs px-2 py-1 rounded-full bg-white/5 border border-white/10 ${ejercicio.color}`}>
              {ejercicio.tipo}
            </span>
            <h4 className="text-white font-bold">{ejercicio.titulo}</h4>
          </div>

          <p className="text-sm text-gray-400">{ejercicio.enunciado}</p>

          {/* Exercise body */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            {ejercicio.contenido}
          </div>

          {/* Solution toggle */}
          <div className="flex justify-center">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setMostrarSolucion(!mostrarSolucion)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm transition-all ${
                mostrarSolucion
                  ? "bg-white/10 text-gray-300"
                  : "bg-green-500 text-white hover:bg-green-600"
              }`}
            >
              {mostrarSolucion ? (
                <>
                  <EyeOff className="w-4 h-4" />
                  Ocultar solucion
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4" />
                  Ver solucion
                </>
              )}
            </motion.button>
          </div>

          {/* Solution */}
          <AnimatePresence>
            {mostrarSolucion && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <p className="text-green-400 font-medium text-sm">Solucion</p>
                  </div>
                  {ejercicio.solucion}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
