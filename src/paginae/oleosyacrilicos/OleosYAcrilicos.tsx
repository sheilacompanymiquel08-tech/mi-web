import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Send, Menu, X, Printer, Timer, Pencil } from "lucide-react";
import "../inicio/estilus.css";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

export const OleosYAcrilicos = ( ) => {
  const navigate = useNavigate( );
  const [menuAbierto, setMenuAbierto] = useState(false);

  const linksNavegacion = [
    { label: "Portfolio", ruta: "/portfolio" },
    { label: "Bellas Artes", ruta: "/acuarelas" },
    { label: "Ilustraciones", ruta: "/oleosyacrilicos" },
    { label: "Tatuajes", ruta: "/tatuajes" },
  ];

const photos = [
  "ilustr 1", "ilustr 2", "ilustr 3", "ilustr 4", 
  "ilustr 5", "ilustr 6", "ilustr 7", "ilustr 8", "ilustr 9",
];

const irA = (ruta: string) => {
  navigate(ruta);
  setMenuAbierto(false);
};

  return (
    <div className="portfolio-contenedor relative min-h-screen bg-white">
      
      <div
        className={`md:hidden fixed inset-y-0 left-0 z-50 w-80 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out ${
          menuAbierto ? "translate-x-0" : "-translate-x-full"
        }`
      }
      >
        <div className="flex flex-col h-full p-8">
          <div className="flex justify-end mb-12">
        <button
          onClick={( ) => setMenuAbierto(false)}
          className="text-gray-400 hover:text-blue-600 transition-colors"
        >
          <X size={32} />
        </button>
       </div>
          <div className="flex flex-col gap-8">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                Navegación
              </p>
              {linksNavegacion.map((link) => (
                <span 
                    key={link.ruta}
                    onClick={()  => irA(link.ruta)}
                    className="text-2xl font-light text-gray-800 cursor-pointer hover:text-blue-600 hover:translate-x-2 transition-all duration-300"
                >
                    {link.label}
                </span>
            ))}
          </div>
        </div>
        </div>

      {menuAbierto && (
        <div
          className="md:hidden fixed inset-0 bg-black/20 z-40 backdrop-blur-sm"
          onClick={( ) => setMenuAbierto(false)}
        />
      )}

      <div className=" relative flex items-center justify-between py-4 px-6 md:px-12 max-w-[1400px] mx-auto  z-30">
        <div className="flex items-center gap-6">
          <button
            className="md:hidden text-gray-700 hover:text-blue-600 transition-colors p-1"
            onClick={( ) => setMenuAbierto(true)}
          >

            <Menu size={32} strokeWidth={2} />
          </button>

          <button
            onClick={( ) => navigate( " /contacto " )}
            className=" flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-full font-bold text-sm shadow-md hover:bg-blue-700 transition-colors"
          >
            <Send size={16} /> <span className="hidden sm:inline">CONTACTO</span>
          </button>

          <nav className="hidden md:flex items-center gap-6 ml-4">
            {linksNavegacion.map(( link ) => (
              <button
                key={link.ruta}
                onClick={() => navigate(link.ruta)}
                className="text-xs font-bold text-gray-500 hover:text-blue-600 transition-colors uppercase tracking-widest bg-transparent border-none cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        <button
          onClick={ () => navigate("/portfolio")}
          className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-gray-500 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft size={16} /> Volver
        </button>
      </div>

      <div className="cabecera-principal mt-8 mb-4 border-none flex-col items-center! md:text-left pb-0 w-full text-center">


            <h1 className="titulo-principal">
                ILUSTRACIÓN DE <span className="text-blue-600">EVENTOS</span>
            </h1>

            <p className="subtitulo-principal ">
                Arte en vivo para bodas y celebraciones
            </p>


      </div>


      <div className="w-full max-w-[1200px] mx-auto px-6 pb-20">
        
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
      
      <div className="flex flex-col gap-6 order-2 lg:order-1">
          

          <h1 className=" text-3xl font-bold  text-gray-900">

              Un recuerdo único para tus invitados
          </h1>


          <div className="text-gray-600 space-y-4 text-lg leading-relaxed font-normal">
              <p>
                  Transformo instantes fugaces en recuerdos tangibles. Mi servicio de ilustración en vivo no solo entretiene durante el evento, sino que obsequia a cada invitado con una obra de arte personalizada.
              </p>
              <p>
                  Trabajo de forma rápida y elegante, capturando la esencia de cada persona para crear una conexión especial entre el arte y el momento.
              </p>
          </div>

      
        <div className="flex flex-col gap-4 mt-4 ">
            
            <div className="flex items-start gap-4 p-4 bg-gray-50  rounded-lg">
                <Printer className="text-blue-600 mt-1 shrink-0" size={24} />
                <div>
                    <span className="font-bold text-gray-900 block mb-1">Digital e Imprimible</span>
                    <p className="text-gray-600 ">Dibujos realizados en tablet e impresos al momento para llevárselos en mano.</p>
                </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                <Timer className="text-blue-600 mt-1 shrink-0" size={24} />
                <div>
                    <span className="font-bold text-gray-900 block mb-1">Rapidez</span>
                    <p className="text-gray-600">Entre 5 y 7 minutos por persona, ideal para mantener el ritmo del evento.</p>
                </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                <Pencil className="text-blue-600 mt-1 shrink-0" size={24} />
                <div>
                    <span className="font-bold text-gray-900 block mb-1">Opción Tradicional</span>
                    <p className="text-gray-600">También disponible la opción clásica de dibujo a grafito sobre papel.</p>
                </div>
            </div>

                </div>

              <div className="mt-6">
                <button 
                    onClick={() => navigate('/contacto')}
                    className="bg-black text-white px-8 py-3 rounded-full font-bold hover:bg-blue-600 transition-colors shadow-lg w-full md:w-auto"
                >
                    SOLICITAR PRESUPUESTO
                </button>
              </div>
            </div>

        <div className="order-1 lg:order-2 flex justify-center w-full relative  max-w-sm md:max-w-md">
 
      <Carousel
          className="w-full"
          plugins={[Autoplay({ delay: 3000 })]}
          opts={{ loop: true }}
      >
      <CarouselContent>
          {photos.map((_, index) => (
          <CarouselItem key={index}>
              <div className="p-1">
              <Card className="bg-white shadow-xl border-none rounded-2xl overflow-hidden">

                  <CardContent className=" flex aspect-3/4 items-center justify-center p-0 bg-gray-50">
                  <img
                      src={`/mi-web/ilustraciones/${photos[index]}.jpg`}
                      alt={`Ilustración ${index + 1}`}
                      className="w-full h-full object-cover"
                  />
                  </CardContent>
              </Card>
                  </div>
          </CarouselItem>
              ))}
          </CarouselContent>

          <CarouselPrevious className=" hidden md:flex bg-white hover:bg-blue-600 hover:text-white border-none shadow-lg -left-4 " />
          <CarouselNext className=" hidden md:flex bg-white hover:bg-blue-600 hover:text-white border-none shadow-lg -right-4 " />
      </Carousel>
                </div>
            </div>

        </div>
    </div>
  );
};