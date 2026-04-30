"use client";
import { useState, useEffect } from "react"; 
// Importamos la interfaz para tipar los props correctamente
import { Persona } from "../models/Persona";

// El componente hijo recibe un objeto Persona completo via props
type Props = {persona: Persona;};

export default function Tarjeta({ persona }: Props) {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "10px",
      padding: "20px",
      margin: "10px",
      width: "200px",
      boxShadow: "2px 2px 8px rgba(0,0,0,0.1)",
      display: "inline-block",
      textAlign: "center",
    }}>
      <h3>{persona.nombre}</h3>
      <p><strong>Ocupación:</strong> {persona.ocupacion}</p>
      <p><strong>País:</strong> {persona.pais}</p>
    </div>
  );
}