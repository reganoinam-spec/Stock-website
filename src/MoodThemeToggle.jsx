import React from 'react';

const moods = [
  { key: "calm", label: "🧘 Calm", bg: "bg-blue-900", accent: "text-blue-300" },
  { key: "aggressive", label: "🔥 Aggressive", bg: "bg-red-900", accent: "text-red-300" },
  { key: "analytical", label: "🤓 Analytical", bg: "bg-green-900", accent: "text-green-300" },
];

const MoodThemeToggle = ({ mood, setMood }) => {
  return (
    <div className="p-4 rounded shadow text-white">
      <h2 className="text-xl font-semibold mb-3">🎨 Mood Theme</h2>
      <div className="flex gap-3">
        {moods.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setMood(key)}
            className={`px-4 py-2 rounded ${
              mood === key ? "bg-white text-black font-bold" : "bg-slate-700 hover:bg-slate-600"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MoodThemeToggle;
