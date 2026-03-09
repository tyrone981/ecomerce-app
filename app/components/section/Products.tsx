'use client'
import Link from 'next/link'
import React, { useState } from 'react'
import { Products as pds } from '@/app/utils/products'
import Image from 'next/image'
import { ShoppingBasket, Star, Heart } from 'lucide-react'

function Products() {
  const [selectedCategory, setCategory] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [cart, setCart] = useState<string[]>([])
  const [favorites, setFavorites] = useState<string[]>([])
  const productsPerPage = 6

  const categories = [...new Set(pds.map((p) => p.category))]

  const filteredProducts = selectedCategory
    ? pds.filter((p) => p.category === selectedCategory)
    : pds

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage)
  const startIndex = (currentPage - 1) * productsPerPage
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + productsPerPage)

  const handleCategoryClick = (cat: string | null) => {
    setCategory(cat)
    setCurrentPage(1)
  }

  const toggleCart = (e: React.MouseEvent, productId: string) => {
    e.preventDefault()
    setCart((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    )
  }

  const toggleFavorite = (e: React.MouseEvent, productId: string) => {
    e.preventDefault()
    setFavorites((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex justify-end items-center gap-6 px-6 py-3 border-b bg-white sticky top-0 z-10">
        <button className="relative flex items-center gap-2 text-gray-600 hover:text-red-500 transition-colors">
          <Heart size={22} className={favorites.length > 0 ? 'fill-red-500 text-red-500' : ''} />
          <span className="text-sm font-medium">Favorites</span>
          {favorites.length > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {favorites.length}
            </span>
          )}
        </button>

        <button className="relative flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors">
          <ShoppingBasket size={22} className={cart.length > 0 ? 'text-blue-600' : ''} />
          <span className="text-sm font-medium">Cart</span>
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-3 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {cart.length}
            </span>
          )}
        </button>
      </div>

      <div className="flex flex-1">
        <aside className="w-48 border-r p-4 overflow-y-auto shrink-0">
          <p className="text-xs text-gray-400 uppercase tracking-widest mb-3">Categories</p>
          <ul className="space-y-1">
            <li
              onClick={() => handleCategoryClick(null)}
              className={`flex items-center gap-2 p-2 rounded cursor-pointer hover:bg-gray-100 ${
                selectedCategory === null ? 'bg-blue-100 font-bold' : ''
              }`}
            >
              <div className={`w-4 h-4 rounded-sm border border-gray-400 shrink-0 ${
                selectedCategory === null ? 'bg-blue-600' : 'bg-white'
              }`} />
              <span className="text-sm">All</span>
            </li>
            {categories.map((cat) => (
              <li
                key={cat}
                onClick={() => handleCategoryClick(cat)}
                className={`flex items-center gap-2 p-2 rounded cursor-pointer hover:bg-gray-100 ${
                  selectedCategory === cat ? 'bg-blue-100 font-bold' : ''
                }`}
              >
                <div className={`w-4 h-4 rounded-sm border border-gray-400 shrink-0 ${
                  selectedCategory === cat ? 'bg-blue-600' : 'bg-white'
                }`} />
                <span className="text-sm">{cat}</span>
              </li>
            ))}
          </ul>
        </aside>

        <main className="flex-1 p-6">
          <div className="text-gray-500 text-sm mb-4">
            <span className="font-semibold text-gray-700">{selectedCategory ?? 'All'}</span>
            {' '}— {filteredProducts.length} products
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedProducts.map((p) => (
              <li
                key={p.productId}
                className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
              >
                <Link href={`/products/${p.productId}`} className="block">
                  <Image
                    src={p.imageUrl}
                    alt={p.name}
                    width={512}
                    height={512}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-lg">{p.currency} {p.price}</span>
                      <span className="text-gray-400 line-through text-sm">
                        {p.currency} {(p.price + 239).toFixed(2)}
                      </span>
                    </div>
                    <p className="text-sm mb-3">{p.name}</p>
                    <div className="flex justify-between items-center">
                      <button
                        onClick={(e) => toggleFavorite(e, p.productId)}
                        className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-gray-100 hover:bg-red-50 transition-colors"
                      >
                        <Star
                          size={12}
                          className={favorites.includes(p.productId) ? 'fill-red-500 text-red-500' : 'text-gray-400'}
                        />
                        <span className={favorites.includes(p.productId) ? 'text-red-500' : 'text-gray-400'}>
                          {p.rating}
                        </span>
                      </button>
                      <p className="text-gray-400 text-xs">{p.category}</p>
                      <button
                        onClick={(e) => toggleCart(e, p.productId)}
                        className={`p-2 rounded-full transition-colors ${
                          cart.includes(p.productId)
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-500 hover:bg-blue-600 hover:text-white'
                        }`}
                        title={cart.includes(p.productId) ? 'Remove from cart' : 'Add to cart'}
                      >
                        <ShoppingBasket size={14} />
                      </button>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          {totalPages > 1 && (
            <div className="flex justify-center mt-8 gap-2 flex-wrap">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-1 border rounded hover:bg-blue-100 text-sm transition-colors ${
                    currentPage === page ? 'bg-blue-600 text-white border-blue-600' : 'bg-white'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default Products