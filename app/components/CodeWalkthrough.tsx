"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Step {
  title: string;
  code: string;
  explanation: string;
}

const steps: Step[] = [
  {
    title: "Importar librerias",
    code: `import pandas as pd
import numpy as np
from transformers import BertTokenizer, BertForQuestionAnswering, pipeline
import torch`,
    explanation:
      "Importamos las librerias necesarias. transformers de HuggingFace nos da acceso a modelos preentrenados.",
  },
  {
    title: "Cargar modelo y tokenizador",
    code: `tokenizer = BertTokenizer.from_pretrained(
    'bert-large-uncased-whole-word-masking-finetuned-squad')
model = BertForQuestionAnswering.from_pretrained(
    'bert-large-uncased-whole-word-masking-finetuned-squad')`,
    explanation:
      "Cargamos un modelo BERT ya fine-tuned con SQuAD. HuggingFace lo descarga automaticamente.",
  },
  {
    title: "Crear pipeline de QA",
    code: `qa_pipeline = pipeline('question-answering',
    model=model, tokenizer=tokenizer)

result = qa_pipeline(
    question="What tasks can perform AI?",
    context="Artificial intelligence focuses on..."
)
print(result['answer'])`,
    explanation:
      "Los pipelines de HuggingFace simplifican todo. Con 3 lineas ya podemos hacer QA.",
  },
  {
    title: "Cargar dataset SQuAD",
    code: `url = "https://rajpurkar.github.io/SQuAD-explorer/dataset/train-v2.0.json"
!wget $url -O train-v2.0.json

with open('train-v2.0.json') as f:
    squad_data = json.load(f)`,
    explanation:
      "SQuAD contiene miles de pares pregunta-respuesta con contextos. Lo descargamos y cargamos en formato JSON.",
  },
  {
    title: "Preparar datos",
    code: `contexts, questions, answers = [], [], []
for group in squad_data['data']:
    for paragraph in group['paragraphs']:
        context = paragraph['context']
        for qa in paragraph['qas']:
            if qa['answers']:
                contexts.append(context)
                questions.append(qa['question'])
                answers.append(qa['answers'][0])`,
    explanation:
      "Extraemos contextos, preguntas y respuestas del JSON. SQuAD tiene +86,000 ejemplos.",
  },
  {
    title: "Entrenar (Fine-tuning)",
    code: `model.train()
optim = AdamW(model.parameters(), lr=5e-5)
train_loader = DataLoader(train_dataset, batch_size=4)

for epoch in range(N_EPOCHS):
    for batch in train_loader:
        outputs = model(input_ids, attention_mask,
            start_positions, end_positions)
        loss = outputs.loss
        loss.backward()
        optim.step()`,
    explanation:
      "Entrenamos el modelo con los datos de SQuAD. El modelo aprende a predecir las posiciones de inicio y fin de la respuesta en el contexto.",
  },
  {
    title: "Evaluar con F1 Score",
    code: `def compute_f1(gold, pred):
    gold_tokens = gold.split()
    pred_tokens = pred.split()
    common = Counter(gold_tokens) & Counter(pred_tokens)
    num_same = sum(common.values())
    precision = num_same / len(pred_tokens)
    recall = num_same / len(gold_tokens)
    f1 = 2 * (precision * recall) / (precision + recall)
    return f1`,
    explanation:
      "F1 Score mide el solapamiento de palabras entre la prediccion y la respuesta real. Es la metrica principal para evaluar QA.",
  },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 120 : -120,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -120 : 120,
    opacity: 0,
  }),
};

export default function CodeWalkthrough() {
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState(0);

  const goTo = (index: number) => {
    setDirection(index > currentStep ? 1 : -1);
    setCurrentStep(index);
  };

  const prev = () => {
    if (currentStep > 0) {
      setDirection(-1);
      setCurrentStep(currentStep - 1);
    }
  };

  const next = () => {
    if (currentStep < steps.length - 1) {
      setDirection(1);
      setCurrentStep(currentStep + 1);
    }
  };

  const step = steps[currentStep];
  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="space-y-6">
      {/* Progress bar */}
      <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
        <motion.div
          className="h-full bg-indigo-500 rounded-full"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        />
      </div>

      {/* Step navigation dots */}
      <div className="flex justify-center gap-2">
        {steps.map((s, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`relative w-9 h-9 rounded-full text-xs font-bold transition-all ${
              i === currentStep
                ? "bg-indigo-500 text-white ring-2 ring-indigo-400/50 scale-110"
                : i < currentStep
                ? "bg-indigo-500/30 text-indigo-300 hover:bg-indigo-500/50"
                : "bg-white/10 text-gray-500 hover:bg-white/20"
            }`}
            title={s.title}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* Step content */}
      <div className="relative overflow-hidden min-h-[380px]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentStep}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="space-y-4"
          >
            {/* Step title */}
            <div className="flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 text-sm font-bold">
                {currentStep + 1}
              </span>
              <h3 className="text-lg font-bold text-white">{step.title}</h3>
            </div>

            {/* Code block */}
            <div className="bg-[#1e1e2e] border border-[#313244] rounded-lg p-4 overflow-x-auto">
              <pre className="font-mono text-sm text-green-300 leading-relaxed whitespace-pre">
                {step.code}
              </pre>
            </div>

            {/* Explanation */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.3 }}
              className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-4"
            >
              <p className="text-indigo-200 text-sm leading-relaxed">
                {step.explanation}
              </p>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation buttons */}
      <div className="flex items-center justify-between">
        <button
          onClick={prev}
          disabled={currentStep === 0}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            currentStep === 0
              ? "text-gray-600 cursor-not-allowed"
              : "bg-white/10 text-gray-300 hover:bg-white/20"
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          Anterior
        </button>

        <span className="text-gray-500 text-sm">
          {currentStep + 1} / {steps.length}
        </span>

        <button
          onClick={next}
          disabled={currentStep === steps.length - 1}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            currentStep === steps.length - 1
              ? "text-gray-600 cursor-not-allowed"
              : "bg-indigo-500 text-white hover:bg-indigo-600"
          }`}
        >
          Siguiente
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
