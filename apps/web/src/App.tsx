import { useEffect, useState } from 'react';

type HelloResponse = {
  message: string;
  now: string;
};

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

export default function App() {
  const [data, setData] = useState<HelloResponse | null>(null);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    async function load() {
      try {
        const response = await fetch(`${apiBaseUrl}/api/hello`);
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        const json = (await response.json()) as HelloResponse;
        setData(json);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        setError(message);
      }
    }

    void load();
  }, []);

  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24, lineHeight: 1.6 }}>
      <h1>Azure DevOps + TypeScript Lab</h1>
      <p>This frontend is talking to the local API.</p>
      {error ? <p style={{ color: 'crimson' }}>Error: {error}</p> : null}
      {data ? (
        <section>
          <p>
            <strong>Message:</strong> {data.message}
          </p>
          <p>
            <strong>Server time:</strong> {data.now}
          </p>
        </section>
      ) : (
        <p>Loading API response...</p>
      )}
    </main>
  );
}
