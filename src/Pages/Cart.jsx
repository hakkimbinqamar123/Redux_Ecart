import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrash } from '@fortawesome/free-solid-svg-icons'
import { useDispatch, useSelector } from 'react-redux'
import { decrementQuantity, emptyCart, incrementQuantity, removeCartItem } from '../redux/cartSlice'
import { Link, useNavigate } from 'react-router-dom'

function Cart() {
  const cartData = useSelector(state => state.cartReducer)
  console.log(cartData)
  const dispatch = useDispatch()
  const [cartTotalAmount, setCartTotalAmount] = useState(0)
  const navigate = useNavigate()

  const handleDecrementQuantity =(product)=>{
    if (product?.quantity > 1) {
      dispatch(decrementQuantity(product?.id))
    } else {
      dispatch(removeCartItem(product?.id))
    }
  }

  const handleCheckOut =()=>{
    dispatch(emptyCart())
    alert("Order has been placed successfully")
    navigate("/")
  }

  useEffect(() => {
    if (cartData?.length > 0) {
      setCartTotalAmount(Math.ceil(cartData?.map(item => item?.totalPrice).reduce((prev, curr) => prev + curr)))
    }
  }, [cartData])

  return (
    <>
      <Header />
      <div className='pt-32 mx-5'>
        <h1 className='text-5xl font-bold my-5'>Cart Summary</h1>
        {
          cartData?.length > 0 ?
            <div className='grid grid-cols-3 gap-4'>
              <div className='col-span-2 rounded shadow p-5'>
                <table className='w-full table-auto'>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Name </th>
                      <th>Image</th>
                      <th>Quantity</th>
                      <th>Price</th>
                      <th>...</th>
                    </tr>
                  </thead>

                  <tbody>
                    {
                      cartData?.map((product, index) => (
                        <tr>
                          <td>{index + 1}</td>
                          <td>{product?.title}</td>
                          <td><img width={"70px"} height={"70px"} src={product.thumbnail} alt /></td>
                          <td>
                            <div className='flex'>
                              <button onClick={()=>handleDecrementQuantity(product)} className='font-bold'>-</button>
                              <input type="text" value={product?.quantity} className='border p-3 rounded w-10 mx-3' readOnly />
                              <button onClick={()=>dispatch(incrementQuantity(product?.id))} className='font-bold'>+</button>
                            </div>
                          </td>
                          <td>$ {product?.totalPrice}</td>
                          <td><button onClick={()=>dispatch(removeCartItem(product?.id))}><FontAwesomeIcon icon={faTrash} className='text-red-500' /></button></td>
                        </tr>
                      ))
                    }
                  </tbody>


                </table>
                <hr />
                <div className='float-right mt-4'>
                  <button onClick={()=>dispatch(emptyCart())} className='text-white text-xl p-2 rounded mx-2 bg-red-500'>Empty Cart</button>
                  <Link to="/" className='!no-underline text-white text-xl p-2 rounded mx-2 bg-blue-500'>Shop More</Link>
                </div>
              </div>

              <div className='col-span-1 rounded shadow p-5'>
                <h2 className='font-bold text-2xl mb-4'>Total Amount : <span className='text-red-500'>$ {cartTotalAmount}</span></h2>
                <hr className='mt-10' />
                <button onClick={handleCheckOut} className='rounded bg-green-600 p-2 text-white w-full mt-4 text-xl'>CHECKOUT</button>
              </div>
            </div>
            :
            <p>Cart is Empty!!!</p>
        }
      </div>
    </>
  )
}

export default Cart
