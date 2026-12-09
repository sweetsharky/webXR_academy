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
        <p>Worüber möchtest du mehr erfahren?</p>

        <button class="info-link" data-info-page="restauration">
          1. Restauration von archaeologischen Funden
        </button>
        <br />

        <button class="info-link" data-info-page="schiffsniet">
          2. Wikingische Schiffsniete
        </button>
        <br />

        <button class="info-link" data-info-page="schiff">
          3. Wikingerschiffe
        </button>
        <br />

        <button class="info-link" data-info-page="chronik">
          4. Chronik des Regino von Prüm
        </button>
        <br />

        <button class="info-link" data-info-page="broich">
          5. Schloss Broich - eine Burg gegen die Wikinger
        </button>
        <br />

        <button class="info-link" data-info-page="fazit">
          6. Fazit - Waren die Wikinger im Ruhrgebiet?
        </button>
        <br />

        <button class="info-link" data-info-page="weitere">
          7. Weitere möglicherweise wikingische Funde in Duisburg
        </button>
        <br />

        <button class="info-link" data-info-page="veranstaltungen">
          8. Weitere Veranstaltungen: 'Support Your Local Vikings :)'
        </button>
        <br />

        <button class="info-link" data-info-page="ueber">
          9. Über uns - Das Projekt WikingAR
        </button>
        <br />


      </div>
    `
  },

  schiffsniet: {
    title: "Schiffsniete der Wikinger",

    html: `
      <div class="info-panel-content-section">
        <img
          class="info-image"
          src="/webXR_academy/staticfiles/images/museumsniet.jpg"
          alt="Schiffsniet im Kultur- und Stadthistorischen Museum Duisburg"
        /> 
        <p>
          Der gefundene Schiffsniet ist im Kultur- und Stadthistorischen Museum Duisburg ausgestellt. 
          Dort wurde er         
          <button class="info-link" data-info-page="restauration">
            restauriert und präpariert
          </button>.
        </p>

        <h2>1. Herkunftsmöglichkeiten und Unterschied zu friesischen Schiffsnieten</h2>
        <p>blabliblub</p>
        <p>Niedriger Kohlenstoffgehalt in Eisen (Zu Beginn der Wikingerzeit)</p>

        <h2>2. Besonderheit und Funktionsweise</h2>
        <h3>Klingerbau</h3>
        <p>
          Ein Schiffsniet verbindet mehrere Planken eines Schiffes miteinander. In der         
          <button class="info-link" data-info-page="schiff">
          wikingischen Schiffsbauweise
        </button> 
        überlappen sich die Planken, wodurch das Schiff stabil und gleichzeitig beweglich genug ist, um den Kräften von Wellen zu widerstehen. Diese Bauweise wird als
            Klinkerbau bezeichnet.
        </p>
          <video id="Schiffsniet_klinkerbauweise" width="100%" controls>
            <source src="/webXR_academy/staticfiles/videos/Schiffsniet_Klinkerbauweise_komp.mp4" type="video/mp4">
            Dein Browser unterstützt kein HTML5-Video.
          </video>

     <h2>3. Bedeutung des Fundes</h2>
     <h3>Beleg für Wikingeraktivitäten in Duisburg</h3>
        <p>
          Der Schiffsniet aus Duisburg wird dem 9. Jahrhundert zugeordnet und ist ein Zeugnis für Wikingeraktiviäten in Duisburg. Er zeigt, dass die Wikinger nicht nur in Skandinavien, sondern auch in anderen Teilen Europas präsent waren und dort Handel trieben. Zusammen mit weiteren Funden, wie verbrannte Häuser und Skelette, die in der selben Erdschichttiefe gefunden wurden, deutet es auf Handel oder räuberischen Überfall hin. Die
          <button class="info-link" data-info-page="chronik">
            Chronik des Regino von Prüm
          </button>
          lässt in diesem Zusammenhang auf einen Überfall der Wikinger auf Duisburg im Jahr 883 schließen.
        </p>

             <h2>4. Bleibende Fragen</h2>
             <h3>Friedlicher Handel oder Räuberischer Überfall?</h3>
             <h3>Weitere wikingische Funde?</h3>
             <p>
             Die Funde in Duisburg werfen Fragen auf, die bisher nicht abschließend geklärt werden konnten. Waren die Wikinger friedliche Händler, die in Duisburg Handel trieben, oder waren sie räuberische Überfaller, die die Stadt angriffen? Die Chronik des Regino von Prüm und die Zeugnisse verbrannter Häuser und verscharrter Skelettedeutet auf einen Überfall hin, aber es gibt auch Hinweise auf friedlichen Handel. Kann kann uns die gefundene heidnische Bestattungsüberreste des Mercatorviertels mit seinen typischen skandinavischen Grabbeigaben mehr darüber erzählen? --> Scanne dafür den nächsten QR-Code...
             </p>
             <p> Und was hat das heutige           
             <button class="info-link" data-info-page="broich">
                Schloss Broich
              </button> 
            mit den Wikingern zu tun?</p>
      </div>
    `
  },

  /* nietplatte: {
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
  */

  chronik: {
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
  },

  schiff: {
    title: "Ein Wikingerschiff",

    html: `
      <div class="info-panel-content-section">
                  <p>
          Wikingerschiffsholzbauteile
        </p>
              <img
          class="info-image"
          src="/webXR_academy/staticfiles/images/wikingerschiffsholz.jpg"
          alt="Holz"
        />
        
        <h3>Das Video zeigt die besonderen Eigenschaften eines Wikingerschiffes</h3>
        <video id="Vikingship_Hull_Hydrodynamic" width="100%" controls>
            <source src="/webXR_academy/staticfiles/videos/Vikingship_Hull_Hydrodynamic_komp.mp4" type="video/mp4">
            Dein Browser unterstützt kein HTML5-Video.
          </video>


          <h3 id="steering-ore">Steering Ore: Das Steuerruder eines Wikingerschiffs</h3>
            <video id="Viking_Rudder_komp" width="100%" controls>
              <source src="/webXR_academy/staticfiles/videos/Viking_Rudder_komp.mp4" type="video/mp4">
              Dein Browser unterstützt kein HTML5-Video.
            </video>
      </div>
    `
  },

    restauration: {
    title: "Arbeiten eines Restaurators",

    html: `
      <div class="info-panel-content-section">
                  <p>
          Präparation von Archaeologischen Funden
        </p>
        
          <video id="nietVideo" width="100%" controls>
            <source src="/webXR_academy/staticfiles/videos/probeVideo_restauration.mp4" type="video/mp4">
            Dein Browser unterstützt kein HTML5-Video.
          </video>

      </div>
    `
  },

    broich: {
    title: "Schloss Broich - eine Burg gegen die Wikinger",

    html: `
      <div class="info-panel-content-section">
                  <p></p>
      
      </div>
    `
  },

    fazit: {
    title: "Fazit - Waren die Wikinger im Ruhrgebiet?",

    html: `
      <div class="info-panel-content-section">

      <h2> Weiterhin viele Fragen/Spekulationen der Forschung</h2>
      <p> welche Fragen hast du, was ist dir noch unklar?</p>
      <h3> Szenarien der Forschung, weshalb diese Funde es bis nach Duisburg geschafft haben. --> Dispargum-Magazin zitieren</h3>

      <h2> Waren die Wikinger in Dusiburg?</h2>            
      <p>Einige gefundene Zeugnisse deuten darauf hin, dass der Wikingeraufenthalt, der in der Chronik des Regino von Prüm beschrieben wird, tatsächlich in Duisburg stattgefunden hat.</p>
      <p>Zeil wohlmöglich Essen Werden (Kloster des Hl. Luidger) an der Ruhr und Stift Essen</p>

      <h2> Wikinger immer nur Räuber gewesen? Überfall oder Handel?</h2>            
      <p>Wahrscheinlich beides, aber Überreste verbrannter Häuser... und Zeitzeugenberichte fürchten die "Nordmänner" --> Burg Broich und andere ziele entlang des Rheins in dieser Zeit --> bilder</p>

      </div>
    `
  },

  
    weitere: {
    title: "Weitere möglicherweise wikingische Funde in Duisburg",

    html: `
      <div class="info-panel-content-section">
                  <p>Alter Markt: Verbrannte Überreste und verscharrte Skelette</p>
                  <p>Mercatorviertel: heidnische Grabstätte mit Beigaben typescher skandinavischer Kultur. Unteranderem:Feuerstahlbeschlag, Steigbügel, Henkel eines Wassereimers, runde Schildbuckel </p>
      
      </div>
    `
  },


      veranstaltungen: {
    title: "Weitere Veranstaltungen: 'Support Your Local Vikings'",

    html: `
      <div class="info-panel-content-section">
                  <p>Verlinkung zu aktuellen Veranstaltungen</p>
      
      </div>
    `
  },

    ueber: {
    title: "Über Uns - Das Projekt WikingAR",

    html: `
      <div class="info-panel-content-section">
                  <p>Verlinkung zu aktuellen Veranstaltungen</p>
      
      </div>
    `
  },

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
// Funktion zum Öffnen des Informationspanels mit optionaler Seiten- (pageId) und Abschnittsangabe(sextionId)
export function openInfoPanel(pageId = "overview", sectionId = null) {
  if (!infoPanel) {
    initInfoPanel();
  }

  if (!infoPanel) return;

  pageHistory = [];
  infoPanel.style.display = "flex";

  startItem5ReadingTimer();
  openInfoPage(pageId, false);

  if (sectionId) {
    requestAnimationFrame(() => {
      infoContent
        .querySelector(`#${sectionId}`)
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
    });
  }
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