const BtnGif = () => {
    const windowAlert = () => {
        alert("=^.w.^="); //alert est un raccoursis de window.alert qui affichera une alerte sur l'écran.
    };
    return (
        <button className="bg-purple-600 p-3 rounded-lg font-bold text-white m-4" onClick={windowAlert}>Cat</button>
    );
}

export default BtnGif;