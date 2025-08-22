import { useState, useEffect } from "react";
import "./bro.css"; // <-- Ensure custom animations are imported

export default function VulgarPrank() {
  const [revealed, setRevealed] = useState(false);
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    if (revealed) {
      const audio = new Audio('/funny.mp3');
      audio.play();

      const interval = setInterval(() => {
        setFlash((prev) => !prev);
      }, 300);

      return () => clearInterval(interval);
    }
  }, [revealed]);

  return (
    <div
      className={`flex items-center justify-center min-h-screen transition-all duration-300 font-sans ${
        flash ? "bg-red-700" : "bg-purple-900"
      }`}
    >
      <div className="p-10 bg-black bg-opacity-80 rounded-3xl shadow-2xl text-center max-w-md backdrop-blur">
        {!revealed ? (
          <>
            <h1 className="text-4xl font-bold mb-4 animate-pulse text-white">
              🧑‍🤝‍🧑 Brotherhood Forever
            </h1>
            <p className="mb-6 italic text-gray-300">
              "True Brotherhood never breaks..."
            </p>
            <button
              onClick={() => setRevealed(true)}
              className="px-6 py-3 bg-yellow-400 text-black font-bold text-lg rounded-xl hover:bg-yellow-300 transition-transform transform hover:scale-105"
            >
              Reveal the Truth 😢
            </button>
          </>
        ) : (
          <div className="space-y-4">
            <p className="text-3xl font-extrabold animate-bounce text-white drop-shadow-lg">
              🔥Good Work
            </p>
           <h2 className="text-4xl text-yellow-300 font-black animate-wiggle tracking-wider">
           😴 Ab so jate hai 🌙
            </h2>

            <h1 className="text-2xl  animate-wiggle ">🤣😂💀🔥💃🕺</h1>
          </div>
        )}
      </div>
    </div>
  );
}
