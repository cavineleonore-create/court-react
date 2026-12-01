import RepertoireCat from "../components/RepertoireCat";
import { Link } from "react-router-dom";

const Accueil = () => {
    return(
        <main className="m-5">
            <div>
                <h1 className="text-2xl font-bold">Home</h1>
                <p>Eléonore Cavin - 3ème année BUT MMI</p>
            </div>
            <Link to={`/cats/add`} className="mt-4 inline-block bg-purple-800 text-white p-2 rounded-lg m-2">Ajouter un Cat</Link>
            <RepertoireCat></RepertoireCat>
        </main>
    )
};
export default Accueil