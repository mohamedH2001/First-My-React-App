import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import React from "react";

export default function CartData() {
    return useQuery( {
        queryKey: ["carts"],
        queryFn: async () => {
            const res = await axios.get( `https://dummyjson.com/carts` );
            return res.data;
        },
    } );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAddCartData() {
    return useMutation( {
        mutationKey: ["carts"],
        mutationFn: async ( idProduct ) => {
            const addRes = await axios.post( "https://dummyjson.com/carts/add", {
                userId: localStorage.getItem( "id" ),
                products: [
                    {
                        id: idProduct,
                        quantity: 1,
                    }
                ],
            } );
            return addRes.data
        },
    } );
}
