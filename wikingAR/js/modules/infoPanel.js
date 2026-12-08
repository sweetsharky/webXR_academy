// infoPanel.js
// ============================================================
// Informationspanel mit mehreren Seiten und internen Links
// ============================================================

let infoPanel;
let infoContent;
let backButton;
let closeButton;
let currentPage = "overview";
let pageHistory = [];

// Transparency-zu-Opaque-Timer für item5, sobald InfoPanel geöffnet wird
let item5;
let item5Timer = null;
let item5StartTimer = null;

const infoPages = {
  overview: {
    title: "Informationsübersicht",

    html: `
      <div class="info-panel-content-section">
        <p>Wähle einen Begriff oder ein Objekt aus:</p>

        <button class="info-link" data-info-page="schiffsniet">
          Schiffsniete der Wikinger
        </button>
        <br />

        <button class="info-link" data-info-page="nietplatte">
          Nietplatte
        </button>
        <br />

        <button class="info-link" data-info-page="klinkerbauweise">
          Klinkerbauweise
        </button>
      </div>
    `
  },

  schiffsniet: {
    title: "Schiffsniete der Wikinger",

    html: `
      <div class="info-panel-content-section">
        <img
          class="info-image"
          src="/webXR_academy/staticfiles/images/favicon-16x16.png"
          alt="Ein Schiffsniet"
        />
        <h2>1. Herkunftsmöglichkeiten und Unterschied zu friesischen Schiffsnieten</h1>
        <p>blabliblub</p>

        <h2>2. Besonderheit und Funktionsweise</h1>
        <p>
          Ein Schiffsniet verbindet
          <button class="info-link" data-info-page="nietplatte">
            die Nietplatte
          </button>
          mit der Planke eines
          <button class="info-link" data-info-page="klinkerbauweise">
            klinkergebauten Schiffes
          </button>.
        </p>
     <h2>3. Bedeutung des Fundes</h1>
        <p>
          Der Schiffsniet aus Duisburg wird dem 9. Jahrhundert zugeordnet und ist ein Zeugnis für Wikingeraktiviäten in Duisburg. Er zeigt, dass die Wikinger nicht nur in Skandinavien, sondern auch in anderen Teilen Europas präsent waren und dort Handel trieben. Zusammen mit weiteren Funden, wie verbrannte Häuser und Skelette, die in der selben Erdschichttiefe gefunden wurden, deutet es auf Handel oder räuberischen Überfall hin. Die
          <button class="info-link" data-info-page="regino">
            Chronik des Regino von Prüm
          </button>
          lässt in diesem Zusammenhang auf einen Überfall der Wikinger auf Duisburg im Jahr 883 schließen.
        </p>
      </div>
    `
  },

  nietplatte: {
    title: "Die Nietplatte",

    html: `
      <div class="info-panel-content-section">
        <p>
          Die Nietplatte befindet sich auf der Innenseite der Planke.
          Sie verteilt die Kraft des Schiffsniets und verhindert,
          dass sich die Verbindung mit der Zeit löst.
        </p>
      </div>
    `
  },

  klinkerbauweise: {
    title: "Die Klinkerbauweise",

    html: `
      <div class="info-panel-content-section">
        <p>
          Bei der Klinkerbauweise überlappen sich die Planken.
          Dadurch wird ein Schiff stabil und gleichzeitig beweglich genug,
          um den Kräften von Wellen zu widerstehen.
        </p>
      </div>
    `
  },

  regino: {
    title: "Chronik Prüm 884",

    html: `
      <div class="info-panel-content-section">
      <img
          class="info-image"
          src="/webXR_academy/staticfiles/images/chronik_prüm.png"
          alt="Chronik des Regino von Prüm aus dem Jahr 884"
        />
        <p>
          Die Chronik des Regino von Prüm beschreibt einen Überfall der Wikinger auf Duisburg im Jahr 883.
        </p>
      </div>
    `
  }

};

export function initInfoPanel() {
  infoPanel = document.getElementById("info-panel");
  infoContent = document.getElementById("info-panel-content");
  backButton = document.getElementById("info-panel-back");
  closeButton = document.getElementById("info-panel-close");
    item5 = document.querySelector(".item5");

  if (!infoPanel || !infoContent) {
    console.warn("Informationspanel konnte nicht initialisiert werden.");
    return;
  }

  closeButton?.addEventListener("click", closeInfoPanel);
  backButton?.addEventListener("click", goBack);

  infoContent.addEventListener("click", (event) => {
    const link = event.target.closest("[data-info-page]");

    if (!link) return;

    openInfoPage(link.dataset.infoPage);
  });
}

export function openInfoPanel(pageId = "overview") {
  if (!infoPanel) {
    initInfoPanel();
  }

  if (!infoPanel) return;

  pageHistory = [];
  infoPanel.style.display = "flex";

    startItem5ReadingTimer();

  openInfoPage(pageId, false);
}

export function closeInfoPanel() {
  if (infoPanel) {
    infoPanel.style.display = "none";
  }
    resetItem5ReadingTimer();
}


//Timer-Funktionen für item5, damit es nach dem Öffnen des InfoPanels langsam von transparent zu opaque überblendet wird
function startItem5ReadingTimer() {
  resetItem5ReadingTimer();

  if (!item5) {
    item5 = document.querySelector(".item5");
  }

  if (!item5) return;

  // Erst auf transparent setzen
  item5.classList.remove("info-reading-complete");
  item5.classList.add("info-reading-active");

  // Kurze Verzögerung, damit die transparente Ausgangslage
  // sicher sichtbar ist, bevor die Überblendung startet
  item5StartTimer = setTimeout(() => {
    item5.classList.remove("info-reading-active");
    item5.classList.add("info-reading-complete");
    
    // 5 Sekunden hier eingestellt
    item5Timer = setTimeout(() => {
      item5.classList.remove("info-reading-complete");
    }, 5000);
  }, 50);
}

function resetItem5ReadingTimer() {
  if (item5Timer) {
    clearTimeout(item5Timer);
    item5Timer = null;
  }

  if (item5StartTimer) {
    clearTimeout(item5StartTimer);
    item5StartTimer = null;
  }

  if (!item5) {
    item5 = document.querySelector(".item5");
  }

  if (!item5) return;

  item5.classList.remove("info-reading-active");
  item5.classList.remove("info-reading-complete");
}

export function openInfoPage(pageId, addToHistory = true) {
  if (!infoPages[pageId]) {
    console.warn(`Unbekannte Informationsseite: ${pageId}`);
    return;
  }

  if (addToHistory && currentPage !== pageId) {
    pageHistory.push(currentPage);
  }

  currentPage = pageId;

  infoContent.innerHTML = `
    <h2>${infoPages[pageId].title}</h2>
    ${infoPages[pageId].html}
  `;

  if (backButton) {
    backButton.style.display =
      pageHistory.length > 0 ? "inline-block" : "none";
  }

  infoPanel.scrollTop = 0;
}

function goBack() {
  if (pageHistory.length === 0) return;

  const previousPage = pageHistory.pop();
  openInfoPage(previousPage, false);
}