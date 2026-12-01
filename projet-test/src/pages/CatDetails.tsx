import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { type Cat } from '../types/cat';
import CatService from "../services/catService";
import ButtonAction from "../components/ButtonAction";

const CatDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [cat, setCat] = useState<Cat | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        if (!id) return;

        // Ancienne requête directe, remplacée par CatService.getCat :
        // fetch(`http://localhost:3001/cats/${id}`)
        //     .then((response) => {
        //         if (!response.ok) {
        //             throw new Error(response.status === 404 ? "Chat introuvable." : "Impossible de charger ce chat.");
        //         }
        //         return response.json();
        //     })
        //     .then((loadedCat: Cat) => setCat(loadedCat));

        CatService.getCat(Number(id))
            .then((loadedCat) => {
                if (!loadedCat) {
                    throw new Error("Chat introuvable.");
                }
                setCat(loadedCat);
            })
            .catch((requestError: unknown) => {
                setError(requestError instanceof Error ? requestError.message : "Une erreur est survenue lors du chargement.");
            });
    }, [id]);

    const handleDelete = async () => {
        if (!id || !cat) return;

        setError(null);
        setIsDeleting(true);

        // Ancienne requête directe, remplacée par CatService.deleteCat :
        // const response = await fetch(`http://localhost:3001/cats/${id}`, {
        //     method: "DELETE",
        // });
        // if (!response.ok) {
        //     throw new Error(response.status === 404 ? "Ce chat n'existe plus." : "Impossible de supprimer ce chat.");
        // }

        try {
            await CatService.deleteCat(cat);
        } catch (requestError) {
            setError(requestError instanceof Error ? requestError.message : "Une erreur est survenue lors de la suppression.");
            return;
        } finally {
            setIsDeleting(false);
        }

        navigate("/cats");
    };

    if (!id) {
        return <p className="text-red-500" role="alert">Identifiant du chat manquant.</p>;
    }

    if (error) {
        return <p className="text-red-500" role="alert">{error}</p>;
    }

    if (!cat) {
        return <p>Chargement du chat...</p>;
    }

    return(
        <div className="flex-column justify-content align-items border-4 border-purple-300 rounded-lg p-4 m-6 shadow-xl">
            <h1 className='text-xl font-bold'>Détails du Chat</h1>
            <img className="w-40" src={cat.image} alt={cat.nom} />
            <div className="bg-purple-500 text-white p-4 rounded-lg mt-4">
                <h2 className="text-xl text-purple-700 font-bold">{cat.nom}</h2>
                <p>Niveau : {cat.niveau}</p>
                <p>Rareté : {cat.rarete}</p>
                <p>Est il capturé? : {cat.estCapturer? "Oui" : "Non"}</p>
            </div>
            <Link to={`/cats/edit/${cat.id}`} className="mt-4 inline-block bg-orange-500 text-white p-2 rounded-lg m-2">Modifier</Link>
            <ButtonAction
                libelle={isDeleting ? "Suppression..." : "Supprimer le cat définitivement"}
                onClickAction={handleDelete}
                disabled={isDeleting}
            />
            {error && <p className="text-red-500 mt-4" role="alert">{error}</p>}
            <Link to="/cats" className="mt-4 inline-block bg-blue-600 text-white p-2 rounded-lg m-2">Retour à la liste des chats</Link>
            
        </div>
    )
};
export default CatDetails