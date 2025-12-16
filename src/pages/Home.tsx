import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star, ChefHat, Award, Heart } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import dish1 from "@/assets/dish-1.jpg";
import dish2 from "@/assets/dish-2.jpg";
import dish3 from "@/assets/dish-3.jpg";

const Home = () => {
  const featuredDishes = [
    {
      name: "Prime Ribeye Steak",
      description: "Perfectly aged, grilled to perfection with seasonal vegetables",
      image: dish1,
      price: "$48",
    },
    {
      name: "Truffle Pasta",
      description: "Handmade pasta with black truffle and parmesan cream",
      image: dish2,
      price: "$32",
    },
    {
      name: "Lobster Thermidor",
      description: "Fresh Maine lobster in a rich cognac cream sauce",
      image: dish3,
      price: "$56",
    },
  ];

  const reviews = [
    {
      name: "Sarah Johnson",
      rating: 5,
      text: "Absolutely incredible experience! The food was divine and the atmosphere was perfect for our anniversary dinner.",
    },
    {
      name: "Michael Chen",
      rating: 5,
      text: "Best restaurant in the city! The chef's attention to detail and flavor combinations are outstanding.",
    },
    {
      name: "Emily Rodriguez",
      rating: 5,
      text: "From appetizers to dessert, every course was exceptional. The service was impeccable and the ambiance unforgettable.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        >
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-cream mb-6 animate-fade-in">
            Experience Culinary Excellence
          </h1>
          <p className="text-xl md:text-2xl text-cream/90 mb-8 max-w-2xl mx-auto">
            Where passion meets flavor in every exquisite dish we create
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="default" asChild className="bg-accent hover:bg-accent/90 text-white">
              <Link to="/menu">View Our Menu</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-cream text-cream hover:bg-cream hover:text-primary">
              <Link to="/contact">Reserve a Table</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: ChefHat, title: "Expert Chefs", description: "Michelin-trained culinary artists" },
              { icon: Award, title: "Premium Quality", description: "Finest ingredients sourced daily" },
              { icon: Heart, title: "Made with Love", description: "Passion in every dish" },
              { icon: Star, title: "5-Star Service", description: "Exceptional dining experience" },
            ].map((feature, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 text-accent mb-4">
                  <feature.icon size={32} />
                </div>
                <h3 className="text-xl font-serif font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Signature Dishes</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover our chef's carefully curated selection of culinary masterpieces
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredDishes.map((dish, index) => (
              <Card key={index} className="overflow-hidden shadow-card hover:shadow-elegant transition-smooth">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover hover:scale-110 transition-smooth"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-2xl font-serif font-semibold">{dish.name}</h3>
                    <span className="text-xl font-semibold text-accent">{dish.price}</span>
                  </div>
                  <p className="text-muted-foreground">{dish.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" asChild>
              <Link to="/menu">Explore Full Menu</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">What Our Guests Say</h2>
            <p className="text-xl text-muted-foreground">Don't just take our word for it</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <Card key={index} className="shadow-card">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={20} className="fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-foreground/90 mb-4 italic">"{review.text}"</p>
                  <p className="font-semibold text-primary">{review.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="outline" asChild>
              <Link to="/reviews">Read More Reviews</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Ready for an Unforgettable Experience?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Reserve your table today and let us create memories that will last a lifetime
          </p>
          <Button size="lg" variant="secondary" asChild className="bg-accent hover:bg-accent/90 text-white">
            <Link to="/contact">Make a Reservation</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;
