// ===================== LOADS.JS =====================
// 1) Lista real de invitados. "pases" incluye adultos y niños.
const guests = [
  { id: "1", name: "FAMILIA RODRÍGUEZ DÍAZ", passes: 4 },
  { id: "2", name: "FAMILIA DÍAZ ESTEBAN", passes: 2 },
  { id: "3", name: "FAMILIA DÍAZ CORDOVA", passes: 3 },
  { id: "4", name: "FAMILIA DÍAZ CUADRA", passes: 5 },
  { id: "5", name: "FAMILIA ARGUETA PISQUIY", passes: 3 },
  { id: "6", name: "FAMILIA GUEVARA ARGUETA", passes: 5 },
  { id: "7", name: "FAMILIA PISQUIY MENDEZ", passes: 3 },
  { id: "8", name: "AMALIA RODRÍGUEZ", passes: 1 },
  { id: "9", name: "ESPOSOS RODRÍGUEZ GONZALEZ", passes: 2 },
  { id: "10", name: "FAMILIA MOLINA RODRÍGUEZ", passes: 2 },
  { id: "11", name: "WALTER RODRÍGUEZ & ALEJANDRA NOWELL", passes: 2 },
  { id: "12", name: "BALESKA SIQUIBACHE", passes: 1 },
  { id: "13", name: "CARLOS VILLAFUERTE", passes: 1 },
  { id: "14", name: "MARÍA ISABLE GRANADOS", passes: 1 },
  { id: "15", name: "STEPHANIE CAMPOSECO", passes: 1 },
  { id: "16", name: "LUIS LÓPEZ", passes: 1 },
  { id: "17", name: "ASDRUVAL ESPAÑA", passes: 1 },
  { id: "18", name: "SAMANTHA PALALA", passes: 2 },
  { id: "19", name: "ESPOSOS PALALA HERNANDEZ", passes: 2 },
  { id: "20", name: "ESPOSOS VILLEDA DÍAZ", passes: 2 },
  { id: "21", name: "ESPOSOS CIENFUEGOS INTERIANO", passes: 2 },
  { id: "22", name: "ESPOSOS INTERIANO GARCÍA", passes: 2 },
  { id: "23", name: "ESPOSOS CARRERA DÍAZ", passes: 2 },
  { id: "24", name: "JOHANY SUCHINI & JENIFER KROKER", passes: 2 },
  { id: "25", name: "LUIS HERNANDEZ", passes: 1 },
  { id: "26", name: "ESPOSOS CORDÓVA MARROQUÍN", passes: 2 },
  { id: "27", name: "ESPOSOS CORDÓVA LEMUS", passes: 2 },
  { id: "28", name: "ESTUARDO MARTÍNEZ", passes: 1 },
  { id: "29", name: "CÉSAR VELIZ", passes: 1 },
  { id: "30", name: "JOSÉ DANIEL FLORES", passes: 1 },
  { id: "31", name: "DANIEL VELA", passes: 1 },
  { id: "32", name: "ALVARO BLANDON", passes: 1 },
  { id: "33", name: "ANA CHÁVEZ & MAURICIO SASVÍN", passes: 2 },
  { id: "34", name: "SARA HERNANDEZ & MARIANO DÍAZ", passes: 2 },
  { id: "35", name: "ZAILYNG CARDONA & ROBERTO FRANCO", passes: 2 },
  { id: "36", name: "ROCÍO GUERRA", passes: 2 },
  { id: "37", name: "ESPOSOS CASTELLÓN MORALES", passes: 2 },
  { id: "38", name: "DIEGO GUILLÉN & LOURDES AGUILAR", passes: 2 },
  { id: "39", name: "ESPOSOS MARTÍNEZ VILLELA", passes: 2 },
  { id: "40", name: "ESPOSOS LANDAVERRY DUARTE", passes: 2 },
  { id: "41", name: "ESPOSOS ORANTES SOSA", passes: 2 },
  { id: "42", name: "FAMILIA GUEVARA PAZ", passes: 3 },
  { id: "43", name: "ESPOSOS TORRES BRACAMONTE", passes: 2 },
  { id: "44", name: "ESPOSOS BATRES", passes: 2 },
  { id: "45", name: "ALEJANDRO RIVERA", passes: 1 },
  { id: "46", name: "LUCÍA BONILLA", passes: 1 },
  { id: "47", name: "CARLOS ESPAÑA & ANDREA ORTÍZ", passes: 2 },
  { id: "48", name: "JEFREY AGUIRRE", passes: 1 },
  { id: "49", name: "LUIS DIONISIO", passes: 2 },
  { id: "50", name: "LUIS PABLO MORALES", passes: 1 },
  { id: "51", name: "JAVIER HENRIQUEZ", passes: 1 },
  { id: "52", name: "CRISTOPHER SAGASTUME", passes: 1 },
  { id: "53", name: "ALEJANDRO ORTEGA", passes: 1 },
  { id: "54", name: "ESPOSOS ZECEÑA ORELLANA", passes: 2 },
  { id: "55", name: "ESPOSOS GUEVARA SANDOVAL", passes: 2 },
  { id: "56", name: "ESPOSOS SANDOVAL SALGUERO", passes: 3 },
  { id: "57", name: "ESPOSOS SANDOVAL VASQUEZ", passes: 2 },
  { id: "58", name: "JOSÉ TITUS & LOURDES GUEVARA", passes: 2 },
  { id: "59", name: "JOSÉ ALFARO Y GUADALUPE GARCÍA", passes: 2 },
  { id: "60", name: "ESPOSOS DAUBAR ARGUETA", passes: 2 },
  { id: "61", name: "ADRIANA PANIAGUA", passes: 1 },
  { id: "62", name: "ESPOSOS CUEVAS PINTO", passes: 2 },
  { id: "63", name: "ESPOSOS PINTO HERNÁNDEZ", passes: 2 },
  { id: "64", name: "GUISELA ZAMORA", passes: 1 },
  { id: "65", name: "MARIA FERNANDA INTERIANO", passes: 1 },
  { id: "66", name: "ESPOSOS DÍAZ SAMAYOA", passes: 2 },
  { id: "67", name: "ESPOSOS PAREDES CARDONA", passes: 2 },
  { id: "68", name: "ROSARIO CARDONA", passes: 1 },
  { id: "69", name: "ESPOSOS ARRIAGA SOBVIO", passes: 2 },
  { id: "70", name: "ESPOSOS HERNÁNDEZ NOGUERA", passes: 2 },
  { id: "71", name: "ESPOSOS SAMAYORA CABRERA", passes: 2 },
  { id: "72", name: "ESPOSOS GODÍNEZ BARRERA", passes: 2 },
  { id: "73", name: "ESPOSOS LORENZO", passes: 2 },
  { id: "74", name: "ANDREA BERGANZA", passes: 1 },
  { id: "75", name: "CAROL QUINTO", passes: 1 },
  { id: "76", name: "PABLO & YOLY HERNANDEZ", passes: 2 },
  { id: "77", name: "KENIA MEDINA", passes: 2 },
  { id: "78", name: "ESPOSOS CORTEZ MARTÍNEZ", passes: 2 },
  { id: "79", name: "LILIAN GARCÍA", passes: 2 },
  { id: "80", name: "GLADIS MENENDEZ", passes: 1 },
  { id: "81", name: "FAMILIA VÁSQUEZ DÍAZ", passes: 2 },
  { id: "82", name: "ESPOSOS LÓPEZ SAGASTUME", passes: 2 },
  { id: "83", name: "ESPOSOS PINTO SOTO", passes: 2 },
  { id: "84", name: "NICOLE VILLEDA", passes: 1 },
  { id: "85", name: "ROSALINA DE DÍAZ", passes: 1 },
  { id: "86", name: "ARACELY DÍAZ", passes: 1 },
  { id: "87", name: "ESPOSOS RAMÍREZ RAMÍREZ", passes: 2 },
  { id: "88", name: "ESPOSOS ACEVEDO RAMÍREZ", passes: 2 },
  { id: "89", name: "VANÍA DÍAZ", passes: 1 },
  { id: "90", name: "ESPOSOS JONGEZOON PAZ", passes: 2 },
  { id: "91", name: "HILDA RAMIREZ", passes: 1 },
  { id: "92", name: "ENMA HICHOS", passes: 1 },
  { id: "93", name: "LUIS PEDRO REYES", passes: 1 },
  { id: "94", name: "ROCÍO GARCÍA & DIEGO MEJÍA", passes: 2 },
  { id: "95", name: "JASON CHOSCÓ", passes: 1 },
  { id: "96", name: "FAMILIA LÓPEZ", passes: 4 },
  { id: "97", name: "GLORIA LÓPEZ", passes: 1 },
  { id: "98", name: "ESPOSOS MARROQUÍN", passes: 2 },
  { id: "99", name: "LAZARO MARROQUÍN", passes: 1 },
  { id: "100", name: "FABIO BONILLA", passes: 1 },
  { id: "101", name: "ESPOSOS HICHOS BRACAMONTE", passes: 2 },
  { id: "102", name: "ERIKA MARROQUÍN", passes: 1 },
  { id: "103", name: "ANAMARY PELÉN", passes: 1 },
  { id: "104", name: "LUIS ERNESTO BARDALES", passes: 1 },
  { id: "105", name: "MARÍA RENÉ MELGAR", passes: 1 },
  { id: "106", name: "MARÍA ISABEL", passes: 1 },
  { id: "107", name: "JULIO DÍAZ", passes: 0 },
  { id: "108", name: "LUIS DÍAZ", passes: 0 },
  { id: "109", name: "FAMILIA DÍAZ QUIJADA", passes: 0 },
  { id: "110", name: "KAREM DÍAZ", passes: 0 },
  { id: "111", name: "ESPOSOS BUEZOS RIVERA", passes: 0 },
  { id: "112", name: "LEO BUEZO", passes: 0 },
  { id: "113", name: "LÁZARO CERRITOS & FAMILIA", passes: 0 },
  { id: "114", name: "SAIDA RAMÍREZ", passes: 0 },
  { id: "115", name: "HERBERTH PÉREZ Y SRA", passes: 2 },
  { id: "116", name: "ESPOSOS DÍAZ MEDRANO", passes: 2 },
  { id: "117", name: "SEBASTIÁN MORATAYA", passes: 1 },
  { id: "118", name: "ELDER GUERRA Y SRA", passes: 2 },
  { id: "119", name: "RICARDO SANDOVAL", passes: 1 },
  { id: "120", name: "ZAIRA HERRERA", passes: 1 },
];
window.guestList = guests;
window.guestList.forEach((guest) => {
  guest.name = guest.name.toLocaleLowerCase("es-GT").replace(/(^|[\s-])([^\s-])/g, (_, separator, letter) => `${separator}${letter.toLocaleUpperCase("es-GT")}`).replace(/\bY\b/g, "y");
});

