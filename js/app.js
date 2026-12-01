const btnMenu = document.getElementById("btn-menu");
const navMenu = document.getElementById("nav-menu");

const contenedorTarjetas = document.getElementById("contenedor-tarjetas");
const estadoApi = document.getElementById("estado-api");
const btnCultivos = document.getElementById("btn-cultivos");
const btnAldeanos = document.getElementById("btn-aldeanos");
const btnRecargar = document.getElementById("btn-recargar");

const formulario = document.getElementById("form-boletin");
const inputNombre = document.getElementById("nombre");
const inputEmail = document.getElementById("email");
const selectEstacion = document.getElementById("estacion");
const errorNombre = document.getElementById("error-nombre");
const errorEmail = document.getElementById("error-email");
const errorEstacion = document.getElementById("error-estacion");
const mensajeExito = document.getElementById("mensaje-exito");

const anioActual = document.getElementById("anio-actual");
const btnSubir = document.getElementById("btn-subir");

if (btnMenu && navMenu) {
  btnMenu.addEventListener("click", () => {
    navMenu.classList.toggle("activo");
  });

  const enlacesNav = navMenu.querySelectorAll("a");
  enlacesNav.forEach((enlace) => {
    enlace.addEventListener("click", () => {
      navMenu.classList.remove("activo");
    });
  });
}

if (anioActual) {
  anioActual.textContent = new Date().getFullYear();
}

