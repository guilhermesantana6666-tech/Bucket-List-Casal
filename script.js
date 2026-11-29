const SEU_WHATSAPP = "5521999999999";

function animateCharacter(tabId) {
  const avatar = document.querySelector("#tab-" + tabId + " .char-avatar");
  if (!avatar) return;
  avatar.classList.remove("jump");
  void avatar.offsetWidth;
  avatar.classList.add("jump");
}

document.querySelectorAll(".char-avatar").forEach(function (img) {
  img.addEventListener("click", function () {
    img.classList.remove("jump");
    void img.offsetWidth;
    img.classList.add("jump");
  });
});

function switchTab(tab, bg, color, title, el) {
  document.querySelectorAll(".card").forEach(function (c) {
    c.classList.remove("active");
  });
  document.querySelectorAll(".tab").forEach(function (t) {
    t.classList.remove("active");
  });

  document.getElementById("tab-" + tab).classList.add("active");
  el.classList.add("active");

  document.documentElement.style.setProperty("--bg-color", bg);
  document.documentElement.style.setProperty("--theme", color);
  document.getElementById("pageTitle").innerText = title;
  animateCharacter(tab);
}

// Função auxiliar para montar os cards sem erro
function createCardHTML(
  titleText,
  metaText,
  isDone,
  toggleFn,
  delFn,
  extraBtn,
) {
  const item = document.createElement("div");
  item.className = "plan-item" + (isDone ? " done" : "");

  const info = document.createElement("div");
  info.className = "plan-info";
  info.onclick = toggleFn;

  const title = document.createElement("span");
  title.className = "plan-title";
  title.innerText = titleText;
  info.appendChild(title);

  if (metaText) {
    const meta = document.createElement("span");
    meta.className = "plan-meta";
    meta.innerText = metaText;
    info.appendChild(meta);
  }

  const actions = document.createElement("div");
  actions.className = "actions";

  if (extraBtn) {
    actions.appendChild(extraBtn);
  }

  const delBtn = document.createElement("button");
  delBtn.className = "icon-btn del-btn";
  delBtn.innerText = "✖";
  delBtn.onclick = delFn;
  actions.appendChild(delBtn);

  item.appendChild(info);
  item.appendChild(actions);
  return item;
}

// 1. SNOOPY: VIAGENS
let trips = JSON.parse(localStorage.getItem("ourTrips")) || [];

function renderTrips() {
  const list = document.getElementById("tripList");
  list.innerHTML = "";
  if (trips.length === 0) {
    list.innerHTML =
      '<p class="empty-msg">Nenhuma viagem salva ainda. Adicione a primeira acima!</p>';
  } else {
    trips.forEach(function (t, i) {
      const titleText = (t.done ? "🛂 Carimbado: " : "📍 ") + t.dest;
      const metaText = "📅 Previsão: " + (t.when || "A definir");
      const checkBtn = document.createElement("button");
      checkBtn.className = "icon-btn";
      checkBtn.innerText = t.done ? "✅" : "⬜";
      checkBtn.onclick = function () {
        toggleTrip(i);
      };

      list.appendChild(
        createCardHTML(
          titleText,
          metaText,
          t.done,
          function () {
            toggleTrip(i);
          },
          function () {
            delTrip(i);
          },
          checkBtn,
        ),
      );
    });
  }
  localStorage.setItem("ourTrips", JSON.stringify(trips));
}

function addTrip() {
  const dest = document.getElementById("tripDest").value.trim();
  const when = document.getElementById("tripWhen").value.trim();
  if (!dest) return;
  trips.push({ dest: dest, when: when, done: false });
  document.getElementById("tripDest").value = "";
  document.getElementById("tripWhen").value = "";
  document.getElementById("snoopySpeech").innerText =
    '"Oba! ' +
    dest +
    ' entrou no mapa do Snoopy! Já vou preparar os óculos de piloto!" 🕶️✈️';
  animateCharacter("viagens");
  renderTrips();
}

function toggleTrip(i) {
  trips[i].done = !trips[i].done;
  if (trips[i].done) {
    document.getElementById("snoopySpeech").innerText =
      '"Mais um carimbo no passaporte de vocês! Qual o próximo destino?" 🐾🎉';
    animateCharacter("viagens");
  }
  renderTrips();
}

