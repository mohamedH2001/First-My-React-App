import React from 'react'
import useCategory, { useGetDataClick } from '../../Hook/useCategory'
import { BeatLoader } from 'react-spinners';
import { Link } from 'react-router-dom';
import MainMap from '../map/mainMap';

function Category() {

    const { data } = useCategory();

    const mutation = useGetDataClick();

    const handleClieck = ( url ) => {
        mutation.mutate( url )
    }



    return (
        <>
            <div>
                <section className='container mx-auto'>
                    <div className='flex flex-wrap gap-3'>
                        {
                            data?.data.map( ( el, indx ) => (
                                <div onClick={ () => handleClieck( el.url ) } key={ indx } className='bg-orange-300 p-2 rounded text-white cursor-pointer hover:bg-orange-500 hover:scale-110'>
                                    <h1>{ el.name }</h1>
                                </div>
                            ) )
                        }
                    </div>
                    <hr className='my-8' />
                    <div className='flex flex-wrap gap-4 justify-evenly my-16'>
                        { mutation.isLoading && <BeatLoader /> }
                        { mutation.isPending && <BeatLoader /> }
                        {
                            mutation.isSuccess && <MainMap ar={ mutation?.data.products } />
                        }
                    </div>
                </section>
            </div>
        </>
    )
}

export default Category