if (btnSubir) {
  btnSubir.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

//API

const btnClima = document.getElementById("btn-clima");

const datosLocalesValle = {
  cultivos: [
    { emoji: "🥕", nombre: "Chirivía", linea1: "Temporada: Primavera", linea2: "Crece en 4 días • Venta: 35 g" },
    { emoji: "🥔", nombre: "Papa", linea1: "Temporada: Primavera", linea2: "Crece en 6 días • Chance de extra" },
    { emoji: "🍓", nombre: "Fresa", linea1: "Temporada: Primavera", linea2: "Recosecha cada 4 días • Venta: 120 g" },
    { emoji: "🫐", nombre: "Arándano", linea1: "Temporada: Verano", linea2: "Varios frutos • Venta: 50 g" },
    { emoji: "🍈", nombre: "Melón", linea1: "Temporada: Verano", linea2: "Crece en 12 días • Venta: 250 g" },
    { emoji: "🎃", nombre: "Calabaza", linea1: "Temporada: Otoño", linea2: "Crece en 13 días • Venta: 320 g" },
    { emoji: "🍇", nombre: "Grosella", linea1: "Temporada: Otoño", linea2: "Crece en 10 días • Venta: 160 g" },
    { emoji: "🌽", nombre: "Maíz", linea1: "Temporada: Verano / Otoño", linea2: "Dura dos estaciones • Venta: 50 g" }
  ],
  aldeanos: [
    { emoji: "🪚", nombre: "Robin", linea1: "Cumpleaños: 21 de Otoño", linea2: "Carpintera • Ama: Espagueti y Calabaza" },
    { emoji: "🎨", nombre: "Leah", linea1: "Cumpleaños: 23 de Invierno", linea2: "Artista • Ama: Ensalada y Vino" },
    { emoji: "🐔", nombre: "Shane", linea1: "Cumpleaños: 20 de Primavera", linea2: "Trabajor de Joja • Ama: Pizza y Cerveza" },
    { emoji: "📚", nombre: "Penny", linea1: "Cumpleaños: 2 de Otoño", linea2: "Maestra • Ama: Amapola y Esmeralda" },
    { emoji: "🩺", nombre: "Harvey", linea1: "Cumpleaños: 14 de Invierno", linea2: "Médico • Ama: Café y Pepinillos" },
    { emoji: "⚔️", nombre: "Abigail", linea1: "Cumpleaños: 13 de Otoño", linea2: "Aventurera • Ama: Cuarzo amatista" }
  ]
};

const zonasClimaApi = [
  { emoji: "🏡", nombre: "Pueblo Pelícano", lat: -34.6037, lon: -58.3816 },
  { emoji: "🌊", nombre: "La Playa y Muelle", lat: -38.0055, lon: -57.5426 },
  { emoji: "⛰️", nombre: "Las Montañas y Minas", lat: -31.4201, lon: -64.1888 },
  { emoji: "🌲", nombre: "Bosque Tizón", lat: -32.9468, lon: -60.6393 }
];

let seccionActiva = "cultivos";

function crearTarjeta(datos) {
  const tarjeta = document.createElement("article");
  tarjeta.classList.add("tarjeta-api");

  const titulo = document.createElement("h3");
  titulo.textContent = `${datos.emoji} ${datos.nombre}`;

  const parrafo1 = document.createElement("p");
  parrafo1.textContent = datos.linea1;

  const parrafo2 = document.createElement("p");
  parrafo2.textContent = datos.linea2;

  tarjeta.appendChild(titulo);
  tarjeta.appendChild(parrafo1);
  tarjeta.appendChild(parrafo2);

  return tarjeta;
}

function mostrarDatosLocales(tipo) {
  seccionActiva = tipo;
  estadoApi.classList.remove("error");
  contenedorTarjetas.innerHTML = "";

  const lista = datosLocalesValle[tipo] || [];

  lista.forEach((item) => {
    const tarjeta = crearTarjeta(item);
    contenedorTarjetas.appendChild(tarjeta);
  });

  estadoApi.textContent = `Mostrando ${tipo} del almanaque local (${lista.length} resultados).`;
}

async function cargarClimaApi() {
  seccionActiva = "clima";
  estadoApi.textContent = "Cargando Canal del Clima desde la API...";
  estadoApi.classList.remove("error");
  contenedorTarjetas.innerHTML = "";

  try {
    const tarjetasListas = [];

    for (let i = 0; i < zonasClimaApi.length; i++) {
      const zona = zonasClimaApi[i];
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${zona.lat}&longitude=${zona.lon}&current=temperature_2m,wind_speed_10m`;

      const respuesta = await fetch(url);
      if (!respuesta.ok) {
        throw new Error(`Error HTTP ${respuesta.status}`);
      }

      const info = await respuesta.json();
      const actual = info.current;

      const tarjeta = crearTarjeta({
        emoji: zona.emoji,
        nombre: zona.nombre,
        linea1: `Temperatura: ${actual.temperature_2m} °C`,
        linea2: `Viento: ${actual.wind_speed_10m} km/h`
      });

      tarjetasListas.push(tarjeta);
    }

    tarjetasListas.forEach((tarjeta) => {
      contenedorTarjetas.appendChild(tarjeta);
    });

    estadoApi.textContent = "Canal del Clima actualizado desde la API pública.";
  } catch (error) {
    estadoApi.textContent = `Error al cargar el clima: ${error.message}`;
    estadoApi.classList.add("error");
  }
}

function actualizarSeccionActiva() {
  if (seccionActiva === "clima") {
    cargarClimaApi();
  } else {
    mostrarDatosLocales(seccionActiva);
  }
}

if (btnCultivos) {
  btnCultivos.addEventListener("click", () => mostrarDatosLocales("cultivos"));
}
if (btnAldeanos) {
  btnAldeanos.addEventListener("click", () => mostrarDatosLocales("aldeanos"));
}
if (btnClima) {
  btnClima.addEventListener("click", cargarClimaApi);
}
if (btnRecargar) {
  btnRecargar.addEventListener("click", actualizarSeccionActiva);
}

mostrarDatosLocales("cultivos");

//Formulario

const inputPassword = document.getElementById("password");
const errorPassword = document.getElementById("error-password");

function esCorreoValido(correo) {
  const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regexCorreo.test(correo);
}

function marcarEstadoCampo(input, elementoError, mensajeError) {
  if (!input || !elementoError) return false;

  input.classList.remove("valido", "invalido");

  if (mensajeError) {
    elementoError.textContent = mensajeError;
    input.classList.add("invalido");
    return false;
  }

  elementoError.textContent = "";
  input.classList.add("valido");
  return true;
}

function validarCampoNombre() {
  const valor = inputNombre.value.trim();
  if (valor === "") {
    return marcarEstadoCampo(inputNombre, errorNombre, "El nombre no puede estar vacío.");
  }
  return marcarEstadoCampo(inputNombre, errorNombre, "");
}

function validarCampoEmail() {
  const valor = inputEmail.value.trim();
  if (valor === "") {
    return marcarEstadoCampo(inputEmail, errorEmail, "El correo electrónico es obligatorio.");
  }
  if (!esCorreoValido(valor)) {
    return marcarEstadoCampo(inputEmail, errorEmail, "Ingresá un correo electrónico válido.");
  }
  return marcarEstadoCampo(inputEmail, errorEmail, "");
}

function validarCampoPassword() {
  const valor = inputPassword.value;
  if (valor.length < 8) {
    return marcarEstadoCampo(
      inputPassword,
      errorPassword,
      "La contraseña debe tener al menos 8 caracteres."
    );
  }
  return marcarEstadoCampo(inputPassword, errorPassword, "");
}

if (inputNombre) {
  inputNombre.addEventListener("input", () => {
    mensajeExito.textContent = "";
    validarCampoNombre();
  });
}

if (inputEmail) {
  inputEmail.addEventListener("input", () => {
    mensajeExito.textContent = "";
    validarCampoEmail();
  });
}

if (inputPassword) {
  inputPassword.addEventListener("input", () => {
    mensajeExito.textContent = "";
    validarCampoPassword();
  });
}

if (formulario) {
  formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombreOk = validarCampoNombre();
    const emailOk = validarCampoEmail();
    const passwordOk = validarCampoPassword();

    if (nombreOk && emailOk && passwordOk) {
      mensajeExito.textContent = "Formulario enviado correctamente";
      formulario.reset();
      [inputNombre, inputEmail, inputPassword].forEach((campo) => {
        if (campo) campo.classList.remove("valido", "invalido");
      });
    } else {
      mensajeExito.textContent = "";
    }
  });
}