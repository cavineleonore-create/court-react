const BtnAlerte = () => {
    const windowAlert = () => {
        alert("alerte!"); //alert est un raccoursis de window.alert qui affichera une alerte sur l'écran.
    };
    return (
        <button className ="bg-purple-600 p-3 rounded-lg font-bold text-white"onClick={windowAlert}>Ceci n'est pas une alerte</button>
    );
}

export default BtnAlerte;