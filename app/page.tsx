"use client";
import { motion } from "framer-motion";
import {
  Brain,
  Sparkles,
  BookOpen,
  Code2,
  ChevronDown,
  Zap,
  Layers,
  GitCompare,
  AppWindow,
  HelpCircle,
  Package,
  ClipboardList,
  ExternalLink,
  FlaskConical,
  GraduationCap,
  Scissors,
  Calculator,
  Network,
  ArrowRightLeft,
  AlertTriangle,
  Dumbbell,
  BookOpenCheck,
} from "lucide-react";
import Navbar from "./components/Navbar";
import Section from "./components/Section";
import Card from "./components/Card";
import InteractiveAttention from "./components/InteractiveAttention";
import TransformerDiagram from "./components/TransformerDiagram";
import BertVsGpt from "./components/BertVsGpt";
import ApplicationsGrid from "./components/ApplicationsGrid";
import TimelineGPT from "./components/TimelineGPT";
import QADemo from "./components/QADemo";
import CodeWalkthrough from "./components/CodeWalkthrough";
import Quiz from "./components/Quiz";
import TokenizationDeepDive from "./components/TokenizationDeepDive";
import AttentionMath from "./components/AttentionMath";
import TransformerFamily from "./components/TransformerFamily";
import TransferLearningVisual from "./components/TransferLearningVisual";
import CommonMistakes from "./components/CommonMistakes";
import PracticeExercises from "./components/PracticeExercises";
import Glossary from "./components/Glossary";

