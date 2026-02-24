import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function Price() {
  const apiKey = "PASTE_YOUR_KEY_HERE"; // doesn't matter if keys are broken

  const { symbol } = useParams();

  // Try sandbox first (if keys are broken, it will still fail)
  const url = `https://rest-sandbox.coinapi.io/v1/exchangerate/${symbol}/USD?apikey=${apiKey}`;

  const [coin, setCoin] = useState(null);
  const [error, setError] = useState(null);

  const getCoin = async () => {
    try {
      setError(null);
      setCoin(null);

      const response = await fetch(url);

      // If API rejects/forbidden/etc, treat as "API unavailable"
      if (!response.ok) {
        throw new Error(`API request failed (${response.status})`);
      }

      const data = await response.json();
      setCoin(data);
    } catch (e) {
      // Don’t crash the app — show a friendly message
      setError("API unavailable right now (keys/service issue).");
      console.error(e);
    }
  };

  useEffect(() => {
    getCoin();
    // re-run when the user clicks a different currency link
  }, [symbol]);

  if (error) {
    return (
      <div className="page">
        <h1>{symbol}/USD</h1>
        <h2>Loading...</h2>
        <p style={{ marginTop: 12, color: "#555" }}>{error}</p>
      </div>
    );
  }

  if (!coin || !coin.rate) {
    return (
      <div className="page">
        <h1>{symbol}/USD</h1>
        <h2>Loading...</h2>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>
        {coin.asset_id_base}/{coin.asset_id_quote}
      </h1>
      <h2>{coin.rate}</h2>
    </div>
  );
}