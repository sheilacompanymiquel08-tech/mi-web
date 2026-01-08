import { useState } from "react"; 
import { useNavigate } from "react-router";
import { ArrowLeft, Loader2, Phone, Mail, MapPin, Instagram, Linkedin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils"; 
import { format } from "date-fns"; 
import { es } from "date-fns/locale";

// IMPORTAMOS EL ALERT DIALOG (Ventana modal)
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export const Contacto = () => {
  const navigate = useNavigate();
  
  // Estados
  const [estLoading, setEstLoading] = useState(false);
  const [fecha, setFecha] = useState<Date | undefined>(undefined);
  const [dialogOpen, setDialogOpen] = useState(false); // Controla si se ve la ventana

  // funcion para enviar el formulario
  const enviarFormulario = (e: any) => {
    e.preventDefault(); 
    
    // console.log("Enviando..."); 
    
    setEstLoading(true);

    // Simulamos envio...
    setTimeout(() => {
        setEstLoading(false);
      
      // CAMBIO: En vez de toast o alert(), abrimos el Dialog
      setDialogOpen(true);

    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col">
      
      {/* cabecera */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 px-6 py-4 flex justify-between items-center shadow-sm">
        <h1 
        className="text-xl font-bold tracking-tight"
        onClick={() => navigate('/portfolio')}
        
        >
            Sheila <span className="text-blue-600">Company</span>
        </h1>
          <button 
            onClick={() => navigate('/portfolio')}
            className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors font-medium text-sm"
        >
            <ArrowLeft size={18} /> Volver
        </button>
      </header>

      {/* cuerpo de la pagina */}
      <section className="flex-1 container mx-auto px-4 py-12 max-w-6xl">
        
        <div className="text-center mb-12">
            <h1 className="text-4xl font-black text-slate-900 mb-4">CONTACTO & RESERVAS</h1>
          <p className="text-slate-500 text-lg">¿Tienes una idea en mente? Cuéntamela y hagámosla realidad.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
            
            {/* IZQUIERDA: MAPA */}
            <div className="w-full lg:w-1/2 space-y-4">
              
              <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                  <h1 className="font-bold text-lg flex items-center gap-2 text-slate-800">
                      <MapPin className="text-blue-600" /> Estudio de Tatuaje
                  </h1>
                  <p className="text-slate-500 text-sm">Aquí es donde realizo las sesiones de tatuaje.</p>
              </div>

                <div className="rounded-2xl overflow-hidden shadow-lg border-4 border-white h-[500px] bg-slate-200">
                <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d49269.80408404291!2d-0.4161300783203088!3d39.48372270000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd60488259073375%3A0xfb410ba707ca33c9!2sUPV%20-%20Facultad%20de%20Bellas%20Artes%20BBAA!5e0!3m2!1ses!2ses!4v1763031927111!5m2!1ses!2ses" 
                    className="w-full h-full"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Mapa Ubicación"
                ></iframe>
              </div>
            </div>

            
            {/* DERECHA: FORMULARIO */}
            <div className="w-full lg:w-1/2">
              <form 
                onSubmit={enviarFormulario}
                className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-slate-100 space-y-6"
              >
                
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="nombre" className="font-bold">Nombre</Label>
                      <Input id="nombre" placeholder="Tu nombre" required className="bg-slate-50 border-slate-200" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="apellidos" className="font-bold">Apellidos</Label>
                        <Input id="apellidos" placeholder="Tus apellidos" required className="bg-slate-50 border-slate-200" />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="email" className="font-bold">Email</Label>
                    <Input id="email" type="email" placeholder="hola@ejemplo.com" required className="bg-slate-50 border-slate-200" />
                </div>

                {/* Desplegable */}
                <div className="space-y-2">
                  <Label className="font-bold">¿Qué necesitas?</Label>
                    <Select required>
                        <SelectTrigger className="bg-slate-50 border-slate-200">
                            <SelectValue placeholder="Selecciona una opción" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="tatuaje">Concretar fecha para un Tatuaje</SelectItem>
                            <SelectItem value="ilustracion">Contratar como Ilustradora para evento</SelectItem>
                            <SelectItem value="encargo">Encargar una obra personalizada</SelectItem>
                            <SelectItem value="otros">Otros / Consulta general</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* Calendario */}
                <div className="space-y-2">
                    <Label className="font-bold">Fecha preferente <span className="text-slate-400 font-normal text-xs">(Opcional)</span></Label>
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button
                                variant={"outline"}
                                className={cn(
                                    "w-full justify-start text-left font-normal bg-slate-50 border-slate-200",
                                    !fecha && "text-muted-foreground"
                                )}
                            >
                                <span className="mr-2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-calendar-icon lucide-calendar"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg></span>
                                {fecha ? format(fecha, "PPP", { locale: es }) : <span>Selecciona una fecha</span>}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                                mode="single"
                                selected={fecha}
                                onSelect={setFecha}
                                initialFocus
                                showOutsideDays={false} // ESTO OCULTA LOS DÍAS DE OTROS MESES
                                className="rounded-md border"
                            />
                        </PopoverContent>
                    </Popover>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="mensaje" className="font-bold">Detalles</Label>
                    <textarea 
                        id="mensaje" 
                        className="flex w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 min-h-[100px]"
                        placeholder="Cuéntame un poco más sobre tu idea, tamaño, zona del cuerpo, o tipo de evento..."
                    ></textarea>
                </div>

                <Button 
                    type="submit" 
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-6 text-lg transition-all shadow-md hover:shadow-lg"
                    disabled={estLoading}
                >
                    {estLoading ? (
                        <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Enviando...
                        </>
                    ) : (
                        <>
                            Enviar Solicitud <Send className="ml-2 h-5 w-5" />
                        </>
                    )}
                </Button>

              </form>
            </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-slate-300 py-12 mt-12 border-t border-slate-800">
        <div className="container mx-auto px-6 flex flex-col md:flex-row md:justify-between gap-8 max-w-6xl">

          <div className="space-y-4 text-center md:text-left">
            <h1 className="text-xl font-bold text-white mb-4">Información de contacto</h1>
            <div className="space-y-3">
              <p className="flex items-center gap-3 justify-center md:justify-start hover:text-white transition-colors">
                <Phone className="w-5 h-5 text-blue-500"/> +34 687 83 63 87
              </p>
              <p className="flex items-center gap-3 justify-center md:justify-start hover:text-white transition-colors">
                <Mail className="w-5 h-5 text-blue-500"/> sheilacompanymiquel08@gmail.com
              </p>
              <p className="flex items-center gap-3 justify-center md:justify-start hover:text-white transition-colors">
                <MapPin className="w-5 h-5 text-blue-500"/> Valencia, España
              </p>
            </div>
          </div>
          
          <div className="space-y-4 text-center md:text-left">
            <h1 className="text-xl font-bold text-white mb-4">Redes Sociales</h1>
            <div className="flex gap-6 justify-center md:justify-start">
              <a href="#" className="bg-slate-800 p-3 rounded-full hover:bg-pink-600 hover:text-white transition-all"><Instagram className="w-6 h-6" /></a>
              <a href="#" className="bg-slate-800 p-3 rounded-full hover:bg-blue-700 hover:text-white transition-all"><Linkedin className="w-6 h-6" /></a>
            </div>
          </div>

        </div>
        <div className="text-center text-slate-600 text-sm mt-12 pt-8 border-t border-slate-800">
            All Rights Reserved - This app was done by Sheila Company
        </div>
      </footer>
      
      {/* VENTANA DE ALERTA (DIALOG) */}
      <AlertDialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl font-bold text-green-600">¡Mensaje Enviado!</AlertDialogTitle>
            <AlertDialogDescription className="text-lg text-slate-600">
              Gracias por tu interés. He recibido tu solicitud correctamente. 
              <br/><br/>
              Me pondré en contacto contigo a través del email que has facilitado lo antes posible.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction 
                onClick={() => navigate('/portfolio')}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold"
            >
                Volver al Portfolio
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

    </div>
  )
}