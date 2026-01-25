
import React, { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";

const FaithCompanion: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [reflection, setReflection] = useState<any>(null);
  const [topic, setTopic] = useState('');

  const generateReflection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Provide a short spiritual reflection for a university student about: ${topic}. Format the response in JSON with "verse", "reflection", and "application".`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              verse: { type: Type.STRING, description: 'A relevant Bible verse reference and text.' },
              reflection: { type: Type.STRING, description: 'A 2-3 sentence spiritual insight.' },
              application: { type: Type.STRING, description: 'A practical step for a student to take today.' }
            },
            required: ["verse", "reflection", "application"]
          }
        }
      });

      const data = JSON.parse(response.text);
      setReflection(data);
    } catch (error) {
      console.error("AI Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 md:px-8 relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-indigo-400 font-bold uppercase tracking-widest text-sm mb-4">Digital Companion</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">Seek <span className="text-indigo-300 italic font-serif">Wisdom</span> in Daily Campus Life.</h3>
          <p className="text-indigo-100/70 text-lg mb-8 max-w-lg">
            Feeling overwhelmed with midterms? Excited about a new friendship? Or just curious about God? Ask our AI-powered Faith Companion for a reflection tailored to your journey.
          </p>
          
          <form onSubmit={generateReflection} className="relative max-w-md">
            <input 
              type="text" 
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Finding peace during exams..."
              className="w-full bg-white/10 border border-white/20 rounded-2xl py-5 px-6 pr-20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all backdrop-blur-sm"
            />
            <button 
              disabled={loading}
              className="absolute right-2 top-2 bottom-2 px-6 bg-indigo-500 hover:bg-indigo-400 rounded-xl text-white font-bold transition-colors disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : 'Seek'}
            </button>
          </form>
          
          <div className="mt-8 flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {['Peace', 'Purpose', 'Studies', 'Friendship'].map((tag) => (
              <button 
                key={tag}
                onClick={() => setTopic(tag)}
                className="whitespace-nowrap px-4 py-1.5 rounded-full border border-white/10 text-xs font-medium text-white/60 hover:text-white hover:border-white/30 transition-all"
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>

        <div className="relative min-h-[400px]">
          {reflection ? (
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-[2.5rem] animate-in zoom-in-95 duration-500 shadow-2xl">
              <div className="mb-8">
                <div className="text-indigo-300 text-xs font-bold uppercase mb-2 tracking-tighter">Scripture</div>
                <div className="text-2xl font-serif italic text-white leading-relaxed">
                  "{reflection.verse}"
                </div>
              </div>
              
              <div className="mb-8">
                <div className="text-indigo-300 text-xs font-bold uppercase mb-2 tracking-tighter">Reflection</div>
                <p className="text-indigo-50/80 leading-relaxed">
                  {reflection.reflection}
                </p>
              </div>

              <div className="p-6 bg-indigo-500/20 rounded-2xl border border-indigo-400/20">
                <div className="text-indigo-300 text-xs font-bold uppercase mb-2 tracking-tighter">Practical Step</div>
                <p className="text-white text-sm font-medium">
                  {reflection.application}
                </p>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center p-12 border-2 border-dashed border-white/10 rounded-[2.5rem] bg-indigo-950/20">
              <div className="text-center">
                <div className="text-6xl mb-4 opacity-20">✝️</div>
                <div className="text-white/40 font-medium">Type a topic and get a spiritual nudge...</div>
              </div>
            </div>
          )}
          
          {/* Decorative Glows */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500 rounded-full blur-[120px] -z-10 opacity-30"></div>
        </div>
      </div>
    </div>
  );
};

export default FaithCompanion;
