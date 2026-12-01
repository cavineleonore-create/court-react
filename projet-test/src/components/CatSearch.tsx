import { useState } from 'react';

type CatSearchProps = {
  onSearch: (name: string, rarete: string) => void;
};

const CatSearch = ({ onSearch }: CatSearchProps) => {
  const [name, setName] = useState("");
  const [rarete, setRarete] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(name, rarete); 
  };

  const handleReset = () => {
    setName("");
    setRarete("");
    onSearch("", "");
  };

  return (
    <div className="border-4 border-purple-300 rounded-lg p-4 my-4">
      <h3 className="text-lg font-bold">Barre de recherche</h3>
      <form onSubmit={handleSubmit}>
        <label className="w-80 font-bold m-2">Nom du chat :</label>
        <input 
          className="border rounded-lg p-2 m-2" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
        />
        
        <label className="w-80 font-bold m-2">Rareté :</label>
        <select 
          className="border rounded-lg p-2 m-2 bg-white" 
          value={rarete} 
          onChange={(e) => setRarete(e.target.value)}
        >
          <option value="">Toutes les raretés</option>
          <option value="commun">Commun</option>
          <option value="rare">Rare</option>
          <option value="super rare">Super rare</option>
          <option value="ultra rare">Ultra rare</option>
        </select>
        
        <button className="w-40 bg-purple-800 p-3 rounded-lg font-bold text-white m-2" type="submit">
          Rechercher
        </button>
        <button className="w-40 bg-gray-200 p-3 rounded-lg font-bold text-gray-800 m-2" type="button" onClick={handleReset}>
          Réinitialiser
        </button>
      </form>
    </div>
  );
};

export default CatSearch;