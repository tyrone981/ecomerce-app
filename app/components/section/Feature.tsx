import React from 'react'
import {products} from '@/app/utils/features'
import Image from 'next/image'




function Feature() {
  return (
   <div className='px-[67px] mt-[45px]'>
   
   <div className='flex justify-between'>
    <h1 className='text-2xl font-bold'>Featured Products</h1>
    <button className='bg-blue-500 text-black px-3 rounded-md'>View All Products</button>

       </div>
        <ul className='grid md:grid-cols-3 gap-10 mt-[30px]'>

        {products.map((value,key)=>(
            <li key={value.name} className='bg-gray-200 rounded-[10px] w-full'>
                <Image className='w-full h-full object-cover' src={value.image}  width={400} height={300} alt={value.name}/>
                <div className='mx-20px p-3px'>
                <h2 className='text-xl font-bold'>{value.name}</h2>
                <p className='text-blue-500 font-bold mt-[10px]'>${value.price}</p>
                </div>
            </li>
        ))}
        </ul>
      
    
    </div>
  )
}

export default Feature
