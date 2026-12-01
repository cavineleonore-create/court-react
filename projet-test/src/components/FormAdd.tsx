import { type FormEvent, useState } from "react";
import { type NewCat } from "../types/cat";

const CAT_IMAGES = [
  "/sleep-cat.gif",
  "/walking-cat.gif",
  "/vibe-cat.gif",
  "/standing-cat.gif",
  "/screaming-cat.gif",
  "/sad-cat.gif",
  "/popping-cat.gif",
  "/patting-cat.gif",
  "/oiia-cat.gif",
  "/maxwell-cat.gif",
  "/laughing-cat.gif",
  "/happy-cat.gif",
  "/fight-cat.gif",
  "/eating-cat.gif",
  "/dancing-cat.gif",
  "/dance-cat.gif",
  "/big-cat.gif",
  "/banane-cat.gif",
];

type FormAddProps = {
  isSaving: boolean;
  onSave: (newCat: NewCat) => Promise<void>;
};

const FormAdd = ({ isSaving, onSave }: FormAddProps) => {
  const [nom, setNom] = useState("");
  const [niveau, setNiveau] = useState("1");
  const [image, setImage] = useState("/sleep-cat.gif");
  const [rarete, setRarete] = useState("Commun");
  const [estCapturer, setEstCapturer] = useState("false");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await onSave({
      nom,
      niveau: Number(niveau),
      image,
      rarete,
      estCapturer: estCapturer === "true",
    });
  };

  return (
    <div className="flex flex-col items-center justify-center">
      <form className="border-2 border-purple-300 rounded-xl p-3 m-3" onSubmit={handleSubmit}>
        <label className="w-80 font-bold m-2" htmlFor="cat-name">Nom :</label>
        <input
          id="cat-name"
          className="border-2 p-2 m-2"
          required
          value={nom}
          onChange={(e) => setNom(e.target.value)}
        />

        <label className="w-80 font-bold m-2" htmlFor="cat-level">Niveau :</label>
        <input
          id="cat-level"
          className="border-2 p-2 m-2"
          type="number"
          min="0"
          required
          value={niveau}
          onChange={(e) => setNiveau(e.target.value)}
        />

        <label className="w-80 font-bold m-2" htmlFor="cat-image">Image :</label>
        <select
          id="cat-image"
          className="border rounded-lg p-2 m-2 bg-white"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        >
          {CAT_IMAGES.map((catImage) => {
            const label = catImage.slice(1, -4).replace(/-/g, " ");
            return (
              <option key={catImage} value={catImage}>
                {label.charAt(0).toUpperCase() + label.slice(1)}
              </option>
            );
          })}
        </select>
        <img className="w-32 h-32 object-contain m-2" src={image} alt="Aperçu de l'image du chat" />

        <label className="w-80 font-bold m-2" htmlFor="cat-rarity">Rareté :</label>
        <select
          id="cat-rarity"
          className="border rounded-lg p-2 m-2 bg-white"
          value={rarete}
          onChange={(e) => setRarete(e.target.value)}
        >
          <option value="Commun">Commun</option>
          <option value="Rare">Rare</option>
          <option value="Super Rare">Super Rare</option>
          <option value="Ultra Rare">Ultra Rare</option>
        </select>

        <label className="w-80 font-bold m-2" htmlFor="cat-captured">Est-il capturé ?</label>
        <select
          id="cat-captured"
          className="border rounded-lg p-2 m-2 bg-white"
          value={estCapturer}
          onChange={(e) => setEstCapturer(e.target.value)}
        >
          <option value="true">Oui</option>
          <option value="false">Non</option>
        </select>

        <button
          className="w-40 bg-purple-800 p-3 rounded-lg font-bold text-white m-2 disabled:opacity-50"
          type="submit"
          disabled={isSaving}
        >
          {isSaving ? "Ajout en cours..." : "Ajouter le cat"}
        </button>
      </form>
    </div>
  );
};

export default FormAdd;
