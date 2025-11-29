import Link from 'next/link';
import { motion } from 'framer-motion';
import { BlogPost } from '@/data/blogPosts';

interface BlogCardProps {
  post: BlogPost;
  featured?: boolean;
}

export default function BlogCard({ post, featured = false }: BlogCardProps) {
  return (
    <motion.div
      whileHover={{ 
        y: -8,
        scale: 1.02,
        transition: { duration: 0.3 }
      }}
      className="bg-card rounded-2xl overflow-hidden border border-border hover:shadow-2xl transition-all duration-300 group"
    >
      <Link href={`/blog/${post.id}`}>
        <div className={`relative ${featured ? 'h-64' : 'h-48'} overflow-hidden`}>
          <img 
            src={post.image} 
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
          {featured && (
            <div className="absolute top-4 left-4">
              <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                Featured
              </span>
            </div>
          )}
        </div>
        
        <div className="p-6">
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
            <span>{post.category}</span>
            <span>•</span>
            <span>{post.date}</span>
            {featured && (
              <>
                <span>•</span>
                <span>{post.readTime}</span>
              </>
            )}
          </div>
          
          <h3 className={`font-bold text-card-foreground mb-3 group-hover:text-primary transition line-clamp-2 ${
            featured ? 'text-xl' : 'text-lg'
          }`}>
            {post.title}
          </h3>
          
          <p className={`text-muted-foreground mb-4 leading-relaxed ${
            featured ? 'line-clamp-3' : 'line-clamp-2 text-sm'
          }`}>
            {post.excerpt}
          </p>
          
          {featured && (
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.slice(0, 3).map((tag, index) => (
                <span 
                  key={index}
                  className="bg-muted text-muted-foreground px-2 py-1 rounded text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
              {post.tags.length > 3 && (
                <span className="text-muted-foreground text-xs">
                  +{post.tags.length - 3} more
                </span>
              )}
            </div>
          )}
          
          <div className="flex items-center justify-between">
            {featured ? (
              <>
                <span className="text-sm font-medium text-card-foreground">
                  By {post.author}
                </span>
                <span className="text-primary font-semibold group-hover:text-secondary transition">
                  Read more →
                </span>
              </>
            ) : (
              <>
                <span className="text-sm text-muted-foreground">
                  {post.readTime}
                </span>
                <span className="text-primary font-semibold hover:text-secondary transition text-sm">
                  Read more →
                </span>
              </>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}