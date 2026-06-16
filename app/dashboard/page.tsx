"use client";

// BUG: Reads window.innerWidth directly during render.
// window doesn't exist on the server, so the server renders 0
// while the client renders the actual viewport width — hydration mismatch.

import { useState, useEffect } from "react";

export default function DashboardPage() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    setWidth(window.innerWidth);
  }, []);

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
