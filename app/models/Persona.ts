// Define la estructura de datos de una persona
// Al tenerlo en models/, si mañana agregas más campos, solo cambias aquí
export interface Persona {
  nombre: string;
  ocupacion: string;
  pais: string;
}

// Los datos también viven aquí como constante
export const listaPersonas: Persona[] = [
  { nombre: "Carlos López",    ocupacion: "Ingeniero",  pais: "Honduras"    },
  { nombre: "María Pérez",     ocupacion: "Doctora",     pais: "Guatemala"   },
  { nombre: "Juan Martínez",   ocupacion: "Abogado",    pais: "México"      },
  { nombre: "Ana García",      ocupacion: "Diseñadora", pais: "Colombia"    },
  { nombre: "Luis Rodríguez",  ocupacion: "Contador",   pais: "El Salvador" },
];