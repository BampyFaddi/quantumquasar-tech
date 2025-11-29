'use client';

import { Product } from '@/types';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const imageUrl = product.image || '/placeholder-image.jpg';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="bg-card rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border border-border overflow-hidden group cursor-pointer"
    >
      <div className="relative h-48 bg-muted overflow-hidden">
        <motion.img
          src={imageUrl}
          alt={product.title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
        <div className="absolute top-2 right-2">
          <motion.span 
            className="bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-semibold"
            whileHover={{ scale: 1.1 }}
          >
            {product.category || 'General'}
          </motion.span>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-lg text-card-foreground mb-2 line-clamp-2 group-hover:text-primary transition">
          {product.title}
        </h3>
        
        <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between mb-3">
          <motion.span 
            className="text-2xl font-bold text-primary"
            whileHover={{ scale: 1.05 }}
          >
            ${product.price}
          </motion.span>
          {product.rating && (
            <div className="flex items-center space-x-1">
              <span className="text-yellow-400">⭐</span>
              <span className="text-sm text-muted-foreground">
                {product.rating.rate}
              </span>
            </div>
          )}
        </div>
        
        <div className="flex space-x-2">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
            <Link
              href={`/products/${product.id}`}
              className="block bg-primary text-primary-foreground text-center py-2 rounded-lg font-semibold hover:bg-primary/90 transition"
            >
              View Details
            </Link>
          </motion.div>
          <motion.button 
            whileHover={{ scale: 1.05 }} 
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition"
          >
            Quote
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}