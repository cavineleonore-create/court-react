const BadgeCat = ({ nom, niveau = 1, rarete} : {nom: string; niveau: number;rarete?:string}) => {
    return (
        <div className="bg-purple-800 rounded-lg p-2 m-1">
            <h2 className="text-xl font-bold text-white">{nom} - Niveau {niveau}</h2>
            {rarete !== undefined ?(
                <p>Rareté : {rarete}</p>) : (
                <p>Rareté : Inconnu</p>
            )}
        </div>
    );
};

export default BadgeCat;