import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    
    // Definimos la ruta de la carpeta 'data' en la raíz del proyecto
    const folderPath = path.join(process.cwd(), 'data');
    const filePath = path.join(folderPath, 'leads_acumulados.json');

    // Si la carpeta 'data' no existe, la creamos
    if (!fs.existsSync(folderPath)) {
      fs.mkdirSync(folderPath, { recursive: true });
    }

    // Agregamos la fecha de registro al objeto
    const nuevoRegistro = {
      ...data,
      fecha_registro: new Date().toLocaleString('es-CO'),
    };

    // Guardamos en el archivo JSON (append para no borrar los anteriores)
    fs.appendFileSync(filePath, JSON.stringify(nuevoRegistro) + '\n');

    return NextResponse.json({ message: "Lead guardado localmente" }, { status: 200 });
    
  } catch (error) {
    console.error("Error en API local:", error);
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}