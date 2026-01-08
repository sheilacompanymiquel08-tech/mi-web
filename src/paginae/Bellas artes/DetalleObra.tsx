import { useParams, useNavigate } from "react-router";
import { obras } from "./data";
import { useState } from "react";
import { ArrowLeft, Send, Menu, X } from "lucide-react";

export const DetalleObra = () => {
    
    const { id } = useParams();
    const navigate = useNavigate();
    const [menuAbierto, setMenuAbierto] = useState(false);
    
    const obra = obras.find(item => item.id === Number(id));

    const irA = (ruta: string) => {
        navigate(ruta);
        setMenuAbierto(false);
    };

    if (!obra) {
        return <div className="text-center mt-20">Obra no encontrada</div>;
    }

    return (
        <div className="relative min-h-screen bg-white text-slate-900 font-sans pb-16">
            
            <div 
                className={`fixed inset-y-0 left-0 z-50 w-80 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out ${menuAbierto ? 'translate-x-0' : '-translate-x-full'}`}
            >
                <div className="flex flex-col h-full p-8">
                    <div className="flex justify-end mb-12">
                        <button onClick={() => setMenuAbierto(false)} className="text-gray-400 hover:text-fuchsia-600 transition-colors">
                            <X size={32} />
                        </button>
                    </div>
                    <div className="flex flex-col gap-8">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Navegación</p>
                        <span onClick={() => irA('/portfolio')} className="text-2xl font-light text-gray-800 cursor-pointer hover:text-fuchsia-600 hover:translate-x-2 transition-all duration-300">Portfolio</span>
                        <span onClick={() => irA('/acuarelas')} className="text-2xl font-light text-gray-800 cursor-pointer hover:text-fuchsia-600 hover:translate-x-2 transition-all duration-300">Bellas Artes</span>
                        <span onClick={() => irA('/oleosyacrilicos')} className="text-2xl font-light text-gray-800 cursor-pointer hover:text-fuchsia-600 hover:translate-x-2 transition-all duration-300">Ilustraciones</span>
                        <span onClick={() => irA('/tatuajes')} className="text-2xl font-light text-gray-800 cursor-pointer hover:text-fuchsia-600 hover:translate-x-2 transition-all duration-300">Tatuajes</span>
                    </div>
                </div>
            </div>

            {menuAbierto && (
                <div className="fixed inset-0 bg-black/20 z-40 backdrop-blur-sm" onClick={() => setMenuAbierto(false)}/>
            )}


            <div className="relative flex items-center justify-between py-4 px-6 md:px-12 max-w-[1400px] mx-auto z-30">
                <div className="flex items-center gap-6">
                    <button className="text-gray-700 hover:text-fuchsia-600 transition-colors p-1" onClick={() => setMenuAbierto(true)}>
                        <Menu size={32} strokeWidth={2} />
                    </button>
                    <button onClick={() => navigate('/contacto')} className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-full font-bold text-sm shadow-md hover:bg-blue-700 transition-colors">
                        <Send size={16} /> CONTACTO
                    </button>
                </div>
                <button onClick={() => navigate('/acuarelas')} className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-gray-500 hover:text-blue-600 transition-colors">
                    <ArrowLeft size={16} /> Volver
                </button>
            </div>

            <div className="flex flex-col lg:flex-row gap-12 max-w-[1300px] mx-auto mt-10 px-6 items-start">
                

                <div className="w-full lg:flex-[1.6]">

                    <div className="shadow-2xl">
                        <img 
                            src={`/mi-web/pinturas/${obra.imagen}`} 
                            alt={obra.titulo}
                            className="w-full h-auto object-cover block"
                        />
                    </div>
                </div>


                <div className="w-full lg:flex-1 flex flex-col gap-6 pt-4 lg:pt-0">
                    
                    <div>
                        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-2 leading-tight">
                            {obra.titulo}
                        </h1>
                        <div className="h-1 w-20 bg-fuchsia-600 mb-4"></div> 
                        <p className="text-xl font-medium text-blue-700 uppercase tracking-widest">
                            {obra.tecnica}
                        </p>
                    </div>

                    <div className="text-gray-600 leading-relaxed text-lg font-light text-justify">
                        {obra.descripcion}
                    </div>

                </div>

            </div>

        </div>
    );
};