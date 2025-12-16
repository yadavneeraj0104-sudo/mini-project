import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import dish1 from "@/assets/dish-1.jpg";
import dish2 from "@/assets/dish-2.jpg";
import dessert1 from "@/assets/dessert-1.jpg";

const offers = [
  {
    title: "Weekend Special: 20% Off Prime Ribeye",
    description: "Enjoy our signature Prime Ribeye Steak at a 20% discount. Available Friday to Sunday.",
    image: dish1,
    badge: "Weekend Only",
  },
  {
    title: "Happy Hour: Half-Price Appetizers",
    description: "Join us from 4 PM to 6 PM on weekdays for 50% off all appetizers.",
    image: dish2,
    badge: "Weekdays 4-6 PM",
  },
  {
    title: "Dessert of the Day: Free with Main Course",
    description: "Get a complimentary Chocolate Fondant when you order any main course.",
    image: dessert1,
    badge: "Limited Time",
  },
];

const Offers = () => {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">Special Offers</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Take advantage of our exclusive deals and promotions.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offers.map((offer, index) => (
            <Card key={index} className="overflow-hidden shadow-card hover:shadow-elegant transition-smooth">
              <div className="relative">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-56 object-cover"
                />
                <Badge className="absolute top-4 right-4">{offer.badge}</Badge>
              </div>
              <CardHeader>
                <CardTitle>{offer.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{offer.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Offers;
