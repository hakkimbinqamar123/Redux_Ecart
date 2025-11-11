import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchAllProducts } from '../redux/productSlice'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBackward, faForward } from '@fortawesome/free-solid-svg-icons'

function Home() {

  const dispatch = useDispatch()
  const { allProducts, loading, error } = useSelector(state => state.productReducer)

  const productsPerPage = 8
  const totalPages = Math.ceil(allProducts.length / productsPerPage)
  const [currentPage, setCurrentPage] = useState(1)

  const currentPageProductLastIndex = currentPage * productsPerPage
  const currentPageFirstIndex = currentPageProductLastIndex - productsPerPage
  const visibleProduct = allProducts?.slice(currentPageFirstIndex, currentPageProductLastIndex)

  const navigatePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1)
  }

  const navigateNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1)
  }

  useEffect(() => {
    dispatch(fetchAllProducts())
  }, [dispatch])

  return (
    <>
      <Header homeHeader={true} />
      <div className="pt-36 px-4 sm:px-8 lg:px-16 min-h-screen bg-gray-50">
        {loading ? (
          <div className="flex justify-center items-center h-[60vh]">
            <div className="text-xl font-semibold text-gray-600 animate-pulse">Loading Products...</div>
          </div>
        ) : (
          <>
            {allProducts?.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {visibleProduct.map((product) => (
                  <div
                    key={product?.id}
                    className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between overflow-hidden"
                  >
                    <div className="overflow-hidden">
                      <img
                        className="h-64 w-full object-cover hover:scale-105 transition-transform duration-500"
                        src={product?.thumbnail}
                        alt={product?.title}
                      />
                    </div>
                    <div className="p-4 flex flex-col items-center text-center">
                      <h3 className="text-lg font-semibold text-gray-800 truncate">{product.title}</h3>
                      <p className="text-gray-500 text-sm mt-1">${product.price}</p>
                      <Link
                        to={`/${product?.id}/view`}
                        className="!no-underline mt-3 bg-violet-700 hover:bg-violet-800 transition-colors text-white px-4 py-2 rounded-lg text-sm font-medium"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex justify-center items-center h-[60vh]">
                <p className="text-gray-500 text-lg font-semibold">No Products Found</p>
              </div>
            )}
          </>
        )}

        {allProducts?.length > 0 && (
          <div className="flex justify-center items-center mt-16 space-x-6 text-lg font-semibold text-gray-700">
            <button
              onClick={navigatePrevPage}
              disabled={currentPage === 1}
              className={`px-4 py-2 rounded-full border transition-colors ${
                currentPage === 1
                  ? 'border-gray-300 text-gray-400 cursor-not-allowed'
                  : 'border-violet-600 text-violet-700 hover:bg-violet-700 hover:text-white'
              }`}
            >
              <FontAwesomeIcon icon={faBackward} />
            </button>

            <span className="text-gray-700">{currentPage} of {totalPages}</span>

            <button
              onClick={navigateNextPage}
              disabled={currentPage === totalPages}
              className={`px-4 py-2 rounded-full border transition-colors ${
                currentPage === totalPages
                  ? 'border-gray-300 text-gray-400 cursor-not-allowed'
                  : 'border-violet-600 text-violet-700 hover:bg-violet-700 hover:text-white'
              }`}
            >
              <FontAwesomeIcon icon={faForward} />
            </button>
          </div>
        )}
      </div>
    </>
  )
}

export default Home
