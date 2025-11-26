// Base de datos de fundaciones - Especializadas para comunidades del Pacífico
const fundaciones = [
    {
        id: 1,
        nombre: "Fundación Esperanza del Pacífico",
        tipoAyuda: ["rehabilitacion", "equipamiento", "apoyo"],
        ubicacion: "Buenaventura",
        telefono: "+57 2 234 5678",
        descripcion: "Fundación especializada en brindar servicios de rehabilitación integral, equipamiento médico y apoyo psicológico para comunidades afro e indígenas del Pacífico con discapacidad física.",
        email: "contacto@esperanzapacifico.org",
        servicios: ["Terapia física", "Equipos de movilidad", "Apoyo psicológico", "Atención culturalmente pertinente"],
        horario: "Lunes a Viernes: 8:00 AM - 5:00 PM",
        direccion: "Calle 2 # 15-30, Buenaventura, Valle del Cauca"
    },
    {
        id: 2,
        nombre: "Centro de Movilidad Comunitaria del Pacífico",
        tipoAyuda: ["movilidad", "equipamiento"],
        ubicacion: "Tumaco",
        telefono: "+57 2 345 6789",
        descripcion: "Proporcionamos sillas de ruedas, prótesis y otros equipos de movilidad adaptados a las necesidades de las comunidades del Pacífico, con atención culturalmente pertinente.",
        email: "info@movilidadpacifico.org",
        servicios: ["Donación de sillas de ruedas", "Prótesis y órtesis", "Reparación de equipos", "Capacitación en uso"],
        horario: "Lunes a Sábado: 7:00 AM - 6:00 PM",
        direccion: "Avenida del Mar # 45-12, Tumaco, Nariño"
    },
    {
        id: 3,
        nombre: "Fundación Rehabilitación Integral del Pacífico",
        tipoAyuda: ["rehabilitacion", "educacion", "empleo"],
        ubicacion: "Quibdó",
        telefono: "+57 4 456 7890",
        descripcion: "Centro especializado en rehabilitación física, educación inclusiva y programas de empleo para personas con discapacidad de comunidades afro e indígenas.",
        email: "contacto@rehabilitacionpacifico.org",
        servicios: ["Rehabilitación física", "Programas educativos", "Capacitación laboral", "Inserción laboral"],
        horario: "Lunes a Viernes: 7:30 AM - 5:30 PM",
        direccion: "Carrera 3 # 20-45, Quibdó, Chocó"
    },
    {
        id: 4,
        nombre: "Fundación Apoyo Cultural del Pacífico",
        tipoAyuda: ["apoyo", "educacion"],
        ubicacion: "Guapi",
        telefono: "+57 2 567 8901",
        descripcion: "Brindamos apoyo psicológico con enfoque cultural, grupos de ayuda mutua y programas educativos para personas con discapacidad y sus familias en comunidades del Pacífico.",
        email: "ayuda@apoyoculturalpacifico.org",
        servicios: ["Terapia psicológica", "Grupos de apoyo", "Programas educativos", "Acompañamiento familiar"],
        horario: "Lunes a Viernes: 8:00 AM - 4:00 PM",
        direccion: "Calle Principal # 8-15, Guapi, Cauca"
    },
    {
        id: 5,
        nombre: "Fundación Accesibilidad Comunitaria",
        tipoAyuda: ["movilidad", "equipamiento", "empleo"],
        ubicacion: "Buenaventura",
        telefono: "+57 2 678 9012",
        descripcion: "Trabajamos en mejorar la accesibilidad en comunidades del Pacífico, proporcionamos equipos de movilidad y facilitamos la inserción laboral para personas con discapacidad.",
        email: "info@accesibilidadcomunitaria.org",
        servicios: ["Adaptación de espacios", "Equipos de movilidad", "Capacitación laboral", "Red de empleo"],
        horario: "Lunes a Sábado: 8:00 AM - 6:00 PM",
        direccion: "Avenida Simón Bolívar # 25-40, Buenaventura"
    },
    {
        id: 6,
        nombre: "Instituto de Rehabilitación del Pacífico Sur",
        tipoAyuda: ["rehabilitacion", "equipamiento"],
        ubicacion: "Timbiquí",
        telefono: "+57 2 789 0123",
        descripcion: "Instituto especializado en rehabilitación física con atención culturalmente pertinente para comunidades afro e indígenas del Pacífico sur.",
        email: "contacto@irpacificosur.org",
        servicios: ["Rehabilitación física", "Equipamiento médico", "Terapia ocupacional", "Atención domiciliaria"],
        horario: "Lunes a Viernes: 7:00 AM - 5:00 PM",
        direccion: "Calle del Río # 12-8, Timbiquí, Cauca"
    },
    {
        id: 7,
        nombre: "Fundación Educación Inclusiva del Pacífico",
        tipoAyuda: ["educacion", "apoyo"],
        ubicacion: "López de Micay",
        telefono: "+57 2 890 1234",
        descripcion: "Promovemos la educación inclusiva con enfoque étnico y brindamos apoyo académico y emocional a estudiantes con discapacidad física de comunidades del Pacífico.",
        email: "educacion@inclusivapacifico.org",
        servicios: ["Apoyo académico", "Materiales educativos", "Capacitación docente", "Becas educativas"],
        horario: "Lunes a Viernes: 8:00 AM - 4:00 PM",
        direccion: "Calle Central # 5-20, López de Micay, Cauca"
    },
    {
        id: 8,
        nombre: "Fundación Empleo y Desarrollo del Pacífico",
        tipoAyuda: ["empleo", "educacion"],
        ubicacion: "El Charco",
        telefono: "+57 2 901 2345",
        descripcion: "Especializados en capacitación laboral y colocación de empleo para personas con discapacidad física de comunidades afro e indígenas del Pacífico.",
        email: "empleo@desarrollopacifico.org",
        servicios: ["Capacitación laboral", "Colocación de empleo", "Emprendimiento", "Asesoría empresarial"],
        horario: "Lunes a Viernes: 8:00 AM - 5:00 PM",
        direccion: "Avenida Principal # 15-30, El Charco, Nariño"
    },
    {
        id: 9,
        nombre: "Centro de Ayuda Integral del Pacífico",
        tipoAyuda: ["rehabilitacion", "apoyo", "equipamiento"],
        ubicacion: "Istmina",
        telefono: "+57 4 012 3456",
        descripcion: "Centro integral que ofrece servicios de rehabilitación, apoyo psicológico y donación de equipos médicos para comunidades del Pacífico.",
        email: "centro@ayudaintegralpacifico.org",
        servicios: ["Rehabilitación integral", "Apoyo psicológico", "Donación de equipos", "Atención médica"],
        horario: "Lunes a Sábado: 7:00 AM - 6:00 PM",
        direccion: "Carrera 5 # 18-25, Istmina, Chocó"
    },
    {
        id: 10,
        nombre: "Fundación Deportes y Cultura del Pacífico",
        tipoAyuda: ["rehabilitacion", "educacion"],
        ubicacion: "Buenaventura",
        telefono: "+57 2 123 4567",
        descripcion: "Fomentamos la práctica de deportes adaptados y actividades culturales como parte del proceso de rehabilitación y desarrollo personal para comunidades del Pacífico.",
        email: "deportes@culturapacifico.org",
        servicios: ["Deportes adaptados", "Actividades culturales", "Rehabilitación a través del deporte", "Eventos comunitarios"],
        horario: "Lunes a Sábado: 6:00 AM - 7:00 PM",
        direccion: "Coliseo Municipal, Buenaventura"
    }
];

