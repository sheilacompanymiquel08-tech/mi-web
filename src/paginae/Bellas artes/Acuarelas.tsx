import { Card, CardContent } from "@/components/ui/card"
import { obras } from "./data" 
import { useState } from "react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { useNavigate } from "react-router";
import { ArrowLeft, Send, Menu, X } from "lucide-react";
import "../inicio/estilus.css" 

export const Acuarelas = () => {

    const navigate = useNavigate()
    const [menuAbierto, setMenuAbierto] = useState(false);

    const inPagina = 6; 
    const [paginaActual, setPaginaActual] = useState<number>(0);
    const totalPaginas = Math.ceil(obras.length / inPagina)
    const inicio = paginaActual * inPagina;
    const fin = inicio + inPagina;
    const listaObras = obras.slice(inicio, fin)

    const irA = (ruta: string) => {
        navigate(ruta);
        setMenuAbierto(false);
    };

    const linksNavegacion = [
        { label: "Portfolio", ruta: "/portfolio" },
        { label: "Bellas Artes", ruta: "/acuarelas" },
        { label: "Ilustraciones", ruta: "/oleosyacrilicos" },
        { label: "Tatuajes", ruta: "/tatuajes" },
    ];

  return (
    <div className=" portfolio-contenedor relative min-h-screen ">
        
  
        <div 
            className={`md:hidden fixed inset-y-0 left-0 z-50 w-80 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out ${menuAbierto ? 'translate-x-0' : '-translate-x-full'}`}>
            <div className="flex flex-col h-full p-8">
                <div className="flex justify-end mb-12">
                    <button 
                        onClick={() => setMenuAbierto(false)}
                        className="text-gray-400 hover:text-blue-600 transition-colors">
                        <X size={32} />
                    </button>
                </div>

                <div className="flex flex-col gap-8">

                    <p className=" text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ">
                        Navegación
                    </p>

                    {linksNavegacion.map((link) => (
                        <span 
                            key={link.ruta}
                            onClick={() => irA(link.ruta)} 
                            className=" text-2xl font-light text-gray-800 cursor-pointer hover:text-blue-600 hover:translate-x-2 transition-all duration-300">

                            {link.label}
                        </span>
                    ))}

                </div>
            </div>
        </div>

        {menuAbierto && (

            <div 
                className="md:hidden fixed inset-0 bg-black/20 z-40 backdrop-blur-sm"
                onClick={( ) => setMenuAbierto(false) }
            />
        )}

        <div className="relative flex items-center justify-between  py-4 px-6 md:px-12 max-w-[1400px] mx-auto z-30">
            
            <div className="flex items-center gap-6">
                
                <button 
                    className="md:hidden text-gray-700 hover:text-blue-600 transition-colors p-1" 
                    onClick={ ( ) => setMenuAbierto(true) }
                >
                    <Menu size={32} strokeWidth={2} />
                </button>

                <button 
                    onClick={ () => navigate('/contacto')} 
                    className="flex  items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-full  font-bold text-sm shadow-md hover:bg-blue-700 transition-colors"
                >
                    <Send size={16} /> <span className="hidden sm:inline">CONTACTO</span>
                </button>

                <nav className="hidden md:flex  items-center gap-6 ml-4">

                    {linksNavegacion.map((link) => (
                        <button 
                            key={link.ruta}
                            onClick={() => navigate(link.ruta)}
                            className="text-xs font-bold text-gray-500 hover:text-blue-600 transition-colors uppercase tracking-widest bg-transparent border-none cursor-pointer">
                            {link.label}
                        </button>
                    ))}
                </nav>
            </div>

            <button 
                onClick={() => navigate('/portfolio')}
                className="flex items-center  gap-2 font-bold text-xs uppercase tracking-wider text-gray-500 hover:text-blue-600 transition-colors"
            >
                <ArrowLeft size={16} /> Volver
            </button>
        </div>


        <div className="cabecera-principal">
            <div className="cabecera-contenido flex-col items-center! text-center md:text-left border-none pb-0"> 
                <div className="w-full text-center">

                    <h1 className="titulo-principal">
                        COLECCIÓN DE <span>ARTE</span>
                    </h1>

                    <p className="subtitulo-principal">
                        Selecciona una obra para ver más detalles
                    </p>

                </div>
            </div>
        </div>


        <div className="flex flex-col items-center justify-center w-full px-6 pb-12">
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 justify-items-center w-full max-w-[1400px]">
            {
                listaObras.map( obra => (

                    <Card 
                        key={obra.id}
                        className="cursor-pointer w-[350px] overflow-hidden transition-all duration-300 border border-black shadow-lg hover:bg-blue-600 hover:text-white group bg-white"
                    >
                        <CardContent 
                            onClick={() => navigate(`/obras/detalle/${obra.id}`)}
                            className="flex flex-col items-center p-6 gap-4"
                        >
                            <div className="w-full aspect-square overflow-hidden bg-gray-100 border border-black relative">
                                <img 
                                    src={`/mi-web/pinturas/${obra.imagen}`}
                                    alt={obra.titulo} 
                                    className="imagen-animada"
                                />
                            </div>
                            
                            <div className="text-center mt-2">

                                <h1 className="font-bold text-2xl mb-1 leading-tight font-sans">
                                    {obra.titulo}
                                </h1>

                                <p className="text-sm font-medium text-gray-500 group-hover:text-gray-200 transition-colors">
                                    {obra.tecnica}
                                </p>

                            </div>
                        </CardContent>
                    </Card> 

                    
                ))
            }
            </div>

            <Pagination className="mt-16">
                <PaginationContent className="flex justify-center gap-4">

                <PaginationItem>
                    <PaginationPrevious
                    onClick={() => {
                        if (paginaActual > 0) setPaginaActual(paginaActual - 1)
                    }}
                    className={

                        paginaActual === 0
                        ? "pointer-events-none opacity-50 border border-gray-200"
                        : "cursor-pointer border border-black hover:bg-blue-600 hover:text-white transition-colors"

                    }
                    />
                </PaginationItem>

                {[...Array(totalPaginas)].map((_, i) => (
                    <PaginationItem key={i}>
                    <PaginationLink
                        isActive={paginaActual === i}
                        onClick={() => setPaginaActual(i)}
                        className={
                        paginaActual === i
                            ? "bg-black text-white border border-black"
                            : "cursor-pointer border border-black hover:bg-blue-600 hover:text-white transition-colors"}>

                        {i + 1}
                    </PaginationLink>
                    </PaginationItem>
                ))}

                <PaginationItem>
                    <PaginationNext
                    onClick={() => {
                        if (paginaActual < totalPaginas - 1) setPaginaActual(paginaActual + 1)
                    }}

                    className={
                        paginaActual === totalPaginas - 1
                        ? "pointer-events-none opacity-50 border border-gray-200"
                        : "cursor-pointer border border-black hover:bg-blue-600 hover:text-white transition-colors"
                    }
                    />
                </PaginationItem>

                </PaginationContent>
            </Pagination>

        </div>
    </div>
  )
}