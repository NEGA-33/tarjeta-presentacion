"use client";

import { useState, useEffect } from "react";
import { Persona, listaPersonas } from "./models/Persona";
import Tarjeta from "./components/Tarjeta";

export default function Home() {
  // useState tipado con la interfaz Persona desde models/
  const [tarjetas, setTarjetas] = useState<Persona[]>([]);

  // useEffect carga la lista al iniciar el componente
  useEffect(() => {
    setTarjetas(listaPersonas);
  }, []);
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
       <h1>Tarjetas de Presentación</h1>
      <div>
        {/* Por cada persona en el arreglo, se genera un componente Tarjeta hijo */}
        {tarjetas.map((persona, index) => (
          <Tarjeta key={index} persona={persona} />
        ))}
      </div>
    </div>
  );
}
