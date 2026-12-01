import BadgeCat from "./BadgeCat"
import { type Cat } from "../types/cat";
import { Link } from "react-router-dom";

type CatCardProps = {
    cat: Cat;
};


const CatCard = ({ cat }: CatCardProps) => {
    return (
        <div className="w-70 border-4 border-purple-300 rounded-lg p-4 m-6">
            <Link to={`/cats/${cat.id}`} className="flex flex-col items-center">
                <img src={cat.image} alt={cat.nom} className="w-32 h-32" />
            </Link>
            <BadgeCat nom={cat.nom} niveau={cat.niveau} rarete={cat.rarete} />
        </div>
    )

}

export default CatCard