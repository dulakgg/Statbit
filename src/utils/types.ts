export interface Category {
    id: number;
    name: string;
}

export interface LinksProps {
    id: number;
    category: number;
    image?: string;
    name: string;
    link: string;
    data: string;
}