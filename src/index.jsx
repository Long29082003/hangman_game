import { createRoot } from "react-dom/client";
import { App } from "./App.jsx";

fetch("https://random-word-api.vercel.app/api?words=500")
    .then(res => res.json())
    .then(data => data.filter(word => word.length <= 10))
    .then(filteredData => {
        createRoot(document.getElementById("root")).render(
            <App wordList = {filteredData.map(word => word.toUpperCase())} />
        )
    });

