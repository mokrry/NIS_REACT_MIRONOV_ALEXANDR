export type User = {
    id: number;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    image?: string;
};

export type AuthState = {
    token: string | null;
    user: User | null;
};