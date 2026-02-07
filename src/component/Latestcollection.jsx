import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '/src/context/ShopContext.jsx';
import Title from './Title';
import Productitem from './Productitem';

const Latestcollection = () => {
  const { products } = useContext(ShopContext);
  const [latestproducts, setlatestproducts] = useState([]);

  useEffect(() => {
    if (products?.length > 0) {
      setlatestproducts(products.slice(0, 10));
    }
  }, [products]);

  return (
    <div className='my-10'>
      <div className='text-center py-8 text-3xl'>
        <Title text1={'LATEST'} text2={'COLLECTION'} />
        <p className='w-3/4 m-auto sm:text-sm text-base text-gray-600'>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ex, ut. Distinctio dolor et corrupti deleniti.
        </p>
      </div>

      {/* rendering products */}
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
        {
          latestproducts.map((item, index) => (
            <Productitem
              key={index}
              id={item._id}
              image={item.image}
              name={item.name}
              price={item.price}
            />
          ))
        }
      </div>
    </div>
  );
};

export default Latestcollection;
