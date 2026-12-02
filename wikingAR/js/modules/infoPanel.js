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

const infoPages = {
  overview: {
    title: "Informationsübersicht",

    html: `
      <div class="info-panel-content-section">
        <p>Wähle einen Begriff oder ein Objekt aus:</p>

        <button class="info-link" data-info-page="schiffsniet">
          Schiffsniet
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
    title: "Der Schiffsniet",

    html: `
      <div class="info-panel-content-section">
        <img
          class="info-image"
          src="/webXR_academy/staticfiles/images/favicon-16x16.png"
          alt="Ein Schiffsniet"
        />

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

        <p>
          Der Schiffsniet aus Duisburg wird dem 9. Jahrhundert zugeordnet.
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
  }
};

export function initInfoPanel() {
  infoPanel = document.getElementById("info-panel");
  infoContent = document.getElementById("info-panel-content");
  backButton = document.getElementById("info-panel-back");
  closeButton = document.getElementById("info-panel-close");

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

  openInfoPage(pageId, false);
}

export function closeInfoPanel() {
  if (infoPanel) {
    infoPanel.style.display = "none";
  }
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