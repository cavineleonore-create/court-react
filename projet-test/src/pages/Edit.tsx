import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import FormEdit from "../components/FormEdit";
import { type Cat } from "../types/cat";
import CatService from "../services/catService";

const Edit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [catToEdit, setCatToEdit] = useState<Cat | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Ancienne requête directe, remplacée par CatService.getCat :
  // fetch(`http://localhost:3001/cats/${id}`)
  //   .then((response) => {
  //     if (!response.ok) {
  //       throw new Error(response.status === 404 ? "Chat introuvable." : "Impossible de charger ce chat.");
  //     }
  //     return response.json();
  //   })
  //   .then((cat: Cat) => setCatToEdit(cat));

  useEffect(() => {
    if (!id) return;

    CatService.getCat(Number(id))
      .then((cat) => {
        if (!cat) {
          throw new Error("Chat introuvable.");
        }
        setCatToEdit(cat);
      })
      .catch((requestError: unknown) => {
        setError(requestError instanceof Error ? requestError.message : "Une erreur est survenue lors du chargement.");
      })
      .finally(() => setIsLoading(false));
  }, [id]);

  const handleSave = async (updatedCat: Cat) => {
    setError(null);
    setIsSaving(true);

    // Ancienne requête directe, remplacée par CatService.updateCat :
    // const response = await fetch(`http://localhost:3001/cats/${updatedCat.id}`, {
    //   method: "PUT",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(updatedCat),
    // });
    // if (!response.ok) {
    //   throw new Error("Impossible d'enregistrer les modifications du chat.");
    // }

    try {
      await CatService.updateCat(updatedCat);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Une erreur est survenue lors de l'enregistrement.");
      return;
    } finally {
      setIsSaving(false);
    }

    navigate("/cats");
  };

  return (
    <main className="m-5">
      <div>
        <h1 className="text-2xl font-bold">Modifier votre Cat</h1>
        <p>Éléonore Cavin - 3ème année BUT MMI</p>
      </div>
      {!id && <p className="text-red-500 mt-4" role="alert">Identifiant du chat manquant.</p>}
      {isLoading && id && <p>Chargement du chat...</p>}
      {error && <p className="text-red-500 mt-4" role="alert">{error}</p>}
      {catToEdit && <FormEdit key={catToEdit.id} catToEdit={catToEdit} isSaving={isSaving} onSave={handleSave} />}
    </main>
  );
};

export default Edit;