import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { RootState } from "../store";

const baseUrl =
    import.meta.env.VITE_API_BASE_URL ||
    (import.meta.env.DEV
        ? "http://localhost:5000/api"
        : "https://assignment-3-mu-seven.vercel.app/api");

const baseQueary = fetchBaseQuery({
    baseUrl,
    credentials: 'include',
    
    prepareHeaders(headers, {getState}) {
        const token = (getState() as RootState).auth.token;
    if(token) {
        headers.set('authorization', `Bearer ${token}`)
    }
    return headers;
    },
})
;


export const baseApi= createApi({
    reducerPath: 'baseApi',
    baseQuery: baseQueary,
    tagTypes: ["Facilites"],
    endpoints: () => ({}),
});