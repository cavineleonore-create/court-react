import CatSearch from "../components/CatSearch";
import SearchRepertoire from "../components/SearchRepertoire";
import { useState } from "react";


const Search = () => {
    const [searchName, setSearchName] = useState("");
    const [searchRarete, setSearchRarete] = useState("");


    return(
        <main className="m-5">
            <div>
                <h1 className="text-2xl font-bold">Rechercher</h1>
                <p>Eléonore Cavin - 3ème année BUT MMI</p>
            </div>
            <CatSearch onSearch={(name, rarete) => {setSearchName(name); setSearchRarete(rarete);}}/>
            <SearchRepertoire nameQuery={searchName} rareteQuery={searchRarete}/>
        </main>
    )
};
export default Search