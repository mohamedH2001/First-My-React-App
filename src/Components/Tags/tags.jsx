import React, { useState } from "react";
import TagsData, { useTagForOneData } from "../../Hook/TagsData";
import { BounceLoader, MoonLoader } from "react-spinners";
import { Card } from "flowbite-react";

export default function Tags() {
    const { data } = TagsData();

    const mutate = useTagForOneData();

    const Information = ( name ) => {
        console.log( name );
        mutate.mutate( name, {
            onSuccess: ( res ) => {
                console.log( res );
            },
        } );
    };

    const [ac, setAc] = useState( "" )



    return (
        <div className="container mx-auto">
            <section className="flex flex-wrap gap-3 pb-8">
                { data?.map( ( name, indx ) => (
                    <h1
                        key={ indx }
                        onClick={ () => { Information( name ); setAc( name ) } }
                        className={ `bg-orange-200 px-3 rounded hover:bg-orange-400 cursor-pointer hover:scale-125 ${ name == ac ? "active-me" : "" }` }
                    >
                        { name }
                    </h1>
                ) ) }
            </section>
            <hr />
            <section className="py-8 flex flex-wrap gap-8">
                { mutate.isPending ? (
                    <MoonLoader color="#08e9fb" className="mx-auto" />
                ) : (
                    ""
                ) }
                { mutate.isSuccess && (
                    <>
                        { mutate?.data?.recipes.map( ( ele ) => (
                            <Card
                                key={ ele.id }
                                className="max-w-sm"
                                renderImage={ () => <img width={ 500 } height={ 500 } src={ ele.image } alt="image 1" /> }
                            >
                                <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                                    { ele.name }
                                </h5>
                                <p className="font-normal text-gray-700 dark:text-gray-400">
                                    Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.
                                </p>
                            </Card>
                        ) ) }
                    </>
                ) }
            </section>
        </div>
    );
}





// "use client";

// import { Card } from "flowbite-react";
// import Image from "next/image";

// export function Component() {
//   return (
//     <Card
//       className="max-w-sm"
//       renderImage={() => <Image width={500} height={500} src="/images/blog/image-1.jpg" alt="image 1" />}
//     >
//       <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
//         Noteworthy technology acquisitions 2021
//       </h5>
//       <p className="font-normal text-gray-700 dark:text-gray-400">
//         Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.
//       </p>
//     </Card>
//   );
// }
