import { useState,useEffect } from "react";
import CatCard from "./CatCard";
import { type Cat } from "../types/cat";
import CatService from "../services/catService";



export default function RepertoireCat(){
    const [cats, setCats] = useState<Cat[]>([]);
    const [error, setError] = useState<string | null>(null);

    // Ancienne requête directe, remplacée par CatService.getCats :
    // fetch("http://localhost:3001/cats")
    //     .then((response) => {
    //         if (!response.ok) {
    //             throw new Error("Impossible de charger la liste des chats.");
    //         }
    //         return response.json();
    //     })
    //     .then((loadedCats: Cat[]) => setCats(loadedCats));

    useEffect(() => {
        CatService.getCats()
            .then((loadedCats) => setCats(loadedCats))
            .catch((requestError: unknown) => {
                setError(requestError instanceof Error ? requestError.message : "Une erreur est survenue lors du chargement.");
            });
    }, []);

    const removeCat = (id: number) => {
        console.log(id);
        setCats((currentCats) => currentCats.filter((cat) => cat.id !== id));
    };

    const capturer = (id: number) => {
        console.log(id);
        const updatedCats = cats.map((cat) => {
            if (cat.id === id) {
                return { ...cat, estCapturer: !cat.estCapturer };
            }
            console.log(cat);
            return cat;
        });
        setCats(updatedCats); 
    }

    const numbCats = cats.length;

    return (
        <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
            <h1 className="text-2xl font-bold">Liste de chats</h1>
            <p className="text-sm" >Nombre de chats : {numbCats}</p>
            {error && <p className="text-red-500" role="alert">{error}</p>}
            <div className="flex flex-wrap justify-center">
                {numbCats === 0 && <p>Aucun chat disponible.</p>}
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
                {cats.map((cat) => (
                    <CatCard key={cat.id} cat={cat} onRemove={removeCat} onCapturer={capturer}/>
                ))}
            </div>
        </div>
    );
}