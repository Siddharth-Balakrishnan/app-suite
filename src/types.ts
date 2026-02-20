export interface AppData {
    id: string;
    name: string;
    description: string;
    url: string;
    tags: string[];
    private: boolean;
    pin?: string;
}
