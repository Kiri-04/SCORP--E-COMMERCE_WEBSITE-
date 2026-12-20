import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'
import Productitem from '../components/ProductItem'

const LatestCollection = () => {

    const { products } = useContext(ShopContext)

    const [latestProducts, setLatestProducts] = useState([])

    useEffect(() => {
        setLatestProducts(products.slice(0, 10))
    }, [products])

    return (
        <div className='my-10'>

            <div className='text-center py-8 text-3xl'>
                <Title text1={'LATEST'} text2={'COLLECTION'} />

                <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
                    Discover our latest premium linen shirts, formal wear,
                    office collections, and luxury fashion essentials.
                </p>
            </div>

            {/* Products Grid */}

            <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 gap-y-8'>

                {latestProducts.map((item) => (
    <Productitem
        key={item._id}
        id={item._id}
        image={item.image}
        name={item.name}
        price={item.price}
    />
))}
            </div>

        </div>
    )
}

export default LatestCollection