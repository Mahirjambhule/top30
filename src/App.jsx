import React, { useState, useEffect } from "react";
import { topicsData } from "./data/topicsData";
import ReactMarkdown from "react-markdown";
import TopicIcon from "./components/TopicIcon";
import { ArrowLeft, ArrowRight, Search, Sparkles } from "lucide-react";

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
    <div className="min-h-screen bg-black text-neutral-100 font-sans antialiased selection:bg-teal-500/20 selection:text-teal-200">
      {/* Main Content Container (No header, dark eye-friendly theme) */}
      <main className="max-w-5xl mx-auto px-6 py-10 sm:py-14">
        {/* VIEW 1: HOME PAGE (TOPIC SELECTION) */}
        {!selectedTopic ? (
          <div>
            <div className="text-center max-w-xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-teal-400 text-xs font-semibold uppercase tracking-wider mb-6">
                <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                Interview Preparation
              </div>
              <h1 className="text-4xl font-extrabold text-neutral-100 tracking-tight mb-4 sm:text-5xl">
                Master the Core. <br />
                <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
                  Skip the Noise.
                </span>
              </h1>
              <p className="text-neutral-400 text-lg leading-relaxed">
                Exactly 30 hyper-focused, beginner-friendly questions for every major
                tech stack. High-yield conceptual answers designed for easy reading.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Object.entries(topicsData).map(([key, topic]) => (
                <div
                  key={key}
                  onClick={() => handleSelectTopic(key)}
                  className="group relative p-6 rounded-2xl bg-[#111111] border border-neutral-800/80 hover:border-neutral-700 hover:bg-[#161616] transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-teal-400 group-hover:scale-105 group-hover:bg-neutral-800 group-hover:border-neutral-700 group-hover:text-teal-300 transition-all duration-300 mb-4">
                      <TopicIcon topicKey={key} name={topic.icon} className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-neutral-100 group-hover:text-teal-400 transition mb-2">
                      Top 30 {topic.title}
                    </h3>
                    <p className="text-sm text-neutral-400 leading-relaxed">
                      {topic.description}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center text-xs font-semibold text-teal-400 gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0.5">
                    <span>Start Learning</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* VIEW 2: TOPIC SPECIFIC QUESTIONS LIST */
          <div>
            {/* Top Back Navigation Button */}
            <div className="mb-6">
              <button
                onClick={() => handleSelectTopic(null)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-400 hover:text-teal-400 transition cursor-pointer group px-3 py-1.5 rounded-xl hover:bg-neutral-900 -ml-3"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Back to Topics
              </button>
            </div>

            {/* Topic Header */}
            <div className="border-b border-neutral-800/80 pb-8 mb-8">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-teal-400 mb-3">
                <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-teal-400">
                  <TopicIcon topicKey={selectedTopic} name={topicsData[selectedTopic]?.icon} className="w-4.5 h-4.5" />
                </div>
                <span className="uppercase tracking-wider text-xs font-bold text-neutral-400">
                  Interview Deck • 30 Questions
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-neutral-100 mb-3">
                Top 30 {topicsData[selectedTopic]?.title} Questions
              </h2>
              <p className="text-neutral-400 text-sm max-w-2xl leading-relaxed">
                {topicsData[selectedTopic]?.description}
              </p>

              {/* Dynamic Search Bar inside Topic View */}
              <div className="mt-6 max-w-md relative">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Filter questions (e.g., Virtual functions, Memory)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0d0d0d] border border-neutral-800 text-neutral-200 placeholder-neutral-500 text-sm focus:outline-none focus:border-teal-500/60 transition"
                />
              </div>
            </div>

            {/* Questions Stack */}
            <div className="space-y-6 sm:space-y-8">
              {topicsData[selectedTopic]?.questions
                ?.filter(
                  (item) =>
                    item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    item.a.toLowerCase().includes(searchQuery.toLowerCase()),
                )
                .map((item, index) => (
                  <div
                    key={item.id}
                    className="p-6 sm:p-7 rounded-2xl bg-[#0f0f0f] border border-neutral-800/80 hover:border-neutral-700/80 shadow-sm transition-colors"
                  >
                    <div className="flex gap-4 items-start">
                      <span className="font-mono text-xs sm:text-sm font-bold text-neutral-400 bg-neutral-900 px-2.5 py-1 rounded-lg border border-neutral-800 shrink-0">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="space-y-4 flex-1 min-w-0">
                        <h4 className="text-lg sm:text-xl font-bold text-neutral-100 leading-snug">
                          {item.q}
                        </h4>

                        {/* Beautifully styled Markdown Output Box in comfortable dark theme */}
                        <div
                          className="text-neutral-300 text-base leading-relaxed font-normal max-w-none 
                          [&_strong]:text-teal-400 [&_strong]:font-semibold 
                          [&_ul]:list-disc [&_ul]:ml-5 [&_ul]:space-y-1.5 [&_li]:mt-1.5
                          [&_ol]:list-decimal [&_ol]:ml-5 [&_ol]:space-y-1.5
                          [&_code]:bg-[#181818] [&_code]:text-teal-300 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded-md [&_code]:border [&_code]:border-neutral-800 [&_code]:font-mono [&_code]:text-sm
                          [&_pre]:bg-[#080808] [&_pre]:p-4 [&_pre]:rounded-xl [&_pre]:border [&_pre]:border-neutral-800 [&_pre]:overflow-x-auto [&_pre]:my-3
                          [&_pre_code]:bg-transparent [&_pre_code]:border-0 [&_pre_code]:p-0 [&_pre_code]:text-neutral-200
                          [&_table]:w-full [&_table]:my-4 [&_table]:border-collapse [&_table]:text-sm
                          [&_th]:border [&_th]:border-neutral-800 [&_th]:p-2.5 [&_th]:bg-neutral-900/90 [&_th]:text-neutral-200 [&_th]:text-left
                          [&_td]:border [&_td]:border-neutral-800 [&_td]:p-2.5 [&_td]:bg-[#0d0d0d] [&_td]:text-neutral-300
                          [&_blockquote]:border-l-2 [&_blockquote]:border-teal-500/60 [&_blockquote]:pl-4 [&_blockquote]:py-1 [&_blockquote]:my-3 [&_blockquote]:text-neutral-400 [&_blockquote]:italic
                          [&_p]:my-2.5"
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
                <div className="text-center py-12 text-neutral-500 text-sm">
                  No matching questions found for "{searchQuery}".
                </div>
              )}
            </div>

            {/* Bottom Navigation */}
            <div className="mt-14 pt-8 border-t border-neutral-800/80 flex items-center justify-between">
              <button
                onClick={() => handleSelectTopic(null)}
                className="inline-flex items-center gap-2 text-sm font-medium text-neutral-400 hover:text-teal-400 transition cursor-pointer group"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Back to Topics
              </button>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="text-xs font-medium text-neutral-500 hover:text-neutral-300 transition cursor-pointer"
              >
                Back to top ↑
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Simple, Non-Intrusive Footer */}
      <footer className="border-t border-neutral-900 py-8 text-center text-xs text-neutral-500 mt-20">
        © 2026 Top30. Clean design, crisp answers.
      </footer>
    </div>
  );
}
