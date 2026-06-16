"use client";

function ServerView() {
  return (
    <div>
      <h2>Server Rendered View</h2>
      <p>This markup was generated on the server.</p>
    </div>
  );
}

function ClientView() {
  return (
    <div>
      <h2>Client Hydrated View</h2>
      <p>This markup was updated in the browser.</p>
    </div>
  );
}

export default function SettingsPage() {
  if (typeof window === "undefined") {
    return (
      <main style={{ padding: "2rem" }}>
        <h1>Settings</h1>
        <ServerView />
      </main>
    );
  }

  return (
    <main style={{ padding: "2rem" }}>
      <h1>Settings</h1>
      <ClientView />
    </main>
  );
}
