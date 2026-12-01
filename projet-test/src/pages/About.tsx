import BtnAlerte from "../components/ButtonAlerte";
import BtnGif from "../components/ButtonGif";
import CrdCat from "../components/CrdCat";
import Compteur from "../components/Compteur";

const About = () => {
    return(
        <main className="m-5">
            <div>
                <h1 className="text-2xl font-bold">About</h1>
                <p>Eléonore Cavin - 3ème année BUT MMI</p>
                <h2 className="text-xl font-bold">Mes premières cards et boutons de MonAppReact</h2>
                <BtnAlerte></BtnAlerte>
                <BtnGif></BtnGif>
                <div className="flex flex-col md:flex-row gap-4">
                    <CrdCat></CrdCat>
                    <Compteur></Compteur>
                </div>
            </div>
        </main>
    )
}

export default About