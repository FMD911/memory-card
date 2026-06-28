import { useEffect, useState } from "react";

const API = "https://pokeapi.co/api/v2/pokemon?limit=12";

export default function App() {
  const [cards, setCards] = useState([]);
  const [clicked, setClicked] = useState([]);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);

  const [message, setMessage] = useState("");
  const [showWin, setShowWin] = useState(false);

  useEffect(() => {
    fetch(API)
      .then((res) => res.json())
      .then(async (data) => {
        const results = await Promise.all(
          data.results.map(async (p) => {
            const res = await fetch(p.url);
            return await res.json();
          })
        );

        setCards(results);
      });
  }, []);

  function shuffle(array) {
    return [...array].sort(() => Math.random() - 0.5);
  }

  function resetGame(text) {
    setClicked([]);
    setScore(0);
    setMessage(text);
  }

  function handleClick(id) {
    if (clicked.includes(id)) {
      resetGame("You clicked the same Pokémon!");
      return;
    }

    const newScore = score + 1;
    const newClicked = [...clicked, id];

    setClicked(newClicked);
    setScore(newScore);

    if (newScore > best) setBest(newScore);

    if (newScore === cards.length) {
      setShowWin(true);
      return;
    }

    setCards(shuffle(cards));
  }

  function restart() {
    setClicked([]);
    setScore(0);
    setShowWin(false);
    setMessage("");
    setCards(shuffle(cards));
  }

  return (
    <div className="container">
      <h1>Pokémon Memory Game</h1>

      <div className="stats">
        <p>Score: {score}</p>
        <p>Best: {best}</p>
      </div>

      {message && <p className="message">{message}</p>}

      <div className="grid">
        {cards.map((p) => (
          <div key={p.id} className="card" onClick={() => handleClick(p.id)}>
            <img src={p.sprites.front_default} />
            <p>{p.name}</p>
          </div>
        ))}
      </div>

      {/* WIN POPUP */}
      {showWin && (
        <div className="overlay">
          <div className="modal">
            <h2>You Caught Them All!</h2>
            <p>Perfect run 🎉</p>
            <button onClick={restart}>Play Again</button>
          </div>
        </div>
      )}
    </div>
  );
}