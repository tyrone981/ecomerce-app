'use client'

import React, { useState } from 'react'
import { Products as pds } from '@/app/utils/products'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { ShoppingCart, Heart, ArrowLeft, Minus, Plus, Star } from 'lucide-react'

const COLORS = ['#1a1a1a', '#e5e5e5', '#9ca3af', '#166534', '#1d4ed8']

export default function ProductDetail({ params }: { params: Promise<{ productId: string }> }) {
  const router = useRouter()
  const { productId } = React.use(params)
  const product = pds.find((p) => p.productId === productId)
  const related = pds.filter((p) => p.category === product?.category && p.productId !== productId).slice(0, 4)

  const [selectedImg, setSelectedImg] = useState(0)
  const [selectedColor, setSelectedColor] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [inCart, setInCart] = useState(false)
  const [isFavorite, setIsFavorite] = useState(false)
  const [activeTab, setActiveTab] = useState<'description' | 'info' | 'reviews'>('description')

  const images = [
    product?.imageUrl,
    `https://picsum.photos/seed/${productId}a/512/512`,
    `https://picsum.photos/seed/${productId}b/512/512`,
    `https://picsum.photos/seed/${productId}c/512/512`,
  ]

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <p className="text-gray-500 text-lg">Product not found.</p>
        <button onClick={() => router.back()} className="flex items-center gap-2 text-blue-600 hover:underline">
          <ArrowLeft size={16} /> Go back
        </button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <div className="px-8 py-3 text-xs text-gray-400 border-b flex items-center gap-1">
        <button onClick={() => router.back()} className="hover:text-gray-600">Home</button>
        <span>/</span>
        <button onClick={() => router.back()} className="hover:text-gray-600">Shop</button>
        <span>/</span>
        <span className="hover:text-gray-600 cursor-pointer">{product.category}</span>
        <span>/</span>
        <span className="text-gray-700 font-medium">Product Details</span>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="flex flex-col gap-4">
          <div className="relative rounded-xl overflow-hidden border border-gray-100 shadow-sm bg-gray-50">
            <Image
              src={images[selectedImg] ?? product.imageUrl}
              alt={product.name}
              width={512}
              height={512}
              className="w-full h-[360px] object-cover"
            />
            <button
              onClick={() => setSelectedImg((prev) => (prev - 1 + images.length) % images.length)}
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-white shadow rounded-full p-2 hover:bg-gray-100"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              onClick={() => setSelectedImg((prev) => (prev + 1) % images.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-white shadow rounded-full p-2 hover:bg-gray-100 rotate-180"
            >
              <ArrowLeft size={16} />
            </button>
          </div>

          <div className="flex gap-3">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImg(i)}
                className={`rounded-lg overflow-hidden border-2 transition-all ${
                  selectedImg === i ? 'border-green-600' : 'border-transparent'
                }`}
              >
                <Image
                  src={img ?? product.imageUrl}
                  alt={`thumb-${i}`}
                  width={80}
                  height={80}
                  className="w-16 h-16 object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <p className="text-xs text-gray-400 uppercase tracking-widest">{product.category}</p>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold">{product.name}</h1>
            <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">In Stock</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex">
              {[1,2,3,4,5].map((s) => (
                <Star
                  key={s}
                  size={14}
                  className={s <= Math.round(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}
                />
              ))}
            </div>
            <span className="text-xs text-gray-400">{product.rating} (245 Reviews)</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold text-gray-900">{product.currency} {product.price}</span>
            <span className="text-gray-400 line-through">{product.currency} {(product.price + 239).toFixed(2)}</span>
          </div>

          <p className="text-gray-500 text-sm leading-relaxed">{product.description}</p>

          <div>
            <p className="text-sm font-medium mb-2">Color: <span className="text-gray-400 font-normal">Choose</span></p>
            <div className="flex gap-2">
              {COLORS.map((color, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedColor(i)}
                  style={{ backgroundColor: color }}
                  className={`w-7 h-7 rounded-full border-2 transition-all ${
                    selectedColor === i ? 'border-green-600 scale-110' : 'border-transparent'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 mt-2">
            <div className="flex items-center border rounded-lg overflow-hidden">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3 py-2 hover:bg-gray-100 transition-colors"
              >
                <Minus size={14} />
              </button>
              <span className="px-4 py-2 text-sm font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-3 py-2 hover:bg-gray-100 transition-colors"
              >
                <Plus size={14} />
              </button>
            </div>

            <button
              onClick={() => setInCart(!inCart)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm transition-all ${
                inCart ? 'bg-gray-800 text-white hover:bg-gray-900' : 'bg-green-600 text-white hover:bg-green-700'
              }`}
            >
              <ShoppingCart size={15} />
              {inCart ? 'In Cart' : 'Add To Cart'}
            </button>

            <button
              onClick={() => setInCart(true)}
              className="px-5 py-2.5 rounded-lg font-semibold text-sm bg-yellow-400 hover:bg-yellow-500 text-white transition-all"
            >
              Buy Now
            </button>

            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className="p-2.5 border rounded-lg hover:bg-red-50 transition-colors"
            >
              <Heart size={16} className={isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400'} />
            </button>
          </div>

          <div className="text-xs text-gray-400 flex flex-col gap-1 mt-2 border-t pt-4">
            <p><span className="text-gray-600 font-medium">SKU:</span> {product.productId}</p>
            <p><span className="text-gray-600 font-medium">Tags:</span> {product.brand}, {product.category}</p>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 pb-10">
        <div className="flex gap-8 border-b mb-6">
          {(['description', 'info', 'reviews'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-sm font-medium capitalize transition-colors ${
                activeTab === tab
                  ? 'border-b-2 border-green-600 text-green-600'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {tab === 'info' ? 'Additional Information' : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {activeTab === 'description' && (
          <p className="text-gray-500 text-sm leading-relaxed">{product.description}</p>
        )}

        {activeTab === 'info' && (
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-yellow-400 text-white">
                <th className="text-left px-4 py-2 font-medium">Feature</th>
                <th className="text-left px-4 py-2 font-medium">Description</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Brand', product.brand],
                ['Category', product.category],
                ['Rating', `${product.rating} / 5.0`],
                ['Price', `${product.currency} ${product.price}`],
                ['SKU', product.productId],
              ].map(([feat, desc], i) => (
                <tr key={feat} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-4 py-2 text-gray-600 font-medium">{feat}</td>
                  <td className="px-4 py-2 text-gray-500">{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeTab === 'reviews' && (
          <div className="text-gray-400 text-sm">No reviews yet. Be the first to review this product!</div>
        )}
      </div>

      <div className="bg-gray-50 py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">Explore Related Products</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {related.map((r) => (
              <button
                key={r.productId}
                onClick={() => router.push(`/products/${r.productId}`)}
                className="text-left bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative">
                  <Image src={r.imageUrl} alt={r.name} width={300} height={300} className="w-full h-40 object-cover" />
                  <span className="absolute top-2 left-2 bg-green-600 text-white text-xs px-2 py-0.5 rounded-full">10% off</span>
                </div>
                <div className="p-3">
                  <p className="text-xs text-gray-400">{r.category}</p>
                  <p className="text-sm font-medium truncate">{r.name}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star size={11} className="fill-yellow-400 text-yellow-400" />
                    <span className="text-xs text-gray-400">{r.rating}</span>
                  </div>
                  <div className="flex gap-2 mt-1">
                    <span className="text-sm font-bold">{r.currency} {r.price}</span>
                    <span className="text-xs text-gray-400 line-through">{r.currency} {(r.price + 239).toFixed(2)}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <footer className="bg-gray-900 text-gray-400 px-8 py-10">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          <div>
            <p className="text-white font-bold text-lg mb-3">Shop</p>
            <p className="text-xs leading-relaxed">Your one-stop shop for all tech products.</p>
          </div>
          <div>
            <p className="text-white font-semibold mb-3">Company</p>
            <ul className="space-y-1 text-xs"><li>About Us</li><li>Careers</li><li>Blog</li></ul>
          </div>
          <div>
            <p className="text-white font-semibold mb-3">Customer Services</p>
            <ul className="space-y-1 text-xs"><li>My Account</li><li>Orders</li><li>Returns</li></ul>
          </div>
          <div>
            <p className="text-white font-semibold mb-3">Contact Info</p>
            <ul className="space-y-1 text-xs"><li>+237 671043512</li><li>yvanleonissoa@gmail.com</li></ul>
          </div>
        </div>
      </footer>
    </div>
  )
}