function delTrip(i) {
  trips.splice(i, 1);
  renderTrips();
}
renderTrips();

// 2. KUROMI: ROLÊS + SORTEADOR
let dates = JSON.parse(localStorage.getItem("ourDates")) || [];

function renderDates() {
  const list = document.getElementById("dateList");
  list.innerHTML = "";
  if (dates.length === 0) {
    list.innerHTML =
      '<p class="empty-msg">Lista vazia! Cadastre ideias de rolês para vocês fazerem.</p>';
  } else {
    dates.forEach(function (d, i) {
      const titleText = (d.done ? "✅ " : "💜 ") + d.idea;
      let inviteBtn = null;
      if (!d.done) {
        inviteBtn = document.createElement("button");
        inviteBtn.className = "invite-btn";
        inviteBtn.innerText = "Intimar 📲";
        inviteBtn.onclick = function () {
          inviteWhats(i);
        };
      }
      list.appendChild(
        createCardHTML(
          titleText,
          null,
          d.done,
          function () {
            toggleDate(i);
          },
          function () {
            delDate(i);
          },
          inviteBtn,
        ),
      );
    });
  }
  localStorage.setItem("ourDates", JSON.stringify(dates));
}

function addDate() {
  const idea = document.getElementById("dateIdea").value.trim();
  if (!idea) return;
  dates.push({ idea: idea, done: false });
  document.getElementById("dateIdea").value = "";
  document.getElementById("kuromiSpeech").innerText =
    '"Anotado! Quando quiser ir, aperta em Intimar que eu aviso ele!" 😈🔥';
  animateCharacter("roles");
  renderDates();
}

function pickRandomDate() {
  const pending = dates.filter(function (d) {
    return !d.done;
  });
  if (pending.length === 0) {
    document.getElementById("kuromiSpeech").innerText =
      '"Ei! Adiciona pelo menos um rolê na lista primeiro para eu sortear!" 😈';
    animateCharacter("roles");
    return;
  }
  const chosen = pending[Math.floor(Math.random() * pending.length)];
  document.getElementById("kuromiSpeech").innerHTML =
    '😈 <b>A Kuromi escolheu:</b> "' + chosen.idea + '"! Bora hoje?';
  animateCharacter("roles");
}

function toggleDate(i) {
  dates[i].done = !dates[i].done;
  renderDates();
}
function delDate(i) {
  dates.splice(i, 1);
  renderDates();
}

function inviteWhats(index) {
  const idea = dates[index].idea;
  const msg =
    "Amor, a Kuromi mandou avisar que tô com vontade de fazer esse rolê nosso: *" +
    idea +
    "*! Quando vamos? 💜😈";
  window.open(
    "https://wa.me" + SEU_WHATSAPP + "?text=" + encodeURIComponent(msg),
    "_blank",
  );
}
renderDates();

// 3. HELLO KITTY: METAS & DESEJOS
let goals = JSON.parse(localStorage.getItem("ourGoals")) || [];

function renderGoals() {
  const list = document.getElementById("goalList");
  list.innerHTML = "";
  let doneCount = 0;

  if (goals.length === 0) {
    list.innerHTML =
      '<p class="empty-msg">Adicione sonhos e metas para acompanhar o progresso!</p>';
  } else {
    goals.forEach(function (g, i) {
      if (g.done) doneCount++;
      const titleText = (g.done ? "💖 " : "🎀 ") + g.text;
      list.appendChild(
        createCardHTML(
          titleText,
          null,
          g.done,
          function () {
            toggleGoal(i);
          },
          function () {
            delGoal(i);
          },
          null,
        ),
      );
    });
  }

  const pct =
    goals.length === 0 ? 0 : Math.round((doneCount / goals.length) * 100);
  document.getElementById("progressFill").style.width = pct + "%";
  document.getElementById("progressText").innerText = pct + "%";
  localStorage.setItem("ourGoals", JSON.stringify(goals));
}

