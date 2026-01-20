import { apiClient } from "./apiClient";


const api_url = "http://localhost:8000/api/poc";

export const fetchOptions = async (query: string) => {
    // Simulate an API call
    const response = await fetch(`${api_url}/options?query=${query}`);
    const data = await response.json();
    console.log("Fetched options:", data);
    return data; // Assuming the API returns { options: [...] }
}

export const fetchPosts = async({page, limit, signal}: {page: number, limit: number, signal?: AbortSignal}): Promise<PayloadDataProps[]> => {
    try {

        const response = await fetch(`https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${limit}`, { signal });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching posts:", error);
        return [];
    }
}

export const fetchProducts = async () => {
    try {
        const response = await apiClient.get("/products");
        return response.data;
    } catch (error) {
        console.error("Error fetching products:", error);
        return [];
    }
}



export type PayloadDataProps = {
    userId: number,
    id: number,
    title: string,
    body: string
}