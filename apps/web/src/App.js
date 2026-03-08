import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';
export default function App() {
    const [data, setData] = useState(null);
    const [error, setError] = useState('');
    useEffect(() => {
        async function load() {
            try {
                const response = await fetch(`${apiBaseUrl}/api/hello`);
                if (!response.ok) {
                    throw new Error(`Request failed with status ${response.status}`);
                }
                const json = (await response.json());
                setData(json);
            }
            catch (err) {
                const message = err instanceof Error ? err.message : 'Unknown error';
                setError(message);
            }
        }
        void load();
    }, []);
    return (_jsxs("main", { style: { fontFamily: 'sans-serif', padding: 24, lineHeight: 1.6 }, children: [_jsx("h1", { children: "Azure DevOps + TypeScript Lab" }), _jsx("p", { children: "This frontend is talking to the local API." }), error ? _jsxs("p", { style: { color: 'crimson' }, children: ["Error: ", error] }) : null, data ? (_jsxs("section", { children: [_jsxs("p", { children: [_jsx("strong", { children: "Message:" }), " ", data.message] }), _jsxs("p", { children: [_jsx("strong", { children: "Server time:" }), " ", data.now] })] })) : (_jsx("p", { children: "Loading API response..." }))] }));
}
