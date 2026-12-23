export interface Category {
    id: number;
    name: string;
}

export type LinksProps = {
    id: number;
    category: number;
    image?: string;
    name: string;
    link: string;
    data: string;
    textAfterData?: string;
};