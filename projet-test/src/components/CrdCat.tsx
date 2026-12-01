const CrdCat = () => {
    return(
        <div className="w-80 border-4 border-purple-300 rounded-lg p-4 m-6 shadow-xl">
            <img className="w-50 text-center" src="/happy-cat.gif" alt="happy cat" />
            <div className="bg-purple-500 text-white p-4 rounded-lg mt-4">
            <h2 className="text-2xl font-bold">Happy Cat</h2>
            <p>Description : C'est un petit chat qui saute de joie!</p>
            </div>
        </div>
    )
};
export default CrdCat