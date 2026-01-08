import "./estilus.css"
import { useNavigate } from "react-router" 
import { Instagram, Linkedin, Mail } from "lucide-react"

export const Inicio = () => {
  const navigate = useNavigate();

  return (
    <>

      <div className="min-h-screen bg-linear-to-br from-blue-300 via-slate-200 to-gray-100 flex flex-col items-center justify-center p-4 w-full gap-8 "> 
        


        <div className="text-center space-y-2 animate-in fade-in slide-in-from-top-5 duration-700 z-10">

            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 tracking-tight drop-shadow-sm">
                Portfolio Personal
            </h1>

            <p className="text-slate-700 text-lg md:text-xl font-light">
                Haz click en la imagen para saber más
            </p>

        </div>

        <div className="flex flex-col md:flex-row items-center gap-10 bg-gray-900/90 p-12 rounded-3xl border border-gray-700 shadow-2xl max-w-5xl w-full backdrop-blur-sm z-10">
          
          <div 
              onClick={() => navigate('/portfolio')}
              className="relative group shrink-0 w-[250px] h-[250px] md:w-80 md:h-80 rounded-full border-4 border-blue-500/30 shadow-lg overflow-hidden cursor-pointer"
          >
            <img 
              className="imagen-animada" 
              src="./imagines/IMG_8400.jpg" 
              alt="Sheila Company" 
            />

            <div className=" absolute inset-0 flex items-center justify-center bg-blue-600/60 opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm">
               <span className="text-white font-bold text-2xl tracking-widest uppercase transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  Conóceme
              </span>
            </div>
          </div>


          <div className="text-center md:text-left space-y-6 text-white flex-1">
             
             <div>

                <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-2">
                    Sheila <span className="text-blue-400">Company Miquel</span>
                </h1>

                <p className="text-xl md:text-2xl text-gray-300 font-light">
                    Estudiante de la <span className="font-semibold text-blue-200">Universitat Politécnica de València</span>
                </p>

             </div>

             <div className="flex items-center justify-center md:justify-start gap-4 pt-4 border-t border-gray-700">

                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-2 bg-gray-800 rounded-full hover:bg-pink-600 hover:text-white transition-colors">
                    <Instagram className="w-6 h-6" />
                </a>

                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 bg-gray-800 rounded-full hover:bg-blue-700 hover:text-white transition-colors">
                    <Linkedin className="w-6 h-6" />
                </a>

                <a href="mailto:sheilacompanymiquel08@gmail.com" className="p-2 bg-gray-800 rounded-full hover:bg-red-500 hover:text-white transition-colors">
                    <Mail className="w-6 h-6" />
                </a>

             </div>

          </div>

        </div>

      </div>
    </>
  )
}