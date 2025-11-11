import { faCartShopping, faHeartCircleXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import Header from '../Components/Header'
import { useDispatch, useSelector } from 'react-redux'
import { removeWishListItem } from '../redux/WishlistSlice'
import { addToCart } from '../redux/cartSlice'

function Wishlist() {
  const wishlistData = useSelector(state => state.wishlistReducer)
  const dispatch = useDispatch()
  const cartData = useSelector(state => state.cartReducer)

  const handleAddToCart = (product) => {
    dispatch(addToCart(product))
    dispatch(removeWishListItem(product?.id))
    const existingProduct = cartData?.find(item => itemm?.id == product?.id)
    if (existingProduct) {
      alert("Product Updated Successfully")
    }
  }

  return (
    <>
      <Header />
      <div className='pt-36 mx-5'>

        {
          wishlistData?.length > 0 ?
            <div className='grid grid-cols-4 gap-4'>
              {
                wishlistData?.map((product) => (
                  <div className='rounded p-2 shadow'>
                    <img className='h-[250px]' src={product?.thumbnail} alt='' />
                    <div className='text-center'>
                      <h3>{product?.title}</h3>
                      <div className='flex justify-between text-2xl my-2'>
                        <button onClick={() => dispatch(removeWishListItem(product?.id))} className=''><FontAwesomeIcon icon={faHeartCircleXmark} className='text-red-500' /></button>
                        <button onClick={() => handleAddToCart(product)} className=''><FontAwesomeIcon icon={faCartShopping} className='text-green-500' /></button>
                      </div>
                    </div>
                  </div>
                ))
              }
            </div>
            :
            <p>Your Wishlist is Empty!!!</p>
        }

      </div>
    </>
  )
}

export default Wishlist
