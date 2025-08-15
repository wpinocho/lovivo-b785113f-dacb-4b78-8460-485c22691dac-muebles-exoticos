import { Button } from "@/components/ui/button";

export const HeroSection = () => {
  console.log("HeroSection rendered");

  return (
    <section className="relative py-20 px-4 text-center">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl md:text-6xl font-bold text-amber-900 mb-6">
          Descubre la Belleza de lo
          <span className="text-orange-600"> Exótico</span>
        </h2>
        <p className="text-lg md:text-xl text-amber-700 mb-8 max-w-2xl mx-auto">
          Muebles únicos hechos con maderas exóticas de todo el mundo. 
          Cada pieza cuenta una historia de artesanía excepcional y belleza natural.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3"
            onClick={() => document.getElementById('productos')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Ver Colección
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="border-amber-600 text-amber-600 hover:bg-amber-50 px-8 py-3"
          >
            Sobre Nosotros
          </Button>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 text-6xl opacity-20">🌿</div>
      <div className="absolute bottom-10 right-10 text-6xl opacity-20">🪵</div>
      <div className="absolute top-1/2 left-5 text-4xl opacity-10">🌺</div>
    </section>
  );
};