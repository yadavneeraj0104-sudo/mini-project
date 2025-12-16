import { Card, CardContent } from "@/components/ui/card";
import { Heart, Award, Users, Star } from "lucide-react";
import chefImage from "@/assets/chef.jpg";
import restaurantInterior from "@/assets/restaurant-interior.jpg";

const About = () => {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">Our Story</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A journey of passion, dedication, and the art of exceptional cuisine
          </p>
        </div>

        {/* Hero Image */}
        <div className="mb-20 rounded-lg overflow-hidden shadow-elegant">
          <img
            src={restaurantInterior}
            alt="Restaurant Interior"
            className="w-full h-96 object-cover"
          />
        </div>

        {/* Our Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div className="space-y-6">
            <h2 className="text-4xl font-serif font-bold">Where It All Began</h2>
            <p className="text-lg text-foreground/90">
              Founded in 2010, La Bella Cuisine was born from a simple yet profound vision: to create a dining 
              experience that transcends the ordinary. Our founder, Chef Alessandro Moretti, brought with him 
              decades of culinary expertise from the finest kitchens of Europe.
            </p>
            <p className="text-lg text-foreground/90">
              What started as a small family restaurant has blossomed into a destination for food enthusiasts 
              seeking authentic flavors and impeccable service. Every dish tells a story, every ingredient is 
              carefully selected, and every guest is treated like family.
            </p>
            <p className="text-lg text-foreground/90">
              Today, we continue to honor traditional cooking methods while embracing innovation, creating 
              dishes that are both timeless and contemporary.
            </p>
          </div>
          <div className="space-y-6">
            <h2 className="text-4xl font-serif font-bold">Our Philosophy</h2>
            <p className="text-lg text-foreground/90">
              At La Bella Cuisine, we believe that great food is more than sustenance—it's an art form, 
              a celebration, and a way to bring people together. Our philosophy centers on three pillars:
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <Heart size={16} className="text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Passion in Every Plate</h3>
                  <p className="text-foreground/80">We pour our hearts into every dish, ensuring each creation exceeds expectations.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <Award size={16} className="text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Quality Without Compromise</h3>
                  <p className="text-foreground/80">Only the finest, freshest ingredients make it to our kitchen.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <Users size={16} className="text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Community First</h3>
                  <p className="text-foreground/80">We're not just a restaurant; we're a gathering place for memorable moments.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Chef Section */}
        <div className="bg-secondary rounded-lg p-8 md:p-12 mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-4xl font-serif font-bold mb-4">Meet Our Executive Chef</h2>
              <h3 className="text-2xl font-semibold text-accent mb-4">Chef Alessandro Moretti</h3>
              <p className="text-lg text-foreground/90 mb-4">
                With over 30 years of culinary experience spanning Michelin-starred restaurants across Europe, 
                Chef Alessandro brings unparalleled expertise and creativity to every dish.
              </p>
              <p className="text-lg text-foreground/90 mb-4">
                Trained in the classical French tradition and deeply influenced by Italian heritage, his cooking 
                style marries technique with soul, creating flavors that resonate long after the last bite.
              </p>
              <p className="text-lg text-foreground/90">
                "Cooking is not just about feeding the body—it's about nourishing the soul and creating moments 
                that people cherish forever." - Chef Alessandro
              </p>
            </div>
            <div className="order-1 lg:order-2">
              <img
                src={chefImage}
                alt="Chef Alessandro Moretti"
                className="w-full rounded-lg shadow-elegant"
              />
            </div>
          </div>
        </div>

        {/* Awards & Recognition */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif font-bold mb-12">Awards & Recognition</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { year: "2023", award: "Best Fine Dining", org: "Culinary Excellence Awards" },
              { year: "2022", award: "Chef of the Year", org: "Food & Wine Magazine" },
              { year: "2021", award: "5-Star Rating", org: "Restaurant Guide" },
              { year: "2020", award: "Best Wine Selection", org: "Sommelier Association" },
            ].map((item, index) => (
              <Card key={index} className="shadow-card">
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 text-accent mb-4">
                    <Star size={32} />
                  </div>
                  <div className="text-3xl font-bold text-accent mb-2">{item.year}</div>
                  <h3 className="font-semibold text-lg mb-1">{item.award}</h3>
                  <p className="text-sm text-muted-foreground">{item.org}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
