"use client";

// BUG: Reads localStorage directly during render.
// localStorage doesn't exist on the server, so the server renders "unknown"
// while the client renders the actual stored value — classic hydration mismatch.

import { useState, useEffect } from "react";

export default function HomePage() {
  const [theme, setTheme] = useState("unknown");

  useEffect(() => {
    setTheme(localStorage.getItem("theme") || "light");
  }, []);

  return (
    <main style={{ padding: "2rem" }}>
      <h1>Home Page</h1>
      <p>Welcome to the hydration bug testbed.</p>
      <p>
        Current theme: <strong>{theme}</strong>
      </p>
    </main>
  );
}
