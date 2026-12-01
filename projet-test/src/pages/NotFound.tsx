import { Link } from "react-router-dom";

const NotFound = () => {
    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <h1 className="text-4xl font-bold mb-4">404 - Not Found</h1>
            <p className="text-lg mb-8">La page recherchée n'existe pas, not more Cat...</p>
            <img src="/sad-cat.gif" alt="sad cat" className="w-32 h-32" />
            <Link to="/home" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Retournez à l'Accueil</Link>
        </div>
    );
}

export default NotFound;
