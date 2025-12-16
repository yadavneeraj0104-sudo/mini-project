import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const Reviews = () => {
  const [reviews] = useState([
    {
      id: 1,
      name: "Sarah Johnson",
      rating: 5,
      date: "2024-01-15",
      text: "Absolutely incredible experience! The food was divine and the atmosphere was perfect for our anniversary dinner. Chef Alessandro personally came to our table to ensure everything was perfect. The truffle pasta was out of this world!",
    },
    {
      id: 2,
      name: "Michael Chen",
      rating: 5,
      date: "2024-01-10",
      text: "Best restaurant in the city! The chef's attention to detail and flavor combinations are outstanding. Every course was a masterpiece. The wine pairing was exceptional and the service was impeccable.",
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      rating: 5,
      date: "2024-01-08",
      text: "From appetizers to dessert, every course was exceptional. The service was impeccable and the ambiance unforgettable. I had the lobster thermidor and it was the best I've ever tasted. Will definitely return!",
    },
    {
      id: 4,
      name: "James Wilson",
      rating: 5,
      date: "2024-01-05",
      text: "A true gem! The quality of ingredients and preparation is evident in every bite. The ribeye steak was cooked to absolute perfection. The sommelier's recommendations were spot-on. This place sets the bar high!",
    },
    {
      id: 5,
      name: "Lisa Anderson",
      rating: 5,
      date: "2024-01-03",
      text: "Outstanding dining experience from start to finish. The ambiance is elegant yet welcoming, and the staff made us feel like VIPs. The dessert menu alone is worth the visit. Highly recommend the chocolate fondant!",
    },
    {
      id: 6,
      name: "David Thompson",
      rating: 5,
      date: "2023-12-28",
      text: "Exceptional cuisine and service! Celebrated my wife's birthday here and the team went above and beyond. They surprised us with a special dessert and the entire experience was magical. Can't wait to come back!",
    },
    {
      id: 7,
      name: "Maria Garcia",
      rating: 5,
      date: "2023-12-22",
      text: "The best meal I've had in years! Every dish was beautifully presented and bursting with flavor. The duck confit was tender and flavorful. The attention to detail is remarkable. A must-visit for food lovers!",
    },
    {
      id: 8,
      name: "Robert Lee",
      rating: 5,
      date: "2023-12-18",
      text: "Phenomenal experience! The atmosphere is sophisticated, the food is extraordinary, and the service is world-class. The chef's tasting menu is an absolute journey through flavor. Worth every penny!",
    },
    {
      id: 9,
      name: "Jennifer Brown",
      rating: 5,
      date: "2023-12-15",
      text: "Absolutely loved everything about this restaurant! The foie gras appetizer was divine, and the sea bass was cooked to perfection. The staff is knowledgeable and friendly. This is fine dining at its best!",
    },
    {
      id: 10,
      name: "Thomas Martinez",
      rating: 5,
      date: "2023-12-10",
      text: "An unforgettable culinary experience! The combination of flavors, presentation, and service creates magic. The wine selection is impressive, and the sommelier's expertise enhanced our meal perfectly. Five stars all the way!",
    },
  ]);

  const averageRating = (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1);

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">Guest Reviews</h1>
          <p className="text-xl text-muted-foreground mb-6">
            See what our valued guests have to say about their experience
          </p>
          <div className="flex items-center justify-center gap-4 text-3xl font-bold">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={32} className="fill-accent text-accent" />
              ))}
            </div>
            <span className="text-accent">{averageRating}</span>
            <span className="text-muted-foreground text-xl">({reviews.length} reviews)</span>
          </div>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {reviews.map((review) => (
            <Card key={review.id} className="shadow-card hover:shadow-elegant transition-smooth">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-1">{review.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {new Date(review.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                  <div className="flex gap-1 mt-2 sm:mt-0">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={20} className="fill-accent text-accent" />
                    ))}
                  </div>
                </div>
                <p className="text-foreground/90 leading-relaxed">{review.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reviews;