// Función para renderizar las fundaciones
function renderFundaciones(fundacionesToRender = fundaciones) {
    const fundacionesList = document.getElementById('fundacionesList');
    const noResults = document.getElementById('noResults');
    
    if (fundacionesToRender.length === 0) {
        fundacionesList.style.display = 'none';
        noResults.style.display = 'block';
        return;
    }
    
    fundacionesList.style.display = 'grid';
    noResults.style.display = 'none';
    
    fundacionesList.innerHTML = fundacionesToRender.map(fundacion => {
        const tiposAyuda = fundacion.tipoAyuda.map(tipo => {
            const tiposNombres = {
                'movilidad': 'Movilidad',
                'rehabilitacion': 'Rehabilitación',
                'equipamiento': 'Equipamiento',
                'educacion': 'Educación',
                'empleo': 'Empleo',
                'apoyo': 'Apoyo Psicológico'
            };
            return tiposNombres[tipo] || tipo;
        }).join(', ');
        
        return `
            <div class="fundacion-card">
                <h3>${fundacion.nombre}</h3>
                <span class="tipo-ayuda">${tiposAyuda}</span>
                <div class="ubicacion">
                    📍 ${fundacion.ubicacion}
                </div>
                <div class="telefono">
                    📞 ${fundacion.telefono}
                </div>
                <div class="descripcion">
                    ${fundacion.descripcion}
                </div>
                <div class="card-actions">
                    <button class="btn-secondary" onclick="verDetalleFundacion(${fundacion.id})">Ver Detalles</button>
                    <button class="btn-primary" onclick="solicitarAyudaFundacion(${fundacion.id})">Solicitar Ayuda</button>
                </div>
            </div>
        `;
    }).join('');
}

