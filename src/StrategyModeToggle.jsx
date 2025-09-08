import React from 'react';

const modes = [
  { key: "scalp", label: "Scalp", emoji: "⚡", description: "Fast trades, tight stops" },
  { key: "swing", label: "Swing", emoji: "🌊", description: "Multi-day momentum plays" },
  { key: "balanced", label: "Balanced", emoji: "🧘", description: "Mix of speed and stability" },
];

const StrategyModeToggle = ({ mode, setMode }) => {
  return (
    <div className="bg-slate-800 p-4 rounded shadow text-white">
      <h2 className="text-xl font-semibold mb-3">🧠 Strategy Mode</h2>
      <div className="flex flex-wrap gap-3">
        {modes.map(({ key, label, emoji, description }) => (
          <button
            key={key}
            onClick={() => setMode(key)}
            className={`p-3 rounded transition-all text-left ${
              mode === key ? "bg-blue-600 scale-105" : "bg-slate-700 hover:bg-slate-600"
            }`}
          >
            <div className="text-lg">{emoji} {label}</div>
            <div className="text-xs text-slate-300">{description}</div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default StrategyModeToggle;
