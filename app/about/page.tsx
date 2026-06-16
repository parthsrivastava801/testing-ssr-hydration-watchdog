// CLEAN: No hydration bugs — purely static content.

export default function AboutPage() {
  return (
    <main style={{ padding: "2rem" }}>
      <h1>About</h1>
      <p>
        This is a test application built with Next.js 14 App Router. It is
        designed to demonstrate common SSR hydration mismatch patterns.
      </p>
      <h2>Routes</h2>
      <ul>
        <li>
          <strong>/</strong> — Home (localStorage bug)
        </li>
        <li>
          <strong>/dashboard</strong> — Dashboard (window.innerWidth bug)
        </li>
        <li>
          <strong>/blog</strong> — Blog (Date timestamp bug)
        </li>
        <li>
          <strong>/profile</strong> — Profile (suppressHydrationWarning bug)
        </li>
        <li>
          <strong>/about</strong> — About (clean, no bugs)
        </li>
      </ul>
    </main>
  );
}
