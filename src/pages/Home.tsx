import { useEffect, useState } from "react";

interface LinksProps {
    category: string;
    name: string;
    link: string;
    data: string;
}

export default function Home() {
    const links: LinksProps[] = [
        {
            category: "cp name",
            name: "stars",
            link: "https://api.globalstatsviewer.com/v3/levels/146",
            data: "creator/name"
        },
        {
            category: "hi",
            name: "gold",
            link: "https://api.globalstatsviewer.com/v3/levels/146",
            data: "level_name"
        }
    ];

    const [results, setResults] = useState<Record<string, unknown>>({});

    useEffect(() => {
        async function fetchData() {
            const responses = await Promise.all(
                links.map(async (link) => {
                    const response = await fetch(link.link);
                    const json = await response.json();

                    const value = link.data
                        .split("/")
                        .reduce((obj: any, key) => obj?.[key], json);

                    return [link.category, value] as const;
                })
            );

            setResults(Object.fromEntries(responses));
        }

        fetchData();
    }, []);

    return (
        <>
            {links.map((link) => (
                <div key={link.category}>
                    <h2>{link.category}</h2>
                    <p>{link.name}</p>
                    <p>{String(results[link.category] ?? "Loading...")}</p>
                </div>
            ))}
        </>
    );
}