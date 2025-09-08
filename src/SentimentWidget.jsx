import React, { useEffect, useState } from 'react';
import { fetchSentiment } from './api';

const SentimentWidget = ({ symbols }) => {
  const [sentimentData, setSentimentData] = useState({});

  useEffect(() => {
    (async () => {
      const results = {};
      for (const sym of symbols) {
        results[sym] = await fetchSentiment(sym);
      }
      setSentimentData(results);
    })();
  }, [symbols]);

  return (
    <div className="bg-slate-800 p-4 rounded shadow text-white">
      <h2 className="text-xl font-semibold mb-4">🔍 Sentiment Scanner</h2>
      <ul className="space-y-2">
        {symbols.map(sym => (
          <li key={sym} className="flex justify-between bg-slate-700 p-3 rounded">
            <span>{sym}</span>
            <span>{sentimentData[sym]?.tag || "⏳ loading..."}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SentimentWidget;
