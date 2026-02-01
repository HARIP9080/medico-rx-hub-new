import { Link } from 'react-router-dom';
import { Search, ArrowRight, Shield, Truck, Clock, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Layout from '@/components/layout/Layout';
import ProductGrid from '@/components/products/ProductGrid';
import { Product } from '@/store/slices/productSlice';

// Mock featured products
const mockFeaturedProducts: Product[] = [
  {
    _id: '1',
    name: 'Paracetamol 500mg Tablets',
    slug: 'paracetamol-500mg',
    description: 'Effective pain relief and fever reducer',
    price: 9.99,
    category: 'Pain Relief',
    brand: 'MedicoPharma',
    countInStock: 150,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80',
    rating: 4.5,
    numReviews: 128,
    isFeatured: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '2',
    name: 'Vitamin D3 2000 IU',
    slug: 'vitamin-d3-2000iu',
    description: 'Essential vitamin for bone health and immunity',
    price: 14.99,
    category: 'Vitamins',
    brand: 'NutriHealth',
    countInStock: 85,
    image: 'https://images.unsplash.com/photo-1550572017-edd951aa8f72?w=400&q=80',
    rating: 4.8,
    numReviews: 256,
    isFeatured: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '3',
    name: 'First Aid Kit Complete',
    slug: 'first-aid-kit-complete',
    description: 'Comprehensive emergency first aid supplies',
    price: 29.99,
    category: 'First Aid',
    brand: 'SafeGuard',
    countInStock: 42,
    image: 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=400&q=80',
    rating: 4.7,
    numReviews: 89,
    isFeatured: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '4',
    name: 'Moisturizing Skin Cream',
    slug: 'moisturizing-skin-cream',
    description: 'Deep hydration for dry and sensitive skin',
    price: 18.99,
    category: 'Skincare',
    brand: 'DermaCare',
    countInStock: 5,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&q=80',
    rating: 4.6,
    numReviews: 167,
    isFeatured: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const categories = [
  {
    name: 'Pain Relief',
    slug: 'pain-relief',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&q=80',
    productCount: 45,
  },
  {
    name: 'Vitamins & Supplements',
    slug: 'vitamins',
    image: 'https://images.unsplash.com/photo-1550572017-edd951aa8f72?w=300&q=80',
    productCount: 82,
  },
  {
    name: 'First Aid',
    slug: 'first-aid',
    image: 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=300&q=80',
    productCount: 34,
  },
  {
    name: 'Skincare',
    slug: 'skincare',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300&q=80',
    productCount: 67,
  },
  {
    name: 'Cold & Flu',
    slug: 'cold-flu',
    image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=300&q=80',
    productCount: 38,
  },
  {
    name: 'Digestive Health',
    slug: 'digestive-health',
    image: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=300&q=80',
    productCount: 29,
  },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative gradient-hero overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 right-20 w-72 h-72 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute bottom-20 left-20 w-96 h-96 rounded-full bg-accent/20 blur-3xl" />
        </div>
        
        <div className="container-wide relative py-16 md:py-24 lg:py-32">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 animate-fade-in">
              <Shield className="h-4 w-4" />
              Licensed & Certified Online Pharmacy
            </span>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-slide-up">
              Your Health,{' '}
              <span className="text-gradient">Delivered</span>
              {' '}with Care
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl animate-slide-up delay-100">
              Shop quality medicines, vitamins, and healthcare products from the comfort of your home. Fast delivery, competitive prices, trusted service.
            </p>

            {/* Search bar */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8 animate-slide-up delay-200">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                  placeholder="Search for medicines, vitamins..."
                  className="pl-12 h-14 text-base bg-card border-2 border-border focus:border-primary shadow-soft"
                />
              </div>
              <Button size="xl" variant="hero" className="shadow-lg">
                Search
                <ArrowRight className="h-5 w-5" />
              </Button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground animate-slide-up delay-300">
              <div className="flex items-center gap-2">
                <Truck className="h-5 w-5 text-primary" />
                <span>Free shipping over $50</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                <span>Same day delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-primary" />
                <span>100k+ happy customers</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-background">
        <div className="container-wide">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                Shop by Category
              </h2>
              <p className="text-muted-foreground">
                Find what you need quickly
              </p>
            </div>
            <Link to="/products">
              <Button variant="outline">
                View All
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Link 
                key={category.slug} 
                to={`/products?category=${category.slug}`}
                className="group"
              >
                <div className="category-card bg-card rounded-xl p-4 shadow-card border border-border/50 hover:shadow-elevated hover:border-primary/30 transition-all duration-300">
                  <div className="aspect-square rounded-lg overflow-hidden mb-3 bg-secondary/50">
                    <img 
                      src={category.image} 
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="font-medium text-foreground text-sm mb-1 group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {category.productCount} products
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container-wide">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                Featured Products
              </h2>
              <p className="text-muted-foreground">
                Our most popular healthcare essentials
              </p>
            </div>
            <Link to="/products">
              <Button variant="outline">
                Shop All
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <ProductGrid products={mockFeaturedProducts} columns={4} />
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-background">
        <div className="container-wide">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
              Why Choose Medico Pharma?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We're committed to providing the best pharmaceutical care with convenience and trust
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Shield,
                title: 'Licensed Pharmacy',
                description: 'Fully certified and regulated by health authorities',
              },
              {
                icon: Truck,
                title: 'Fast Delivery',
                description: 'Same-day delivery available in major cities',
              },
              {
                icon: Heart,
                title: 'Expert Support',
                description: 'Pharmacists available 24/7 for consultations',
              },
              {
                icon: Clock,
                title: 'Easy Returns',
                description: '30-day hassle-free return policy on all products',
              },
            ].map((feature, index) => (
              <div 
                key={index}
                className="text-center p-6 rounded-xl bg-card shadow-card border border-border/50 hover:shadow-elevated transition-shadow duration-300"
              >
                <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-7 w-7 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 gradient-primary">
        <div className="container-wide text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
            Ready to take care of your health?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Join thousands of satisfied customers who trust Medico Pharma for their healthcare needs.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/products">
              <Button size="lg" variant="secondary" className="shadow-lg">
                Shop Now
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/register">
              <Button size="lg" variant="hero-outline">
                Create Account
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
