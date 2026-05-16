import { NextResponse } from 'next/server';
import twilio from 'twilio';
import fs from 'fs';
import path from 'path';
import * as XLSX from 'xlsx';

export const dynamic = 'force-dynamic';

interface LeadExcel {
  'TIMESTAMP': string;
  'NOMBRE CLIENTE': string;
  'EMPRESA': string;
  'CORREO CORPORATIVO': string;
  'TELÉFONO': string;
  'INTERVENCIÓN SELECCIONADA': string;
  'ESCENARIO OPERATIVO': string;
}

export async function POST(request: Request) {
  console.log('🚀 [PROCESO CENTRAL] Petición entrante detectada.');
  
  let data;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: 'JSON inválido' }, { status: 400 });
  }

  const { nombre, empresa, correo, telefono, servicio, mensaje } = data;
  const timestampActual = new Date().toISOString();

  // =================================================================
  // PASO 1: REGISTRO INMEDIATO EN .NDJSON
  // =================================================================
  try {
    const dirDataPath = path.join(process.cwd(), 'data');
    const ndjsonFilePath = path.join(dirDataPath, 'leads_acumulados.ndjson');

    if (!fs.existsSync(dirDataPath)) {
      fs.mkdirSync(dirDataPath, { recursive: true });
    }

    const leadData = { timestamp: timestampActual, nombre, empresa, correo, telefono, servicio, mensaje };
    fs.appendFileSync(ndjsonFilePath, JSON.stringify(leadData) + '\n', 'utf-8');
    console.log('✅ [PASO 1] Grabado con éxito en leads_acumulados.ndjson');
  } catch (ndjsonError) {
    console.error('❌ [ERROR PASO 1] Fallo al escribir en .ndjson:', ndjsonError);
  }

  // =================================================================
  // PASO 2: ESCRITURA EN EXCEL (CON FILTRO ANTIBLOQUEO)
  // =================================================================
  try {
    const carpetaExcelDestino = 'C:\\Users\\pc\\Documents\\Paginas web\\Archivos Excel Formulario';
    let excelFilePath = path.join(carpetaExcelDestino, 'Leads_Consolidado.xlsx');

    if (!fs.existsSync(carpetaExcelDestino)) {
      fs.mkdirSync(carpetaExcelDestino, { recursive: true });
    }

    const workbook = XLSX.utils.book_new();
    let datosExistentes: LeadExcel[] = [];

    const nuevaFilaExcel: LeadExcel = {
      'TIMESTAMP': timestampActual,
      'NOMBRE CLIENTE': nombre || 'No especificado',
      'EMPRESA': empresa || 'No especificada',
      'CORREO CORPORATIVO': correo || 'No especificado',
      'TELÉFONO': telefono || 'No especificado',
      'INTERVENCIÓN SELECCIONADA': servicio || 'Contacto General',
      'ESCENARIO OPERATIVO': mensaje || 'Sin mensaje adicional'
    };

    if (fs.existsSync(excelFilePath)) {
      try {
        const existingWorkbook = XLSX.readFile(excelFilePath);
        const nombreHoja = existingWorkbook.SheetNames[0];
        datosExistentes = XLSX.utils.sheet_to_json<LeadExcel>(existingWorkbook.Sheets[nombreHoja]);
        console.log(`📊 [EXCEL] Archivo base leído de forma correcta. Registros: ${datosExistentes.length}`);
      } catch {
        console.error('⚠️ [AVISO EXCEL] Archivo bloqueado. Generando persistencia en archivo alterno.');
        excelFilePath = path.join(carpetaExcelDestino, `Leads_Respaldo_${new Date().getTime()}.xlsx`);
        datosExistentes = [];
      }
    }

    datosExistentes.push(nuevaFilaExcel);
    const nuevaHoja = XLSX.utils.json_to_sheet(datosExistentes);
    XLSX.utils.book_append_sheet(workbook, nuevaHoja, 'Leads Activos');

    const excelBuffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });
    fs.writeFileSync(excelFilePath, excelBuffer);
    console.log(`✅ [PASO 2] Excel procesado con éxito en: ${excelFilePath}`);
  } catch (excelError) {
    console.error('❌ [ERROR PASO 2] Error controlado en módulo de Excel:', excelError);
  }

  // =================================================================
  // PASO 3: NOTIFICACIÓN WHATSAPP VÍA TWILIO
  // =================================================================
  try {
    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const authToken = process.env.TWILIO_AUTH_TOKEN;
    const whatsappNumber = process.env.TWILIO_WHATSAPP_NUMBER;

    if (!accountSid || !authToken || !whatsappNumber) {
      console.error('⚠️ [TWILIO] Variables de entorno ausentes en .env.local');
    } else if (telefono) {
      const client = twilio(accountSid, authToken);
      const numeroDestino = telefono.startsWith('+') ? telefono : `+57${telefono}`;
      const cuerpoMensaje = `Hola ${nombre}, gracias por registrarte en Rodríguez & Associates. Hemos recibido tu solicitud para la intervención de: ${servicio || 'Contacto General'}. Pronto nos comunicaremos contigo.`;

      console.log(`📤 [TWILIO] Despachando notificación a whatsapp:${numeroDestino}...`);
      
      await client.messages.create({
        from: `whatsapp:${whatsappNumber}`,
        body: cuerpoMensaje,
        to: `whatsapp:${numeroDestino}`
      });
      console.log('✅ [PASO 3] WhatsApp enviado de forma exitosa.');
    }
  } catch (twilioError) {
    console.error('❌ [ERROR PASO 3] Error al disparar el gateway de Twilio:', twilioError);
  }

  return NextResponse.json({ success: true, message: 'Flujo de datos procesado de forma resiliente.' });
}