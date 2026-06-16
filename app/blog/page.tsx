"use client";

// BUG: Renders new Date().toLocaleTimeString() directly in JSX.
// The server timestamp and the client timestamp will always differ
// because they execute at different moments — guaranteed hydration mismatch.

export default function BlogPage() {
  const currentTime = new Date().toLocaleTimeString();

  return (
    <main style={{ padding: "2rem" }}>
      <h1>Blog</h1>
      <p>Latest articles and updates.</p>
      <p>
        Rendered at: <strong>{currentTime}</strong>
      </p>
    </main>
  );
}
