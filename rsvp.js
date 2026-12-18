/**************** RSVP CONFIG ****************/
const $ = (s) => document.querySelector(s);

function waitForFirebaseDatabase(timeout = 8000) {
  return new Promise((resolve, reject) => {
    const started = Date.now();
    const timer = setInterval(() => {
      if (window.RSVPDatabase) {
        clearInterval(timer);
        resolve(window.RSVPDatabase);
      } else if (Date.now() - started > timeout) {
        clearInterval(timer);
        reject(new Error("Firebase no está disponible."));
      }
    }, 50);
  });
}

/**************** HELPERS ****************/
function showMsg(el, text, type = "ok") {
  if (!el) return;
  el.textContent = text;
  el.className = `rsvp-msg ${type}`;
  el.style.display = "block";
}

function hideMsg(el) {
  if (!el) return;
  el.style.display = "none";
  el.textContent = "";
}

/**************** UI: CONFIRMADO ****************/
function markConfirmedUI() {
  const btn = $("#btnConfirmarRsvp");
  const msg = $("#msgRsvp"); // mensaje debajo del botón (en la sección)

  if (btn) {
    btn.textContent = "Confirmación enviada ✓";
    btn.disabled = true;
    btn.classList.add("rsvp-confirmed");
  }

  if (msg) {
    msg.style.display = "block";
    msg.className = "rsvp-msg ok";
    msg.textContent = "Gracias, ya has enviado tu confirmación.";
  }
}

function resetConfirmUI() {
  const btn = $("#btnConfirmarRsvp");
  const msg = $("#msgRsvp");

  if (btn) {
    btn.textContent = "Confirmar";
    btn.disabled = false;
    btn.classList.remove("rsvp-confirmed");
  }

  if (msg) {
    msg.style.display = "none";
    msg.textContent = "";
  }
}

/**************** MODAL ****************/
function openRsvpModal() {
  const b = $("#rsvpBackdrop");
  if (!b) return;

  b.style.display = "flex";
  b.setAttribute("aria-hidden", "false");
  setTimeout(() => b.classList.add("show"), 0);

  const firstFocusable = $("#btnRsvpSi") || $("#btnRsvpClose");
  if (firstFocusable) setTimeout(() => firstFocusable.focus(), 50);
}

function closeRsvpModal() {
  const b = $("#rsvpBackdrop");
  if (!b) return;

  b.classList.remove("show");
  setTimeout(() => {
    b.style.display = "none";
    b.setAttribute("aria-hidden", "true");

    const opener = $("#btnConfirmarRsvp");
    if (opener) opener.focus();
  }, 250);
}

/**************** API ****************/
async function apiCheck(id) {
  const database = await waitForFirebaseDatabase();
  const record = await database.getConfirmationByGuestId(id);
  return Boolean(record && record.confirmado);
}

async function apiSend(data) {
  const database = await waitForFirebaseDatabase();
  await database.saveConfirmation({
    id: data.guestId,
    nombre: data.nombre,
    pasesAsignados: Number(data.pases || 0),
    respuesta: data.respuesta === "SI" ? "si" : "no",
    cantidadConfirmada: data.respuesta === "SI" ? Number(data.pases || 0) : 0
  });
  return { ok: true };
}

/**************** LOCAL CONFIRM ****************/
function storageKey(id) {
  return `rsvp_confirmed_${id}`;
}

function setConfirmed(id, respuesta) {
  localStorage.setItem(storageKey(id), JSON.stringify({ at: Date.now(), respuesta }));
}

function isConfirmed(id) {
  return !!localStorage.getItem(storageKey(id));
}

function clearConfirmed(id) {
  localStorage.removeItem(storageKey(id));
}

function enableRsvpButtons(enabled = true) {
  const btnSi = document.getElementById("btnRsvpSi");
  const btnNo = document.getElementById("btnRsvpNo");
  if (btnSi) btnSi.disabled = !enabled;
  if (btnNo) btnNo.disabled = !enabled;
}

