import pandas as pd
import json
import os
from datetime import datetime

# --- CONFIGURACIÓN DE RUTAS ---
# Donde quieres que aparezcan tus reportes finales
CARPETA_DESTINO = r'C:\Users\pc\Documents\Leads_Diarios'
# Donde tu página web guarda los datos crudos
ARCHIVO_JSON = r'C:\Users\pc\Documents\Paginas web\frontend\data\leads_acumulados.json'

def crear_excel():
    # 1. Verificar si existe el origen de datos
    if not os.path.exists(ARCHIVO_JSON):
        print(f"Aviso: No se encontró el archivo de datos en {ARCHIVO_JSON}. ¿Ya recibiste leads hoy?")
        return

    # 2. Crear la carpeta de destino si no existe
    if not os.path.exists(CARPETA_DESTINO):
        os.makedirs(CARPETA_DESTINO)
        print(f"Carpeta creada: {CARPETA_DESTINO}")

    try:
        # 3. Leer los datos del JSON (línea por línea)
        datos = []
        with open(ARCHIVO_JSON, 'r', encoding='utf-8') as f:
            for linea in f:
                if linea.strip():
                    datos.append(json.loads(linea))
        
        if not datos:
            print("El archivo está vacío.")
            return

        # 4. Convertir a Tabla (DataFrame)
        df = pd.DataFrame(datos)

        # 5. Generar nombre con fecha (Ej: Reporte_Leads_2026-05-09.xlsx)
        fecha_hoy = datetime.now().strftime('%Y-%m-%d')
        nombre_archivo = f'Reporte_Leads_{fecha_hoy}.xlsx'
        ruta_final = os.path.join(CARPETA_DESTINO, nombre_archivo)

        # 6. Exportar a Excel con formato
        df.to_excel(ruta_final, index=False)
        print(f"---")
        print(f"✅ EXCEL GENERADO EXITOSAMENTE")
        print(f"📁 Ubicación: {ruta_final}")
        print(f"---")

    except Exception as e:
        print(f"❌ Error al procesar el archivo: {e}")

if __name__ == "__main__":
    crear_excel()