import { getDatabase, ref, get, onValue } from "https://www.gstatic.com/firebasejs/11.3.1/firebase-database.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.3.1/firebase-app.js";

const app = initializeApp(window.firebaseConfig, "manuel-nathaly-dashboard");
const db = getDatabase(app, window.firebaseConfig.databaseURL);
const base = `eventos/${window.config.event.defaultEventId}`;
const table = document.getElementById("confirmations-table-body");
const mobileList = document.getElementById("confirmations-mobile-list");
const confirmationFilter = document.getElementById("confirmationFilter");
let selectedFilter = "todos";

function setMetric(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = String(value);
}

function renderDashboard(guests, rsvps) {
  const activeGuests = Object.values(guests).filter((guest) => guest.activo !== false);
  const confirmed = activeGuests.filter((guest) => rsvps[guest.id]?.respuesta === "si");
  const declined = activeGuests.filter((guest) => rsvps[guest.id]?.respuesta === "no");

  setMetric("summary-total-guests", activeGuests.length);
  setMetric("summary-yes", confirmed.length);
  setMetric("summary-no", declined.length);
  setMetric("summary-pending", activeGuests.length - confirmed.length - declined.length);
  setMetric("summary-confirmed-people", confirmed.reduce((total, guest) => total + Number(guest.pases || 0), 0));

  table.replaceChildren();
  mobileList?.replaceChildren();
  activeGuests.filter((guest) => {
    if (selectedFilter === "todos") return true;
    return (rsvps[guest.id]?.respuesta || "pendiente") === selectedFilter;
  }).forEach((guest) => {
    const response = rsvps[guest.id];
    const row = document.createElement("tr");
    const values = [
      guest.id,
      guest.nombre,
      guest.pases,
      response?.respuesta || "Pendiente",
      response?.fechaConfirmacion
        ? new Date(response.fechaConfirmacion).toLocaleString("es-GT")
        : "--"
    ];
    values.forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = String(value);
      row.appendChild(cell);
    });
    table.appendChild(row);
    if (mobileList) {
      const card = document.createElement("article");
      card.className = "mobile-card";
      const confirmed = response?.respuesta === "si" ? Number(response.cantidadConfirmada || guest.pases) : 0;
      const status = response?.respuesta === "si" ? "Confirmado" : response?.respuesta === "no" ? "No asistirá" : "Pendiente";
      const date = response?.fechaConfirmacion ? new Date(response.fechaConfirmacion).toLocaleString("es-GT", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "--";
      card.innerHTML = `<h3></h3><div class="mobile-row"><span>ID</span><strong>${guest.id}</strong></div><div class="mobile-row"><span>Pases</span><strong>${guest.pases}</strong></div><div class="mobile-row"><span>Respuesta</span><strong>${status}</strong></div><div class="mobile-row"><span>Confirmados</span><strong>${confirmed}</strong></div><div class="mobile-row"><span>Fecha</span><strong>${date}</strong></div>`;
      card.querySelector("h3").textContent = guest.nombre;
      mobileList.appendChild(card);
    }
  });
}

confirmationFilter?.addEventListener("change", (event) => {
  selectedFilter = event.target.value;
  renderDashboard(currentGuests, currentRsvps);
});

let currentGuests = {};
let currentRsvps = {};
async function refreshGuests() {
  const snapshot = await get(ref(db, `${base}/invitados`));
  currentGuests = snapshot.val() || {};
  renderDashboard(currentGuests, currentRsvps);
}
onValue(ref(db, `${base}/invitados`), (snapshot) => {
  currentGuests = snapshot.val() || {};
  renderDashboard(currentGuests, currentRsvps);
});
onValue(ref(db, `${base}/rsvp`), (snapshot) => {
  currentRsvps = snapshot.val() || {};
  renderDashboard(currentGuests, currentRsvps);
});
window.addEventListener("focus", () => refreshGuests().catch(console.error));
