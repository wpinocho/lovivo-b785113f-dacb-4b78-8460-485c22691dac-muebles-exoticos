import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Product } from "@/pages/Index";

interface FeaturedProductsProps {
  onAddToCart: (product: Product) => void;
}

const featuredProducts: Product[] = [
  {
    id: 1,
    name: "Mesa de Comedor Teca Birmana",
    price: 2500,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
    description: "Elegante mesa de comedor hecha con teca birmana auténtica",
    category: "Mesas",
    origin: "Myanmar",
    material: "Teca"
  },
  {
    id: 2,
    name: "Sillón Caoba Hondureña",
    price: 1800,
    image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=300&fit=crop",
    description: "Sillón artesanal tallado en caoba hondureña premium",
    category: "Sillones",
    origin: "Honduras",
    material: "Caoba"
  },
  {
    id: 3,
    name: "Estantería Ébano Africano",
    price: 3200,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop",
    description: "Impresionante estantería de ébano africano con acabado natural",
    category: "Estanterías",
    origin: "África",
    material: "Ébano"
  }
];

export const FeaturedProducts = ({ onAddToCart }: FeaturedProductsProps) => {
  console.log("FeaturedProducts rendered");

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-bold text-amber-900 mb-4">
            Productos Destacados
          </h3>
          <p className="text-amber-700 max-w-2xl mx-auto">
            Descubre nuestra selección de muebles más exclusivos, 
            cada uno único en su belleza y craftsmanship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300 bg-white/80 backdrop-blur-sm">
              <CardHeader className="p-0">
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  <Badge className="absolute top-2 right-2 bg-amber-600">
                    Destacado
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="text-xl text-amber-900 mb-2">
                  {product.name}
                </CardTitle>
                <p className="text-amber-700 text-sm mb-3">
                  {product.description}
                </p>
                <div className="flex justify-between items-center mb-3">
                  <Badge variant="outline" className="text-xs">
                    {product.material}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {product.origin}
                  </Badge>
                </div>
                <p className="text-2xl font-bold text-amber-800">
                  ${product.price.toLocaleString()}
                </p>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button 
                  className="w-full bg-amber-600 hover:bg-amber-700"
                  onClick={() => {
                    console.log("Adding featured product to cart:", product);
                    onAddToCart(product);
                  }}
                >
                  Agregar al Carrito
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};