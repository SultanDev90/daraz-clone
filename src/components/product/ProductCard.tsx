/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '@/src/types';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/src/components/cart/CartProvider';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  return (
    <Card className="group relative overflow-hidden rounded-sm border-none shadow-sm transition-all hover:shadow-md">
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        {product.discount && (
          <Badge className="absolute left-2 top-2 rounded-sm bg-[#f85606] px-2 py-0.5 text-[10px] font-bold">
            -{product.discount}%
          </Badge>
        )}
      </div>
      <CardContent className="p-3">
        <h3 className="line-clamp-2 min-h-[40px] text-sm font-medium leading-tight group-hover:text-[#f85606]">
          {product.name}
        </h3>
        <div className="mt-2 flex flex-col">
          <span className="text-lg font-bold text-[#f85606]">
            Rs. {product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400 line-through">
                Rs. {product.originalPrice.toLocaleString()}
              </span>
              <span className="text-[10px] text-gray-500">-{product.discount}%</span>
            </div>
          )}
        </div>
        <div className="mt-2 flex items-center gap-1">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 ${
                  i < Math.floor(product.rating)
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'fill-gray-200 text-gray-200'
                }`}
              />
            ))}
          </div>
          <span className="text-[10px] text-gray-400">({product.reviewCount})</span>
        </div>
      </CardContent>
      <CardFooter className="p-3 pt-0">
        <Button 
          className="w-full rounded-sm bg-[#f85606] text-xs hover:bg-[#d44a05]"
          onClick={() => addToCart(product)}
        >
          <ShoppingCart className="mr-2 h-3 w-3" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
