import { useState } from "react";
import { FaGithub, FaXmark } from "react-icons/fa6";

interface GithubPresetProps {
    createLink: (
        category: number,
        name: string,
        link: string,
        data: string,
        image?: string,
        textAfterData?: string
    ) => Promise<void>;
    categories: { id: number; name: string }[];
}

const fields = [
    {
        name: "Stars",
        path: "stargazers_count",
        suffix: "stars",
        image: "https://raw.githubusercontent.com/primer/octicons/main/icons/star-24.svg",
        filter: true,
    },
    {
        name: "Forks",
        path: "forks_count",
        suffix: "forks",
        image: "https://raw.githubusercontent.com/primer/octicons/main/icons/repo-forked-24.svg",
        filter: true,
    },
    {
        name: "Watchers",
        path: "watchers_count",
        suffix: "watchers",
        image: "https://raw.githubusercontent.com/primer/octicons/main/icons/eye-24.svg",
        filter: true,
    },
    {
        name: "Issues",
        path: "open_issues_count",
        suffix: "issues",
        image: "https://raw.githubusercontent.com/primer/octicons/main/icons/issue-opened-24.svg",
        filter: true,
    }
];

export default function GithubPreset({
    createLink,
    categories,
}: GithubPresetProps) {
    const [open, setOpen] = useState(false);
    const [step, setStep] = useState(1);

    const [repoUrl, setRepoUrl] = useState("");
    const [apiUrl, setApiUrl] = useState("");
    const [selectedFields, setSelectedFields] = useState<string[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<number | "">("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    function getApiUrl(url: string) {
        try {
            const parsed = new URL(url);

            if (parsed.hostname !== "github.com") return null;

            const parts = parsed.pathname.split("/").filter(Boolean);

            if (parts.length < 2) return null;

            return `https://api.github.com/repos/${parts[0]}/${parts[1]}`;
        } catch {
            return null;
        }
    }

    async function continueToFields() {
        const endpoint = getApiUrl(repoUrl);

        if (!endpoint) {
            setError("Enter a valid GitHub repository URL.");
            return;
        }

        setLoading(true);
        setError("");

        try {
            const response = await fetch(endpoint);

            if (!response.ok) {
                throw new Error("Repository not found.");
            }

            await response.json();

            setApiUrl(endpoint);
            setStep(2);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Failed to fetch repository."
            );
        } finally {
            setLoading(false);
        }
    }

    function toggleField(path: string) {
        setSelectedFields(current =>
            current.includes(path)
                ? current.filter(field => field !== path)
                : [...current, path]
        );
    }

    async function addSelectedFields() {
        if (selectedCategory === "" || selectedFields.length === 0) return;

        setLoading(true);

        try {
            for (const field of fields) {
                if (!selectedFields.includes(field.path)) continue;

                await createLink(
                    selectedCategory,
                    field.name,
                    apiUrl,
                    field.path,
                    field.image,
                    field.suffix
                );
            }

            closeModal();
        } finally {
            setLoading(false);
        }
    }

    function closeModal() {
        setOpen(false);
        setStep(1);
        setRepoUrl("");
        setApiUrl("");
        setSelectedFields([]);
        setSelectedCategory("");
        setError("");
    }

    return (
        <>
            <button
                onClick={() => setOpen(true)}
                className="flex h-11 w-11 cursor-pointer items-center justify-center border border-border bg-surface text-xl transition-colors hover:bg-hover"
                title="GitHub preset"
            >
                <FaGithub />
            </button>

            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
                    <div className="w-full max-w-lg border border-border bg-surface p-5 text-text shadow-xl">
                        <div className="mb-5 flex items-center justify-between border-b border-border pb-3">
                            <div className="flex items-center gap-3">
                                <FaGithub size={24} />
                                <h2 className="text-xl font-semibold">
                                    GitHub preset
                                </h2>
                            </div>

                            <button onClick={closeModal} className="cursor-pointer">
                                <FaXmark size={20} />
                            </button>
                        </div>

                        {step === 1 ? (
                            <div className="flex flex-col gap-4">
                                <label className="flex flex-col gap-2 text-sm font-medium text-muted">
                                    Repository URL

                                    <input
                                        value={repoUrl}
                                        onChange={e => setRepoUrl(e.target.value)}
                                        placeholder="https://github.com/owner/repository"
                                        className="h-11 w-full border border-input-border bg-input px-3 text-base text-text outline-none focus:border-border-focus"
                                    />
                                </label>

                                {error && (
                                    <p className="text-sm text-red-400">{error}</p>
                                )}

                                <button
                                    onClick={continueToFields}
                                    disabled={loading || !repoUrl.trim()}
                                    className="h-11 w-full cursor-pointer bg-primary text-sm font-semibold text-primary-text hover:bg-primary-hover disabled:opacity-40"
                                >
                                    {loading ? "Fetching repository..." : "Continue"}
                                </button>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-4">
                                <p className="text-sm text-muted">
                                    Select the repository statistics you want to add.
                                </p>

                                <label className="flex flex-col gap-2 text-sm font-medium text-muted">
                                    Category

                                    <select
                                        value={selectedCategory}
                                        onChange={e =>
                                            setSelectedCategory(
                                                e.target.value === ""
                                                    ? ""
                                                    : Number(e.target.value)
                                            )
                                        }
                                        className="h-11 w-full border border-input-border bg-input px-3 text-base text-text outline-none"
                                    >
                                        <option value="" disabled>
                                            Select a category
                                        </option>

                                        {categories.map(category => (
                                            <option key={category.id} value={category.id}>
                                                {category.name}
                                            </option>
                                        ))}
                                    </select>
                                </label>

                                <div className="flex flex-col gap-2">
                                    <span className="text-sm font-medium text-muted">
                                        Available fields
                                    </span>

                                    <div className="max-h-64 overflow-y-auto border border-border">
                                        {fields.map(field => (
                                            <label
                                                key={field.path}
                                                className="flex cursor-pointer items-center justify-between border-b border-border p-3 last:border-0 hover:bg-hover"
                                            >
                                                <span className="text-sm">
                                                    {field.name}
                                                </span>

                                                <input
                                                    type="checkbox"
                                                    checked={selectedFields.includes(field.path)}
                                                    onChange={() => toggleField(field.path)}
                                                    className="h-4 w-4 accent-primary"
                                                />
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex items-center justify-between gap-3">
                                    <button
                                        onClick={() => {
                                            setStep(1);
                                            setSelectedFields([]);
                                        }}
                                        className="h-11 border border-border px-5 text-sm hover:bg-hover"
                                    >
                                        Back
                                    </button>

                                    <button
                                        onClick={addSelectedFields}
                                        disabled={
                                            loading ||
                                            selectedFields.length === 0 ||
                                            selectedCategory === ""
                                        }
                                        className="h-11 flex-1 bg-primary text-sm font-semibold cursor-pointer text-primary-text hover:bg-primary-hover disabled:opacity-40"
                                    >
                                        {loading ? "Adding..." : `Add ${selectedFields.length} fields`}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}