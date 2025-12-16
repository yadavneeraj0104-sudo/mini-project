import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import dish1 from "@/assets/dish-1.jpg";
import dish2 from "@/assets/dish-2.jpg";
import dish3 from "@/assets/dish-3.jpg";
import dessert1 from "@/assets/dessert-1.jpg";

const Menu = () => {
  const menuCategories = {
    appetizers: [
      { name: "Bruschetta", description: "Grilled bread with tomatoes, garlic, and basil", price: "$12", image: dish2 },
      { name: "Escargots de Bourgogne", description: "Burgundy snails in garlic herb butter", price: "$18", image: dish2 },
      { name: "Foie Gras", description: "Pan-seared foie gras with fig compote", price: "$24", image: dish2 },
      { name: "Oysters Rockefeller", description: "Baked oysters with herbs and breadcrumbs", price: "$22", image: dish3 },
    ],
    mains: [
      { name: "Prime Ribeye Steak", description: "16oz aged beef with truffle butter and seasonal vegetables", price: "$48", image: dish1 },
      { name: "Lobster Thermidor", description: "Fresh Maine lobster in cognac cream sauce", price: "$56", image: dish3 },
      { name: "Truffle Pasta", description: "Handmade fettuccine with black truffle and parmesan", price: "$32", image: dish2 },
      { name: "Duck Confit", description: "Slow-cooked duck leg with cherry reduction", price: "$38", image: dish1 },
      { name: "Chilean Sea Bass", description: "Pan-seared with lemon caper butter sauce", price: "$42", image: dish3 },
      { name: "Lamb Rack", description: "Herb-crusted lamb with rosemary jus", price: "$46", image: dish1 },
    ],
    desserts: [
      { name: "Chocolate Fondant", description: "Warm chocolate cake with vanilla ice cream", price: "$14", image: dessert1 },
      { name: "Crème Brûlée", description: "Classic vanilla custard with caramelized sugar", price: "$12", image: dessert1 },
      { name: "Tiramisu", description: "Italian coffee-soaked layered dessert", price: "$13", image: dessert1 },
      { name: "Tarte Tatin", description: "Caramelized apple tart with whipped cream", price: "$13", image: dessert1 },
    ],
  };

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">Our Menu</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our carefully crafted dishes, made with the finest ingredients and culinary expertise
          </p>
        </div>

        <Tabs defaultValue="mains" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-12">
            <TabsTrigger value="appetizers">Appetizers</TabsTrigger>
            <TabsTrigger value="mains">Main Courses</TabsTrigger>
            <TabsTrigger value="desserts">Desserts</TabsTrigger>
          </TabsList>

          <TabsContent value="appetizers">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {menuCategories.appetizers.map((item, index) => (
                <Card key={index} className="overflow-hidden shadow-card hover:shadow-elegant transition-smooth">
                  <div className="flex flex-col sm:flex-row">
                    <div className="w-full sm:w-48 h-48 sm:h-auto overflow-hidden flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover hover:scale-110 transition-smooth"
                      />
                    </div>
                    <CardContent className="p-6 flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-2xl font-serif font-semibold">{item.name}</h3>
                        <span className="text-xl font-semibold text-accent ml-4">{item.price}</span>
                      </div>
                      <p className="text-muted-foreground">{item.description}</p>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="mains">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {menuCategories.mains.map((item, index) => (
                <Card key={index} className="overflow-hidden shadow-card hover:shadow-elegant transition-smooth">
                  <div className="flex flex-col sm:flex-row">
                    <div className="w-full sm:w-48 h-48 sm:h-auto overflow-hidden flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover hover:scale-110 transition-smooth"
                      />
                    </div>
                    <CardContent className="p-6 flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-2xl font-serif font-semibold">{item.name}</h3>
                        <span className="text-xl font-semibold text-accent ml-4">{item.price}</span>
                      </div>
                      <p className="text-muted-foreground">{item.description}</p>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="desserts">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {menuCategories.desserts.map((item, index) => (
                <Card key={index} className="overflow-hidden shadow-card hover:shadow-elegant transition-smooth">
                  <div className="flex flex-col sm:flex-row">
                    <div className="w-full sm:w-48 h-48 sm:h-auto overflow-hidden flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover hover:scale-110 transition-smooth"
                      />
                    </div>
                    <CardContent className="p-6 flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-2xl font-serif font-semibold">{item.name}</h3>
                        <span className="text-xl font-semibold text-accent ml-4">{item.price}</span>
                      </div>
                      <p className="text-muted-foreground">{item.description}</p>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Menu;
