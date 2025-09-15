import { useMutation, useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'

export default function TagsData() {
    return useQuery( {
        queryKey: ["tags"],
        queryFn: async () => {
            const res = await axios.get( 'https://dummyjson.com/recipes/tags' )
            return res.data
        }
    } )


}

export function useTagForOneData() {
    return useMutation( {
        mutationKey: ["tags"],
        mutationFn: async ( To ) => {
            const res = await axios.get( `https://dummyjson.com/recipes/tag/${ To }` )
            return res.data
        },
        retry: 3,
        retryDelay: ( attempt ) => Math.min( 1000 * 2 ** attempt, 10000 )
    } )
}