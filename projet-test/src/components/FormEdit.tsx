import { type FormEvent, useState } from "react";
import { type Cat } from "../types/cat";

type FormEditProps = {
  catToEdit: Cat;
  isSaving: boolean;
  onSave: (updatedCat: Cat) => Promise<void>;
};

const FormEdit = ({ catToEdit, isSaving, onSave }: FormEditProps) => {
  const [nom, setNom] = useState(catToEdit.nom);
  const [niveau, setNiveau] = useState(String(catToEdit.niveau));
  const [rarete, setRarete] = useState(catToEdit.rarete ?? "Commun");
  const [estCapturer, setEstCapturer] = useState(String(catToEdit.estCapturer));

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await onSave({
      ...catToEdit,
      nom,
      niveau: Number(niveau),
      rarete,
      estCapturer: estCapturer === "true",
    });
  };

  return (
    <div className="flex flex-col items-center justify-center">
      <form className="border-2 border-purple-300 rounded-xl p-3 m-3" onSubmit={handleSubmit}>
        <label className="w-80 font-bold m-2">Nom :</label>
        <input 
          className="border-2 p-2 m-2" 
          required
          value={nom} 
          onChange={(e) => setNom(e.target.value)} 
        />

        <label className="w-80 font-bold m-2">Niveau :</label>
        <input 
          className="border-2 p-2 m-2" 
          type="number"
          min="0"
          required
          value={niveau} 
          onChange={(e) => setNiveau(e.target.value)} 
        />

        <label className="w-80 font-bold m-2">Rareté :</label>
        <select 
          className="border-1 rounded-lg p-2 m-2 bg-white" 
          value={rarete} 
          onChange={(e) => setRarete(e.target.value)}
        >
          <option value="Commun">Commun</option>
          <option value="Rare">Rare</option>
          <option value="Super Rare">Super Rare</option>
          <option value="Ultra Rare">Ultra Rare</option>
        </select>

        <label className="w-80 font-bold m-2">Est il capturé ? :</label>
        <select 
          className="border-1 rounded-lg p-2 m-2 bg-white" 
          value={estCapturer} 
          onChange={(e) => setEstCapturer(e.target.value)}
        >
          <option value="true">Oui</option>
          <option value="false">Non</option>
        </select>

        <button className="w-40 bg-purple-800 p-3 rounded-lg font-bold text-white m-2" type="submit" disabled={isSaving}>
          {isSaving ? "Enregistrement..." : "Valider"}
        </button>
      </form>
    </div>
  );
};

export default FormEdit;