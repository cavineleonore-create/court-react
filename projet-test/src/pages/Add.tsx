import { useState } from "react";
import { useNavigate } from "react-router-dom";
import FormAdd from "../components/FormAdd";
import { type NewCat } from "../types/cat";
import CatService from "../services/catService";

const Add = () => {
  const navigate = useNavigate();
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async (newCat: NewCat) => {
    setError(null);
    setIsSaving(true);

    // Ancienne requête directe, remplacée par CatService.addCat pour une erreur lors de l'ajout d'un chat :
    // const response = await fetch("http://localhost:3001/cats", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(newCat),
    // });
    // if (!response.ok) {
    //   throw new Error("Impossible d'ajouter ce chat.");
    // }

    try {
      await CatService.addCat(newCat);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Une erreur est survenue lors de l'ajout.");
      return;
    } finally {
      setIsSaving(false);
    }

    navigate("/cats");
  };

  return (
    <main className="m-5">
      <div>
        <h1 className="text-2xl font-bold">Ajoutez votre propre Cat</h1>
        <p>Éléonore Cavin - 3ème année BUT MMI</p>
      </div>
      {error && <p className="text-red-500 mt-4" role="alert">{error}</p>}
      <FormAdd isSaving={isSaving} onSave={handleSave} />
    </main>
  );
};

export default Add;