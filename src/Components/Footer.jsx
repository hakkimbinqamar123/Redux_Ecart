import { faTruckFast } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-purple-800 mt-16 text-white py-10 px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-bold text-lg flex items-center gap-2">
            <FontAwesomeIcon icon={faTruckFast} className="text-white" /> Daily Cart
          </h3>
          <p className="text-sm mt-2 leading-5">
            Designed and built with all the love in the world by the Luminar team
            with the help of our contributors. <br />
            Code licensed Luminar, docs CC BY 3.0. <br />
            Currently v5.3.2.
          </p>
        </div>

        <div>
          <h3 className="font-bold mb-2">Links</h3>
          <ul className="space-y-1 text-sm">
            <li>
              <Link
                to="/"
                className="text-white !no-underline hover:underline"
              >
                Home Page
              </Link>
            </li>
            <li>
              <a
                href="#"
                className="text-white !no-underline hover:underline"
              >
                Wishlist Page
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-white !no-underline hover:underline"
              >
                Cart Page
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-2">Guides</h3>
          <ul className="space-y-1 text-sm">
            <li>
              <a href="#" className="text-white !no-underline hover:underline">
                React
              </a>
            </li>
            <li>
              <a href="#" className="text-white !no-underline hover:underline">
                React Bootstrap
              </a>
            </li>
            <li>
              <a href="#" className="text-white !no-underline hover:underline">
                React Router
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-2">Contact Us</h3>
          <div className="flex items-center border-b border-white pb-2 mb-3">
            <input
              type="email"
              placeholder="Enter your email here"
              className="bg-transparent outline-none text-sm placeholder-white w-full text-white"
            />
            <button className="ml-2 text-white">➡️</button>
          </div>
          <div className="flex gap-4 text-lg">
            <a href="#" className="!no-underline text-white hover:text-gray-300">🐦</a>
            <a href="#" className="!no-underline text-white hover:text-gray-300">📷</a>
            <a href="#" className="!no-underline text-white hover:text-gray-300">💼</a>
            <a href="#" className="!no-underline text-white hover:text-gray-300">💻</a>
            <a href="#" className="!no-underline text-white hover:text-gray-300">📞</a>
          </div>
        </div>
      </div>

      <div className="text-center text-sm mt-8">
        Copyright © May 2025 Batch, Daily Cart. Built with React Redux.
      </div>
    </footer>
  );
}
