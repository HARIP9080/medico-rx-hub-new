import { Link } from 'react-router-dom';
import { ShoppingCart, Star, Heart, Check } from 'lucide-react';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { addToCart } from '@/store/slices/cartSlice';
import { Product } from '@/store/slices/productSlice';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const dispatch = useDispatch();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    dispatch(addToCart({
      _id: product._id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      image: product.image,
      countInStock: product.countInStock,
      quantity: 1,
    }));

    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const toggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  const isOutOfStock = product.countInStock === 0;
  const isLowStock = product.countInStock > 0 && product.countInStock <= 5;

  return (
    <Link to={`/product/${product.slug}`}>
      <article className="group bg-card rounded-xl overflow-hidden shadow-card product-card border border-border/50">
        {/* Image container */}
        <div className="relative aspect-square bg-secondary/50 overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isFeatured && (
              <Badge className="badge-sale text-xs font-medium">Featured</Badge>
            )}
            {isLowStock && (
              <Badge variant="destructive" className="text-xs font-medium">Only {product.countInStock} left</Badge>
            )}
            {isOutOfStock && (
              <Badge variant="secondary" className="text-xs font-medium">Out of Stock</Badge>
            )}
          </div>

          {/* Wishlist button */}
          <button
            onClick={toggleWishlist}
            className={cn(
              "absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200",
              isWishlisted 
                ? "bg-destructive text-destructive-foreground" 
                : "bg-card/80 backdrop-blur-sm text-muted-foreground hover:bg-card hover:text-destructive"
            )}
          >
            <Heart className={cn("h-4 w-4", isWishlisted && "fill-current")} />
          </button>

          {/* Quick add button - shows on hover */}
          <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <Button
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              variant={isAdded ? "success" : "default"}
              size="sm"
              className="w-full shadow-lg"
            >
              {isAdded ? (
                <>
                  <Check className="h-4 w-4" />
                  Added!
                </>
              ) : (
                <>
                  <ShoppingCart className="h-4 w-4" />
                  Add to Cart
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Category */}
          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
            {product.category}
          </p>

          {/* Name */}
          <h3 className="font-medium text-foreground line-clamp-2 mb-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-3">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={cn(
                    "h-3.5 w-3.5",
                    i < Math.floor(product.rating) 
                      ? "text-warning fill-warning" 
                      : "text-muted"
                  )} 
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">
              ({product.numReviews})
            </span>
          </div>

          {/* Price and add to cart */}
          <div className="flex items-center justify-between">
            <p className="text-lg font-bold text-foreground">
              ${product.price.toFixed(2)}
            </p>
            <Button 
              variant="ghost" 
              size="icon-sm"
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className="md:hidden"
            >
              <ShoppingCart className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </article>
    </Link>
  );
};

export default ProductCard;
