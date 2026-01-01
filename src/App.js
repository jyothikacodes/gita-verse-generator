import React, { useState, useEffect, useCallback } from "react";
import "./App.css";

function App() {
  const [verse, setVerse] = useState("");
  const [translation, setTranslation] = useState("");
  const [loading, setLoading] = useState(false);

  const getRandomVerse = useCallback(async () => {
    setLoading(true);
    const chapter = Math.floor(Math.random() * 18) + 1;
    const verseNum = Math.floor(Math.random() * 30) + 1;
    const url = `https://vedicscriptures.github.io/slok/${chapter}/${verseNum}`;

    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("Verse not found");
      const data = await res.json();

      setVerse(`Chapter ${chapter}, Verse ${verseNum}\n\n${data.slok}`);
      setTranslation(data.translation || "No translation available");
    } catch {
      getRandomVerse(); // retry
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getRandomVerse();
  }, [getRandomVerse]);

  return (
    <div className="App">
      <div className="container">
        <h1>📜 Bhagavad Gita – Random Verse</h1>
        <button onClick={getRandomVerse} disabled={loading}>
          {loading ? "Loading..." : "Get Random Verse"}
        </button>
        <pre className="verse">{verse}</pre>
        <div className="translation">{translation}</div>
      </div>
    </div>
  );
}

export default App;
