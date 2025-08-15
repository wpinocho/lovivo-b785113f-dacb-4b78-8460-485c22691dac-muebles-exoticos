import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Product } from "@/pages/Index";

interface ProductCatalogProps {
  onAddToCart: (product: Product) => void;
}

const allProducts: Product[] = [
  {
    id: 4,
    name: "Cómoda Palisandro Brasileño",
    price: 2200,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
    description: "Cómoda elegante con cajones de palisandro brasileño",
    category: "Cómodas",
    origin: "Brasil",
    material: "Palisandro"
  },
  {
    id: 5,
    name: "Mesa de Centro Nogal Peruano",
    price: 1500,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop",
    description: "Mesa de centro con diseño moderno en nogal peruano",
    category: "Mesas",
    origin: "Perú",
    material: "Nogal"
  },
  {
    id: 6,
    name: "Armario Cedro Libanés",
    price: 4500,
    image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=300&fit=crop",
    description: "Armario espacioso tallado en cedro libanés auténtico",
    category: "Armarios",
    origin: "Líbano",
    material: "Cedro"
  },
  {
    id: 7,
    name: "Banco Bambú Japonés",
    price: 800,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
    description: "Banco minimalista de bambú japonés tratado",
    category: "Bancos",
    origin: "Japón",
    material: "Bambú"
  },
  {
    id: 8,
    name: "Escritorio Roble Europeo",
    price: 1900,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop",
    description: "Escritorio ejecutivo en roble europeo con acabado mate",
    category: "Escritorios",
    origin: "Europa",
    material: "Roble"
  },
  {
    id: 9,
    name: "Silla Acacia Australiana",
    price: 650,
    image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=300&fit=crop",
    description: "Silla ergonómica de acacia australiana",
    category: "Sillas",
    origin: "Australia",
    material: "Acacia"
  }
];

export const ProductCatalog = ({ onAddToCart }: ProductCatalogProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedMaterial, setSelectedMaterial] = useState<string>("all");

  console.log("ProductCatalog rendered with filters:", { selectedCategory, selectedMaterial });

  const categories = ["all", ...Array.from(new Set(allProducts.map(p => p.category)))];
  const materials = ["all", ...Array.from(new Set(allProducts.map(p => p.material)))];

  const filteredProducts = allProducts.filter(product => {
    const categoryMatch = selectedCategory === "all" || product.category === selectedCategory;
    const materialMatch = selectedMaterial === "all" || product.material === selectedMaterial;
    return categoryMatch && materialMatch;
  });

  console.log("Filtered products:", filteredProducts.length);

  return (
    <section id="productos" className="py-16 px-4 bg-white/50">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-bold text-amber-900 mb-4">
            Catálogo Completo
          </h3>
          <p className="text-amber-700 max-w-2xl mx-auto mb-8">
            Explora toda nuestra colección de muebles exóticos de diferentes partes del mundo.
          </p>
          
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Categoría" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las categorías</SelectItem>
                {categories.slice(1).map(category => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedMaterial} onValueChange={setSelectedMaterial}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Material" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los materiales</SelectItem>
                {materials.slice(1).map(material => (
                  <SelectItem key={material} value={material}>
                    {material}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300 bg-white/80 backdrop-blur-sm">
              <CardHeader className="p-0">
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  <Badge className="absolute top-2 left-2 bg-green-600">
                    {product.origin}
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
                    {product.category}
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
                    console.log("Adding catalog product to cart:", product);
                    onAddToCart(product);
                  }}
                >
                  Agregar al Carrito
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-amber-700 text-lg">
              No se encontraron productos con los filtros seleccionados.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};