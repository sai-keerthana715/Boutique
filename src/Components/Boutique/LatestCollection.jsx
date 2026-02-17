import React, { useContext, useState } from 'react'
import { ShopContext } from './ShopContext'

const LatestCollection = () => {

    const  { products } = useContext(ShopContext);

    console.log(products);
  return (
    <div>
      
    </div>
  )
}

export default LatestCollection
