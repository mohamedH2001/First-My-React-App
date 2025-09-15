import React from 'react'
import usePost from '../../Hook/PostData'

export default function Post() {


    const { data } = usePost();

    console.log( data )

    return (
        <div className='container mx-auto'>
            {
                data?.posts.map( ( post ) => (
                    <section key={ post.id } className='w-[600px] rounded-xl bg-slate-300 mb-5 mx-auto p-4'>
                        <h1 className='text-2xl'>{ post.title }</h1>
                        <p className='leading-9'>{ post.body }</p>
                        <div className='flex justify-between'>
                            <h6 className='cursor-pointer bg-slate-700 px-2 py-1 rounded-xl text-white'>{ post.reactions.likes } 👍</h6>
                            <h6 className='cursor-pointer bg-slate-700 px-2 py-1 rounded-xl text-white'>{ post.reactions.dislikes } 👎</h6>
                            <h6 className='cursor-pointer bg-slate-700 px-2 py-1 rounded-xl text-white'>{ post.views } 👀</h6>
                        </div>
                    </section>
                ) )
            }
        </div>
    )
}
