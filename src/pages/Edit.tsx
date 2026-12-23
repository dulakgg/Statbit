import { FaPencil, FaPlus, FaTrash } from "react-icons/fa6";
import { useEffect, useState } from "react";
import { Category, LinksProps } from "../utils/types";
import DataDropdown from "../components/ui/dataDropdown";
import GithubPreset from "../components/presets/github";

export default function Edit() {
    const [categoryDropdown, setCategoryDropdown] = useState(false);
    const [editCategoryDropdown, setEditCategoryDropdown] = useState<number | null>(null);
    const [categoryName, setCategoryName] = useState("")

    const [categories, setCategories] = useState<Category[]>([]);
    const [links, setLinks] = useState<LinksProps[]>([]);

    useEffect(() => {
        async function loadCategories() {
            const result = await chrome.storage.local.get("categories");
            setCategories(result.categories || []);
        }

        loadCategories();
    }, []);

    useEffect(() => {
        async function loadLinks() {
            const result = await chrome.storage.local.get("links");
            setLinks(result.links || []);
        }

        loadLinks();
    }, []);

    async function createCategory(name: string) {
        const newCategory = {
            id: Math.max(...categories.map((c) => c.id), 0) + 1,
            name,
        };
        const updatedCategories = [...categories, newCategory];
        setCategories(updatedCategories);
        setCategoryDropdown(false);
        setCategoryName("");
        await chrome.storage.local.set({ categories: updatedCategories });
    }

    async function editCategory(id: number, newName: string) {
        const updatedCategories = categories.map(category =>
            category.id === id
                ? { ...category, name: newName }
                : category
        );

        setCategories(updatedCategories);
        setEditCategoryDropdown(null);
        setCategoryName("");
        await chrome.storage.local.set({ categories: updatedCategories });
    }

    async function removeCategory(id: number) {
        const updatedCategories = categories.filter(category => category.id !== id);
        const updatedLinks = links.filter(link => link.category !== id);

        setCategories(updatedCategories);
        setLinks(updatedLinks);

        await chrome.storage.local.set({
            categories: updatedCategories,
            links: updatedLinks
        });
    }

    const [linkDropdown, setLinkDropdown] = useState(false);
    const [editLinkDropdown, setEditLinkDropdown] = useState<number | null>(null);
    const [linkName, setLinkName] = useState("")
    const [url, setUrl] = useState("")
    const [linkData, setLinkData] = useState("")
    const [selectedCategory, setSelectedCategory] = useState<number | "">("");
    const [image, setImage] = useState("");
    const [textAfterData, setTextAfterData] = useState("");
    
    async function requestHostPermission(endpoint: string) {
        try {
            const url = new URL(endpoint);

            if (!["http:", "https:"].includes(url.protocol)) {
                return false;
            }

            return await chrome.permissions.request({
                origins: [`${url.origin}/*`],
            });
        } catch {
            return false;
        }
    }

    async function createLink(category: number, name: string, link: string, data: string, image?: string, textAfterData?: string) {
        const granted = await requestHostPermission(link);

        if (!granted) return;
        const result = await chrome.storage.local.get("links");
        const existingLinks = (result.links as LinksProps[]) || [];
        const newLink = {
            id: Math.max(...existingLinks.map((l: LinksProps) => l.id), 0) + 1,
            category,
            name,
            link,
            data,
            ...(image?.trim() && { image: image.trim() }),
            ...(textAfterData?.trim() && { textAfterData: textAfterData.trim() }),
        };
        const updatedLinks = [...existingLinks, newLink];
        setLinks(updatedLinks);
        setSelectedCategory("");
        setLinkName("");
        setUrl("");
        setLinkData("");
        setImage("");
        setTextAfterData("");
        setLinkDropdown(false);
        await chrome.storage.local.set({ links: updatedLinks });
    }

    async function editLink(id: number, newName: string, category: number, link: string, data: string, image?: string, textAfterData?: string) {
        const granted = await requestHostPermission(link);

        if (!granted) return;

        const updatedLinks = links.map(item =>
            item.id === id
                ? {
                    ...item,
                    name: newName,
                    category,
                    link,
                    data,
                    ...(image?.trim() ? { image: image.trim() } : { image: undefined }),
                    ...(textAfterData?.trim()
                        ? { textAfterData: textAfterData.trim() }
                        : { textAfterData: undefined })
                }
                : item
        );

        setLinks(updatedLinks);
        setEditLinkDropdown(null);
        setSelectedCategory("");
        setLinkName("");
        setUrl("");
        setLinkData("");
        setImage("");
        setTextAfterData("");
        await chrome.storage.local.set({ links: updatedLinks });
    }

    async function removeLink(id: number) {
        const updatedLinks = links.filter(link => link.id !== id);

        setLinks(updatedLinks);

        await chrome.storage.local.set({ links: updatedLinks });
    }
    
    return (
        <div className="flex flex-col gap-8 p-6 text-text">
            <section>
                <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
                    <h2 className="text-xl font-semibold">Categories</h2>

                    <button
                        onClick={() => setCategoryDropdown(!categoryDropdown)}
                        className="cursor-pointer flex h-10 items-center gap-2 bg-primary px-4 text-sm font-semibold text-primary-text transition-colors hover:bg-primary-hover"
                    >
                        <FaPlus />
                        Add category
                    </button>
                </div>

                <div className={`flex flex-col gap-3 ${categoryDropdown ? "hidden" : "visible"}`}>
                    {categories.map((category) => (
                        <div key={category.id}>
                            <div className="flex justify-between border items-center p-2 pr-4 border-border rounded">
                                <h2 className="text-xl font-semibold text-text">
                                    {category.name}
                                </h2>
                                <div className="flex gap-4">
                                    <button 
                                        className="cursor-pointer"
                                        onClick={() => {
                                            if (editCategoryDropdown === category.id) {
                                                setEditCategoryDropdown(null);
                                            } else {
                                                setCategoryName(category.name);
                                                setEditCategoryDropdown(category.id);
                                            }
                                        }}
                                    >
                                        <FaPencil size={24} />
                                    </button>
                                    <button 
                                        className="cursor-pointer"
                                        onClick={() => removeCategory(category.id)}
                                    >
                                        <FaTrash size={24} />
                                    </button>
                                </div>
                            </div>

                            {editCategoryDropdown === category.id && (
                                <div className="flex gap-3 pt-3">
                                    <input
                                        type="text"
                                        value={categoryName}
                                        onChange={(e) => setCategoryName(e.target.value)}
                                        placeholder="Category name"
                                        className="h-11 min-w-0 flex-1 border border-input-border bg-input px-3 text-base text-text outline-none placeholder:text-input-placeholder focus:border-border-focus"
                                    />

                                    <button
                                        onClick={() => editCategory(category.id, categoryName.trim())}
                                        disabled={!categoryName.trim()}
                                        className="h-11 bg-primary cursor-pointer px-6 text-sm font-semibold text-primary-text transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        Save
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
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
                            className="h-11 bg-primary px-6 cursor-pointer text-sm font-semibold text-primary-text transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-40"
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
                        className="cursor-pointer flex h-10 items-center gap-2 bg-primary px-4 text-sm font-semibold text-primary-text transition-colors hover:bg-primary-hover"
                    >
                        <FaPlus />
                        Add link
                    </button>
                </div>

                <div className={`flex flex-col gap-3 ${linkDropdown ? "hidden" : "visible"}`}>
                    {links.map((link) => (
                        <div key={link.id}>
                            <div className="flex justify-between border items-center p-2 pr-4 border-border rounded">
                                <h2 className="text-xl font-semibold text-text">
                                    {link.name}
                                </h2>
                                <div className="flex gap-4">
                                    <button
                                        className="cursor-pointer"
                                        onClick={() => {
                                            if (editLinkDropdown === link.id) {
                                                setEditLinkDropdown(null);
                                                setSelectedCategory("");
                                                setLinkName("");
                                                setUrl("");
                                                setLinkData("");
                                                setImage("");
                                            } else {
                                                setLinkName(link.name);
                                                setSelectedCategory(link.category);
                                                setUrl(link.link);
                                                setLinkData(link.data);
                                                setImage(link.image ?? "");
                                                setTextAfterData(link.textAfterData ?? "");
                                                setEditLinkDropdown(link.id);

                                                setCategoryDropdown(false);
                                                setEditCategoryDropdown(null);
                                                setLinkDropdown(false);
                                            }
                                        }}
                                    >
                                        <FaPencil size={24} />
                                    </button>
                                    <button 
                                        className="cursor-pointer"
                                        onClick={() => removeLink(link.id)}
                                    >
                                        <FaTrash size={24} />
                                    </button>
                                </div>
                            </div>

                            {editLinkDropdown === link.id && (
                                <div className="flex flex-col gap-3 mt-5">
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
                                            value={url}
                                            onChange={(e) => setUrl(e.target.value)}
                                            placeholder="https://example.com/api"
                                            className="h-11 w-full border border-input-border bg-input px-3 text-base text-text outline-none placeholder:text-input-placeholder focus:border-border-focus"
                                        />
                                    </label>

                                    <label className="flex flex-col gap-2 text-sm font-medium text-muted">
                                        Data path
                                        <DataDropdown url={url} value={linkData} onChange={setLinkData} />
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

                                    <label className="flex flex-col gap-2 text-sm font-medium text-muted">
                                        Text after data
                                        <input
                                            type="text"
                                            value={textAfterData}
                                            onChange={(e) => setTextAfterData(e.target.value)}
                                            placeholder="stars"
                                            className="h-11 w-full border border-input-border bg-input px-3 text-base text-text outline-none placeholder:text-input-placeholder focus:border-border-focus"
                                        />
                                        <span className="text-xs font-normal text-subtle">
                                            Optional.
                                        </span>
                                    </label>

                                    <button
                                        className="cursor-pointer h-11 bg-primary px-8 text-sm font-semibold text-primary-text transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-40"
                                        onClick={() => {
                                            if (selectedCategory === "") return;

                                            editLink(
                                                link.id,
                                                linkName.trim(),
                                                selectedCategory,
                                                url.trim(),
                                                linkData.trim(),
                                                image,
                                                textAfterData
                                            );
                                        }}
                                        disabled={
                                            selectedCategory === "" ||
                                            !linkName.trim() ||
                                            !url.trim()
                                        }
                                    >
                                        Save
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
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
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                                placeholder="https://example.com/api"
                                className="h-11 w-full border border-input-border bg-input px-3 text-base text-text outline-none placeholder:text-input-placeholder focus:border-border-focus"
                            />
                        </label>

                        <label className="flex flex-col gap-2 text-sm font-medium text-muted">
                            Data path
                            <DataDropdown url={url} value={linkData} onChange={setLinkData} />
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

                        <label className="flex flex-col gap-2 text-sm font-medium text-muted">
                            Text after data
                            <input
                                type="text"
                                value={textAfterData}
                                onChange={(e) => setTextAfterData(e.target.value)}
                                placeholder="stars"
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
                                        !url.trim() ||
                                        !linkData.trim()
                                    ) return;

                                    createLink(
                                        selectedCategory,
                                        linkName.trim(),
                                        url.trim(),
                                        linkData.trim(),
                                        image.trim(),
                                        textAfterData
                                    );
                                }}
                                disabled={
                                    selectedCategory === "" ||
                                    !linkName.trim() ||
                                    !linkData ||
                                    !url.trim()
                                }
                                className="h-11 cursor-pointer bg-primary px-8 text-sm font-semibold text-primary-text transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-40 w-full"
                            >
                                Create link
                            </button>
                        </div>
                    </div>
                )}
            </section>
            <section>
                <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
                    <h2 className="text-xl font-semibold">Presets</h2>
                </div>
                <div className="flex gap-2">
                    <GithubPreset
                        createLink={createLink}
                        categories={categories}
                    />
                </div>
            </section>
        </div>
    );
}