// cerrar con cualquier tap/click después de mostrar mensaje
function closeOnNextTap() {
  setTimeout(() => {
    const handler = () => {
      closeRsvpModal();
      document.removeEventListener("click", handler, true);
      document.removeEventListener("touchstart", handler, true);
    };
    document.addEventListener("click", handler, true);
    document.addEventListener("touchstart", handler, true);
  }, 50);
}

function sendWhatsAppConfirmation(invitado, respuesta, pases) {
  const estado = respuesta === "SI" ? "Sí asistiré" : "No asistiré";
  const message = `Hola, soy ${invitado.nombre}. ${estado} a la boda de Manuel y Nathaly. Pases: ${pases}.`;
  window.open(`https://wa.me/50240609106?text=${encodeURIComponent(message)}`, "_blank", "noopener");
}

/**************** GUEST desde URL + DOM ****************/
function getGuestFromURL() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  if (!id) return null;

  // 1) Fuente de verdad: loads.js
  if (window.currentGuest && String(window.currentGuest.id) === String(id)) {
    return {
      id: String(window.currentGuest.id),
      nombre: window.currentGuest.name || "Invitado",
       pases: Math.max(0, Number(window.currentGuest.passes) || 0),
    };
  }

  // 2) Fallback DOM
  const nameEl = document.getElementById("guestCardName");
  const seatsEl = document.getElementById("guestSeats");

  const nombre = (nameEl?.textContent || "Invitado").trim() || "Invitado";
  const m = (seatsEl?.textContent || "").match(/\d+/);
  const pases = m ? parseInt(m[0], 10) : 1;

  return { id, nombre, pases };
}

