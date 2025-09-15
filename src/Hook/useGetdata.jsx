import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import React from "react";

export default function useGetdata( { page, limit } ) {
    const getDataFn = async () => {
        const res = await axios.get(
            `https://dummyjson.com/products?limit=${ limit }&skip=${ page * limit }`
        );
        return res.data;
    };

    const response = useQuery( {
        queryKey: ["product", page],
        queryFn: getDataFn,
        keepPreviousData: true,
    } );

    return response;
}

export function useSearchData() {
    return useMutation( {
        mutationKey: ["productsSearch"],
        mutationFn: async ( vaSearch ) => {
            const res = await axios.get(
                `https://dummyjson.com/products/search?q=${ vaSearch }`
            );
            return res;
        },
    } );
}

export function useOneProduct( id ) {
    return useQuery( {
        queryKey: ["productOne"],
        queryFn: async () => {
            const res = await axios.get( `https://dummyjson.com/products/${ id }` );
            return res.data;
        },
    } );
}

export function useLogin() {
    return useMutation( {
        mutationKey: ["user"],
        mutationFn: async ( loginData ) => {
            const res = await axios.post( "https://dummyjson.com/auth/login", loginData );
            return res.data;
        },
    } );
}
