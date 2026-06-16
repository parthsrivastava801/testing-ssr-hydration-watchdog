"use client";

// BUG: Reads localStorage directly during render.
// localStorage doesn't exist on the server, so the server renders "unknown"
// while the client renders the actual stored value — classic hydration mismatch.

export default function HomePage() {
  const theme = typeof window !== "undefined"
    ? localStorage.getItem("theme") || "light"
    : "unknown";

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
