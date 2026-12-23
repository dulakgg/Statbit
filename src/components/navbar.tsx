import { Page } from "../popup";
import { FaGithub } from "react-icons/fa";
import { SiKofi } from "react-icons/si";

interface NavbarInt {
    setPage: (page: Page) => void;
}

export default function Navbar({ setPage }: NavbarInt) {
    return (
        <nav className="flex justify-between items-center border-b border-border p-3">
            <div>
                
                <h1 onClick={() => setPage("home")} className="cursor-pointer hover:text-primary-hover active:text-primary-active text-primary text-2xl flex gap-2">
                    <img src="/icon128.png" alt="logo" className="w-8 h-8" />
                    Statbit
                </h1>
            </div>
            <div className="flex justify-between gap-6 text-lg items-center">
                <button
                    className="cursor-pointer hover:text-primary active:text-primary-hover"
                    onClick={() => setPage("edit")}
                >
                    Edit
                </button>
                <a
                    className="cursor-pointer hover:text-primary active:text-primary-hover"
                    href="https://github.com/dulakgg/Statbit"
                    target="_blank"
                >
                    <FaGithub size={20}/>
                </a>
                <a
                    className="cursor-pointer hover:text-primary active:text-primary-hover"
                    href="https://ko-fi.com/dulakgg"
                    target="_blank"
                >
                    <SiKofi size={20}/>
                </a>
            </div>
        </nav>
    );
}