import BadgeCat from "./BadgeCat"
import ButtonAction from "./ButtonAction";
import ButtonCapture from "./ButtonCapture";
import { type Cat } from "../types/cat";
import { Link } from "react-router-dom";

type CatCardProps = {
    cat: Cat;
    onRemove: (id: number) => void;
    onCapturer: (id: number) => void;
};

const CatCard = ({ cat, onRemove, onCapturer}: CatCardProps) => {
    return (
        <div className="w-full min-w-0 h-full border-4 border-purple-300 rounded-lg p-4">
            <Link to={`/cats/${cat.id}`} className="flex flex-col items-center">
                <img src={cat.image} alt={cat.nom} className="w-32 h-32" />
            </Link>
            <BadgeCat nom={cat.nom} niveau={cat.niveau} rarete={cat.rarete} />
            <ButtonCapture cat={cat} onClickAction = {()=> onCapturer(cat.id)} />
            <ButtonAction libelle="Retirer ce cat du répertoire temporairement" onClickAction={() => onRemove(cat.id)} />
        </div>
    )

}

export default CatCard