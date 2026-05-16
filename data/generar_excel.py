import pandas as pd
import json
import os
from datetime import datetime, timedelta

# --- CONFIGURACIÓN DE RUTAS ---
CARPETA_DESTINO = r'C:\Users\pc\Documents\Paginas web\Archivos Excel Formulario'
ARCHIVO_JSON = r'C:\Users\pc\Documents\Paginas web\frontend\data\leads_acumulados.ndjson'

def crear_excel_diario():
    # 1. Verificar origen de datos
    if not os.path.exists(ARCHIVO_JSON):
        print(f"Aviso: No existe el archivo JSON en {ARCHIVO_JSON}")
        return

    # 2. Definir la fecha de "Ayer" (lo que vamos a procesar)
    # Si el script corre el 10 de mayo a las 6am, buscará registros del 09 de mayo
    ayer = (datetime.now() - timedelta(days=1)).strftime('%d/%m/%Y')
    fecha_archivo = (datetime.now() - timedelta(days=1)).strftime('%Y-%m-%d')

    try:
        datos_ayer = []
        with open(ARCHIVO_JSON, 'r', encoding='utf-8') as f:
            for linea in f:
                if linea.strip():
                    registro = json.loads(linea)
                    # Filtramos: Solo registros cuya 'fecha_registro' contenga la fecha de ayer
                    # Nota: Asegúrate que tu API guarde la fecha en formato DD/MM/YYYY
                    if ayer in registro.get('fecha_registro', ''):
                        datos_ayer.append(registro)
        
        if not datos_ayer:
            print(f"No se encontraron leads registrados ayer ({ayer}).")
            return

        # 3. Crear carpeta si no existe
        if not os.path.exists(CARPETA_DESTINO):
            os.makedirs(CARPETA_DESTINO)

        # 4. Generar Excel
        df = pd.DataFrame(datos_ayer)
        nombre_archivo = f'Reporte_Leads_Corte_{fecha_archivo}.xlsx'
        ruta_final = os.path.join(CARPETA_DESTINO, nombre_archivo)

        # Estilo básico y guardado
        df.to_excel(ruta_final, index=False)
        
        print(f"---")
        print(f"✅ REPORTE DIARIO GENERADO (Corte: {ayer})")
        print(f"📁 Archivo: {nombre_archivo}")
        print(f"📍 Carpeta: {CARPETA_DESTINO}")
        print(f"---")

    except Exception as e:
        print(f"❌ Error al procesar: {e}")

if __name__ == "__main__":
    crear_excel_diario()