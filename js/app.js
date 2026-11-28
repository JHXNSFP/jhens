document.addEventListener("DOMContentLoaded", function () {
  console.log("¡JavaScript de ARENS Business Technology cargado correctamente!");

  // ==========================================
  // 1. Saludo dinámico según la hora
  // ==========================================
  const hora = new Date().getHours();
  let saludo = "Buenas noches";

  if (hora >= 5 && hora < 12) {
    saludo = "Buenos días";
  } else if (hora >= 12 && hora < 19) {
    saludo = "Buenas tardes";
  }

  const mensajeSaludo = `${saludo}, gracias por tu visita. Bienvenido a mi portafolio.`;
  const elementoSaludo = document.querySelector("#saludo");

  if (elementoSaludo) {
    elementoSaludo.textContent = mensajeSaludo;
  }

  // ==========================================
  // 2. Actualizar automáticamente el año
  // ==========================================
  const spanAnio = document.querySelector("#anio");

  if (spanAnio) {
    spanAnio.textContent = new Date().getFullYear();
  }

  // ==========================================
  // 3. Botón "Leer más" / "Leer menos"
  // ==========================================
  const botonLeerMas = document.getElementById("leer-mas");
  const textoExtra = document.getElementById("texto-extra");

  if (botonLeerMas && textoExtra) {
    textoExtra.classList.add("oculto");
    botonLeerMas.textContent = "Leer más";

    botonLeerMas.addEventListener("click", function () {
      textoExtra.classList.toggle("oculto");

      if (textoExtra.classList.contains("oculto")) {
        botonLeerMas.textContent = "Leer más";
      } else {
        botonLeerMas.textContent = "Leer menos";
      }
    });
  }

  // ==========================================
  // 4. Modo oscuro / claro
  // ==========================================
  const botonTema = document.querySelector("#boton-tema");

  if (botonTema) {
    botonTema.addEventListener("click", function () {
      document.body.classList.toggle("oscuro");

      if (document.body.classList.contains("oscuro")) {
        botonTema.textContent = "Modo claro";
      } else {
        botonTema.textContent = "Modo oscuro";
      }
    });
  }

  // ==========================================
  // 5. Habilidades desde un arreglo
  // ==========================================
  const habilidades = [
    "Fibra óptica: Fusión y certificación",
    "Telecomunicaciones y redes",
    "Equipos EXFO y mediciones OTDR",
    "Fundamentos de Python y programación",
    "Trabajo en equipo y responsabilidad",
    "Interés por aprender cada día"
  ];

  const listaHabilidades = document.querySelector("#lista-habilidades");
  if (listaHabilidades) {
    listaHabilidades.innerHTML = "";
    for (const hab of habilidades) {
      listaHabilidades.innerHTML += `
        <div class="tarjeta">
          <h3>Especialidad</h3>
          <p>${hab}</p>
        </div>
      `;
    }
  }

  // ==========================================
  // Reto: Servicios desde un arreglo de objetos
  // ==========================================
  
  // Paso 2: Crear el arreglo de servicios con objetos que tengan título y texto (con 4 servicios como pide "Al terminar")
  const servicios = [
    {
      titulo: "Instalación de Fibra Óptica",
      texto: "Tendido, fusión y certificación de enlaces ópticos de alta velocidad."
    },
    {
      titulo: "Redes de Datos",
      texto: "Cableado estructurado y configuración de equipos de comunicación."
    },
    {
      titulo: "Cámaras de Seguridad",
      texto: "Implementación de sistemas de videovigilancia CCTV y monitoreo."
    },
    {
      titulo: "Alarmas Contra Incendios",
      texto: "Sistemas de detección temprana con sensores de humo y paneles de control."
    }
  ];

  // Paso 3: Crear la función crearServicio(servicio) que devuelva un article class="mini-tarjeta"
  function crearServicio(servicio) {
    return `
      <article class="mini-tarjeta">
        <h3>${servicio.titulo}</h3>
        <p>${servicio.texto}</p>
      </article>
    `;
  }

  // Paso 4: Recorrer el arreglo y agregar cada servicio con innerHTML += al contenedor #servicios-lista
  const contenedorServicios = document.querySelector("#servicios-lista");
  if (contenedorServicios) {
    contenedorServicios.innerHTML = "";
    for (let i = 0; i < servicios.length; i++) {
      contenedorServicios.innerHTML += crearServicio(servicios[i]);
    }
  }

// Contador automático de servicios
const tituloServicios = document.getElementById("titulo-servicios");

if (tituloServicios) {
    tituloServicios.textContent =
        `Mis servicios (${servicios.length})`;
}


  // ==========================================
  // 6. Proyectos: arreglo de objetos
  // ==========================================
  const proyectos = [
    {
      titulo: "Peinado de gabinetes",
      descripcion: "Ordenamiento de cables y fibras ópticas en rack.",
      imagen: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800",
      nuevo: true
    },
    {
      titulo: "Patch cords",
      descripcion: "Distribución y organización de conexiones.",
      imagen: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800",
      nuevo: false
    },
    {
      titulo: "Gabinetes ODF",
      descripcion: "Paneles de distribución de fibra óptica.",
      imagen: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800",
      nuevo: false
    },
    {
      titulo: "Fusión de fibra óptica",
      descripcion: "Empalmes y preparación de fibras.",
      imagen: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=800",
      nuevo: true
    },
    {
      titulo: "Certificación OTDR",
      descripcion: "Evaluación de enlaces y trazas ópticas.",
      imagen: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=800",
      nuevo: false
    },
    {
      titulo: "Mediciones ópticas",
      descripcion: "Instrumentos y pruebas de fibra óptica.",
      imagen: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800",
      nuevo: false
    }
  ];

  // ==========================================
  // 7. Función que crea una tarjeta de proyecto
  // ==========================================
  function crearTarjeta(proyecto) {
    let etiquetaHTML = "";
    if (proyecto.nuevo) {
      etiquetaHTML = `<span class="etiqueta">Nuevo</span>`;
    }
    return `
      <div class="galeria-item">
        ${etiquetaHTML}
        <img src="${proyecto.imagen}" alt="${proyecto.titulo}">
        <h3>${proyecto.titulo}</h3>
        <p>${proyecto.descripcion}</p>
      </div>
    `;
  }

  // ==========================================
  // 8. Mostrar la galería y el total
  // ==========================================
  const contenedorGaleria = document.querySelector("#galeria-grid");
  if (contenedorGaleria) {
    contenedorGaleria.innerHTML = "";
    for (const proj of proyectos) {
      contenedorGaleria.innerHTML += crearTarjeta(proj);
    }
  }

  const spanTotalProyectos = document.querySelector("#total-proyectos");
  if (spanTotalProyectos) {
    spanTotalProyectos.textContent = `Total: ${proyectos.length} proyectos`;
  }

  // ==========================================
  // 9. Guardar borrador del mensaje (Reto)
  // ==========================================
  const inputMensaje = document.querySelector("#mensaje");
  const contadorMensaje = document.querySelector("#contador");
  const formulario = document.querySelector("#formulario");
  const CLAVE_BORRADOR = "borrador";

  if (inputMensaje) {
    // Al cargar la página, recuperar el borrador si existe en localStorage
    const borradorGuardado = localStorage.getItem(CLAVE_BORRADOR);
    if (borradorGuardado !== null) {
      inputMensaje.value = borradorGuardado;
      if (contadorMensaje) {
        contadorMensaje.textContent = borradorGuardado.length;
      }
    }

    // Guardar en el evento input en tiempo real
    inputMensaje.addEventListener("input", (e) => {
      const textoActual = e.target.value;
      localStorage.setItem(CLAVE_BORRADOR, textoActual);
      if (contadorMensaje) {
        contadorMensaje.textContent = textoActual.length;
      }
    });
  }

// Limpiar el borrador tras un envío de prueba válido
if (formulario) {
    formulario.addEventListener("submit", (e) => {
        e.preventDefault();

        if (!formulario.checkValidity()) {
            formulario.reportValidity();
            return;
        }

        localStorage.removeItem(CLAVE_BORRADOR);

        formulario.reset();

        if (contadorMensaje) {
            contadorMensaje.textContent = "0";
        }

        alert("Prueba de formulario completada correctamente.");
    });
}


});
// Servicios generados dinámicamente con JavaScript.
