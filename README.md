# Excel Admin Boilerplate

Este es un proyecto base diseñado para crear rápidamente pequeños sistemas de administración utilizando una hoja de cálculo de Excel (`.xlsx`) como base de datos central. Es una alternativa moderna y flexible a herramientas como AppSheet o Power Apps, utilizando **React (Next.js)**, **Material UI** y **ExcelJS**.

## Características

- 🚀 **Dashboard Dinámico**: Visualización de datos en grilla (DataGrid) que se adapta automáticamente a las columnas del Excel.
- 📝 **ABM Automático**: Generación de formularios de creación y edición basados en los encabezados de la planilla.
- 🌙 **Dark Mode Premium**: Interfaz moderna y profesional configurada por defecto.
- 📱 **Responsive**: Diseño optimizado para uso en escritorio y dispositivos móviles.
- 🔐 **Autenticación M365**: Soporte opcional para login corporativo con Microsoft 365.
- ☁️ **Listo para Desplegar**: Configurado para Railway o Netlify.

## Primeros Pasos

### 1. Requisitos
- Node.js 18+
- Un archivo Excel (`.xlsx`) en la carpeta `/data`.

### 2. Instalación
```bash
npm install
```

### 3. Configuración
Copia el archivo de ejemplo y configura tus variables:
```bash
cp .env.example .env
```

### 4. Servidor de Desarrollo
```bash
npm run dev
```
Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## Configuración de Autenticación Microsoft 365 (Opcional)

Para habilitar el login con cuentas de tu organización:

1. **Registra la App en Azure Portal**:
   - Ve a [Azure ID (Entra ID) -> App Registrations](https://portal.azure.com/#view/Microsoft_AAD_RegisteredApps/ApplicationsListBlade).
   - Crea un "New Registration".
   - En **Redirect URI**, selecciona "Web" y usa: `http://localhost:3000/api/auth/callback/azure-ad` (ajustar para producción).
   - **Obtener IDs**:
     - El **Client ID** y el **Tenant ID** se encuentran en la página de "Overview" (Información general) de la aplicación registrada.
     - Genera un **Client Secret** en la sección **Certificates & secrets**.

2. **Configura el `.env`**:
   ```bash
   ENABLE_M365_AUTH=true
   AZURE_AD_CLIENT_ID=tu_client_id_aca
   AZURE_AD_CLIENT_SECRET=tu_client_secret_aca
   AZURE_AD_TENANT_ID=tu_tenant_id_aca
   NEXTAUTH_SECRET=genera_un_secreto_aleatorio
   NEXTAUTH_URL=http://localhost:3000
   ```

3. **Funcionamiento**:
   Cuando `ENABLE_M365_AUTH` es `true`, el middleware redirigirá automáticamente a los usuarios no autenticados a la página de login de Microsoft.

---

## Personalización

### Agregar nuevos campos
No necesitas tocar el código para agregar campos al formulario:
1. Abre el archivo Excel ubicado en la ruta definida en `EXCEL_PATH`.
2. Agrega una nueva columna en la primera fila (encabezado).
3. Reinicia o refresca la aplicación. La grilla y los formularios detectarán el nuevo campo automáticamente.

### Estilo
Puedes modificar los colores principales en el archivo `.env` o directamente en `src/components/ThemeRegistry/ThemeRegistry.tsx`.

---

## Despliegue

### Railway (Recomendado)
1. Conecta tu repositorio.
2. Agrega una **Volume** y móntala en `/app/data` para que los cambios en el archivo Excel persistan entre reinicios.
3. Configura las variables de entorno en el panel de Railway.

### Netlify
1. Conecta tu repositorio.
2. **Importante**: Netlify posee un sistema de archivos efímero. Los cambios en el Excel se perderán al redesplegar. Si necesitas persistencia real en Netlify, considera usar una API externa o un repositorio git para guardar el archivo (no recomendado para alta frecuencia).
