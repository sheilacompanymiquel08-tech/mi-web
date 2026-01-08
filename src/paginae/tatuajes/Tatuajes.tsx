import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Send, Menu, X, ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import "../inicio/estilus.css";
import { Card,  CardContent } from "@/components/ui/card";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

const tattoos = [


    { id: 1, img: "tatuaje 1" },
    { id: 2, img: "tatuaje 2" },
    { id: 3, img: "tatuaje 3" },
    { id: 4, img: "tatuaje 4" },
    { id: 5, img: "tatuaje 5" },
    { id: 6, img: "tatuaje 6" },
    { id: 7, img: "tatuaje 7" },
    { id: 8, img: "tatuaje 8" },
    { id: 9, img: "tatuaje 9" },
];

export const Tatuajes = ( ) => {
  const navigate = useNavigate( );
  const [menuAbierto, setMenuAbierto] = useState( false) ;

const [lightboxOpen, setLightboxOpen] = useState(false);

const [currentImageIndex, setCurrentImageIndex] = useState(0);


const itemsPorPagina =  6;
const [paginaActual, setPaginaActual] = useState(0 );
const totalPaginas = Math.ceil(tattoos.length / itemsPorPagina);
const inicio = paginaActual * itemsPorPagina;


const listaTattoos = tattoos.slice(inicio, inicio + itemsPorPagina);

const linksNavegacion = [
  { label: "Portfolio", ruta: "/portfolio" },
  { label: "Bellas Artes", ruta: "/acuarelas" },
  { label: "Ilustraciones", ruta: "/oleosyacrilicos" },
  { label: "Tatuajes", ruta: "/tatuajes" },
  ];

const irA = (ruta: string) => {
  navigate( ruta );
  setMenuAbierto(false);
  };

  
 
const abrirLightbox = ( indexLocal: number ) => {
  const indexGlobal = inicio + indexLocal;
    setCurrentImageIndex( indexGlobal );
  setLightboxOpen(true );
    document.body.style.overflow = 'hidden' ;
};

const cerrarLightbox = () => {
   setLightboxOpen( false );
  document.body.style.overflow = ' auto ';
};

const siguienteImagen = (e?: React.MouseEvent) => {
  e?.stopPropagation();
  setCurrentImageIndex((prev) => (prev + 1) % tattoos.length);
};

const anteriorImagen = (e?: React.MouseEvent) => {
  e?.stopPropagation();
  setCurrentImageIndex( (prev) =>  (prev - 1 + tattoos.length) % tattoos.length );
};


useEffect(() => {
    const handleKeyDown = ( e: KeyboardEvent ) => {
         if (!lightboxOpen) return;
          if (e.key === 'Escape') cerrarLightbox() ;
         if (e.key === 'ArrowRight') siguienteImagen();
         if (e.key === 'ArrowLeft') anteriorImagen();
    };
    window.addEventListener('keydown', handleKeyDown);
    return ( ) => window.removeEventListener('keydown', handleKeyDown);
   }, [lightboxOpen]);

return ( 
    <div className="portfolio-contenedor relative min-h-screen bg-white" >
      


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

      <div className="cabecera-principal mt-8 mb-12">
        <div className="cabecera-contenido border-none flex-col items-center! text-center md:text-left pb-0"> 
            <div className="w-full text-center">
                <h1 className="titulo-principal">
                    ARTE EN LA <span>PIEL</span>
                </h1>
                <p className="subtitulo-principal flex flex-col items-center gap-2">
                  <span>Fine Line y diseños exclusivos</span>

              </p>
          </div>
      </div>
      </div>

      <div className=" w-full max-w-[1200px] mx-auto px-6 pb-20">
        
 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12" >
  {listaTattoos.map(( tattoo, index ) => (
      <Card 
          key={tattoo.id}
          onClick={() => abrirLightbox(index)}
          className="group border-none shadow-none bg-transparent cursor-pointer "
      >
    <CardContent className="p-0">
            <div className="relative w-full aspect-4/5 overflow-hidden rounded-2xl bg-gray-100 shadow-md hover:shadow-xl transition-shadow duration-300">
                <img
                    src={`/mi-web/tatuajes/${tattoo.img}.jpg`}
                    alt={`Tatuaje ${tattoo.id}`}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    onError={(e) => {
                    console.error("Falta imagen:", e.currentTarget.src);
                    e.currentTarget.style.display = 'none'; 
                    }}
                  />
                      
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              </div>
          </div>
              </CardContent>
          </Card>
      ))}
  </div>

        <Pagination className="mt-20"> 
            <PaginationContent>
                <PaginationItem>
                <PaginationPrevious 
                  onClick={() => paginaActual > 0 && setPaginaActual(paginaActual - 1)}
                  className={`border-none shadow-md ${paginaActual === 0 ? 'opacity-50 pointer-events-none' : 'cursor-pointer hover:bg-blue-600 hover:text-white'} ` }
                   />
              </PaginationItem>
              {[ ...Array(totalPaginas )].map((_, i) => (
              <PaginationItem key={i}>
                  <PaginationLink 
                      isActive={paginaActual === i}
                      onClick={() => setPaginaActual( i )}
                        className={`border-none shadow-md cursor-pointer ${paginaActual === i ? 'bg-black text-white' : 'hover:bg-blue-600 hover:text-white'} ` }
                    >
                            { i + 1 }
                    </PaginationLink>
                </PaginationItem>
            ))}
          <PaginationItem>
          <PaginationNext 
              onClick={( ) =>  paginaActual < totalPaginas  - 1 && setPaginaActual( paginaActual + 1 )}
              className={`border-none shadow-md ${paginaActual === totalPaginas - 1 ? 'opacity-50 pointer-events-none' : 'cursor-pointer hover:bg-blue-600 hover:text-white'}`}
          />
          </PaginationItem>
        </PaginationContent>
     </Pagination>

      </div>


      {lightboxOpen  && (
        <div className="fixed inset-0 z-100 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-10 animate-in fade-in duration-200">
            

            <button 
                onClick={cerrarLightbox }
                className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors bg-white/10 p-2 rounded-full z-50"

            >
                <X size={32} />
            </button>

            <button 
                onClick={anteriorImagen}
                className="absolute left-4 md:left-8 text-white/70 hover:text-white transition-colors bg-black/20 hover:bg-black/50 p-3 rounded-full hidden md:block z-50"
            >
                <ChevronLeft size={40 } />
            </button>


            <div className=" relative flex flex-col items-center gap-6 max-h-full w-full max-w-4xl">
                

          <img 
              src={`/mi-web/tatuajes/${tattoos[currentImageIndex].img}.jpg` } 
              alt=" Tatuaje detalle " 
              className="max-h-[70vh] w-auto object-contain rounded-md shadow-2xl"
          />
                <button
                    onClick={() => {
                        document.body.style.overflow = 'auto'; 
                        navigate('/contacto');
                    }}
                    className="flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-black tracking-wider hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                >
                    <Calendar size={20} />
                    PIDE CITA PARA TU TATUAJE
                </button>
            </div>

        
          <button 
              onClick={siguienteImagen }
              className="absolute right-4 md:right-8 text-white/70 hover:text-white transition-colors bg-black/20 hover:bg-black/50 p-3 rounded-full hidden md:block z-50"
          >
            
              <ChevronRight size={40} />
          </button>
      </div>
    )}

    </div>
  );
};