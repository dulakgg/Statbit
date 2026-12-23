import { useEffect, useState } from "react";
import { Category, LinksProps } from "../utils/types";

export default function Home() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [links, setLinks] = useState<LinksProps[]>([]);
    const [results, setResults] = useState<Record<number, unknown>>({});
    const [loading, setLoading] = useState(true);
    const [viewedTutorial, setViewedTutorial] = useState(false);

    async function closeTutorial() {
        await chrome.storage.local.set({ viewedTutorial: true });
        setViewedTutorial(true);
    }

    useEffect(() => {
        async function loadData() {
            const result = await chrome.storage.local.get([
                "categories",
                "links",
                "viewedTutorial"
            ]);

            setCategories(result.categories || []);
            setLinks(result.links || []);
            setViewedTutorial(result.viewedTutorial || false);
            setLoading(false);
        }

        loadData();
    }, []);

    useEffect(() => {
        async function fetchData() {
            const responses = await Promise.all(
                links.map(async (link) => {
                    try {
                        const response = await fetch(link.link);

                        if (!response.ok) {
                            throw new Error(`HTTP ${response.status}`);
                        }

                        const json: unknown = await response.json();

                        const value = link.data
                            .split("/")
                            .filter(Boolean)
                            .reduce<unknown>((obj, key) => {
                                if (key === "*") {
                                    return Array.isArray(obj) ? obj[0] : undefined;
                                }

                                if (
                                    typeof obj === "object" &&
                                    obj !== null &&
                                    key in obj
                                ) {
                                    return (obj as Record<string, unknown>)[key];
                                }

                                return undefined;
                            }, json);

                        return [link.id, value === undefined ? "No value at path" : value] as const;
                    } catch (error) {
                        console.error(`Failed to fetch ${link.name}:`, error);
                        return [link.id, "Error loading data"] as const;
                    }
                })
            );

            setResults(Object.fromEntries(responses));
        }

        if (links.length > 0) {
            fetchData();
        } else {
            setResults({});
        }
    }, [links]);

    const groupedLinks = links.reduce((groups, link) => {
        if (!groups[link.category]) {
            groups[link.category] = [];
        }

        groups[link.category].push(link);

        return groups;
    }, {} as Record<number, LinksProps[]>);

    if (loading) {
        return <p>Loading...</p>;
    }

    if (links.length === 0) {
        return (
            <div className="flex h-full min-h-64 flex-col items-center justify-center gap-2 px-6 text-center">
                <p className="text-lg font-semibold text-text">No links added yet</p>
                <p className="text-sm text-muted">
                    Go to Edit to create a category and add your first link.
                </p>
            </div>
        );
    }

    return (
        <>
            {categories.map((category) => {
                const categoryLinks = groupedLinks[category.id] || [];

                if (categoryLinks.length === 0) return null;

                return (
                    <section key={category.id} className="mb-8">
                        <div className="flex items-center justify-between border-b-2 border-border px-3 py-3">
                            <h2 className="text-xl font-semibold text-text">
                                {category.name}
                            </h2>

                            <span className="text-sm tabular-nums text-muted">
                                {categoryLinks.length} links
                            </span>
                        </div>

                        <div className="flex flex-col">
                            {categoryLinks.map((link, index) => (
                                <div
                                    key={link.id}
                                    onClick={() => window.open(link.link, "_blank")}
                                    style={{ animationDelay: `${index * 40}ms` }}
                                    className="cursor-pointer group grid min-h-17 grid-cols-[48px_minmax(140px,220px)_minmax(0,1fr)] items-center gap-4 border-b border-border/70 px-4 py-3 animate-[fadeSlideIn_0.25s_ease-out_both] transition-colors duration-150 hover:bg-surface-hover"
                                >
                                    <div className="flex h-10 w-10 items-center justify-center overflow-hidden bg-background">
                                        {link.image ? (
                                            <img src={link.image} alt="link image" className="h-[80%] w-[80%] object-cover" />
                                        ) : (
                                            <span className="text-lg font-semibold text-muted">
                                                {link.name.charAt(0).toUpperCase()}
                                            </span>
                                        )}
                                    </div>

                                    <span className="min-w-0 wrap-break-word text-base font-semibold text-text group-hover:text-primary">
                                        {link.name}
                                    </span>

                                    <div className="min-w-0 max-h-20 overflow-y-auto flex gap-1 overflow-x-hidden pr-2 text-sm leading-relaxed text-muted scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent">
                                        {(() => {
                                            const result = results[link.id];

                                            if (result === undefined) return "Loading...";
                                            if (typeof result === "object" && result !== null) {
                                                return JSON.stringify(result);
                                            }

                                            return String(result);
                                        })()}
                                        <p>{link.textAfterData}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                );
            })}
            {!viewedTutorial && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
                    <div className="max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto border border-border bg-surface p-5 text-text shadow-xl">
                        <div className="mb-5 border-b border-border pb-3">
                            <h2 className="text-xl font-semibold">
                                Welcome to Statbit!
                            </h2>
                            <p className="mt-1 text-sm text-muted">
                                Your personal API stats dashboard.
                            </p>
                        </div>

                        <div className="flex flex-col gap-5">
                            <div>
                                <h3 className="mb-1 font-semibold">1. Create categories</h3>
                                <p className="text-sm text-muted">
                                    Organize your stats into categories to keep everything tidy.
                                </p>
                            </div>

                            <div>
                                <h3 className="mb-1 font-semibold">2. Add API links</h3>
                                <p className="text-sm text-muted">
                                    Add an API endpoint, give it a name and select the data path you want to display easily.
                                </p>
                            </div>

                            <div>
                                <h3 className="mb-1 font-semibold">3. Track your stats</h3>
                                <p className="text-sm text-muted">
                                    Statbit automatically fetches your endpoints and displays the selected values in your dashboard.
                                </p>
                            </div>

                            <div>
                                <h3 className="mb-1 font-semibold">4. Use presets</h3>
                                <p className="text-sm text-muted">
                                    Use available presets to quickly add popular statistics without configuring everything manually.
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={closeTutorial}
                            className="mt-6 h-11 w-full cursor-pointer bg-primary text-sm font-semibold text-primary-text transition-colors hover:bg-primary-hover"
                        >
                            Get started
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}