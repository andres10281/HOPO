# HOPE - Fundaciones para Comunidades del Pacífico

Plataforma web que conecta personas con discapacidad física de comunidades afro e indígenas del Pacífico colombiano con fundaciones que pueden ayudar.

## 🚀 Desplegar en GitHub Pages

### Pasos para desplegar:

1. **Crear un repositorio en GitHub**
   - Ve a [GitHub](https://github.com) e inicia sesión
   - Haz clic en "New repository" (botón verde)
   - Nombra tu repositorio (ej: `hope-fundaciones` o `hope-pacifico`)
   - Elige si será público o privado
   - **NO** marques "Initialize with README" (ya tenemos uno)
   - Haz clic en "Create repository"

2. **Subir los archivos al repositorio**
   
   **Opción A: Usando GitHub Desktop**
   - Descarga [GitHub Desktop](https://desktop.github.com/)
   - Abre GitHub Desktop y clona tu repositorio
   - Copia todos los archivos de este proyecto a la carpeta del repositorio
   - Haz commit y push

   **Opción B: Usando Git desde la terminal**
   ```bash
   # Navega a la carpeta del proyecto
   cd ruta/a/tu/proyecto
   
   # Inicializa git (si no está inicializado)
   git init
   
   # Agrega todos los archivos
   git add .
   
   # Haz commit
   git commit -m "Initial commit: HOPE website"
   
   # Conecta con tu repositorio de GitHub (reemplaza con tu URL)
   git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
   
   # Sube los archivos
   git branch -M main
   git push -u origin main
   ```

   **Opción C: Arrastrar y soltar en GitHub**
   - Ve a tu repositorio en GitHub
   - Haz clic en "uploading an existing file"
   - Arrastra y suelta todos los archivos: `index.html`, `styles.css`, `script.js`, `README.md`
   - Haz clic en "Commit changes"

3. **Activar GitHub Pages**
   - En tu repositorio de GitHub, ve a **Settings** (Configuración)
   - En el menú lateral, busca **Pages**
   - En "Source", selecciona la rama `main` (o `master`)
   - Selecciona la carpeta `/ (root)`
   - Haz clic en **Save**
   - Espera unos minutos y tu sitio estará disponible en:
     `https://TU-USUARIO.github.io/TU-REPOSITORIO/`

## 📁 Estructura del Proyecto

```
hope/
├── index.html      # Página principal
├── styles.css      # Estilos
├── script.js       # Funcionalidad JavaScript
└── README.md       # Este archivo
```

## ✨ Características

- ✅ Búsqueda y filtrado de fundaciones
- ✅ Vista detallada de cada fundación
- ✅ Formulario de solicitud de ayuda
- ✅ Diseño responsive (móvil, tablet, escritorio)
- ✅ Enfoque en comunidades afro e indígenas del Pacífico colombiano

## 🌐 Ubicaciones Disponibles

- Buenaventura
- Tumaco
- Quibdó
- Guapi
- Timbiquí
- López de Micay
- El Charco
- Istmina

## 📝 Notas

- El sitio es completamente estático, no requiere servidor
- Todos los datos están en JavaScript (puedes conectarlo a una base de datos más adelante)
- Los formularios actualmente muestran alertas; en producción deberías conectarlos a un backend

## 🔧 Personalización

Puedes editar:
- `script.js` - Para agregar/modificar fundaciones
- `styles.css` - Para cambiar colores y estilos
- `index.html` - Para modificar el contenido

## 📧 Soporte

Si tienes problemas con el despliegue, consulta la [documentación de GitHub Pages](https://docs.github.com/en/pages).

