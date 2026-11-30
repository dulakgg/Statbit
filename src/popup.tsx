import { useState } from "react";
import Home from "./pages/Home";

type Page = "home";

export default function Popup() {
  const [page, setPage] = useState<Page>("home");

  return (
    <div>
      <nav>
        <button onClick={() => setPage("home")}>Home</button>
      </nav>

      <main>
        {page === "home" && <Home />}
      </main>
    </div>
  );
}