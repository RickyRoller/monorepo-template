import { createFileRoute } from "@tanstack/react-router";

const AboutPage = () => (
  <section className="page">
    <h1>About</h1>
    <p>
      This page is routed via file-based TanStack Router at{" "}
      <code>src/routes/about.tsx</code>.
    </p>
  </section>
);

export const Route = createFileRoute("/about")({
  component: AboutPage,
});