// Función para filtrar fundaciones
function filterFundaciones() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const tipoAyuda = document.getElementById('tipoAyuda').value;
    const ubicacion = document.getElementById('ubicacion').value;
    
    const fundacionesFiltradas = fundaciones.filter(fundacion => {
        const matchSearch = fundacion.nombre.toLowerCase().includes(searchInput) ||
                          fundacion.descripcion.toLowerCase().includes(searchInput) ||
                          fundacion.ubicacion.toLowerCase().includes(searchInput);
        
        const matchTipo = !tipoAyuda || fundacion.tipoAyuda.includes(tipoAyuda);
        const matchUbicacion = !ubicacion || fundacion.ubicacion === ubicacion;
        
        return matchSearch && matchTipo && matchUbicacion;
    });
    
    renderFundaciones(fundacionesFiltradas);
}

// Función para ver detalle de fundación
function verDetalleFundacion(id) {
    const fundacion = fundaciones.find(f => f.id === id);
    if (!fundacion) return;
    
    const modal = document.getElementById('fundacionModal');
    const detalle = document.getElementById('fundacionDetalle');
    
    const tiposAyuda = fundacion.tipoAyuda.map(tipo => {
        const tiposNombres = {
            'movilidad': 'Movilidad',
            'rehabilitacion': 'Rehabilitación',
            'equipamiento': 'Equipamiento',
            'educacion': 'Educación',
            'empleo': 'Empleo',
            'apoyo': 'Apoyo Psicológico'
        };
        return tiposNombres[tipo] || tipo;
    });
    
    detalle.innerHTML = `
        <div class="fundacion-detalle">
            <h2>${fundacion.nombre}</h2>
            <div class="detalle-badges">
                ${tiposAyuda.map(tipo => `<span class="badge">${tipo}</span>`).join('')}
            </div>
            <div class="detalle-info">
                <div class="info-item">
                    <strong>📍 Ubicación:</strong>
                    <p>${fundacion.ubicacion}</p>
                    <p class="direccion">${fundacion.direccion}</p>
                </div>
                <div class="info-item">
                    <strong>📞 Teléfono:</strong>
                    <p>${fundacion.telefono}</p>
                </div>
                <div class="info-item">
                    <strong>✉️ Email:</strong>
                    <p>${fundacion.email}</p>
                </div>
                <div class="info-item">
                    <strong>🕐 Horario de Atención:</strong>
                    <p>${fundacion.horario}</p>
                </div>
                <div class="info-item">
                    <strong>📋 Descripción:</strong>
                    <p>${fundacion.descripcion}</p>
                </div>
                <div class="info-item">
                    <strong>🛠️ Servicios Ofrecidos:</strong>
                    <ul class="servicios-list">
                        ${fundacion.servicios.map(servicio => `<li>${servicio}</li>`).join('')}
                    </ul>
                </div>
            </div>
            <div class="detalle-actions">
                <button class="btn-primary" onclick="solicitarAyudaFundacion(${fundacion.id}); closeFundacionModal();">Solicitar Ayuda</button>
                <button class="btn-secondary" onclick="closeFundacionModal()">Cerrar</button>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

// Función para cerrar modal
function closeFundacionModal() {
    document.getElementById('fundacionModal').style.display = 'none';
}

// Función para solicitar ayuda de una fundación específica
function solicitarAyudaFundacion(id) {
    const fundacion = fundaciones.find(f => f.id === id);
    if (!fundacion) return;
    
    // Llenar el campo de fundación en el formulario
    const selectFundacion = document.getElementById('solicitudFundacion');
    selectFundacion.value = fundacion.id;
    
    // Scroll al formulario
    scrollToSection('solicitar-ayuda');
}

// Cerrar modal al hacer clic fuera
window.onclick = function(event) {
    const modal = document.getElementById('fundacionModal');
    if (event.target == modal) {
        closeFundacionModal();
    }
}

// Función para scroll suave
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Llenar select de fundaciones en formulario de solicitud
function llenarSelectFundaciones() {
    const select = document.getElementById('solicitudFundacion');
    fundaciones.forEach(fundacion => {
        const option = document.createElement('option');
        option.value = fundacion.id;
        option.textContent = fundacion.nombre;
        select.appendChild(option);
    });
}

// Manejo del formulario de solicitud de ayuda
document.getElementById('solicitudForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nombre = document.getElementById('solicitudNombre').value;
    const edad = document.getElementById('solicitudEdad').value;
    const comunidad = document.getElementById('solicitudComunidad').value;
    const ubicacion = document.getElementById('solicitudUbicacion').value;
    const telefono = document.getElementById('solicitudTelefono').value;
    const email = document.getElementById('solicitudEmail').value;
    const tiposAyuda = Array.from(document.querySelectorAll('input[name="tipoAyuda"]:checked')).map(cb => cb.value);
    const fundacionId = document.getElementById('solicitudFundacion').value;
    const descripcion = document.getElementById('solicitudDescripcion').value;
    
    if (tiposAyuda.length === 0) {
        alert('Por favor selecciona al menos un tipo de ayuda necesitada.');
        return;
    }
    
    const fundacionNombre = fundacionId ? fundaciones.find(f => f.id == fundacionId)?.nombre : 'Cualquiera disponible';
    
    // Simulación de envío (en una aplicación real, esto se enviaría a un servidor)
    const mensaje = `¡Gracias ${nombre}!\n\nHemos recibido tu solicitud de ayuda.\n\nResumen:\n- Edad: ${edad} años\n- Comunidad: ${comunidad}\n- Ubicación: ${ubicacion}\n- Teléfono: ${telefono}\n- Tipos de ayuda: ${tiposAyuda.join(', ')}\n- Fundación de interés: ${fundacionNombre}\n\nNos pondremos en contacto contigo pronto para coordinar la ayuda.\n\nTu descripción:\n${descripcion}`;
    
    alert(mensaje);
    
    // Limpiar formulario
    this.reset();
    llenarSelectFundaciones();
});

// Manejo del formulario de contacto (fundaciones)
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const telefono = document.getElementById('telefono').value;
    const mensaje = document.getElementById('mensaje').value;
    
    // Simulación de envío (en una aplicación real, esto se enviaría a un servidor)
    alert(`¡Gracias ${nombre}!\n\nHemos recibido tu solicitud para unirte a nuestra red. Nos pondremos en contacto contigo pronto en ${email} o ${telefono}.\n\nTu mensaje:\n${mensaje}`);
    
    // Limpiar formulario
    this.reset();
});

// Inicializar la página
document.addEventListener('DOMContentLoaded', function() {
    renderFundaciones();
    llenarSelectFundaciones();
    
    // Agregar funcionalidad de scroll suave a los enlaces del menú
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
});

// Funcionalidad de búsqueda en tiempo real
let searchTimeout;
document.getElementById('searchInput').addEventListener('input', function() {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        filterFundaciones();
    }, 300);
});

