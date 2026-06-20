import React, { useState, useEffect } from "react";
import { topicsData } from "./data/topicsData";
import ReactMarkdown from "react-markdown";

const getTopicFromHash = () => {
  const hash = window.location.hash.replace("#", "");
  return hash && topicsData[hash] ? hash : null;
};

export default function App() {
  const [selectedTopic, setSelectedTopic] = useState(getTopicFromHash);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleHashChange = () => {
      const topic = getTopicFromHash();
      setSelectedTopic(topic);
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    if (selectedTopic === null) {
      const savedScrollPos = sessionStorage.getItem("homeScrollPos");
      if (savedScrollPos) {
        requestAnimationFrame(() => {
          window.scrollTo({
            top: parseInt(savedScrollPos, 10),
            behavior: "auto",
          });
        });
      }
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [selectedTopic]);

  // Navigate to a specific topic or back home safely
  const handleSelectTopic = (key) => {
    if (key) {
      sessionStorage.setItem("homeScrollPos", window.scrollY);
      window.location.hash = key;
    } else {
      window.location.hash = "";
    }
    setSearchQuery("");
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans antialiased selection:bg-teal-500/30 selection:text-teal-200">
      {/* Global Header */}
      <header className="border-b border-slate-800/80 bg-slate-900/50 backdrop-blur sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <button
            onClick={() => handleSelectTopic(null)}
            className="flex items-center gap-2 text-xl font-bold tracking-tight text-slate-100 hover:text-teal-400 transition"
          >
            <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
              Top30
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-slate-400">
              Beta
            </span>
          </button>

          {selectedTopic && (
            <button
              onClick={() => handleSelectTopic(null)}
              className="text-sm font-medium text-slate-400 hover:text-slate-200 transition flex items-center gap-1"
            >
              ← Back to Topics
            </button>
          )}
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-5xl mx-auto px-6 py-8">
        {/* VIEW 1: HOME PAGE (TOPIC SELECTION) */}
        {!selectedTopic ? (
          <div>
            <div className="text-center max-w-xl mx-auto mb-16">
              <h1 className="text-4xl font-extrabold text-slate-100 tracking-tight mb-4 sm:text-5xl">
                Master the Core. <br />
                <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
                  Skip the Noise.
                </span>
              </h1>
              <p className="text-slate-400 text-lg leading-relaxed">
                Exactly 30 hyper-focused, beautifully formatted questions for
                every major tech stack. Built for clean reading and rapid
                interview revision.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Object.entries(topicsData).map(([key, topic]) => (
                <div
                  key={key}
                  onClick={() => handleSelectTopic(key)}
                  className="group relative p-6 rounded-2xl bg-slate-800/40 border border-slate-800 hover:border-teal-500/40 hover:bg-slate-800/80 transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md flex flex-col justify-between"
                >
                  <div>
                    <span className="text-3xl inline-block mb-4 p-2 rounded-xl bg-slate-800 border border-slate-700/60 group-hover:scale-110 transition-transform duration-300">
                      {topic.icon}
                    </span>
                    <h3 className="text-xl font-bold text-slate-100 group-hover:text-teal-400 transition mb-2">
                      Top 30 {topic.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {topic.description}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center text-xs font-semibold text-teal-400 gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Start Learning <span>→</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* VIEW 2: TOPIC SPECIFIC QUESTIONS LIST */
          <div>
            {/* Topic Header with Optional Chaining Protection */}
            <div className="border-b border-slate-800 pb-8 mb-8">
              <div className="flex items-center gap-3 text-sm font-semibold text-teal-400 mb-2">
                <span>{topicsData[selectedTopic]?.icon}</span>
                <span className="uppercase tracking-wider">Interview Deck</span>
              </div>
              <h2 className="text-3xl font-black text-slate-100 mb-4">
                Top 30 {topicsData[selectedTopic]?.title} Questions
              </h2>

              {/* Dynamic Search Bar inside Topic View */}
              <div className="mt-6 max-w-md">
                <input
                  type="text"
                  placeholder="Filter questions (e.g., Hooks, Memory)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-teal-500/60 transition"
                />
              </div>
            </div>

            {/* Questions Stack */}
            <div className="space-y-8">
              {topicsData[selectedTopic]?.questions
                ?.filter(
                  (item) =>
                    item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    item.a.toLowerCase().includes(searchQuery.toLowerCase()),
                )
                .map((item, index) => (
                  <div
                    key={item.id}
                    className="p-6 rounded-2xl bg-slate-800/20 border border-slate-800/60 shadow-sm"
                  >
                    <div className="flex gap-4 items-start">
                      <span className="font-mono text-sm font-bold text-slate-500 bg-slate-800/60 px-2 py-0.5 rounded border border-slate-700/40">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="space-y-4 flex-1">
                        <h4 className="text-lg font-bold text-slate-100 leading-snug">
                          {item.q}
                        </h4>

                        {/* Beautifully styled Markdown Output Box */}
                        <div
                          className="text-slate-300 text-base leading-relaxed font-normal prose prose-invert max-w-none 
                          [&_strong]:text-teal-400 [&_strong]:font-bold 
                          [&_ul]:list-disc [&_ul]:ml-5 [&_ul]:space-y-1 [&_li]:mt-1"
                        >
                          <ReactMarkdown>{item.a}</ReactMarkdown>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

              {topicsData[selectedTopic]?.questions?.filter(
                (item) =>
                  item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  item.a.toLowerCase().includes(searchQuery.toLowerCase()),
              ).length === 0 && (
                <div className="text-center py-12 text-slate-500 text-sm">
                  No matching questions found for "{searchQuery}".
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Simple, Non-Intrusive Footer */}
      <footer className="border-t border-slate-800/60 py-8 text-center text-xs text-slate-600 mt-20">
        © 2026 Top30. Clean design, crisp answers.
      </footer>
    </div>
  );
}
