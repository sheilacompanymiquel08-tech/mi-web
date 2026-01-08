import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Mail, Phone, MapPin, Send, Menu, X } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import "../inicio/estilus.css" 


interface Idioma {
  nombre: string;
  nivel: string;
}

interface SoftwareSkill {
  nombre: string;
  estilo: string;
}

interface ExperienciaItem {
  id: number;
  titulo: string;
  lugar: string;
  desc: string;
  borderClass: string;
  esActual: boolean;
}

export const Portfolio = () => {
  const navigate = useNavigate();
  const [menuAbierto, setMenuAbierto] = useState(false);


  const idiomas: Idioma[] = [
    { nombre: "Español", nivel: "Nativo" },
    { nombre: "Valenciano", nivel: "Nativo" },
    { nombre: "Inglés", nivel: "Alto" },
    { nombre: "Portugués", nivel: "Medio" },
  ];

  const software: SoftwareSkill[] = [
    { nombre: "Photoshop", estilo: "estilo-photoshop" },
    { nombre: "Illustrator", estilo: "estilo-illustrator" },
    { nombre: "InDesign", estilo: "estilo-indesign" },
    { nombre: "React", estilo: "estilo-react" },
  ];

  const formacion: ExperienciaItem[] = [
    {
      id: 1,
      titulo: "Grado en Bellas Artes",
      lugar: "Universitat Politécnica de València | 2021 - Actualidad",
      desc: "Estudiante de cuarto curso (21 años). Formación sólida con enfoque técnico en pintura, dibujo y fotografía.",
      borderClass: "borde-azul",
      esActual: true 
    },
    {
      id: 2,
      titulo: "Bachiller Artístico",
      lugar: "Escuela de Arte | 2020 - 2022",
      desc: "Base académica especializada en artes plásticas.",
      borderClass: "borde-gris",
      esActual: false
    },
    {
      id: 3,
      titulo: "Curso de Contabilidad",
      lugar: "Formación Complementaria | 2023",
      desc: "Curso de iniciación a la contabilidad derivado de la experiencia administrativa.",
      borderClass: "borde-verde",
      esActual: false
    }
  ];

  const experiencia: ExperienciaItem[] = [
    {
      id: 1,
      titulo: "Tatuadora",
      lugar: "Autónoma | 2023 - Presente",
      desc: "Actividad profesional que supone un reto constante. El dominio de la línea y la precisión en este medio permanente han perfeccionado mi dibujo académico.",
      borderClass: "borde-oscuro",
      esActual: true
    },
    {
      id: 2,
      titulo: "Ilustradora Digital para Eventos",
      lugar: "Freelance | 2024 - Presente",
      desc: "Diseño de ilustraciones para eventos sociales. Esta experiencia ha mejorado mi técnica digital, productividad y capacidad de adaptación a las necesidades del cliente.",
      borderClass: "borde-morado",
      esActual: true
    },
    {
      id: 3,
      titulo: "Auxiliar Administrativo",
      lugar: "Experiencia Laboral | 2022 - Presente",
      desc: "Gestión administrativa y soporte, experiencia que complementó mi formación con conocimientos contables.",
      borderClass: "borde-naranja",
      esActual: true
    }
  ];

  const irA = (ruta: string) => {
    navigate(ruta);
    setMenuAbierto(false);
  };

  const linksNavegacion = [
    { label: "Portfolio", ruta: "/portfolio" },
    { label: "Bellas Artes", ruta: "/acuarelas" },
    { label: "Ilustraciones", ruta: "/oleosyacrilicos" },
    { label: "Tatuajes", ruta:  "/tatuajes" },
  ];

  return (
    
    <div className="portfolio-contenedor relative">
      
      <div 
        className={`md:hidden fixed  inset-y-0 left-0 z-100 w-80 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out ${menuAbierto ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className=" flex flex-col h-full p-8">
            <div className="flex justify-end mb-12">

                <button 
                    onClick={() => setMenuAbierto(false)}
                    className="text-gray-400 hover:text-fuchsia-600 transition-colors">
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
                        onClick={() => irA(link.ruta)} 
                        className="text-2xl font-light text-gray-800 cursor-pointer hover:text-fuchsia-600 hover:translate-x-2 transition-all duration-300">
                        {link.label}
                    </span>
                ))}
            </div>

            <div className="mt-auto pt-8 border-t border-gray-100">
                <p className="text-sm text-gray-400">By Sheila Company</p>

            </div>
        </div>

      </div>


      {menuAbierto && (

        <div 
            className=" md:hidden fixed inset-0 bg-black/20 z-90 backdrop-blur-sm"
            onClick={() => setMenuAbierto(false)}
        />
      )}


      <div className="barra-superior relative flex items-center justify-between py-4 px-6 z-50">
        
        <div className=" flex items-center gap-6 md:gap-8">
            
            <button 
                className="md:hidden text-gray-700 hover:text-fuchsia-600 transition-colors p-1 " 
                onClick={() => setMenuAbierto(true)}
                aria-label="Abrir menú">
                <Menu size={32} strokeWidth={2} />
            </button>


            <button 
                onClick={() => navigate('/contacto')}
                className="btn-contacto flex items-center gap-2 font-medium text-sm text-gray-700 hover:text-black transition-colors">
                <Send size={16} /> <span className="hidden sm:inline " >CONTACTO</span>

            </button>

            <nav className="hidden md:flex items-center gap-6">
                
                <div className="h-4 w-px bg-gray-300 mx-2" ></div>

                {linksNavegacion.map((link) => (
                    <button 
                        key={link.ruta}
                        onClick={() => navigate(link.ruta)}
                        className="text-sm font-medium text-gray-600 hover:text-fuchsia-600 transition-colors uppercase tracking-wide">
                        {link.label}
                    </button>

                ))}
            </nav>
        </div>

        <button 
            onClick={() => navigate('/home')}
            className="btn-volver flex  items-center gap-2 font-medium text-sm text-gray-700 hover:text-black transition-colors">
            <ArrowLeft size={16} /> Volver
        </button>
      </div>


      <div className="cabecera-principal pt-8 pb-12 px-6 md:px-12 lg:px-24">
        <div className="cabecera-contenido max-w-6xl mx-auto">
            <div className="cabecera-izquierda">
                <h1 className="titulo-principal text-4xl md:text-5xl font-black tracking-tight text-gray-900 mb-2">
                    SHEILA <span className="text-fuchsia-600 ">COMPANY</span>
                </h1>
                <p className="subtitulo-principal text-xl text-gray-600 font-light">
                    Estudiante de Bellas Artes en la UPV
                </p>
            </div>

            <div className="cabecera-derecha  hidden md:block "></div>
        </div>
      </div>



      <div className="grid-contenido">
        

        <div className="columna-perfil">
            <div className="contenedor-foto">
                <img className="imagen-animada" src="./imagines/IMG_8400.jpg" alt="Sheila Company" />
            </div>
            <div className="texto-bio">
                 <p>
                    Soy estudiante de cuarto año de Bellas Artes (21 años) en la UPV. Poseo una sólida formación y una auténtica pasión por la pintura, el dibujo y la fotografía.
                 </p>
            </div>
            <Accordion type="single" collapsible className="w-full" defaultValue="contacto">
            <AccordionItem value="contacto" className="item-acordeon">
                <AccordionTrigger className="trigger-acordeon-simple">CONTACTO</AccordionTrigger>
                <AccordionContent className="pb-4">
                  <div className="lista-contacto">
                    <div className="fila-contacto">
                        <div className="icono-contacto bg-azul"><Mail size={16}/></div>
                        <span>sheilacompanymiquel08@gmail.com</span>
                    </div>
                    <div className="fila-contacto">
                        <div className="icono-contacto bg-verde"><Phone size={16}/></div>
                        <span>+34 687 83 63 87</span>
                    </div>
                    <div className="fila-contacto">
                        <div className="icono-contacto bg-rojo"><MapPin size={16}/></div>
                        <span>Valencia, España</span>
                    </div>
                </div>
                </AccordionContent>
            </AccordionItem>
            </Accordion>
        </div>

        <div className="columna-info">
            <Accordion type="single" collapsible className="w-full" defaultValue="formacion">
                <AccordionItem value="formacion" className="item-acordeon">
                    <AccordionTrigger className="trigger-acordeon-grande">
                    <div className="flex items-center gap-3">
                        <span className="badge-numero badge-azul">1</span>
                        FORMACIÓN
                    </div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-4">
                        <div className="timeline-container border-l-0">
                            {formacion.map((item) => (
                                <div key={item.id} className="timeline-item">
                                <div className={`timeline-dot ${item.borderClass}`}></div>
                                <div className="timeline-header">
                                    <h4 className="timeline-titulo">{item.titulo}</h4>
                                    {item.esActual && <Badge className="badge-estado estado-azul">ACTUAL</Badge>}
                                </div>
                                <p className="timeline-lugar">{item.lugar}</p>
                                <p className="timeline-desc">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>

            <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="idiomas" className="item-acordeon">
                    <AccordionTrigger className="trigger-acordeon-simple">IDIOMAS</AccordionTrigger>
                    <AccordionContent>
                    <ul className="lista-idiomas">
                        {idiomas.map((idioma, index) => (
                        <li key={index} className="item-idioma">
                            <span>{idioma.nombre}</span>
                            <span className="nivel-idioma">{idioma.nivel}</span>
                        </li>
                        ))}
                    </ul>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>


        <div className="columna-info">
            <Accordion type="single" collapsible className="w-full" defaultValue="experiencia">
                <AccordionItem value="experiencia" className="item-acordeon">
                    <AccordionTrigger className="trigger-acordeon-grande">
                        <div className="flex items-center gap-3">
                            <span className="badge-numero badge-oscuro">2</span>
                            EXPERIENCIA
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-4">

                   <div className="timeline-container border-l-0">
                    {experiencia.map((item) => (
                        <div key={item.id} className="timeline-item">
                            <div className={`timeline-dot ${item.borderClass}`}></div>
                            <div className="timeline-header">
                                <h4 className="timeline-titulo">{item.titulo}</h4>
                                {item.esActual && <Badge className="badge-estado estado-verde">ACTIVO</Badge>}
                            </div>
                            <p className="timeline-lugar">{item.lugar}</p>
                            <p className="timeline-desc">{item.desc}</p>
                        </div>
                    ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>

            <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="software" className="item-acordeon">
                <AccordionTrigger className="trigger-acordeon-simple">SOFTWARE</AccordionTrigger>
                <AccordionContent>
                <div className="grid-software">
                    {software.map((prog, index) => (
                        <Badge key={index} className={`badge-software ${prog.estilo}`}>
                            {prog.nombre}
                        </Badge>
                    ))}
                </div>
            </AccordionContent>
            </AccordionItem>
        </Accordion>
        </div>

      </div>
    </div>
  )
}