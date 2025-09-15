import React from 'react'
import CartData from '../../Hook/CartData'
import MainMap from '../map/mainMap';

export default function Cart() {

    const { data, isLoading } = CartData();

    console.log( data?.carts[0].products )

    return (
        <div className='container mx-auto'>


            <div className="relative overflow-x-auto">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">
                                Product name
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Product name
                            </th>
                            <th scope="col" className="px-6 py-3">
                                quantity
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Category
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Price
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Del
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            data?.carts[4].products.map( ( pro ) => (
                                <tr key={ pro.id } className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                                    <th scope="col" className="px-6 py-3">
                                        <img src={ pro.thumbnail } className='w-[80px] rounded-full' alt="" />
                                    </th>
                                    <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                        { pro.title }
                                    </th>
                                    <td className="px-6 py-4">
                                        {/* //!!!!!!!!!!!!! */ }
                                        { pro.quantity }
                                    </td>
                                    <td className="px-3 py-4">
                                        { pro.price } EGP
                                    </td>
                                    <td className="px-1 py-4">
                                        { pro.total } EGP
                                    </td>
                                    <td className="px-1 py-4 cursor-pointer text-center hover:scale-200">
                                        🚫
                                    </td>
                                </tr>
                            ) )
                        }
                    </tbody>
                </table>
            </div>


        </div>
    )
}


