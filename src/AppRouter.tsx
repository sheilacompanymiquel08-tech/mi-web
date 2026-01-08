import { BrowserRouter, Navigate, Route, Routes } from "react-router"
import { Inicio, OleosYAcrilicos, Portfolio, Tatuajes } from "./paginae";
import { Contacto } from "./paginae/contacto/Contacto";
import { Acuarelas } from "./paginae/Bellas artes/Acuarelas";
import { DetalleObra } from "./paginae/Bellas artes/DetalleObra";

export const AppRouter = () => {

    return (
        <BrowserRouter basename="/mi-web/">

        <Routes>

            <Route path='/' element={<Inicio />} />
            <Route path="*" element={<Navigate to='/' />}/>

            <Route path='/portfolio' element={<Portfolio />} />

            <Route path="/contacto" element={<Contacto />} />

            <Route path="/oleosyacrilicos" element={<OleosYAcrilicos />} />

            <Route path="/tatuajes" element={<Tatuajes />} />

            <Route path="/acuarelas" element={<Acuarelas />} />

            <Route path="/obras/detalle/:id" element={<DetalleObra />} />

        </Routes>
        
        </BrowserRouter>
    )

}