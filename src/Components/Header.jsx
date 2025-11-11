import React from 'react';
import { Link } from 'react-router-dom';
import { faCartShopping, faHeart, faTruckFast } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useDispatch, useSelector } from 'react-redux';
import { searchProducts } from '../redux/productSlice';

function Header({ homeHeader }) {
    const wishlistData = useSelector(state => state.wishlistReducer)
    const cartData = useSelector(state => state.cartReducer)
    const cartCount = cartData?.length
    const count = wishlistData?.length
    const dispatch = useDispatch()
    return (
        <nav className="flex justify-between items-center px-10 py-4 text-xl bg-violet-800 text-white font-bold fixed w-full top-0 shadow-md z-50">
            
            <Link
                to="/"
                className="text-2xl flex items-center text-white space-x-2 !no-underline hover:text-white-300 transition duration-300"
            >
                <FontAwesomeIcon icon={faTruckFast} className="text-yellow-300" />
                <span>Daily Cart</span>
            </Link>

            <ul className="flex items-center space-x-6">
                { homeHeader && <li className='mx-5'>
                    <input onChange={(e)=>dispatch(searchProducts(e.target.value))} type="text"  className='p-2 rounded border' placeholder='Search Products'/>
                </li>}
                <li>
                    <Link
                        to="/wishlist"
                        className="flex items-center  text-white space-x-2 border-2 border-transparent hover:border-white rounded-lg px-4 py-2 transition duration-300 transform hover:scale-105 !no-underline"
                    >
                        <FontAwesomeIcon icon={faHeart} className="text-red-400" />
                        <span>Wishlist</span>
                        <span className="bg-black text-white text-sm rounded-full px-2 py-0.5">{count}</span>
                    </Link>
                </li>

                <li>
                    <Link
                        to="/cart"
                        className="flex items-center  text-white space-x-2 border-2 border-transparent hover:border-white rounded-lg px-4 py-2 transition duration-300 transform hover:scale-105 !no-underline"
                    >
                        <FontAwesomeIcon icon={faCartShopping} className="text-green-400" />
                        <span>Cart</span>
                        <span className="bg-black text-white text-sm rounded-full px-2 py-0.5">{cartCount}</span>
                    </Link>
                </li>
            </ul>
        </nav>
    );
}

export default Header;
