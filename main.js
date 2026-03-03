// La Cruz SRL - Area: Control Documental 

// Datos (arrays)
const choferes = [
  { id: 1, nombre: "Juan Perez" },
  { id: 2, nombre: "Ana Gomez" }
];

const unidades = [
  { id: 101, patente: "AH123EX" },
  { id: 102, patente: "AH456EX" }
];

const tiposDoc = ["LICENCIA", "VTV", "SEGURO", "PSICOFISICO", "CONTRATO", "OTRO"];

// Documentos cargados
const documentos = [];
let totalDocs = 0;

console.log("Choferes:", choferes);
console.log("Unidades:", unidades);
console.log("Total inicial de documentos:", totalDocs);

// Para el ingreso de usuario
function ingresoUsuario() {
  let nombre = prompt("Bienvenido/a a La Cruz SRL.\nIngrese su nombre:");
  alert("Hola " + nombre + ". Vamos a cargar documentos.");
  console.log("Usuario:", nombre);
}

// se llama
ingresoUsuario();

// Para ver los datos disponibles (tipos + choferes + unidades)
function mostrarDatos() {
  let mensaje = "Tipos de documentos:\n";
  for (let i = 0; i < tiposDoc.length; i++) {
    mensaje += (i + 1) + ". " + tiposDoc[i] + "\n";
  }

  mensaje += "\nChoferes disponibles:\n";
  for (let i = 0; i < choferes.length; i++) {
    mensaje += choferes[i].id + " - " + choferes[i].nombre + "\n";
  }

  mensaje += "\nUnidades disponibles:\n";
  for (let i = 0; i < unidades.length; i++) {
    mensaje += unidades[i].id + " - " + unidades[i].patente + "\n";
  }

  alert(mensaje);
  console.log("Datos mostrados al usuario.");
}

// se llama
mostrarDatos();

// Para calcular el estado según el vencimiento
function calcularEstado(fechaVenc) {
  const hoy = new Date();
  const venc = new Date(fechaVenc + "T00:00:00");

  const msDia = 1000 * 60 * 60 * 24;
  const dias = Math.ceil((venc - hoy) / msDia);

  if (dias < 0) return "VENCIDO";
  if (dias <= 30) return "POR_VENCER";
  return "VIGENTE";
}

// Para cargar documentos
function cargarDocumentos() {
  let continuar = true;

  while (continuar) {
    let tipo = prompt("Ingrese tipo de documento (ej: LICENCIA, VTV, SEGURO):").toUpperCase();

    if (!tiposDoc.includes(tipo)) {
      alert("Tipo inválido. Intente nuevamente.");
      continuar = confirm("¿Desea intentar cargar otro documento?");
      continue;
    }

    let destino = prompt("¿El documento es para CHOFER o UNIDAD?").toUpperCase();

    if (destino !== "CHOFER" && destino !== "UNIDAD") {
      alert("Opción inválida. Debe ser CHOFER o UNIDAD.");
      continuar = confirm("¿Desea intentar cargar otro documento?");
      continue;
    }

    let idRef = parseInt(prompt("Ingrese el ID del " + destino + ":"));

    // Validacion de la referencia  (if + find)
    if (destino === "CHOFER") {
      let ch = choferes.find(c => c.id === idRef);
      if (!ch) {
        alert("Chofer no encontrado.");
        continuar = confirm("¿Desea intentar cargar otro documento?");
        continue;
      }
    } else {
      let un = unidades.find(u => u.id === idRef);
      if (!un) {
        alert("Unidad no encontrada.");
        continuar = confirm("¿Desea intentar cargar otro documento?");
        continue;
      }
    }

    let vencimiento = prompt("Ingrese fecha de vencimiento (YYYY-MM-DD):");
    let estado = calcularEstado(vencimiento);

    // Guardo el documento
    documentos.push({
      tipo: tipo,
      destino: destino,
      idRef: idRef,
      vencimiento: vencimiento,
      estado: estado
    });

    totalDocs++;
    alert(
      "Documento cargado: " + tipo +
      "\nDestino: " + destino + " (" + idRef + ")" +
      "\nEstado: " + estado +
      "\nTotal cargados: " + totalDocs
    );

    console.log("Documento cargado:", documentos[documentos.length - 1]);
    continuar = confirm("¿Desea cargar otro documento?");
  }
}

// se llama
cargarDocumentos();

// Resumen en consola + alert
function finalizar() {
  alert("Carga finalizada.\nTotal de documentos cargados: " + totalDocs + "\nVer consola para el detalle.");
  console.log("=== RESUMEN FINAL ===");
  console.log("Total documentos:", totalDocs);
  console.log("Documentos:", documentos);
}

// se llama
finalizar();
