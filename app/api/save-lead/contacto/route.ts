import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  console.log('🚀 [API CONTACTO] Procesando mensaje ordinario...');
  try {
    const data = await request.json();
    const timestampActual = new Date().toISOString();

    const dirDataPath = path.join(process.cwd(), 'data');
    const ndjsonFilePath = path.join(dirDataPath, 'leads_acumulados.ndjson');

    if (!fs.existsSync(dirDataPath)) {
      fs.mkdirSync(dirDataPath, { recursive: true });
    }

    // Guardamos la data tal cual venga del formulario de contacto
    const registroContacto = {
      timestamp: timestampActual,
      ...data
    };

    fs.appendFileSync(ndjsonFilePath, JSON.stringify(registroContacto) + '\n', 'utf-8');
    console.log('✅ [Contacto] Registro guardado con éxito en .ndjson');

    return NextResponse.json({ success: true, message: 'Mensaje de contacto almacenado.' });

  } catch (error) {
    console.error('❌ Error en el core de la API de contacto:', error);
    return NextResponse.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}