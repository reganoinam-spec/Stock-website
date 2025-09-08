import React, { useEffect, useState } from 'react';
import { fetchIndicators } from './api';

const SignalCardLive = ({ symbol, strategy }) => {
  const [signalData, setSignalData] = useState(null);

  useEffect(() => {
    (async () => {
      const { RSI, MACD, MACDSignal } = await fetchIndicators(symbol);

      let signal = "hold";
      let confidence = 0;
      const reasons = [];

      if (RSI !== null && MACD !== null && MACDSignal !== null) {
        if (RSI < 30 && MACD > MACDSignal) {
          signal = "buy";
          confidence += 70;
          reasons.push("RSI oversold", "MACD bullish crossover");
        } else if (RSI > 70 && MACD < MACDSignal) {
          signal = "sell";
          confidence += 60;
          reasons.push("RSI overbought", "MACD bearish crossover");
        } else {
          reasons.push("No strong edge");
          confidence += 30;
        }
      } else {
        reasons.push("Insufficient indicator data");
        confidence = 20;
      }

      if (strategy === "swing") confidence += 10;
      if (strategy === "scalp") confidence += 5;
      if (strategy === "balanced") confidence += 7;

      const emoji = confidence > 75 ? (signal === "buy" ? "🚀" : "⚠️") : "📊";

      setSignalData({
        symbol,
        signal,
        confidence: Math.min(confidence, 95),
        reason: reasons.join(" + "),
        emoji,
      });
    })();
  }, [symbol, strategy]);

  if (!signalData) return <div className="text-slate-400">Loading signal for {symbol}...</div>;

  return (
    <div className="bg-slate-800 p-4 rounded shadow text-white">
      <h2 className="text-xl font-bold mb-2">{signalData.emoji} {symbol} — {signalData.signal.toUpperCase()} Signal</h2>
      <p><strong>Confidence:</strong> {signalData.confidence}%</p>
      <p><strong>Reason:</strong> {signalData.reason}</p>
      <p><strong>Strategy:</strong> {strategy}</p>
    </div>
  );
};

export default SignalCardLive;
