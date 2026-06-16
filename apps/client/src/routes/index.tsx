import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

interface PingResponse {
  ok: boolean;
}

const fetchPing = async (): Promise<PingResponse> => {
  const response = await fetch("/api/v1/example/get");

  if (!response.ok) {
    throw new Error("Failed to fetch API health");
  }

  return response.json() as Promise<PingResponse>;
};

const HomePage = () => {
  const pingQuery = useQuery({
    queryFn: fetchPing,
    queryKey: ["example", "ping"],
  });

  return (
    <section className="page">
      <h1>Template Client</h1>
      <p>React + TanStack Router (file-based) + TanStack Query</p>
      <div className="card">
        <h2>API status</h2>
        {pingQuery.isPending ? <p>Checking server...</p> : null}
        {pingQuery.isError ? (
          <p className="error">
            Server unreachable. Start it with <code>bun run dev:server</code>.
          </p>
        ) : null}
        {pingQuery.isSuccess ? (
          <p className="success">
            Server responded: ok = {String(pingQuery.data.ok)}
          </p>
        ) : null}
      </div>
    </section>
  );
};

export const Route = createFileRoute("/")({
  component: HomePage,
});
