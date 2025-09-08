import React, { useState } from 'react';
import SignalCardLive from './SignalCardLive';
import StrategyModeToggle from './StrategyModeToggle';
import SentimentWidget from './SentimentWidget';
import JournalPreview from './JournalPreview';
import MoodThemeToggle from './MoodThemeToggle';

function App() {
  const [strategyMode, setStrategyMode] = useState("swing");
  const [mood, setMood] = useState("calm");
  const symbols = ["NVDA", "AAPL", "TSLA", "AMD"];

  const moodStyles = {
    calm: {
      bg: "bg-blue-900",
      accent: "text-blue-300",
    },
    aggressive: {
      bg: "bg-red-900",
      accent: "text-red-300",
    },
    analytical: {
      bg: "bg-green-900",
      accent: "text-green-300",
    },
  };

  const { bg, accent } = moodStyles[mood];

  return (
    <div className={`min-h-screen ${bg} text-white p-6 space-y-8 transition-all duration-500`}>
      <header className="text-center">
        <h1 className={`text-4xl font-bold mb-2 ${accent}`}>🧠 Intraday Cockpit</h1>
        <p className="text-slate-400">Live signals, sentiment, and strategy—tailored to you</p>
      </header>

      <MoodThemeToggle mood={mood} setMood={setMood} />
      <StrategyModeToggle mode={strategyMode} setMode={setStrategyMode} />

      <section>
        <h2 className={`text-2xl font-semibold mb-4 ${accent}`}>🚀 Signals</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {symbols.map(sym => (
            <SignalCardLive key={sym} symbol={sym} strategy={strategyMode} />
          ))}
        </div>
      </section>

      <section>
        <SentimentWidget symbols={symbols} />
      </section>

      <section>
        <JournalPreview />
      </section>
    </div>
  );
}

export default App;
