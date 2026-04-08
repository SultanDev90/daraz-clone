/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';

const SLIDES = [
  {
    id: 1,
    image: 'https://picsum.photos/seed/daraz1/1200/400',
    title: 'Mega Summer Sale',
    subtitle: 'Up to 70% Off on Electronics',
  },
  {
    id: 2,
    image: 'https://picsum.photos/seed/daraz2/1200/400',
    title: 'New Fashion Arrivals',
    subtitle: 'Shop the latest trends today',
  },
  {
    id: 3,
    image: 'https://picsum.photos/seed/daraz3/1200/400',
    title: 'Home Essentials',
    subtitle: 'Upgrade your living space',
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[200px] w-full overflow-hidden rounded-sm md:h-[350px]">
      {SLIDES.map((slide, index) => (
        <motion.div
          key={slide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: index === current ? 1 : 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="h-full w-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent p-8 md:p-16">
            <div className="flex h-full flex-col justify-center text-white">
              <h1 className="text-2xl font-bold md:text-5xl">{slide.title}</h1>
              <p className="mt-2 text-sm md:text-xl">{slide.subtitle}</p>
              <Button className="mt-6 w-fit bg-[#f85606] hover:bg-[#d44a05]">
                Shop Now
              </Button>
            </div>
          </div>
        </motion.div>
      ))}

      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/20 text-white hover:bg-white/40"
        onClick={() => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/20 text-white hover:bg-white/40"
        onClick={() => setCurrent((prev) => (prev + 1) % SLIDES.length)}
      >
        <ChevronRight className="h-6 w-6" />
      </Button>

      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {SLIDES.map((_, i) => (
          <div
            key={i}
            className={`h-2 w-2 rounded-full transition-all ${
              i === current ? 'w-6 bg-[#f85606]' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
