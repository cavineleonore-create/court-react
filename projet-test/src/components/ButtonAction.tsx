type ButtonActionProps = {
    libelle : string;
    onClickAction : () => void | Promise<void>;
    disabled?: boolean;
};

export default function ButtonAction({libelle, onClickAction, disabled = false} : ButtonActionProps){
    return (
        <button type="button" onClick={onClickAction} disabled={disabled} className="max-w-full whitespace-normal break-words bg-pink-100 p-3 rounded-lg font-bold text-pink-600 hover:bg-pink-300 disabled:opacity-50">
            {libelle}
        </button>
    );
}

    
    