/**************** INIT ****************/
document.addEventListener("DOMContentLoaded", () => {
  let invitado = getGuestFromURL();

  const btnOpen = $("#btnConfirmarRsvp");
  const btnClose = $("#btnRsvpClose");
  const btnSi = $("#btnRsvpSi");
  const btnNo = $("#btnRsvpNo");
  const rsvpSection = $("#rsvpSection");

  const inputNombre = $("#rsvpNombre");
  const inputPases = $("#rsvpPases");
  const msgModal = $("#rsvpMsgModal");

  const hideRemoteRsvp = () => {
    if (rsvpSection && window.currentGuest && Number(window.currentGuest.passes) === 0) {
      rsvpSection.hidden = true;
    }
  };
  hideRemoteRsvp();
  window.addEventListener("guest:updated", () => {
    invitado = getGuestFromURL();
    hideRemoteRsvp();
    if (invitado) {
      inputNombre.value = invitado.nombre;
      setPassOptions(invitado.pases);
    }
  });

  if (!btnOpen || !btnSi || !btnNo || !inputNombre || !inputPases) return;

  if (invitado && Number(invitado.pases) === 0) {
    if (rsvpSection) rsvpSection.hidden = true;
    return;
  }

  const formFields = [...document.querySelectorAll(".rsvp-modal > label, .rsvp-modal > input, .rsvp-modal > select, .rsvp-actions")];
  const setFormVisible = (visible) => formFields.forEach((element) => { element.style.display = visible ? "" : "none"; });

  function setPassOptions(pases) {
    const total = Math.max(1, Number(pases) || 1);
    const esFamiliaPisquiy = invitado && String(invitado.id) === "7";
    inputPases.replaceChildren();
    for (let cantidad = total; cantidad >= 1; cantidad -= 1) {
      const option = document.createElement("option");
      option.value = String(cantidad);
      option.textContent = esFamiliaPisquiy && cantidad === 3
        ? "2 pases + 1 niño"
        : `${cantidad} ${cantidad === 1 ? "pase" : "pases"}`;
      inputPases.appendChild(option);
    }
    inputPases.value = String(total);
  }

  hideMsg(msgModal);

  // pintar inputs si hay invitado
  if (invitado) {
    inputNombre.value = invitado.nombre;
    setPassOptions(invitado.pases);
  }

  btnSi.type = "button";
  btnNo.type = "button";

  // ✅ Estado inicial: manda el backend (no solo localStorage)
  (async () => {
    if (!invitado) return;
    try {
      const ya = await apiCheck(invitado.id);
      if (ya) {
        setConfirmed(invitado.id, "YA");
        markConfirmedUI();
        enableRsvpButtons(false);
      } else {
        clearConfirmed(invitado.id);
        resetConfirmUI();
        enableRsvpButtons(true);
      }
    } catch (e) {
      console.warn("apiCheck inicial falló:", e);
      // si falla backend, no bloqueamos por completo
      if (isConfirmed(invitado.id)) markConfirmedUI();
    }
  })();

  // Reactiva el RSVP si la confirmación se elimina desde Firebase.
  waitForFirebaseDatabase().then((database) => {
    database.subscribeToConfirmations((confirmations) => {
      if (!invitado) return;
      const confirmation = confirmations.find((item) => String(item.id) === String(invitado.id));
      if (!confirmation) {
        clearConfirmed(invitado.id);
        resetConfirmUI();
        enableRsvpButtons(true);
        setFormVisible(true);
        hideMsg(msgModal);
      }
    });
  }).catch((error) => console.warn("No se pudo escuchar el estado del RSVP:", error));

  /******** Abrir modal ********/
  btnOpen.addEventListener("click", async () => {
    // refrescar invitado por si loads tardó
    invitado = getGuestFromURL();

    openRsvpModal();
    setFormVisible(true);
    hideMsg(msgModal);

    if (!invitado) {
      showMsg(msgModal, "No se encontró invitado en la URL. Usa ?id=1", "error");
      return;
    }

    // actualizar inputs SIEMPRE
    inputNombre.value = invitado.nombre;
    setPassOptions(invitado.pases);

    // ✅ Re-check real: si borraron en Sheet, reactivar
    try {
      const ya = await apiCheck(invitado.id);

      if (!ya) {
        clearConfirmed(invitado.id);
        resetConfirmUI();
        enableRsvpButtons(true);
      } else {
        setConfirmed(invitado.id, "YA");
        markConfirmedUI();
        enableRsvpButtons(false);
        showMsg(msgModal, "Gracias, ya has enviado tu confirmación.", "ok");
        // NO cerramos automático, se cierra con tap cuando quieran
        closeOnNextTap();
      }
    } catch (e) {
      console.warn("apiCheck al abrir falló:", e);
    }
  });

  /******** Cerrar modal ********/
  if (btnClose) btnClose.addEventListener("click", closeRsvpModal);

  /******** Confirmar ********/
  async function confirmar(respuesta) {
    if (!invitado) return;

    enableRsvpButtons(false); // evita doble tap mientras guarda

    const msgSi = "Gracias por confirmar tu asistencia y hacer este día aún más especial.";
    const msgNo = "Lamentamos que no puedas acompañarnos en esta ocasión y agradecemos tu respuesta.";
    setFormVisible(false);
    showMsg(msgModal, respuesta === "SI" ? msgSi : msgNo, "ok");

    try {
      const res = await apiSend({
        guestId: invitado.id,
        nombre: invitado.nombre,
        pases: inputPases.value,
        respuesta,
      });

      if (res && (res.ok === true || res.success === true)) {
        setConfirmed(invitado.id, respuesta);
        markConfirmedUI();
        sendWhatsAppConfirmation(invitado, respuesta, inputPases.value);

        // ✅ se cierra al tocar en cualquier lugar, cuando la persona quiera
        closeOnNextTap();
      } else {
      console.warn("Respuesta del endpoint:", res);
      enableRsvpButtons(true);
      setFormVisible(true);
        showMsg(msgModal, "No se pudo guardar tu respuesta. Intenta de nuevo.", "error");
      }
    } catch (e) {
      console.error("❌ apiSend:", e);
      enableRsvpButtons(true);
      setFormVisible(true);
      showMsg(msgModal, "Error de conexión al enviar tu respuesta.", "error");
    }
  }

  btnSi.addEventListener("click", () => confirmar("SI"));
  btnNo.addEventListener("click", () => confirmar("NO"));
});
