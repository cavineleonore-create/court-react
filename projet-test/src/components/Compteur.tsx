import { useState } from "react";
export default function Compteur(){
    const [score, setScore] = useState(0);

    return (
        <div className="w-80 border-4 border-purple-300 rounded-lg p-4 m-6 shadow-xl">
            <h2 className="text-2xl font-bold">Compteur</h2>
            <p>Score : {score}</p>
            <button className="bg-purple-100 p-3 rounded-lg font-bold text-purple-600 m-2" onClick={() => setScore(score + 1)}>Augmenter de +1</button>
            <button className="bg-purple-100 p-3 rounded-lg font-bold text-purple-600 m-2" onClick={() => setScore(score - 1)}>Diminuer de -1</button>
            <button className="w-60 bg-purple-300 p-3 rounded-lg font-bold text-purple-800 m-2" onClick={() => setScore(0)}>Rénisalisation</button>
        </div>
    )
}