import React, { useState, useEffect } from "react";
import { topicsData } from "./data/topicsData";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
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

                        {/* Beautifully styled Markdown Output Box with Dedicated GFM Table Styling */}
                        <div className="text-neutral-300 text-base leading-relaxed font-normal max-w-none">
                          <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            components={{
                              table: ({ node, ...props }) => (
                                <div className="markdown-table-wrapper">
                                  <table className="markdown-table" {...props} />
                                </div>
                              ),
                              thead: ({ node, ...props }) => <thead {...props} />,
                              tbody: ({ node, ...props }) => <tbody {...props} />,
                              th: ({ node, style, ...props }) => (
                                <th style={style} {...props} />
                              ),
                              td: ({ node, style, ...props }) => (
                                <td style={style} {...props} />
                              ),
                              tr: ({ node, ...props }) => <tr {...props} />,
                              pre: ({ node, ...props }) => (
                                <div className="overflow-x-auto my-4 rounded-xl border border-neutral-800 bg-[#080808] p-4">
                                  <pre className="text-sm font-mono text-neutral-200 leading-relaxed" {...props} />
                                </div>
                              ),
                              code: ({ node, className, children, ...props }) => {
                                const isMultiline = typeof children === "string" && children.includes("\n");
                                if (isMultiline || className) {
                                  return (
                                    <code className="font-mono text-xs sm:text-sm text-teal-200" {...props}>
                                      {children}
                                    </code>
                                  );
                                }
                                return (
                                  <code className="bg-[#181818] text-teal-300 px-1.5 py-0.5 rounded-md border border-neutral-800 font-mono text-xs sm:text-sm" {...props}>
                                    {children}
                                  </code>
                                );
                              },
                              p: ({ node, ...props }) => <p className="my-2.5 leading-relaxed text-neutral-300" {...props} />,
                              ul: ({ node, ...props }) => <ul className="list-disc ml-5 space-y-1.5 my-2.5 text-neutral-300" {...props} />,
                              ol: ({ node, ...props }) => <ol className="list-decimal ml-5 space-y-1.5 my-2.5 text-neutral-300" {...props} />,
                              li: ({ node, ...props }) => <li className="leading-relaxed" {...props} />,
                              strong: ({ node, ...props }) => <strong className="font-semibold text-teal-400" {...props} />,
                              blockquote: ({ node, ...props }) => (
                                <blockquote className="border-l-2 border-teal-500/60 pl-4 py-1 my-3 text-neutral-400 italic bg-neutral-900/30 rounded-r-lg" {...props} />
                              ),
                              h3: ({ node, ...props }) => <h3 className="text-lg font-bold text-neutral-100 mt-5 mb-2" {...props} />,
                              h4: ({ node, ...props }) => <h4 className="text-base font-bold text-neutral-200 mt-4 mb-1.5" {...props} />,
                            }}
                          >
                            {item.a}
                          </ReactMarkdown>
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