function addGoal() {
  const text = document.getElementById("goalInput").value.trim();
  if (!text) return;
  goals.push({ text: text, done: false });
  document.getElementById("goalInput").value = "";
  document.getElementById("kittySpeech").innerText =
    '"Que meta linda! Mal posso esperar para vocês riscarem essa da lista!" 🎀💕';
  animateCharacter("metas");
  renderGoals();
}

function toggleGoal(i) {
  goals[i].done = !goals[i].done;
  if (goals[i].done) {
    document.getElementById("kittySpeech").innerText =
      '"Parabéns!! Mais um sonho conquistado juntos! ✨🥳"';
    animateCharacter("metas");
  }
  renderGoals();
}

function delGoal(i) {
  goals.splice(i, 1);
  renderGoals();
}
renderGoals();

// 4. ASSISTIR JUNTOS
let watches = JSON.parse(localStorage.getItem("ourWatches")) || [];

function renderWatches() {
  const list = document.getElementById("watchList");
  list.innerHTML = "";
  if (watches.length === 0) {
    list.innerHTML =
      '<p class="empty-msg">Salve aqui os filmes e séries que vocês querem ver juntos!</p>';
  } else {
    watches.forEach(function (w, i) {
      const titleText = (w.done ? "✅ Visto: " : "🎬 ") + w.title;
      list.appendChild(
        createCardHTML(
          titleText,
          null,
          w.done,
          function () {
            toggleWatch(i);
          },
          function () {
            delWatch(i);
          },
          null,
        ),
      );
    });
  }
  localStorage.setItem("ourWatches", JSON.stringify(watches));
}

function addWatch() {
  const title = document.getElementById("watchInput").value.trim();
  if (!title) return;
  watches.push({ title: title, done: false });
  document.getElementById("watchInput").value = "";
  document.getElementById("watchSpeech").innerText =
    '"Adicionado na fila do cinema! Não vale assistir escondido sem o outro, hein!" 🍿👀';
  animateCharacter("assistir");
  renderWatches();
}

function toggleWatch(i) {
  watches[i].done = !watches[i].done;
  renderWatches();
}
function delWatch(i) {
  watches.splice(i, 1);
  renderWatches();
}
renderWatches();

// 5. ANOTAÇÕES DE TRABALHO
let workNotes = JSON.parse(localStorage.getItem("ourWorkNotes")) || [];

function renderWork() {
  const list = document.getElementById("workList");
  list.innerHTML = "";
  if (workNotes.length === 0) {
    list.innerHTML =
      '<p class="empty-msg">Nenhuma anotação importante por enquanto. Bom trabalho! ☕</p>';
  } else {
    workNotes.forEach(function (w, i) {
      const titleText = (w.done ? "✅ " : "📌 ") + w.note;
      const metaText = w.detail ? "⏰ " + w.detail : null;

      const checkBtn = document.createElement("button");
      checkBtn.className = "icon-btn";
      checkBtn.innerText = w.done ? "✅" : "⬜";
      checkBtn.onclick = function () {
        toggleWork(i);
      };
      list.appendChild(
        createCardHTML(
          titleText,
          metaText,
          w.done,
          function () {
            toggleWork(i);
          },
          function () {
            delWork(i);
          },
          checkBtn,
        ),
      );
    });
  }
  localStorage.setItem("ourWorkNotes", JSON.stringify(workNotes));
}
function addWork() {
  const note = document.getElementById("workNote").value.trim();
  const detail = document.getElementById("workDetail").value.trim();
  if (!note) return;
  workNotes.push({ note: note, detail: detail, done: false });
  document.getElementById("workNote").value = "";
  document.getElementById("workDetail").value = "";
  document.getElementById("workSpeech").innerText =
    '"Anotado! Pode ficar tranquila que isso não vai passar batido." 📝✨';
  animateCharacter("trabalho");
  renderWork();
}
function toggleWork(i) {
  workNotes[i].done = !workNotes[i].done;
  if (workNotes[i].done) {
    document.getElementById("workSpeech").innerText =
      '"Menos uma pendência no trabalho! Mandou bem!" 🎉💼';
    animateCharacter("trabalho");
  }
  renderWork();
}
function delWork(i) {
  workNotes.splice(i, 1);
  renderWork();
}
renderWork();
