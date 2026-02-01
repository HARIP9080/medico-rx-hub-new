import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Star,
  ShoppingCart,
  Heart,
  Share2,
  Truck,
  Shield,
  RefreshCw,
  Minus,
  Plus,
  Check,
  ChevronLeft,
  Loader2,
  MessageSquare
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import Layout from '@/components/layout/Layout';
import ProductGrid from '@/components/products/ProductGrid';
import { addToCart } from '@/store/slices/cartSlice';
import { Product } from '@/store/slices/productSlice';
import { productAPI } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';
import { RootState } from '@/store';
import { cn } from '@/lib/utils';


const ProductDetail = () => {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useSelector((state: RootState) => state.auth);
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Array<{ _id: string; user: { name: string }; rating: number; comment: string; createdAt: string }>>([]);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!slug) return;

      setIsLoading(true);
      setError(null);
      try {
        const response = await productAPI.getBySlug(slug);
        setProduct(response.data);

        // Fetch related products (same category)
        const relatedResponse = await productAPI.getAll({
          category: response.data.category,
          limit: 4
        });
        setRelatedProducts(relatedResponse.data.products.filter((p: Product) => p._id !== response.data._id));
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Failed to load product';
        setError(errorMessage);
        toast({
          title: "Error",
          description: "Failed to load product details.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [slug, toast]);

  const handleAddToCart = () => {
    dispatch(addToCart({
      _id: product._id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      image: product.image,
      countInStock: product.countInStock,
      quantity,
    }));
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const decreaseQuantity = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const increaseQuantity = () => {
    if (quantity < product.countInStock) setQuantity(quantity + 1);
  };

  const handleSubmitReview = async () => {
    if (!user) {
      toast({
        title: "Authentication required",
        description: "Please log in to submit a review.",
        variant: "destructive",
      });
      navigate('/login');
      return;
    }

    if (!reviewComment.trim()) {
      toast({
        title: "Review required",
        description: "Please enter a review comment.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmittingReview(true);
    try {
      await productAPI.createReview(product!._id, {
        rating: reviewRating,
        comment: reviewComment,
      });

      // Refresh product data to get updated reviews
      const response = await productAPI.getBySlug(slug!);
      setProduct(response.data);
      setReviews(response.data.reviews || []);

      setReviewComment('');
      setReviewRating(5);

      toast({
        title: "Review submitted",
        description: "Thank you for your review!",
      });
    } catch (error) {
      const errorMessage = error instanceof Error && 'response' in error
        ? (error as { response?: { data?: { message?: string } } }).response?.data?.message || "Failed to submit review."
        : "Failed to submit review.";
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsSubmittingReview(false);
    }
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin" />
        </div>
      </Layout>
    );
  }

  if (error || !product) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
            <p className="text-muted-foreground mb-6">{error || 'The product you are looking for does not exist.'}</p>
            <Button asChild>
              <Link to="/products">Browse Products</Link>
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="bg-background py-8">
        <div className="container-wide">
          {/* Breadcrumb */}
          <nav className="text-sm text-muted-foreground mb-6">
            <Link to="/" className="hover:text-primary">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/products" className="hover:text-primary">Products</Link>
            <span className="mx-2">/</span>
            <Link to={`/products?category=${product.category.toLowerCase().replace(/\s+/g, '-')}`} className="hover:text-primary">
              {product.category}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">{product.name}</span>
          </nav>

          {/* Back button - mobile */}
          <button 
            onClick={() => navigate(-1)}
            className="lg:hidden flex items-center gap-2 text-muted-foreground hover:text-foreground mb-4"
          >
            <ChevronLeft className="h-5 w-5" />
            Back
          </button>

          {/* Product Main */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
            {/* Image */}
            <div className="space-y-4">
              <div className="aspect-square rounded-2xl overflow-hidden bg-secondary/50 shadow-card">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Info */}
            <div className="space-y-6">
              {/* Category & Brand */}
              <div className="flex items-center gap-3">
                <Badge variant="secondary">{product.category}</Badge>
                <span className="text-sm text-muted-foreground">by {product.brand}</span>
              </div>

              {/* Name */}
              <h1 className="text-3xl lg:text-4xl font-bold text-foreground">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={cn(
                        "h-5 w-5",
                        i < Math.floor(product.rating) 
                          ? "text-warning fill-warning" 
                          : "text-muted"
                      )} 
                    />
                  ))}
                </div>
                <span className="text-muted-foreground">
                  {product.rating} ({product.numReviews} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="text-3xl font-bold text-foreground">
                ${product.price.toFixed(2)}
              </div>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>

              {/* Stock Status */}
              <div className="flex items-center gap-2">
                {product.countInStock > 0 ? (
                  <>
                    <div className="w-3 h-3 rounded-full bg-success" />
                    <span className="text-success font-medium">In Stock</span>
                    <span className="text-muted-foreground">({product.countInStock} available)</span>
                  </>
                ) : (
                  <>
                    <div className="w-3 h-3 rounded-full bg-destructive" />
                    <span className="text-destructive font-medium">Out of Stock</span>
                  </>
                )}
              </div>

              <Separator />

              {/* Quantity & Add to Cart */}
              <div className="flex flex-wrap items-center gap-4">
                {/* Quantity */}
                <div className="flex items-center border rounded-lg">
                  <button 
                    onClick={decreaseQuantity}
                    disabled={quantity <= 1}
                    className="p-3 hover:bg-secondary disabled:opacity-50 transition-colors"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="px-4 font-medium">{quantity}</span>
                  <button 
                    onClick={increaseQuantity}
                    disabled={quantity >= product.countInStock}
                    className="p-3 hover:bg-secondary disabled:opacity-50 transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                {/* Add to Cart */}
                <Button 
                  size="lg" 
                  variant={isAdded ? "success" : "default"}
                  onClick={handleAddToCart}
                  disabled={product.countInStock === 0}
                  className="flex-1 sm:flex-none"
                >
                  {isAdded ? (
                    <>
                      <Check className="h-5 w-5" />
                      Added to Cart
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="h-5 w-5" />
                      Add to Cart
                    </>
                  )}
                </Button>

                {/* Wishlist */}
                <Button 
                  variant="outline" 
                  size="icon-lg"
                  onClick={() => setIsWishlisted(!isWishlisted)}
                >
                  <Heart className={cn("h-5 w-5", isWishlisted && "fill-destructive text-destructive")} />
                </Button>

                {/* Share */}
                <Button variant="outline" size="icon-lg">
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>

              <Separator />

              {/* Trust Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                  <Truck className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium">Free Shipping</p>
                    <p className="text-xs text-muted-foreground">Orders over $50</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                  <Shield className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium">Secure Payment</p>
                    <p className="text-xs text-muted-foreground">100% protected</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                  <RefreshCw className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium">Easy Returns</p>
                    <p className="text-xs text-muted-foreground">30-day policy</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="description" className="mb-16">
            <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
              <TabsTrigger 
                value="description"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
              >
                Description
              </TabsTrigger>
              <TabsTrigger 
                value="reviews"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
              >
                Reviews ({product.numReviews})
              </TabsTrigger>
              <TabsTrigger 
                value="shipping"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
              >
                Shipping
              </TabsTrigger>
            </TabsList>

            <TabsContent value="description" className="pt-6">
              <div className="prose max-w-none">
                <p className="text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
                <h3 className="text-lg font-semibold mt-6 mb-3">Key Features:</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Fast-acting formula for quick relief</li>
                  <li>• Suitable for adults and children over 12</li>
                  <li>• Easy to swallow tablets</li>
                  <li>• Clinically proven effectiveness</li>
                </ul>
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="pt-6">
              <div className="space-y-6">
                {/* Review Form */}
                {user && (
                  <div className="p-6 rounded-xl bg-card border border-border/50">
                    <div className="flex items-center gap-2 mb-4">
                      <MessageSquare className="w-5 h-5" />
                      <h3 className="text-lg font-semibold">Write a Review</h3>
                    </div>

                    <div className="space-y-4">
                      {/* Rating */}
                      <div>
                        <Label className="text-sm font-medium">Rating</Label>
                        <div className="flex items-center gap-1 mt-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              onClick={() => setReviewRating(star)}
                              className="p-1 hover:scale-110 transition-transform"
                            >
                              <Star
                                className={cn(
                                  "h-5 w-5",
                                  star <= reviewRating
                                    ? "text-warning fill-warning"
                                    : "text-muted hover:text-warning"
                                )}
                              />
                            </button>
                          ))}
                          <span className="ml-2 text-sm text-muted-foreground">
                            {reviewRating} star{reviewRating !== 1 ? 's' : ''}
                          </span>
                        </div>
                      </div>

                      {/* Comment */}
                      <div>
                        <Label htmlFor="review-comment" className="text-sm font-medium">
                          Your Review
                        </Label>
                        <Textarea
                          id="review-comment"
                          placeholder="Share your thoughts about this product..."
                          value={reviewComment}
                          onChange={(e) => setReviewComment(e.target.value)}
                          className="mt-1"
                          rows={4}
                        />
                      </div>

                      <Button
                        onClick={handleSubmitReview}
                        disabled={isSubmittingReview || !reviewComment.trim()}
                        className="w-full sm:w-auto"
                      >
                        {isSubmittingReview && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                        Submit Review
                      </Button>
                    </div>
                  </div>
                )}

                {!user && (
                  <div className="p-6 rounded-xl bg-card border border-border/50 text-center">
                    <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Want to leave a review?</h3>
                    <p className="text-muted-foreground mb-4">
                      Please log in to share your thoughts about this product.
                    </p>
                    <Button asChild>
                      <Link to="/login">Log In to Review</Link>
                    </Button>
                  </div>
                )}

                <Separator />

                {/* Existing Reviews */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Customer Reviews</h3>
                  {reviews.length === 0 ? (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">No reviews yet. Be the first to review this product!</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {reviews.map((review) => (
                        <div key={review._id} className="p-4 rounded-xl bg-card border border-border/50">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                <span className="text-primary font-medium">{review.user?.name?.[0] || 'U'}</span>
                              </div>
                              <div>
                                <p className="font-medium">{review.user?.name || 'Anonymous'}</p>
                                <p className="text-xs text-muted-foreground">
                                  {new Date(review.createdAt).toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={cn(
                                    "h-4 w-4",
                                    i < review.rating
                                      ? "text-warning fill-warning"
                                      : "text-muted"
                                  )}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-muted-foreground">{review.comment}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="shipping" className="pt-6">
              <div className="prose max-w-none text-muted-foreground">
                <h3 className="text-lg font-semibold text-foreground mb-3">Shipping Information</h3>
                <ul className="space-y-2">
                  <li>• Standard shipping: 3-5 business days</li>
                  <li>• Express shipping: 1-2 business days</li>
                  <li>• Free shipping on orders over $50</li>
                  <li>• Same-day delivery available in select areas</li>
                </ul>
              </div>
            </TabsContent>
          </Tabs>

          {/* Related Products */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-6">Related Products</h2>
            <ProductGrid products={relatedProducts} columns={3} />
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default ProductDetail;
