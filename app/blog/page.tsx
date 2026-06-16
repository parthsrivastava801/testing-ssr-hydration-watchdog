// This is a Server Component.
import { TimeDisplay } from "./TimeDisplay";

export default function BlogPage() {
  const currentTime = new Date().toLocaleTimeString();

  return (
    <main style={{ padding: "2rem" }}>
      <h1>Blog</h1>
      <p>Latest articles and updates.</p>
      <p>
        Rendered at: <TimeDisplay currentTime={currentTime} />
      </p>
    </main>
  );
}