export default function Home() {
  return (
    <main className="min-h-screen animated-gradient">
      <Navbar />

      {/* ============== HERO ============== */}
      <section
        id="inicio"
        className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 -left-32 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 -right-32 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center z-10 max-w-4xl"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full mb-8"
          >
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span className="text-sm text-indigo-300">
              Unidad 3 - NLP con Transformers
            </span>
          </motion.div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold mb-6">
            <span className="text-white">Modelos de Texto</span>
            <br />
            <span className="gradient-text">Basados en Transformers</span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-12">
            Guia interactiva sobre la arquitectura que revoluciono el
            Procesamiento del Lenguaje Natural y dio origen a los Large
            Language Models
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {[
              { icon: Brain, label: "Transformers", color: "text-indigo-400" },
              { icon: BookOpen, label: "Aplicaciones", color: "text-purple-400" },
              { icon: Code2, label: "Caso Practico", color: "text-green-400" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10"
              >
                <item.icon className={`w-4 h-4 ${item.color}`} />
                <span className="text-sm text-gray-300">{item.label}</span>
              </motion.div>
            ))}
          </div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <ChevronDown className="w-6 h-6 text-gray-600 mx-auto" />
          </motion.div>
        </motion.div>
      </section>

      {/* ============== INTRO TRANSFORMERS ============== */}
      <Section id="transformers">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full mb-4">
            <Zap className="w-4 h-4 text-indigo-400" />
            <span className="text-xs text-indigo-300 uppercase tracking-wider">
              Seccion 1
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Que son los Transformers?
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            La arquitectura que cambio para siempre el procesamiento del
            lenguaje natural
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Card glow="purple" delay={0.1}>
            <h3 className="text-red-400 font-bold text-lg mb-3">
              El Problema (antes de 2017)
            </h3>
            <div className="space-y-3 text-sm text-gray-300">
              <p>
                Los modelos anteriores (<strong>RNNs, LSTMs</strong>) leian el
                texto <strong>palabra por palabra</strong>, como leer un libro
                de izquierda a derecha.
              </p>
              <div className="bg-red-500/10 rounded-lg p-3 border border-red-500/20 space-y-2">
                <p>
                  <span className="text-red-400 font-medium">Lentos:</span>{" "}
                  No podian procesar palabras en paralelo
                </p>
                <p>
                  <span className="text-red-400 font-medium">Olvidadizos:</span>{" "}
                  En textos largos, &quot;olvidaban&quot; el principio al llegar al final
                </p>
                <p>
                  <span className="text-red-400 font-medium">Gradiente:</span>{" "}
                  Problemas de desvanecimiento/explosion del gradiente
                </p>
              </div>
            </div>
          </Card>

          <Card glow="green" delay={0.2}>
            <h3 className="text-green-400 font-bold text-lg mb-3">
              La Solucion: Transformers (2017)
            </h3>
            <div className="space-y-3 text-sm text-gray-300">
              <p>
                Google publica <strong>&quot;Attention is All You Need&quot;</strong> y
                cambia todo el campo del NLP.
              </p>
              <div className="bg-green-500/10 rounded-lg p-3 border border-green-500/20 space-y-2">
                <p>
                  <span className="text-green-400 font-medium">Paralelos:</span>{" "}
                  Procesan todas las palabras a la vez
                </p>
                <p>
                  <span className="text-green-400 font-medium">Atencion:</span>{" "}
                  Cada palabra &quot;presta atencion&quot; a las mas relevantes
                </p>
                <p>
                  <span className="text-green-400 font-medium">Contexto:</span>{" "}
                  Capturan relaciones a larga distancia sin problemas
                </p>
              </div>
            </div>
          </Card>
        </div>

        <h3 className="text-xl font-bold text-white mb-6 text-center">
          Tres innovaciones clave
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
          {[
            {
              titulo: "Procesamiento en Paralelo",
              desc: "A diferencia de las RNNs, los Transformers procesan todas las palabras simultaneamente. Esto permite entrenamientos mucho mas rapidos aprovechando GPUs.",
              glow: "blue" as const,
              color: "text-blue-400",
            },
            {
              titulo: "Multi-Head Attention",
              desc: "Multiples 'cabezas' de atencion capturan diferentes tipos de relaciones entre palabras: sintacticas, semanticas, de correferencia, etc.",
              glow: "purple" as const,
              color: "text-purple-400",
            },
            {
              titulo: "Codificacion Posicional",
              desc: "Como el modelo ve todas las palabras a la vez, necesita saber su orden. Se anaden vectores que codifican la posicion de cada token en la secuencia.",
              glow: "green" as const,
              color: "text-green-400",
            },
          ].map((item, i) => (
            <Card key={i} glow={item.glow} delay={i * 0.1}>
              <h4 className={`font-bold mb-2 ${item.color}`}>{item.titulo}</h4>
              <p className="text-sm text-gray-400">{item.desc}</p>
            </Card>
          ))}
        </div>

        <div>
          <h3 className="text-xl font-bold text-white mb-2 text-center">
            Demo Interactiva: Mecanismo de Atencion
          </h3>
          <p className="text-gray-400 text-center text-sm mb-8">
            Visualiza como cada palabra presta atencion a las demas
          </p>
          <Card hover={false} className="max-w-2xl mx-auto">
            <InteractiveAttention />
          </Card>
        </div>
      </Section>

      {/* ============== ARQUITECTURA ============== */}
      <Section id="arquitectura">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-full mb-4">
            <Layers className="w-4 h-4 text-purple-400" />
            <span className="text-xs text-purple-300 uppercase tracking-wider">
              Seccion 2
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Arquitectura del Transformer
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Paso a paso: como fluye la informacion dentro de un Transformer
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card hover={false}>
            <h3 className="text-white font-bold mb-4">
              Flujo del Codificador (Encoder)
            </h3>
            <TransformerDiagram />
          </Card>

          <div className="space-y-4">
            <Card glow="blue" delay={0.1}>
              <h4 className="text-blue-400 font-bold mb-2">
                Codificador (Encoder)
              </h4>
              <p className="text-sm text-gray-300">
                Transforma la secuencia de entrada en una representacion interna
                rica que captura el significado y el contexto. Compuesto por capas
                de <strong>Auto-Atencion</strong> + <strong>Feed-Forward</strong>,
                cada una con normalizacion y conexiones residuales.
              </p>
            </Card>

            <Card glow="purple" delay={0.2}>
              <h4 className="text-purple-400 font-bold mb-2">
                Decodificador (Decoder)
              </h4>
              <p className="text-sm text-gray-300">
                Genera la secuencia de salida token por token. Ademas de la
                auto-atencion, incluye una capa de{" "}
                <strong>atencion cruzada</strong> (encoder-decoder) que conecta
                la salida del codificador. Usa una <strong>mascara causal</strong>{" "}
                para no &quot;mirar al futuro&quot;.
              </p>
            </Card>

            <Card glow="green" delay={0.3}>
              <h4 className="text-green-400 font-bold mb-2">
                Query, Key, Value (Q, K, V)
              </h4>
              <p className="text-sm text-gray-300 mb-2">
                Cada token genera 3 vectores para calcular la atencion:
              </p>
              <ul className="text-sm text-gray-400 space-y-1">
                <li>
                  <span className="text-cyan-400 font-medium">Query (Q):</span>{" "}
                  &quot;Que estoy buscando?&quot;
                </li>
                <li>
                  <span className="text-yellow-400 font-medium">Key (K):</span>{" "}
                  &quot;Que informacion ofrezco?&quot;
                </li>
                <li>
                  <span className="text-pink-400 font-medium">Value (V):</span>{" "}
                  &quot;Cual es mi contenido?&quot;
                </li>
              </ul>
              <div className="mt-3 code-block p-3 text-xs text-gray-400">
                <code>
                  Attention(Q,K,V) = softmax(QK&#x1D40; / &radic;d&#x2096;) &middot; V
                </code>
              </div>
            </Card>
          </div>
        </div>
      </Section>

      {/* ============== TOKENIZACION EN PROFUNDIDAD ============== */}
      <Section id="tokenizacion">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/10 border border-teal-500/20 rounded-full mb-4">
            <Scissors className="w-4 h-4 text-teal-400" />
            <span className="text-xs text-teal-300 uppercase tracking-wider">
              Deep Dive
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Tokenizacion en Profundidad
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Como los Transformers dividen el texto en fragmentos procesables:
            los diferentes algoritmos y sus diferencias
          </p>
        </div>

        <Card hover={false} className="mb-8">
          <TokenizationDeepDive />
        </Card>

        <Card glow="blue">
          <h4 className="text-blue-400 font-bold mb-3">
            Por que importa la tokenizacion?
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div className="bg-black/20 rounded-lg p-3 border border-white/5">
              <p className="text-blue-300 font-medium text-sm mb-1">Tamano del vocabulario</p>
              <p className="text-xs text-gray-400">
                Un vocabulario muy grande consume mas memoria. Uno muy pequeño fragmenta
                demasiado las palabras. La tokenizacion por subpalabras encuentra el equilibrio.
              </p>
            </div>
            <div className="bg-black/20 rounded-lg p-3 border border-white/5">
              <p className="text-blue-300 font-medium text-sm mb-1">Limite de tokens</p>
              <p className="text-xs text-gray-400">
                BERT acepta maximo 512 tokens, GPT-4 hasta 128K. Si tu texto excede el
                limite, se trunca y puedes perder informacion crucial.
              </p>
            </div>
            <div className="bg-black/20 rounded-lg p-3 border border-white/5">
              <p className="text-blue-300 font-medium text-sm mb-1">Coste por token</p>
              <p className="text-xs text-gray-400">
                Las APIs cobran por token procesado. Una tokenizacion eficiente reduce costes.
                Una palabra puede ser 1 o varios tokens segun el tokenizador.
              </p>
            </div>
          </div>
        </Card>
      </Section>

      {/* ============== ATENCION CON NUMEROS ============== */}
      <Section id="atencion-math">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-500/10 border border-yellow-500/20 rounded-full mb-4">
            <Calculator className="w-4 h-4 text-yellow-400" />
            <span className="text-xs text-yellow-300 uppercase tracking-wider">
              Deep Dive
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Self-Attention con Numeros
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Un recorrido paso a paso por el calculo de la atencion con valores
            numericos reales para entender exactamente que ocurre dentro del modelo
          </p>
        </div>

        <Card hover={false} className="max-w-3xl mx-auto">
          <AttentionMath />
        </Card>
      </Section>

      {/* ============== BERT vs GPT ============== */}
      <Section id="bert-vs-gpt">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full mb-4">
            <GitCompare className="w-4 h-4 text-blue-400" />
            <span className="text-xs text-blue-300 uppercase tracking-wider">
              Seccion 3
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            BERT vs GPT
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Las dos grandes familias de modelos basados en Transformers
          </p>
        </div>

        <Card hover={false} className="mb-12">
          <BertVsGpt />
        </Card>

        <h3 className="text-xl font-bold text-white mb-6 text-center">
          Evolucion de los modelos GPT
        </h3>
        <Card hover={false} className="max-w-2xl mx-auto mb-8">
          <TimelineGPT />
        </Card>

        <Card glow="orange">
          <h4 className="text-orange-400 font-bold mb-2">
            Small Language Models (SLMs)
          </h4>
          <p className="text-sm text-gray-300 mb-3">
            No siempre mas grande es mejor. Los SLMs buscan equilibrar
            rendimiento y eficiencia con tecnicas como:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              {
                name: "LoRA",
                desc: "Adapta modelos grandes ajustando solo matrices de bajo rango. Reduce drasticamente los parametros entrenables.",
              },
              {
                name: "Adapter Tuning",
                desc: "Anade capas pequenas en puntos clave del modelo sin modificar los parametros originales.",
              },
              {
                name: "Prompt Tuning",
                desc: "Ajusta el modelo modificando solo el prompt de entrada, sin cambiar parametros internos.",
              },
            ].map((tech, i) => (
              <div
                key={i}
                className="bg-black/20 rounded-lg p-3 border border-white/5"
              >
                <p className="text-orange-300 font-medium text-sm mb-1">
                  {tech.name}
                </p>
                <p className="text-xs text-gray-500">{tech.desc}</p>
              </div>
            ))}
          </div>
        </Card>
      </Section>

      {/* ============== FAMILIA DE TRANSFORMERS ============== */}
      <Section id="familia-transformers">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-violet-500/10 border border-violet-500/20 rounded-full mb-4">
            <Network className="w-4 h-4 text-violet-400" />
            <span className="text-xs text-violet-300 uppercase tracking-wider">
              Deep Dive
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Familia de Modelos Transformer
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Desde BERT hasta LLaMA: las tres familias de modelos y sus variantes
            mas importantes, con las innovaciones clave de cada uno
          </p>
        </div>

        <Card hover={false}>
          <TransformerFamily />
        </Card>
      </Section>

      {/* ============== TRANSFER LEARNING ============== */}
      <Section id="transfer-learning">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full mb-4">
            <ArrowRightLeft className="w-4 h-4 text-emerald-400" />
            <span className="text-xs text-emerald-300 uppercase tracking-wider">
              Deep Dive
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Transfer Learning
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            El paradigma que hace posible usar Transformers en la practica:
            pre-entrenar una vez, especializar muchas veces
          </p>
        </div>

        <Card hover={false}>
          <TransferLearningVisual />
        </Card>
      </Section>

      {/* ============== APLICACIONES ============== */}
      <Section id="aplicaciones">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full mb-4">
            <AppWindow className="w-4 h-4 text-green-400" />
            <span className="text-xs text-green-300 uppercase tracking-wider">
              Seccion 4
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Aplicaciones del NLP
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Haz clic en cada aplicacion para explorar sus usos y modelos
            recomendados
          </p>
        </div>

        <Card hover={false}>
          <ApplicationsGrid />
        </Card>
      </Section>

      {/* ============== QUESTION ANSWERING ============== */}
      <Section id="question-answering">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full mb-4">
            <HelpCircle className="w-4 h-4 text-emerald-400" />
            <span className="text-xs text-emerald-300 uppercase tracking-wider">
              Seccion 5
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Question Answering
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            El tema central del caso practico: como un modelo extrae respuestas
            de un texto
          </p>
        </div>

        <Card hover={false} className="mb-8">
          <h3 className="text-white font-bold text-lg mb-4">
            Como funciona el Question Answering extractivo?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
              <p className="text-blue-400 font-bold text-sm mb-2">1. ENTRADA</p>
              <div className="space-y-2 text-sm">
                <div className="bg-black/20 rounded-lg p-2">
                  <p className="text-gray-500 text-xs mb-1">Contexto:</p>
                  <p className="text-gray-300">
                    &quot;Python fue creado por Guido van Rossum en 1991. Es
                    conocido por su simplicidad.&quot;
                  </p>
                </div>
                <div className="bg-black/20 rounded-lg p-2">
                  <p className="text-gray-500 text-xs mb-1">Pregunta:</p>
                  <p className="text-gray-300">&quot;Quien creo Python?&quot;</p>
                </div>
              </div>
            </div>

            <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-4 flex flex-col items-center justify-center">
              <p className="text-indigo-400 font-bold text-sm mb-2">
                2. MODELO BERT
              </p>
              <div className="text-center text-sm text-gray-400 space-y-1">
                <p>Tokeniza el texto</p>
                <p className="text-gray-600">&darr;</p>
                <p>Calcula atencion</p>
                <p className="text-gray-600">&darr;</p>
                <p>
                  Predice posicion de{" "}
                  <span className="text-green-400">inicio</span> y{" "}
                  <span className="text-red-400">fin</span>
                </p>
              </div>
            </div>

            <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4">
              <p className="text-green-400 font-bold text-sm mb-2">3. SALIDA</p>
              <div className="bg-black/20 rounded-lg p-3">
                <p className="text-gray-500 text-xs mb-1">Respuesta:</p>
                <p className="text-green-300 font-bold text-lg">
                  &quot;Guido van Rossum&quot;
                </p>
                <p className="text-gray-500 text-xs mt-1">Confianza: 97.3%</p>
              </div>
              <p className="text-gray-500 text-xs mt-2">
                La respuesta se EXTRAE del contexto, no se genera.
              </p>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card glow="blue">
            <h4 className="text-blue-400 font-bold mb-3">
              Que es el Fine-Tuning?
            </h4>
            <div className="space-y-3 text-sm text-gray-300">
              <p>
                <strong>Analogia:</strong> Un medico general que se especializa en
                cardiologia. Ya sabe mucho de medicina (preentrenamiento), solo
                necesita entrenamiento adicional enfocado (fine-tuning).
              </p>
              <div className="space-y-2">
                {[
                  "Preentrenamiento: BERT lee millones de textos y aprende a entender el lenguaje",
                  "Fine-tuning: Le mostramos miles de pares pregunta-respuesta del dataset SQuAD",
                  "Resultado: El modelo aprende a encontrar respuestas en textos nuevos",
                ].map((text, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="text-blue-400 font-bold">{i + 1}.</span>
                    <p>{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card glow="green">
            <h4 className="text-green-400 font-bold mb-3">
              Metricas de Evaluacion
            </h4>
            <div className="space-y-3 text-sm text-gray-300">
              <div className="bg-green-500/10 rounded-lg p-3 border border-green-500/20">
                <p className="text-green-400 font-medium mb-1">Exact Match (EM)</p>
                <p className="text-gray-400">
                  La prediccion es exactamente igual a la respuesta correcta?
                  Devuelve 1 (si) o 0 (no).
                </p>
              </div>
              <div className="bg-blue-500/10 rounded-lg p-3 border border-blue-500/20">
                <p className="text-blue-400 font-medium mb-1">F1 Score</p>
                <p className="text-gray-400">
                  Mide el solapamiento de palabras entre prediccion y respuesta
                  real. Mas flexible que EM.
                </p>
              </div>
              <div className="bg-black/20 rounded-lg p-3 border border-white/5 text-xs">
                <p className="text-yellow-400 font-medium mb-1">Ejemplo:</p>
                <p>Real: &quot;Guido van Rossum&quot; | Prediccion: &quot;van Rossum&quot;</p>
                <p>EM = 0 | F1 = 0.80</p>
              </div>
            </div>
          </Card>
        </div>

        {/* SQuAD details */}
        <Card glow="purple">
          <h4 className="text-purple-400 font-bold mb-3">
            SQuAD: El Dataset de Referencia
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-3">
              <div className="bg-purple-500/10 rounded-lg p-3 border border-purple-500/20">
                <p className="text-purple-300 font-medium mb-1">SQuAD v1.1</p>
                <ul className="text-gray-400 text-xs space-y-1">
                  <li>&bull; 87,599 pares pregunta-respuesta</li>
                  <li>&bull; 536 articulos de Wikipedia</li>
                  <li>&bull; Todas las preguntas tienen respuesta en el contexto</li>
                  <li>&bull; Mas simple: el modelo siempre debe extraer algo</li>
                </ul>
              </div>
            </div>
            <div className="space-y-3">
              <div className="bg-indigo-500/10 rounded-lg p-3 border border-indigo-500/20">
                <p className="text-indigo-300 font-medium mb-1">SQuAD v2.0</p>
                <ul className="text-gray-400 text-xs space-y-1">
                  <li>&bull; 150,000+ pares pregunta-respuesta</li>
                  <li>&bull; Incluye ~53,000 preguntas SIN respuesta</li>
                  <li>&bull; El modelo debe saber decir &quot;no se puede responder&quot;</li>
                  <li>&bull; Mas realista y desafiante</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="bg-black/20 rounded-lg p-3 border border-white/5 mt-3">
            <p className="text-xs text-gray-400">
              <span className="text-yellow-400 font-medium">Importante: </span>
              Asegurate de que tu modelo soporta la version de SQuAD que uses.
              Los modelos fine-tuned con v1 no saben manejar preguntas sin respuesta de v2.
            </p>
          </div>
        </Card>
      </Section>

      {/* ============== QA DEMO INTERACTIVA ============== */}
      <Section id="qa-demo">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full mb-4">
            <FlaskConical className="w-4 h-4 text-emerald-400" />
            <span className="text-xs text-emerald-300 uppercase tracking-wider">
              Demo Interactiva
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Simulacion de QA
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Observa paso a paso como un modelo procesa una pregunta y extrae la
            respuesta del contexto
          </p>
        </div>

        <Card hover={false} className="max-w-3xl mx-auto">
          <QADemo />
        </Card>
      </Section>

      {/* ============== HUGGINGFACE ============== */}
      <Section id="huggingface">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-500/10 border border-yellow-500/20 rounded-full mb-4">
            <Package className="w-4 h-4 text-yellow-400" />
            <span className="text-xs text-yellow-300 uppercase tracking-wider">
              Seccion 6
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            HuggingFace
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Tu caja de herramientas de IA
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {[
            {
              emoji: "\uD83E\uDD17",
              titulo: "Miles de Modelos",
              color: "text-blue-400",
              glow: "blue" as const,
              desc: "Modelos preentrenados para cualquier tarea de NLP: QA, clasificacion, traduccion, generacion y mas.",
            },
            {
              emoji: "\uD83D\uDCE6",
              titulo: "Libreria Transformers",
              color: "text-purple-400",
              glow: "purple" as const,
              desc: "Con 3 lineas de codigo cargas un modelo y empiezas a usarlo. Los pipelines simplifican todo.",
            },
            {
              emoji: "\uD83D\uDCCA",
              titulo: "Datasets",
              color: "text-green-400",
              glow: "green" as const,
              desc: "Conjuntos de datos listos para entrenar y evaluar, como SQuAD para Question Answering.",
            },
          ].map((item, i) => (
            <Card key={i} glow={item.glow} delay={i * 0.1}>
              <div className="text-3xl mb-3">{item.emoji}</div>
              <h4 className={`${item.color} font-bold mb-2`}>{item.titulo}</h4>
              <p className="text-sm text-gray-400">{item.desc}</p>
            </Card>
          ))}
        </div>

        <Card hover={false}>
          <h4 className="text-white font-bold mb-4">
            Asi de facil es usar un modelo de QA
          </h4>
          <div className="code-block p-4 text-sm overflow-x-auto">
            <pre className="text-gray-300">
              <code>{`from transformers import pipeline

# Cargar modelo de Question Answering
qa = pipeline('question-answering',
    model='bert-base-uncased-whole-word-masking-finetuned-squad')

# Hacer una pregunta
resultado = qa(
    question="Quien creo Python?",
    context="Python fue creado por Guido van Rossum en 1991."
)

print(resultado['answer'])  # "Guido van Rossum"
print(resultado['score'])   # 0.973`}</code>
            </pre>
          </div>
        </Card>
      </Section>

      {/* ============== CASO PRACTICO ============== */}
      <Section id="caso-practico">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-pink-500/10 border border-pink-500/20 rounded-full mb-4">
            <ClipboardList className="w-4 h-4 text-pink-400" />
            <span className="text-xs text-pink-300 uppercase tracking-wider">
              Caso Practico
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Trabajo de la Unidad 3
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Lo que necesitas saber para completar el caso practico
          </p>
        </div>

        <Card hover={false} className="mb-8">
          <h3 className="text-white font-bold text-lg mb-6">Que se pide?</h3>
          <div className="space-y-4">
            {[
              {
                step: "1",
                titulo: "Cargar modelos y tokenizadores de HuggingFace",
                desc: "Usa la libreria transformers para cargar modelos preentrenados de QA",
              },
              {
                step: "2",
                titulo: "Cargar el dataset SQuAD",
                desc: "Descargar y preparar los datos de entrenamiento y evaluacion",
              },
              {
                step: "3",
                titulo: "Fine-tuning del modelo",
                desc: "Entrenar el modelo con los datos de SQuAD",
              },
              {
                step: "4",
                titulo: "Evaluar el modelo",
                desc: "Medir el rendimiento con F1 Score y Exact Match",
              },
              {
                step: "5",
                titulo: "Experimentar con diferentes modelos",
                desc: "Probar varios modelos y comparar cual genera mejores respuestas",
              },
            ].map((paso, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4 items-start"
              >
                <div className="w-10 h-10 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center flex-shrink-0">
                  <span className="text-indigo-400 font-bold">{paso.step}</span>
                </div>
                <div>
                  <p className="text-white font-medium">{paso.titulo}</p>
                  <p className="text-sm text-gray-400">{paso.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>

        <Card hover={false} className="mb-8">
          <h3 className="text-white font-bold text-lg mb-4">
            Modelos recomendados para experimentar
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left p-3 text-gray-400">Modelo</th>
                  <th className="text-left p-3 text-gray-400">Tamano</th>
                  <th className="text-left p-3 text-gray-400">Velocidad</th>
                  <th className="text-left p-3 text-gray-400">Descripcion</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[
                  {
                    name: "distilbert-base-uncased-distilled-squad",
                    size: "66M",
                    speed: "Rapido",
                    desc: "Version ligera de BERT. Ideal para empezar.",
                  },
                  {
                    name: "bert-base-uncased-...-finetuned-squad",
                    size: "110M",
                    speed: "Medio",
                    desc: "BERT base. Buen equilibrio rendimiento/velocidad.",
                  },
                  {
                    name: "bert-large-uncased-...-finetuned-squad",
                    size: "340M",
                    speed: "Lento",
                    desc: "BERT grande. Mejor rendimiento, mas lento.",
                  },
                  {
                    name: "deepset/roberta-base-squad2",
                    size: "125M",
                    speed: "Medio",
                    desc: "RoBERTa: variante optimizada de BERT.",
                  },
                ].map((m, i) => (
                  <tr key={i} className="hover:bg-white/5">
                    <td className="p-3">
                      <code className="text-indigo-300 text-xs">{m.name}</code>
                    </td>
                    <td className="p-3 text-gray-400">{m.size}</td>
                    <td className="p-3 text-gray-400">{m.speed}</td>
                    <td className="p-3 text-gray-400">{m.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card hover={false} className="mb-8">
          <h3 className="text-white font-bold text-lg mb-6">
            Recorrido paso a paso del codigo
          </h3>
          <CodeWalkthrough />
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card glow="blue">
            <h4 className="text-blue-400 font-bold mb-3">
              Librerias necesarias
            </h4>
            <div className="code-block p-3 text-sm">
              <code className="text-gray-300">
                pip install transformers torch pandas
              </code>
            </div>
            <p className="text-sm text-gray-400 mt-3">
              Se recomienda usar <strong>Google Colab</strong> con GPU activada para
              evitar problemas de entorno.
            </p>
          </Card>

          <Card glow="green">
            <h4 className="text-green-400 font-bold mb-3">Recursos</h4>
            <ul className="space-y-2 text-sm">
              {[
                {
                  text: "HuggingFace - Modelos de QA",
                  url: "https://huggingface.co/models?pipeline_tag=question-answering",
                },
                {
                  text: "Dataset SQuAD",
                  url: "https://rajpurkar.github.io/SQuAD-explorer/",
                },
                {
                  text: "Documentacion Transformers",
                  url: "https://huggingface.co/docs/transformers",
                },
              ].map((link, i) => (
                <li key={i}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-400 hover:text-green-300 flex items-center gap-1 transition-colors"
                  >
                    <ExternalLink className="w-3 h-3" />
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      {/* ============== ERRORES COMUNES Y TIPS ============== */}
      <Section id="errores-comunes">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-500/10 border border-red-500/20 rounded-full mb-4">
            <AlertTriangle className="w-4 h-4 text-red-400" />
            <span className="text-xs text-red-300 uppercase tracking-wider">
              Complemento
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Errores Comunes y Consejos
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Los errores mas frecuentes al trabajar con modelos de QA en
            HuggingFace y como evitarlos. Ahorra horas de depuracion.
          </p>
        </div>

        <Card hover={false}>
          <CommonMistakes />
        </Card>
      </Section>

      {/* ============== EJERCICIOS DE PRACTICA ============== */}
      <Section id="ejercicios">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-4">
            <Dumbbell className="w-4 h-4 text-cyan-400" />
            <span className="text-xs text-cyan-300 uppercase tracking-wider">
              Practica
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ejercicios de Practica
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Pon a prueba tu comprension con estos ejercicios. Intenta resolverlos
            antes de ver la solucion para afianzar los conceptos.
          </p>
        </div>

        <Card hover={false} className="max-w-3xl mx-auto">
          <PracticeExercises />
        </Card>
      </Section>

      {/* ============== GLOSARIO ============== */}
      <Section id="glosario">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full mb-4">
            <BookOpenCheck className="w-4 h-4 text-amber-400" />
            <span className="text-xs text-amber-300 uppercase tracking-wider">
              Referencia
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Glosario de Terminos
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Todos los terminos clave del tema explicados de forma clara y concisa.
            Usa el buscador para encontrar rapidamente lo que necesitas.
          </p>
        </div>

        <Card hover={false} className="max-w-3xl mx-auto">
          <Glossary />
        </Card>
      </Section>

      {/* ============== QUIZ ============== */}
      <Section id="quiz">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full mb-4">
            <GraduationCap className="w-4 h-4 text-indigo-400" />
            <span className="text-xs text-indigo-300 uppercase tracking-wider">
              Autoevaluacion
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Pon a prueba tus conocimientos
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            15 preguntas sobre todo lo que hemos cubierto. Comprueba que estas
            listo para el caso practico.
          </p>
        </div>

        <Card hover={false} className="max-w-2xl mx-auto">
          <Quiz />
        </Card>
      </Section>

      {/* ============== FOOTER ============== */}
      <footer className="py-12 px-4 border-t border-white/5">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-600 text-sm">
            Guia interactiva - NLP con Transformers - Unidad 3
          </p>
          <p className="text-gray-700 text-xs mt-1">
            Instituto Europeo de Posgrado
          </p>
        </div>
      </footer>
    </main>
  );
}
