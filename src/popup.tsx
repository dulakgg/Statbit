import { useState } from "react";
import Home from "./pages/Home";
import Navbar from "./components/navbar";
import Edit from "./pages/Edit";

export type Page = "home" | "edit";

export default function Popup() {
  const [page, setPage] = useState<Page>("home");

  return (
    <div className="bg-background text-text">
      <Navbar setPage={setPage} />
      <main className="w-100 h-100">
        {page === "home" && <Home />}
        {page === "edit" && <Edit />}
      </main>
    </div>
  );
}