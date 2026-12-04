import { FaPlus } from "react-icons/fa6";
import { useEffect, useState } from "react";

export default function Edit() {
    const [categoryDropdown, setCategoryDropdown] = useState(false);
    const [categoryName, setCategoryName] = useState("")

    const [categories, setCategories] = useState<{ id: number; name: string }[]>([]);

    useEffect(() => {
        async function loadCategories() {
            const result = await chrome.storage.local.get("categories");
            setCategories(result.categories || []);
        }

        loadCategories();
    }, []);

    async function createCategory(name: string) {

        const newCategory = {
            id: Math.max(...categories.map((category: { id: number }) => category.id), 0) + 1,
            name: name
        };

        categories.push(newCategory);

        await chrome.storage.local.set({ categories });
    }

    const [linkDropdown, setLinkDropdown] = useState(false);
    const [linkName, setLinkName] = useState("")
    const [link, setLink] = useState("")
    const [linkData, setLinkData] = useState("")
    const [selectedCategory, setSelectedCategory] = useState<number | "">("");
    const [image, setImage] = useState("");

    async function createLink(category: number, name: string, link: string, data: string, image?: string) {
        const result = await chrome.storage.local.get("links");
        const links = result.links || [];

        const newCategory = {
            id: Math.max(...links.map((category: { id: number }) => category.id), 0) + 1,
            category: category,
            name: name,
            link: link,
            data: data,
            ...(image.trim() && { image: image.trim() })
        };

        links.push(newCategory);

        await chrome.storage.local.set({ links });
    }

    return (
        <div className="flex flex-col gap-8 p-6 text-text">
            <section>
                <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
                    <h2 className="text-xl font-semibold">Categories</h2>

                    <button
                        onClick={() => setCategoryDropdown(!categoryDropdown)}
                        className="flex h-10 items-center gap-2 bg-primary px-4 text-sm font-semibold text-primary-text transition-colors hover:bg-primary-hover"
                    >
                        <FaPlus />
                        Add category
                    </button>
                </div>

                {categoryDropdown && (
                    <div className="flex gap-3">
                        <input
                            type="text"
                            value={categoryName}
                            onChange={(e) => setCategoryName(e.target.value)}
                            placeholder="Category name"
                            className="h-11 min-w-0 flex-1 border border-input-border bg-input px-3 text-base text-text outline-none placeholder:text-input-placeholder focus:border-border-focus"
                        />

                        <button
                            onClick={() => createCategory(categoryName)}
                            disabled={!categoryName.trim()}
                            className="h-11 bg-primary px-6 text-sm font-semibold text-primary-text transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Create
                        </button>
                    </div>
                )}
            </section>

            <section>
                <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
                    <h2 className="text-xl font-semibold">Links</h2>

                    <button
                        onClick={() => setLinkDropdown(!linkDropdown)}
                        className="flex h-10 items-center gap-2 bg-primary px-4 text-sm font-semibold text-primary-text transition-colors hover:bg-primary-hover"
                    >
                        <FaPlus />
                        Add link
                    </button>
                </div>

                {linkDropdown && (
                    <div className="flex flex-col gap-4">
                        <div className="grid grid-cols-2 gap-4">
                            <label className="flex flex-col gap-2 text-sm font-medium text-muted">
                                Category
                                <select
                                    value={selectedCategory}
                                    onChange={(e) =>
                                        setSelectedCategory(
                                            e.target.value === "" ? "" : Number(e.target.value)
                                        )
                                    }
                                    className="h-11 w-full border border-input-border bg-input px-3 text-base text-text outline-none focus:border-border-focus"
                                >
                                    <option value="" disabled>
                                        Select a category
                                    </option>

                                    {categories.map((category) => (
                                        <option key={category.id} value={category.id}>
                                            {category.name}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <label className="flex flex-col gap-2 text-sm font-medium text-muted">
                                Link name
                                <input
                                    type="text"
                                    value={linkName}
                                    onChange={(e) => setLinkName(e.target.value)}
                                    placeholder="e.g. GitHub"
                                    className="h-11 w-full border border-input-border bg-input px-3 text-base text-text outline-none placeholder:text-input-placeholder focus:border-border-focus"
                                />
                            </label>
                        </div>

                        <label className="flex flex-col gap-2 text-sm font-medium text-muted">
                            URL
                            <input
                                type="text"
                                value={link}
                                onChange={(e) => setLink(e.target.value)}
                                placeholder="https://example.com/api"
                                className="h-11 w-full border border-input-border bg-input px-3 text-base text-text outline-none placeholder:text-input-placeholder focus:border-border-focus"
                            />
                        </label>

                        <label className="flex flex-col gap-2 text-sm font-medium text-muted">
                            Data path
                            <input
                                type="text"
                                value={linkData}
                                onChange={(e) => setLinkData(e.target.value)}
                                placeholder="e.g. creator/name"
                                className="h-11 w-full border border-input-border bg-input px-3 text-base text-text outline-none placeholder:text-input-placeholder focus:border-border-focus"
                            />
                            <span className="text-xs font-normal text-subtle">
                                Use / to access nested properties in the response.
                            </span>
                        </label>

                        <label className="flex flex-col gap-2 text-sm font-medium text-muted">
                            Image URL
                            <input
                                type="text"
                                value={image}
                                onChange={(e) => setImage(e.target.value)}
                                placeholder="https://example.com/image.png"
                                className="h-11 w-full border border-input-border bg-input px-3 text-base text-text outline-none placeholder:text-input-placeholder focus:border-border-focus"
                            />
                            <span className="text-xs font-normal text-subtle">
                                Optional.
                            </span>
                        </label>

                        <div className="flex justify-end border-t border-border pt-4">
                            <button
                                onClick={() => {
                                    if (
                                        selectedCategory === "" ||
                                        !linkName.trim() ||
                                        !link.trim() ||
                                        !linkData.trim()
                                    ) return;

                                    createLink(
                                        selectedCategory,
                                        linkName.trim(),
                                        link.trim(),
                                        linkData.trim(),
                                        image.trim()
                                    );
                                }}
                                disabled={
                                    selectedCategory === "" ||
                                    !linkName.trim() ||
                                    !link.trim() ||
                                    !linkData.trim()
                                }
                                className="h-11 bg-primary px-8 text-sm font-semibold text-primary-text transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Create link
                            </button>
                        </div>
                    </div>
                )}
            </section>
        </div>
    );
}