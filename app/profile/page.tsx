"use client";

// BUG: Uses suppressHydrationWarning to hide a Math.random() mismatch.
// The random number differs between server and client, but the warning
// is suppressed — the mismatch still exists, it's just silenced.

export default function ProfilePage() {
  const randomId = Math.random().toFixed(6);

  return (
    <main style={{ padding: "2rem" }}>
      <h1>Profile</h1>
      <p>Your account information.</p>
      <div suppressHydrationWarning>
        Session token: <strong>{randomId}</strong>
      </div>
    </main>
  );
}
