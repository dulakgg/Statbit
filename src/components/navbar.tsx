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
            <div className="flex justify-between gap-4 text-l">
                <button
                    className="cursor-pointer"
                    onClick={() => setPage("edit")}
                >
                    Edit
                </button>
                <button
                    className="cursor-pointer"
                    onClick={() => setPage("settings")}
                >
                    settings
                </button>
            </div>
        </nav>
    );
}