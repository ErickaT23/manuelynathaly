import { getDatabase, ref, get, set } from "https://www.gstatic.com/firebasejs/11.3.1/firebase-database.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.3.1/firebase-app.js";

const params = new URLSearchParams(location.search);
const providedKey = (params.get("key") || "").trim();
const configuredKey = String(window.config?.admin?.adminKey || "").trim();
if (!configuredKey || providedKey !== configuredKey) {
  document.body.innerHTML = "<main><h1>Acceso restringido</h1><p>Usa ?key=...</p></main>";
  throw new Error("admin");
}

const db = getDatabase(initializeApp(window.firebaseConfig, "manuel-nathaly-admin"), window.firebaseConfig.databaseURL);
const base = `eventos/${window.config.event.defaultEventId}/invitados`;
const form = document.getElementById("guestForm");
const idInput = document.getElementById("guestId");
const nameInput = document.getElementById("guestName");
const passesInput = document.getElementById("guestPasses");
const rows = document.getElementById("guestRows");
const status = document.getElementById("status");

const formatName = (value) => String(value ?? "").trim().toLocaleLowerCase("es-GT").replace(/(^|[\s-])([^\s-])/g, (_, separator, letter) => `${separator}${letter.toLocaleUpperCase("es-GT")}`).replace(/\bY\b/g, "y");

async function load() {
  const snapshot = await get(ref(db, base));
  rows.replaceChildren();
  Object.values(snapshot.val() || {}).sort((a, b) => Number(a.id) - Number(b.id)).forEach((guest) => {
    const row = document.createElement("tr");
    const action = guest.activo === false ? "Activar" : "Desactivar";
    row.innerHTML = `<td>${guest.id}</td><td></td><td>${guest.pases}</td><td>${guest.activo === false ? "Inactivo" : "Activo"}</td><td><button type="button" data-action="edit">Editar</button> <button type="button" data-action="toggle">${action}</button></td>`;
    row.children[1].textContent = guest.nombre;
    row.querySelector('[data-action="edit"]').onclick = () => {
      idInput.value = guest.id;
      nameInput.value = guest.nombre;
      passesInput.value = guest.pases;
      idInput.focus();
    };
    row.querySelector('[data-action="toggle"]').onclick = async () => {
      await set(ref(db, `${base}/${guest.id}`), { ...guest, activo: guest.activo === false });
      await load();
    };
    rows.appendChild(row);
  });
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const id = idInput.value.trim();
  if (!id || !nameInput.value.trim()) return;
  try {
    const previous = (await get(ref(db, `${base}/${id}`))).val() || {};
    await set(ref(db, `${base}/${id}`), {
      id,
      nombre: formatName(nameInput.value),
      pases: Math.max(1, Number(passesInput.value) || 1),
      activo: previous.activo !== false
    });
    status.textContent = "Invitación guardada correctamente.";
    form.reset();
    passesInput.value = "1";
    await load();
  } catch (error) {
    console.error(error);
    status.textContent = "No se pudo guardar la invitación.";
  }
});

window.addEventListener("DOMContentLoaded", async () => {
  await load();
});
