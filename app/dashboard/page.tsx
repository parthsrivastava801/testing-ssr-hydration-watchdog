"use client";

// BUG: Reads window.innerWidth directly during render.
// window doesn't exist on the server, so the server renders 0
// while the client renders the actual viewport width — hydration mismatch.

export default function DashboardPage() {
  const width = typeof window !== "undefined" ? window.innerWidth : 0;

  return (
    <main style={{ padding: "2rem" }}>
      <h1>Dashboard</h1>
      <p>Analytics and metrics overview.</p>
      <p>
        Viewport width: <strong>{width}px</strong>
      </p>
    </main>
  );
}
