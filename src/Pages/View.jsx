import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Header from "../Components/Header";
import { useDispatch, useSelector } from "react-redux";
import { addToWishList } from "../redux/WishlistSlice";
import { addToCart } from "../redux/cartSlice";

export default function View() {

  const { id } = useParams()
  const [product, setProduct] = useState({})
  const dispatch = useDispatch()

  const wishlistData = useSelector(state => state.wishlistReducer)
  // console.log(wishlistData)

  const handleAddWishlist = ()=>{
    const existingProduct = wishlistData?.find(item=>item.id == product.id)
    if (existingProduct) {
      alert("Product already in Wishlist... Add Another!!!")
    } else {
      dispatch(addToWishList(product))
    }
  }

  useEffect(() => {
    const allProducts = JSON.parse(sessionStorage.getItem("allProducts"))
    setProduct(allProducts.find((item) => item.id == id))
  }, [])

  return (
    <>
      <Header />
      <div className="min-h-screen bg-white mt-26">

        <div className="container mx-auto py-10 px-6 md:flex md:gap-10 items-start">
          <div className="flex flex-col items-center justify-center flex-1">
            <img
              src={product?.thumbnail}
              alt="Essence Mascara"
              className="w-60 md:w-72"
            />
            <div className="flex gap-4 mt-6">
              <button onClick={handleAddWishlist} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold">
                ADD TO WISHLIST
              </button>
              <button onClick={()=>dispatch(addToCart(product))} className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded font-semibold">
                ADD TO CART
              </button>
            </div>
          </div>
          <div className="flex-1 mt-8 md:mt-0">
            <h2 className="text-2xl font-bold mb-2">Essence Mascara Lash Princess</h2>
            <p className="text-red-600 font-semibold mb-4 text-lg">$ 9.99</p>

            <div className="text-sm space-y-1 mb-4">
              <p><span className="font-semibold">Brand :</span> Essence</p>
              <p><span className="font-semibold">Category :</span> {product?.category}</p>
              <p><span className="font-semibold">Description :</span> {product?.description}</p>
            </div>

            <h3 className="font-bold text-lg mb-2">Client Reviews</h3>
            {
              product?.reviews?.length > 0 &&
              product?.reviews?.map((item, index) => (
                <div className="space-y-2">
                  <div className="border p-3 rounded-md">
                    <p className="font-semibold">{item?.reviewerName} : <span className="font-normal">{item?.comment}</span></p>
                    <p>Rating : {item?.rating}</p>
                  </div>
                </div>
              ))
            }
          </div>
        </div>
      </div>
    </>
  );
}