// Helper: leer parámetros ?id=1
function getQueryParam(key) {
  const params = new URLSearchParams(window.location.search);
  return params.get(key);
}

document.addEventListener("DOMContentLoaded", () => {
  const guestId = getQueryParam("id");
  const loadFromFirebase = () => {
    if (!window.RSVPDatabase) {
      setTimeout(loadFromFirebase, 50);
      return;
    }
    if (!document.getElementById("guestForm")) {
      window.RSVPDatabase.syncInvitados(guests).catch((error) => console.warn("No se pudieron sincronizar los invitados en Firebase", error));
    }
    if (guestId) window.RSVPDatabase.getInvitadoById(guestId).then((guest) => {
      if (guest && guest.activo !== false) {
        window.currentGuest = { ...guest, name: guest.nombre, passes: guest.pases };
        const nameEl = document.getElementById("guestCardName");
        const seatsEl = document.getElementById("guestCardSeats");
        const seatsTxtEl = document.getElementById("guestCardSeatsTxt");
        const passes = Math.max(0, Number(guest.pases) || 0);
        if (nameEl) nameEl.textContent = guest.nombre;
        if (seatsEl) seatsEl.textContent = String(passes);
        if (seatsTxtEl) seatsTxtEl.textContent = passes === 1 ? "lugar" : "lugares";
        window.dispatchEvent(new CustomEvent("guest:updated"));
      }
    }).catch((error) => console.warn("No se pudo cargar el invitado desde Firebase", error));
  };
  loadFromFirebase();

  // Si no hay id, no marcamos error: solo no hay invitado
  if (!guestId) {
    window.currentGuest = null;
    return;
  }

  const guest = guests.find((g) => String(g.id) === String(guestId));

  if (guest) {
    window.currentGuest = guest;

    // Si tienes estos elementos en alguna parte, los llena (opcional)
    const guestNameEl = document.getElementById("guest-name");
    const passesEl = document.getElementById("passes");

    if (guestNameEl) guestNameEl.textContent = guest.name;
    if (passesEl) {
      const p = Math.max(0, Number(guest.passes) || 0);
      passesEl.textContent = `${p} ${p === 1 ? "pase" : "pases"}`;
    }
  } else {
    window.currentGuest = null;

    const guestNameEl = document.getElementById("guest-name");
    if (guestNameEl) guestNameEl.textContent = "Invitado no encontrado";
  }
});
