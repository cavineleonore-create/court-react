import { useState, type FormEvent } from 'react';

export default function SimpleForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("nom d'utilisateur :", name);
        console.log("Email soumis :", email);
        console.log("le mot de passe est :", password);
        alert(`Bonjour ${name} vous êtes connecté!`);
    };

    return (
        <div className="flex flex-col items-center justify-center">
            <form className="border-2 border-purple-300 rounded-xl p-3 m-3" onSubmit={handleSubmit}>
                <label className="w-80 font-bold m-2">Nom :</label>
                <input className="border-2 p-2 m-2" value={name} onChange={(e) => setName(e.target.value)} />

                <label className="w-80 font-bold m-2">Email :</label>
                <input className="border-2 p-2 m-2" type="email" value={email} onChange={(e) => setEmail(e.target.value)}/>

                <label className="w-80 font-bold m-2">Mot de passe :</label>
                <input className="border-2 p-2 m-2" value={password} onChange={(e) => setPassword(e.target.value)} />

                <button className="w-40 bg-purple-800 p-3 rounded-lg font-bold text-white m-2" type="submit">Se connecter</button>
            </form>
        </div>
    );
}