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

    async function createLink(category: number, name: string, link: string, data: string) {
        const result = await chrome.storage.local.get("links");
        const links = result.links || [];

        const newCategory = {
            id: Math.max(...links.map((category: { id: number }) => category.id), 0) + 1,
            category: category,
            name: name,
            link: link,
            data: data
        };

        links.push(newCategory);

        await chrome.storage.local.set({ links });
    }

    return (
        <>
            <div>
                <button onClick={() => setCategoryDropdown(!categoryDropdown)}>
                    <FaPlus /> Add a category
                </button>
                {categoryDropdown && (
                    <>
                        <input type="text" value={categoryName} onChange={(e) => setCategoryName(e.target.value)} />
                        <button onClick={() => createCategory(categoryName)}>submit</button>
                    </>
                )}
            </div>
            <div>
                <button onClick={() => setLinkDropdown(!linkDropdown)}>
                    <FaPlus /> Add a link
                </button>
                {linkDropdown && (
                    <>
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(Number(e.target.value))}
                        >
                            <option value="" disabled>Select a category</option>

                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>

                        <input
                            type="text"
                            value={linkName}
                            onChange={(e) => setLinkName(e.target.value)}
                            placeholder="Link name"
                        />

                        <input
                            type="text"
                            value={link}
                            onChange={(e) => setLink(e.target.value)}
                            placeholder="URL"
                        />

                        <input
                            type="text"
                            value={linkData}
                            onChange={(e) => setLinkData(e.target.value)}
                            placeholder="Data"
                        />

                        <button
                            onClick={() => {
                                if (selectedCategory === "") return;
                                createLink(selectedCategory, linkName, link, linkData);
                            }}
                        >
                            Submit
                        </button>
                    </>
                )}
            </div>
        </>
    );
}