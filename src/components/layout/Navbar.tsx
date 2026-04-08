/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Search, ShoppingCart, User, Menu, Heart, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { CATEGORIES } from '@/src/constants';
import { useCart } from '@/src/components/cart/CartProvider';
import AuthModal from '../auth/AuthModal';

export default function Navbar() {
  const { totalItems } = useCart();
  return (
    <header className="sticky top-0 z-50 w-full bg-[#f85606] text-white shadow-md">
      {/* Top Bar */}
      <div className="hidden border-b border-white/10 bg-black/5 py-1 text-xs md:block">
        <div className="container mx-auto flex justify-between px-4">
          <div className="flex gap-4">
            <a href="#" className="hover:underline">Become a Seller</a>
            <a href="#" className="hover:underline">Help & Support</a>
            <a href="#" className="hover:underline">Daraz Affiliate Program</a>
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:underline">Track My Order</a>
            <a href="#" className="hover:underline">Login</a>
            <a href="#" className="hover:underline">Signup</a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center gap-4 md:gap-8">
          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden text-white hover:bg-white/10">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col gap-4 py-4">
                <h2 className="text-lg font-bold">Categories</h2>
                {CATEGORIES.map((cat) => (
                  <a key={cat.id} href={`/category/${cat.slug}`} className="text-sm hover:text-[#f85606]">
                    {cat.name}
                  </a>
                ))}
              </nav>
            </SheetContent>
          </Sheet>

          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="text-2xl font-black tracking-tighter">
              DARAZ<span className="text-white/80">CLONE</span>
            </a>
          </div>

          {/* Search Bar */}
          <div className="relative flex-1">
            <div className="relative">
              <Input
                type="text"
                placeholder="Search in Daraz"
                className="h-10 w-full rounded-sm border-none bg-white pr-12 text-black focus-visible:ring-0"
              />
              <Button
                size="icon"
                className="absolute right-0 top-0 h-10 w-12 rounded-l-none rounded-r-sm bg-[#eff0f5] text-[#f85606] hover:bg-[#e2e3e8]"
              >
                <Search className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            <AuthModal />

            <Button variant="ghost" size="icon" className="relative text-white hover:bg-white/10">
              <Heart className="h-6 w-6" />
            </Button>

            <Button variant="ghost" size="icon" className="relative text-white hover:bg-white/10">
              <ShoppingCart className="h-6 w-6" />
              {totalItems > 0 && (
                <Badge className="absolute -right-1 -top-1 h-5 w-5 items-center justify-center rounded-full bg-white p-0 text-[10px] font-bold text-[#f85606] hover:bg-white">
                  {totalItems}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
