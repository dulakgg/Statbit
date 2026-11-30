

interface ButtonInt {
    className?: string;
    text: string;
    onClick: () => void;
}

export default function Button({ className, text, onClick }: ButtonInt) {
    return (
        <button 
            onClick={onClick} 
            className={`cursor-pointer text-xl rounded px-3 py-1 bg-primary hover:bg-primary-hover active:bg-primary-active ${className}`}
        >
            {text}
        </button>
    );
}