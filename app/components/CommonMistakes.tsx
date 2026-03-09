"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Tip {
  titulo: string;
  problema: string;
  solucion: string;
  codigo?: { malo: string; bueno: string };
  severidad: "critico" | "importante" | "consejo";
}

const tips: Tip[] = [
  {
    titulo: "Tokenizador y modelo deben coincidir",
    problema:
      "Usar un tokenizador de un modelo diferente al que vas a usar para inferencia. Por ejemplo, tokenizar con 'bert-base-uncased' pero hacer inferencia con 'roberta-base'.",
    solucion:
      "Siempre carga el tokenizador y el modelo del mismo checkpoint. HuggingFace recomienda usar AutoTokenizer y AutoModel con el mismo nombre.",
    codigo: {
      malo: `# MAL: tokenizador y modelo diferentes
tokenizer = BertTokenizer.from_pretrained('bert-base-uncased')
model = RobertaForQuestionAnswering.from_pretrained('roberta-base')`,
      bueno: `# BIEN: misma fuente para ambos
tokenizer = AutoTokenizer.from_pretrained('deepset/roberta-base-squad2')
model = AutoModelForQuestionAnswering.from_pretrained('deepset/roberta-base-squad2')`,
    },
    severidad: "critico",
  },
  {
    titulo: "Activar GPU en Google Colab",
    problema:
      "Ejecutar el entrenamiento en CPU, lo cual puede ser 10-50x mas lento que en GPU. El fine-tuning que tardaria 10 minutos en GPU puede tardar horas en CPU.",
    solucion:
      "En Colab: Runtime → Change runtime type → GPU (T4). Verificar con torch.cuda.is_available() y mover el modelo a GPU con model.to('cuda').",
    codigo: {
      malo: `# Olvidar verificar GPU
model = BertForQuestionAnswering.from_pretrained(model_name)
# Entrenamiento lento en CPU...`,
      bueno: `# Verificar y usar GPU
device = 'cuda' if torch.cuda.is_available() else 'cpu'
print(f"Usando: {device}")
model = BertForQuestionAnswering.from_pretrained(model_name).to(device)`,
    },
    severidad: "critico",
  },
  {
    titulo: "Poner el modelo en modo evaluacion",
    problema:
      "No llamar a model.eval() antes de hacer inferencia. El modelo mantiene dropout y batch normalization activos, lo que produce resultados inconsistentes.",
    solucion:
      "Siempre llamar model.eval() antes de la inferencia y usar torch.no_grad() para desactivar el calculo de gradientes (ahorra memoria).",
    codigo: {
      malo: `# MAL: modelo en modo entrenamiento durante inferencia
outputs = model(**inputs)`,
      bueno: `# BIEN: modo evaluacion + no gradientes
model.eval()
with torch.no_grad():
    outputs = model(**inputs)`,
    },
    severidad: "importante",
  },
  {
    titulo: "Manejar textos largos (max_length)",
    problema:
      "BERT tiene un limite de 512 tokens. Si el contexto es mas largo, se trunca y puedes perder la respuesta. El modelo no avisa de esto.",
    solucion:
      "Usar truncation='only_second' para truncar solo el contexto (no la pregunta). Para textos muy largos, dividir en ventanas con stride.",
    codigo: {
      malo: `# MAL: truncar sin cuidado
inputs = tokenizer(question, context, truncation=True, max_length=512)
# Si la respuesta esta al final de un contexto largo, se pierde!`,
      bueno: `# BIEN: usar stride para textos largos
inputs = tokenizer(
    question, context,
    truncation="only_second",  # solo trunca el contexto
    max_length=384,
    stride=128,                # ventana deslizante con solapamiento
    return_overflowing_tokens=True
)`,
    },
    severidad: "importante",
  },
  {
    titulo: "SQuAD v1.1 vs v2.0",
    problema:
      "No saber la diferencia entre las dos versiones. SQuAD v2.0 incluye preguntas sin respuesta (unanswerable), lo que cambia como se evalua y entrena el modelo.",
    solucion:
      "Si usas SQuAD v2.0, tu modelo debe poder predecir 'sin respuesta'. Los modelos fine-tuned con v1 no manejan esto. Verifica que tu modelo soporta la version correcta.",
    severidad: "importante",
  },
  {
    titulo: "Batch size demasiado grande",
    problema:
      "En Google Colab (con GPU T4 de 15GB), usar batch_size muy grande causa 'CUDA out of memory'. Esto es muy comun con BERT-large.",
    solucion:
      "Empezar con batch_size=4 o 8. Si hay error de memoria, reducir a 2. Tambien se puede usar gradient accumulation para simular batches mas grandes.",
    codigo: {
      malo: `# MAL: batch demasiado grande para BERT-large
train_loader = DataLoader(dataset, batch_size=32)  # OOM Error!`,
      bueno: `# BIEN: batch pequeño con gradient accumulation
train_loader = DataLoader(dataset, batch_size=4)
accumulation_steps = 8  # simula batch_size=32
for i, batch in enumerate(train_loader):
    loss = model(**batch).loss / accumulation_steps
    loss.backward()
    if (i + 1) % accumulation_steps == 0:
        optimizer.step()
        optimizer.zero_grad()`,
    },
    severidad: "consejo",
  },
  {
    titulo: "Formato de respuestas en SQuAD",
    problema:
      "No entender que las respuestas en SQuAD son posiciones de caracteres (answer_start), no posiciones de tokens. Hay que convertir entre posiciones de caracteres y tokens.",
    solucion:
      "Usar tokenizer con return_offsets_mapping=True para obtener el mapeo entre tokens y posiciones de caracteres. El campo 'offset_mapping' permite hacer la conversion.",
    codigo: {
      malo: `# MAL: asumir que answer_start es posicion de token
start_token = answer['answer_start']  # Esto es posicion de CARACTER!`,
      bueno: `# BIEN: convertir posicion de caracter a posicion de token
encoding = tokenizer(question, context, return_offsets_mapping=True)
offsets = encoding['offset_mapping']
start_char = answer['answer_start']
end_char = start_char + len(answer['text'])
# Buscar que tokens cubren esas posiciones
start_token = next(i for i, (s, e) in enumerate(offsets) if s <= start_char < e)
end_token = next(i for i, (s, e) in enumerate(offsets) if s < end_char <= e)`,
    },
    severidad: "consejo",
  },
  {
    titulo: "Usar pipelines para prototipar rapido",
    problema:
      "Escribir todo el codigo de tokenizacion, inferencia y post-procesamiento manualmente cuando solo quieres probar un modelo.",
    solucion:
      "Usa pipeline() de HuggingFace para prototipar. Solo escribe codigo manual cuando necesites control fino sobre el proceso.",
    codigo: {
      malo: `# Mucho codigo para una prueba rapida:
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForQuestionAnswering.from_pretrained(model_name)
inputs = tokenizer(question, context, return_tensors='pt')
outputs = model(**inputs)
start = torch.argmax(outputs.start_logits)
end = torch.argmax(outputs.end_logits)
answer = tokenizer.decode(inputs['input_ids'][0][start:end+1])`,
      bueno: `# Rapido y limpio para prototipar:
qa = pipeline('question-answering', model=model_name)
result = qa(question=question, context=context)
print(result['answer'], result['score'])`,
    },
    severidad: "consejo",
  },
];

