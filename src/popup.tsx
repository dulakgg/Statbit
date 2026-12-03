import { useState } from "react";
import Home from "./pages/Home";
import Navbar from "./components/navbar";
import Settings from "./pages/Settings";
import Edit from "./pages/Edit";

export type Page = "home" | "settings" | "edit";

export default function Popup() {
  const [page, setPage] = useState<Page>("home");

  return (
    <div className="bg-background text-text">
      <Navbar setPage={setPage} />
      <main className="w-100 h-100">
        {page === "home" && <Home />}
        {page === "settings" && <Settings />}
        {page === "edit" && <Edit />}
      </main>
    </div>
  );
}