import { Page } from "../popup";
import { FaGear, FaPencil } from "react-icons/fa6";


interface NavbarInt {
    setPage: (page: Page) => void;
}

export default function Navbar({ setPage }: NavbarInt) {
    return (
        <nav className="flex justify-between items-center border-b border-border p-3">
            <div>
                <h1 onClick={() => setPage("home")} className="cursor-pointer hover:text-primary-hover active:text-primary-active text-primary text-2xl">Statbit</h1>
            </div>
            <div className="flex justify-between gap-4">
                <button
                    className="cursor-pointer"
                    onClick={() => setPage("edit")}
                >
                    <FaPencil size={24} />
                </button>
                <button
                    className="cursor-pointer transition-transform duration-300 ease-in-out hover:rotate-90 active:rotate-180"
                    onClick={() => setPage("settings")}
                >
                    <FaGear size={24} />
                </button>
            </div>
        </nav>
    );
}