const severidadConfig = {
  critico: {
    label: "Critico",
    color: "text-red-400",
    bg: "bg-red-500/10",
    border: "border-red-500/20",
    dot: "bg-red-500",
  },
  importante: {
    label: "Importante",
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/20",
    dot: "bg-yellow-500",
  },
  consejo: {
    label: "Consejo",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    dot: "bg-blue-500",
  },
};

export default function CommonMistakes() {
  const [tipActivo, setTipActivo] = useState<number | null>(null);
  const [filtro, setFiltro] = useState<string>("todos");

  const tipsFiltrados =
    filtro === "todos" ? tips : tips.filter((t) => t.severidad === filtro);

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-wrap gap-2 justify-center">
        {["todos", "critico", "importante", "consejo"].map((f) => (
          <button
            key={f}
            onClick={() => {
              setFiltro(f);
              setTipActivo(null);
            }}
            className={`px-4 py-2 rounded-lg text-sm transition-all capitalize ${
              filtro === f
                ? "bg-indigo-500 text-white"
                : "bg-white/5 text-gray-400 hover:bg-white/10"
            }`}
          >
            {f === "todos" ? "Todos" : severidadConfig[f as keyof typeof severidadConfig].label}
            <span className="ml-1 text-xs opacity-70">
              ({f === "todos" ? tips.length : tips.filter((t) => t.severidad === f).length})
            </span>
          </button>
        ))}
      </div>

      {/* Tips list */}
      <div className="space-y-3">
        {tipsFiltrados.map((tip, i) => {
          const sev = severidadConfig[tip.severidad];
          const realIndex = tips.indexOf(tip);
          const isActive = tipActivo === realIndex;

          return (
            <motion.div
              key={realIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <button
                onClick={() => setTipActivo(isActive ? null : realIndex)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  isActive
                    ? `${sev.bg} ${sev.border}`
                    : "bg-white/5 border-white/10 hover:bg-white/10"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-2.5 h-2.5 rounded-full ${sev.dot} flex-shrink-0`} />
                  <span className="text-white font-medium text-sm flex-1">
                    {tip.titulo}
                  </span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${sev.bg} ${sev.color} border ${sev.border}`}>
                    {sev.label}
                  </span>
                  <motion.span
                    animate={{ rotate: isActive ? 180 : 0 }}
                    className="text-gray-500 text-sm"
                  >
                    &#9660;
                  </motion.span>
                </div>
              </button>

              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 pt-2 space-y-3">
                      <div className="bg-red-500/5 border border-red-500/10 rounded-lg p-3">
                        <p className="text-red-400 text-xs font-medium mb-1">Problema</p>
                        <p className="text-sm text-gray-300">{tip.problema}</p>
                      </div>

                      <div className="bg-green-500/5 border border-green-500/10 rounded-lg p-3">
                        <p className="text-green-400 text-xs font-medium mb-1">Solucion</p>
                        <p className="text-sm text-gray-300">{tip.solucion}</p>
                      </div>

                      {tip.codigo && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div>
                            <p className="text-red-400 text-xs font-medium mb-1.5">
                              Incorrecto
                            </p>
                            <div className="bg-[#1e1e2e] border border-red-500/20 rounded-lg p-3 overflow-x-auto">
                              <pre className="font-mono text-xs text-red-300/80 whitespace-pre">
                                {tip.codigo.malo}
                              </pre>
                            </div>
                          </div>
                          <div>
                            <p className="text-green-400 text-xs font-medium mb-1.5">
                              Correcto
                            </p>
                            <div className="bg-[#1e1e2e] border border-green-500/20 rounded-lg p-3 overflow-x-auto">
                              <pre className="font-mono text-xs text-green-300/80 whitespace-pre">
                                {tip.codigo.bueno}
                              </pre>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
