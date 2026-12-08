
import { useEffect, useState } from "react";

interface DataDropdownProps {
    classname?: string;
    url: string;
}

export default function DataDropdown({ classname, url }: DataDropdownProps) {
    const [paths, setPaths] = useState<string[]>([]);
    const [selected, setSelected] = useState("");
    const [search, setSearch] = useState("");
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    function getDataPaths(data: unknown, path = ""): string[] {
        if (data === null || typeof data !== "object") {
            return path ? [path] : [];
        }

        if (Array.isArray(data)) {
            if (data.length === 0) return path ? [path] : [];

            return [...new Set(
                data.flatMap(item => getDataPaths(item, `${path}/*`))
            )];
        }

        return Object.entries(data).flatMap(([key, value]) => {
            const newPath = path ? `${path}/${key}` : key;
            return getDataPaths(value, newPath);
        });
    }

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);

            try {
                const response = await fetch(url);

                if (!response.ok) {
                    throw new Error(`HTTP error: ${response.status}`);
                }

                const json: unknown = await response.json();
                setPaths(getDataPaths(json));
            } catch (error) {
                console.error("Failed to fetch API data:", error);
                setPaths([]);
            } finally {
                setLoading(false);
            }
        };

        if (url) fetchData();
    }, [url]);

    const filteredPaths = paths.filter(path =>
        path.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className={`relative ${classname}`}>
            <button
                type="button"
                onClick={() => setOpen(!open)}
                className="cursor-pointer flex h-11 w-full items-center justify-between border border-input-border bg-input px-3 text-base text-text hover:bg-surface-hover"
            >
                <span className={selected ? "" : "text-input-placeholder"}>
                    {selected || "Select a data path..."}
                </span>
            </button>

            {open && (
                <div className="absolute left-0 top-full z-50 mt-1 w-full border border-border bg-surface shadow-lg">
                    <div className="border-b border-border p-2">
                        <input
                            type="text"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search data paths..."
                            className="h-9 w-full border border-input-border bg-input px-3 text-sm text-text outline-none focus:border-primary"
                        />
                    </div>

                    <div className="max-h-60 overflow-y-auto p-1">
                        {loading ? (
                            <p className="p-3 text-sm text-muted">
                                Loading data...
                            </p>
                        ) : filteredPaths.length === 0 ? (
                            <p className="p-3 text-sm text-muted">
                                No data paths found.
                            </p>
                        ) : (
                            filteredPaths.map(path => (
                                <button
                                    key={path}
                                    type="button"
                                    onClick={() => {
                                        setSelected(path);
                                        setOpen(false);
                                        setSearch("");
                                    }}
                                    className={`cursor-pointer flex w-full items-center justify-between px-3 py-2 text-left text-sm hover:bg-surface-hover ${
                                        selected === path
                                            ? "bg-surface-active text-primary"
                                            : "text-text"
                                    }`}
                                >
                                    <span>{path}</span>
                                    {selected === path && (
                                        <span>✓</span>
                                    )}
                                </button>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
