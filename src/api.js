const API_KEY = process.env.REACT_APP_FINNHUB_API_KEY;
const BASE_URL = "https://finnhub.io/api/v1";

export async function fetchIndicators(symbol) {
  const rsiUrl = `${BASE_URL}/indicator?symbol=${symbol}&resolution=1&indicator=rsi&token=${API_KEY}`;
  const macdUrl = `${BASE_URL}/indicator?symbol=${symbol}&resolution=1&indicator=macd&token=${API_KEY}`;

  const [rsiRes, macdRes] = await Promise.all([fetch(rsiUrl), fetch(macdUrl)]);
  const rsiData = await rsiRes.json();
  const macdData = await macdRes.json();

  return {
    RSI: rsiData?.rsi?.at(-1) ?? null,
    MACD: macdData?.macd?.at(-1) ?? null,
    MACDSignal: macdData?.signal?.at(-1) ?? null,
  };
}

export async function fetchSentiment(symbol) {
  const url = `${BASE_URL}/news-sentiment?symbol=${symbol}&token=${API_KEY}`;
  const res = await fetch(url);
  const data = await res.json();

  const buzzScore = data?.buzz?.articlesInLastWeek || 0;
  const tag = buzzScore > 10 ? "🔥 hype" : buzzScore < 3 ? "🧊 cooling off" : "🤷 neutral";
  return { score: buzzScore, tag };
}
