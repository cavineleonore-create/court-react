import type { Cat } from "../types/cat";

type ButtonCaptureProps = {
    cat : Cat;
    onClickAction : () => void;
};

const ButtonCapture = ({cat, onClickAction} : ButtonCaptureProps) =>{
    return (
        <button onClick={onClickAction} className="w-50 bg-indigo-800 p-3 rounded-lg font-bold text-white m-2">
            {cat.estCapturer ? "Libérer le chat" : "Capturer le chat"}
        </button>
    );
}

export default ButtonCapture;
    
    
