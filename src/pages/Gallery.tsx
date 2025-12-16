import dish1 from "@/assets/dish-1.jpg";
import dish2 from "@/assets/dish-2.jpg";
import dish3 from "@/assets/dish-3.jpg";
import dessert1 from "@/assets/dessert-1.jpg";
import chefImage from "@/assets/chef.jpg";
import restaurantInterior from "@/assets/restaurant-interior.jpg";
import heroBg from "@/assets/hero-bg.jpg";

const Gallery = () => {
  const images = [
    { src: heroBg, alt: "Elegant fine dining setting", category: "Ambiance" },
    { src: dish1, alt: "Prime Ribeye Steak", category: "Main Courses" },
    { src: dish2, alt: "Truffle Pasta", category: "Main Courses" },
    { src: dish3, alt: "Lobster Thermidor", category: "Seafood" },
    { src: dessert1, alt: "Chocolate Fondant", category: "Desserts" },
    { src: restaurantInterior, alt: "Restaurant Interior", category: "Ambiance" },
    { src: chefImage, alt: "Chef Alessandro", category: "Our Team" },
    { src: dish1, alt: "Gourmet dish presentation", category: "Main Courses" },
    { src: dish2, alt: "Fresh pasta creation", category: "Main Courses" },
    { src: dish3, alt: "Seafood specialty", category: "Seafood" },
    { src: dessert1, alt: "Decadent dessert", category: "Desserts" },
    { src: heroBg, alt: "Fine dining experience", category: "Ambiance" },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">Gallery</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A visual journey through our culinary creations and elegant atmosphere
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-square overflow-hidden rounded-lg shadow-card hover:shadow-elegant transition-smooth cursor-pointer"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent opacity-0 group-hover:opacity-100 transition-smooth flex items-end justify-center pb-6">
                <div className="text-center text-primary-foreground">
                  <p className="text-sm font-medium mb-1">{image.category}</p>
                  <p className="text-lg font-serif font-semibold">{image.alt}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-secondary rounded-lg p-8 md:p-12 text-center">
          <h2 className="text-3xl font-serif font-bold mb-4">Share Your Experience</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tag us on social media @labellacuisine to be featured in our gallery and share your 
            memorable moments with our community of food enthusiasts.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
