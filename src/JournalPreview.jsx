import React from 'react';

const mockJournal = [
  {
    symbol: "NVDA",
    action: "buy",
    entry: 485.20,
    exit: 499.75,
    result: "win",
    pnl: "+14.55",
    sentiment: "🔥 hype",
    emojiReflection: "😎",
    notes: "Breakout confirmed on volume + MACD."
  },
  {
    symbol: "TSLA",
    action: "sell",
    entry: 272.10,
    exit: 265.00,
    result: "loss",
    pnl: "-7.10",
    sentiment: "🧊 cooling off",
    emojiReflection: "😬",
    notes: "Premature exit before reversal confirmed."
  }
];

const JournalPreview = () => {
  return (
    <div className="bg-slate-800 p-4 rounded shadow text-white">
      <h2 className="text-xl font-semibold mb-4">📘 Trade Journal</h2>
      <ul className="space-y-4">
        {mockJournal.map((entry, idx) => (
          <li key={idx} className="bg-slate-700 p-3 rounded">
            <div className="flex justify-between">
              <span>{entry.symbol} ({entry.action.toUpperCase()})</span>
              <span>{entry.emojiReflection}</span>
            </div>
            <p><strong>P&L:</strong> {entry.pnl} | <strong>Result:</strong> {entry.result}</p>
            <p><strong>Sentiment:</strong> {entry.sentiment}</p>
            <p><strong>Notes:</strong> {entry.notes}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default JournalPreview;
