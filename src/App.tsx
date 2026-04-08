/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/layout/Navbar';
import Hero from './components/home/Hero';
import ProductCard from './components/product/ProductCard';
import { ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';
import { Product, Category } from './types';
import { apiService } from './services/apiService';
import { Skeleton } from '@/components/ui/skeleton';

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsData, categoriesData] = await Promise.all([
          apiService.getProducts(),
          apiService.getCategories(),
        ]);
        setProducts(productsData);
        setCategories(categoriesData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-[#eff0f5]">
      <Navbar />
      
      <main className="container mx-auto px-4 py-6">
        {/* Hero Section */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
          <div className="hidden rounded-sm bg-white p-4 shadow-sm lg:block">
            <h2 className="mb-4 text-sm font-bold uppercase text-gray-500">Categories</h2>
            <nav className="flex flex-col gap-2">
              {loading ? (
                [...Array(8)].map((_, i) => <Skeleton key={i} className="h-6 w-full" />)
              ) : (
                categories.map((cat) => (
                  <a
                    key={cat.id}
                    href={`/category/${cat.slug}`}
                    className="flex items-center justify-between text-sm text-gray-700 hover:text-[#f85606]"
                  >
                    {cat.name}
                    <ChevronRight className="h-4 w-4 opacity-50" />
                  </a>
                ))
              )}
            </nav>
          </div>
          <div className="lg:col-span-3">
            <Hero />
          </div>
        </div>

        {/* Flash Sale Section */}
        <section className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h2 className="text-xl font-bold text-gray-800">Flash Sale</h2>
              <div className="flex items-center gap-2 text-sm text-[#f85606]">
                <span>Ending in</span>
                <div className="flex gap-1">
                  <span className="rounded-sm bg-[#f85606] px-1.5 py-0.5 font-bold text-white">04</span>
                  <span>:</span>
                  <span className="rounded-sm bg-[#f85606] px-1.5 py-0.5 font-bold text-white">12</span>
                  <span>:</span>
                  <span className="rounded-sm bg-[#f85606] px-1.5 py-0.5 font-bold text-white">59</span>
                </div>
              </div>
            </div>
            <Button variant="outline" className="border-[#f85606] text-[#f85606] hover:bg-[#f85606] hover:text-white">
              SHOP ALL PRODUCTS
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {loading ? (
              [...Array(6)].map((_, i) => <Skeleton key={i} className="aspect-square w-full" />)
            ) : (
              products.filter(p => p.isFlashSale).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            )}
          </div>
        </section>

        {/* Just For You Section */}
        <section className="mt-12">
          <h2 className="mb-6 text-xl font-bold text-gray-800">Just For You</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {loading ? (
              [...Array(12)].map((_, i) => <Skeleton key={i} className="aspect-square w-full" />)
            ) : (
              products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            )}
            {!loading && products.map((product) => (
              <ProductCard key={`${product.id}-2`} product={product} />
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Button variant="outline" className="w-full max-w-xs border-[#f85606] text-[#f85606] hover:bg-[#f85606] hover:text-white">
              LOAD MORE
            </Button>
          </div>
        </section>
      </main>


      {/* Footer */}
      <footer className="mt-20 bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
            <div>
              <h3 className="mb-4 font-bold text-[#f85606]">Customer Care</h3>
              <ul className="flex flex-col gap-2 text-sm text-gray-600">
                <li><a href="#" className="hover:underline">Help Center</a></li>
                <li><a href="#" className="hover:underline">How to Buy</a></li>
                <li><a href="#" className="hover:underline">Returns & Refunds</a></li>
                <li><a href="#" className="hover:underline">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 font-bold text-[#f85606]">Daraz</h3>
              <ul className="flex flex-col gap-2 text-sm text-gray-600">
                <li><a href="#" className="hover:underline">About Daraz</a></li>
                <li><a href="#" className="hover:underline">Careers</a></li>
                <li><a href="#" className="hover:underline">Daraz Blog</a></li>
                <li><a href="#" className="hover:underline">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 font-bold text-[#f85606]">Payment Methods</h3>
              <div className="flex flex-wrap gap-2">
                <div className="h-8 w-12 rounded bg-gray-100"></div>
                <div className="h-8 w-12 rounded bg-gray-100"></div>
                <div className="h-8 w-12 rounded bg-gray-100"></div>
                <div className="h-8 w-12 rounded bg-gray-100"></div>
              </div>
            </div>
            <div>
              <h3 className="mb-4 font-bold text-[#f85606]">Download Our App</h3>
              <div className="flex gap-4">
                <div className="h-10 w-28 rounded bg-black"></div>
                <div className="h-10 w-28 rounded bg-black"></div>
              </div>
            </div>
          </div>
          <div className="mt-12 border-t pt-8 text-center text-sm text-gray-500">
            © Daraz Clone 2026. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

