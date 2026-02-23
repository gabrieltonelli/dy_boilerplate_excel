# Contexto del Proyecto: Excel Admin Boilerplate

## Propósito
Este proyecto es una plantilla (boilerplate) para que otros integrantes del equipo puedan implementar sistemas CRUD (Create, Read, Update, Delete) simples utilizando un archivo Excel como base de datos. Está pensado como una alternativa a plataformas "no-code" como AppSheet.

## Arquitectura
- **Frontend**: React con Next.js (App Router).
- **Backend**: API Routes de Next.js para lectura/escritura de Excel.
- **UI**: Material UI (MUI) con Dark Mode forzado.
- **Base de Datos**: Archivo `.xlsx` local o compartido hospedado en el servidor/entorno.

## Variables Críticas
- `EXCEL_PATH`: Ruta al archivo excel dentro de la carpeta `/data`.
- `ENABLE_M365_AUTH`: Boolean para activar el login con Microsoft.
- `AZURE_AD_CLIENT_ID` / `SECRET`: Credenciales para login corporativo.

## Reglas para el Agente
1. Siempre priorizar la reutilización de componentes de Material UI.
2. Asegurar que los formularios sean dinámicos; si se agregan columnas al Excel, el sistema debe ser capaz de detectarlas o ser fácil de configurar.
3. El diseño DEBE ser premium (Dark Mode, transiciones suaves, responsive).
4. El manejo de errores al escribir en Excel es crítico (bloqueos de lectura/escritura).
