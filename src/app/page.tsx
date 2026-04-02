"use client";

import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({
    intervieweeName: "",
    intervieweeRole: "",
    interviewContext: "",
    keyTopics: "",
    toughQuestions: "",
    additionalContext: "",
  });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      {/* Header */}
      <header className="border-b border-cyan-500/20">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center">
              <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Interview Question Generator</h1>
              <p className="text-sm text-cyan-400/80">AI-powered question sets & interviewee briefings</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-2 gap-10">
          {/* Form */}
          <div>
            <h2 className="text-lg font-semibold text-cyan-400 mb-6 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Interview Setup
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Interviewee Name</label>
                <input name="intervieweeName" value={form.intervieweeName} onChange={handleChange} required placeholder="Jane Smith" className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/40 transition-all text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Role / Title</label>
                <input name="intervieweeRole" value={form.intervieweeRole} onChange={handleChange} required placeholder="Chief Technology Officer" className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/40 transition-all text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Interview Context</label>
                <textarea name="interviewContext" value={form.interviewContext} onChange={handleChange} required rows={3} placeholder="Format, outlet, audience, date..." className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/40 transition-all text-sm resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Key Topics to Cover</label>
                <textarea name="keyTopics" value={form.keyTopics} onChange={handleChange} required rows={2} placeholder="AI ethics, product roadmap, industry trends..." className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/40 transition-all text-sm resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Areas for Tough Questions</label>
                <textarea name="toughQuestions" value={form.toughQuestions} onChange={handleChange} required rows={2} placeholder="Controversial decisions, failures, competition..." className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/40 transition-all text-sm resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Additional Context <span className="text-gray-500 font-normal">(optional)</span></label>
                <textarea name="additionalContext" value={form.additionalContext} onChange={handleChange} rows={2} placeholder="Any extra details, sensitivities, or goals..." className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/40 transition-all text-sm resize-none" />
              </div>
              <button type="submit" disabled={loading} className="w-full bg-cyan-600 hover:bg-cyan-500 disabled:bg-cyan-800 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 text-sm">
                {loading ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                    Generating Questions...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    Generate Question Set & Briefing
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Result */}
          <div>
            <h2 className="text-lg font-semibold text-cyan-400 mb-6 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Generated Output
            </h2>
            {error && (
              <div className="bg-red-900/30 border border-red-500/40 rounded-xl p-4 text-red-300 text-sm">{error}</div>
            )}
            {result ? (
              <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 text-sm text-gray-200 whitespace-pre-wrap font-mono leading-relaxed max-h-[600px] overflow-y-auto">
                {result}
              </div>
            ) : (
              <div className="border-2 border-dashed border-gray-700 rounded-xl p-12 flex flex-col items-center justify-center text-center text-gray-500">
                <svg className="w-12 h-12 mb-4 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="text-sm">Fill in the form and click generate to create your interview question set and briefing document.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
