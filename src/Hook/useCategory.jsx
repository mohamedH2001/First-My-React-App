import { useMutation, useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'

function useCategory() {

    const CategoryFn = async () => {
        const res = await axios.get( "https://dummyjson.com/products/categories" )
        return res
    }


    const response = useQuery( {
        queryKey: ["category"],
        queryFn: CategoryFn,
    } )


    return response;


}

export default useCategory



export function useGetDataClick() {


    return useMutation( {
        mutationKey: ["category"],
        mutationFn: async ( url ) => {
            const res = await axios.get( url );
            return res.data;
        },
    } );
}

