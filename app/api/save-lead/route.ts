import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    
    // Ruta hacia la carpeta 'data' en la raíz de tu proyecto
    const folderPath = path.join(process.cwd(), 'data');
    const filePath = path.join(folderPath, 'leads_acumulados.json');

    // Crear la carpeta si no existe
    if (!fs.existsSync(folderPath)) {
      fs.mkdirSync(folderPath, { recursive: true });
    }

    // CREACIÓN DEL REGISTRO
    const registro = {
      ...data,
      // Cambiamos 'fecha_sistema' por 'fecha_registro' para que Python lo reconozca
      fecha_registro: new Date().toLocaleString('es-CO', { timeZone: 'America/Bogota' }),
      timestamp: Date.now() 
    };

    // Guardar usando UTF-8 para evitar errores con tildes (como en "Optimización")
    fs.appendFileSync(filePath, JSON.stringify(registro) + '\n', 'utf8');
    
    return NextResponse.json({ message: "Guardado exitosamente en el servidor local" }, { status: 200 });

  } catch (error) {
    console.error("Error guardando lead:", error);
    return NextResponse.json({ error: "Error interno en el servidor local" }, { status: 500 });
  }
}