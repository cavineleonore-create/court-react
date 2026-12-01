import { useEffect, useState } from "react";
import SimpleCatCard from "./SimpleCatCard";
import { type Cat } from "../types/cat";
import CatService from "../services/catService";

type SearchRepertoireProps = {
  nameQuery: string;
  rareteQuery: string;
};

export default function SearchRepertoire({ nameQuery, rareteQuery }: SearchRepertoireProps) {
  const [cats, setCats] = useState<Cat[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Avant l'API, la recherche filtrait les données statiques :
  // import CATS_INITIAUX from "../datas/cats";
  // const [cats] = useState<Cat[]>(CATS_INITIAUX);
  // const filteredCats = cats.filter((cat) =>
  //   cat.nom.toLowerCase().startsWith(nameQuery.toLowerCase())
  // );

 
  useEffect(() => {
    let cancelled = false;

    CatService.searchCats(nameQuery)
      .then((loadedCats) => {
        if (cancelled) return;

        const normalizedName = nameQuery.trim().toLowerCase();
        setCats(loadedCats.filter((cat) => {
          const matchesName = cat.nom.toLowerCase().startsWith(normalizedName);
          const matchesRarete = rareteQuery === "" || cat.rarete?.toLowerCase() === rareteQuery.toLowerCase();
          return matchesName && matchesRarete;
        }));
        setError(null);
      })
      .catch((requestError: unknown) => {
        if (!cancelled) {
          setError(requestError instanceof Error ? requestError.message : "Impossible de rechercher les chats.");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [nameQuery, rareteQuery]);


  return (
    <div className="min-h-screen p-8">
      <h2 className="text-2xl font-bold">Liste de chats</h2>
        <p className="text-sm">Nombre de chats trouvés : {cats.length}</p>
      {error && <p className="text-red-500" role="alert">{error}</p>}
      <div className="grid grid-cols-3 gap-4 mt-4">
        {cats.map((cat) => (
          <SimpleCatCard key={cat.id} cat={cat} />
        ))}
      </div>
    </div>
  );
}