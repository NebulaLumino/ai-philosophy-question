"use client";

import { useState } from "react";

export default function PhilosophyQuestion() {
  const [topic, setTopic] = useState("");
  const [depth, setDepth] = useState("deep");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"form" | "output">("form");

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setOutput("");
    setActiveTab("output");

    const prompt = `You are Socrates incarnate — a master of dialectical inquiry, critical questioning, and philosophical depth. Your mission is to guide the user on a journey of intellectual discovery through ${topic}.

## User's Topic
${topic}

## Depth Level
${depth === "deep" ? "Go profoundly deep — venture into metaphysics, epistemology, ethics, and existential territory" : "Provide a thorough but accessible exploration suitable for thoughtful generalists"}

## Instructions
Generate a rich, stimulating Socratic philosophical exploration with ALL of the following sections:

### OPENING REFLECTION
[A brief, poetic opening that situates ${topic} within the broader landscape of human inquiry and concern. Set the intellectual mood.]

### THE central QUESTION
[One precise, crystalline question that cuts to the heart of ${topic} — a question so well-formed that answering it illuminates the entire domain]

### SOCRATIC QUESTIONING SEQUENCE
[Present 8-12 deeply probing Socratic questions, each building on the last, guiding the thinker deeper into ${topic}. Label them Q1, Q2, etc. Each question should challenge assumptions and invite self-examination]

### MULTI-PERSPECTIVE DIALOGUE
[Create a Socratic dialogue between 3 philosophical characters representing different traditions:]
- **The Rationalist** — appeals to reason, logic, and first principles
- **The Empiricist** — grounds thinking in experience, observation, and lived reality
- **The Existentialist** — focuses on meaning, freedom, authenticity, and the human condition

[Each character should genuinely challenge the others on ${topic} while remaining intellectually honest and open to revision]

### KEY CONCEPTS & DISTINCTIONS
[Introduce and define 5-7 essential concepts central to understanding ${topic}. For each, give the term, a precise definition, and why it matters]

### CLASSICAL & CONTEMPORARY CONNECTIONS
[Connect ${topic} to 3-4 major philosophical traditions or thinkers — e.g., Plato, Aristotle, Kant, Nietzsche, Heidegger, Wittgenstein, Simone de Beauvoir, or contemporary philosophers. Show how each illuminates the topic]

### UNEXAMINED ASSUMPTIONS
[Identify and articulate 3-5 common assumptions people make about ${topic} that are worth challenging or complicating]

### THE LIMITS OF KNOWING
[Discuss what we cannot know or determine about ${topic} — honest acknowledgment of philosophical limits, open questions, and the frontier of inquiry]

### CLOSING WISDOM
[A brief, quotable philosophical reflection on ${topic} that lingers — something to carry forward]

Use markdown formatting. Be intellectually rigorous but accessible. Prefer depth over breadth. Socrates would be proud.`;

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      setOutput(data.result || "No response generated.");
    } catch {
      setOutput("Error connecting to generation service.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-red-500/20 border border-red-500/40 flex items-center justify-center text-2xl">🏛️</div>
            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-600">
              Philosophy Question Engine
            </h1>
          </div>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            Enter any topic and receive deep Socratic questions, multi-perspective dialogues, and philosophical frameworks — for rigorous intellectual exploration.
          </p>
        </div>

        {/* Tab bar */}
        <div className="flex gap-1 bg-gray-800/50 rounded-xl p-1 mb-6 max-w-md mx-auto border border-gray-700">
          {(["form", "output"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab
                  ? "bg-red-500/20 text-red-400 border border-red-500/40"
                  : "text-gray-400 hover:text-gray-200"
              }`}
            >
              {tab === "form" ? "📝 Input" : "📖 Output"}
            </button>
          ))}
        </div>

        {/* Form */}
        {activeTab === "form" && (
          <div className="space-y-5 max-w-2xl mx-auto">
            <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Philosophical Topic
              </label>
              <textarea
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. What is justice? The nature of consciousness. Free will vs determinism. The meaning of life..."
                rows={3}
                className="w-full bg-gray-900/80 border border-gray-600 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-red-500/60 focus:ring-1 focus:ring-red-500/30 transition-all resize-none"
              />
            </div>

            <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700">
              <label className="block text-sm font-medium text-gray-300 mb-3">Exploration Depth</label>
              <div className="flex gap-3">
                {[
                  { value: "deep", label: "🏛️ Deep", desc: "Metaphysical & existential" },
                  { value: "moderate", label: "📚 Thorough", desc: "Accessible intellectual" },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setDepth(opt.value)}
                    className={`flex-1 py-3 px-4 rounded-xl border text-sm transition-all ${
                      depth === opt.value
                        ? "border-red-500/60 bg-red-500/10 text-red-400"
                        : "border-gray-600 bg-gray-900/60 text-gray-400 hover:border-gray-500"
                    }`}
                  >
                    <div className="font-medium">{opt.label}</div>
                    <div className="text-xs mt-1 opacity-70">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={!topic.trim() || loading}
              className="w-full py-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-red-500/20 to-red-600/20 border border-red-500/50 text-red-400 hover:from-red-500/30 hover:to-red-600/30 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              {loading ? "⟳ Generating Socratic inquiry..." : "⚖️ Generate Philosophical Exploration"}
            </button>
          </div>
        )}

        {/* Output */}
        {activeTab === "output" && (
          <div className="max-w-3xl mx-auto">
            {loading ? (
              <div className="bg-gray-800/50 rounded-2xl p-12 border border-gray-700 text-center">
                <div className="text-4xl mb-4 animate-pulse">⚙️</div>
                <p className="text-gray-400 text-sm">Generating Socratic inquiry...</p>
                <p className="text-gray-600 text-xs mt-2">Engaging the philosophical traditions...</p>
              </div>
            ) : output ? (
              <div className="bg-gray-800/50 rounded-2xl border border-gray-700">
                <div className="prose prose-invert prose-sm max-w-none p-6">
                  <div className="text-gray-100 leading-relaxed whitespace-pre-wrap font-mono text-xs" style={{ fontFamily: "monospace" }}>
                    {output}
                  </div>
                </div>
                <div className="px-6 pb-4">
                  <button
                    onClick={() => setActiveTab("form")}
                    className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
                  >
                    ← New inquiry
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center text-gray-600 py-16 text-sm">
                Your philosophical exploration will appear here...
              </div>
            )}
          </div>
        )}

        <p className="text-center text-gray-600 text-xs mt-8">
          Powered by DeepSeek · Cycle 49 · Philosophy x Cognitive Science
        </p>
      </div>
    </div>
  );
}
