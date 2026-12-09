
// ui.js
// ============================================================
// UI-Panel/Icons/Video-Panel, Modell-Toggles,
// Typing/Text-Lernschritte (Typewriter + Pagination + Triggers)
// hier wird der "Lernflow" definiert, der die Lernschritte steuert
// ============================================================

import { models } from './models.js';
import { setTransparentState } from './ft_tranSeq.js';
import { openInfoPanel } from './infoPanel.js';

// Dispatcher für Icon-Buttons
function handleIconAction(action, event) {
  switch(action) {
    case 'showFeuerstahl':
      // item2_2 Container sichtbar machen und Video starten
      const nietVideo = document.getElementById('nietVideo');

      if (document.querySelector('.item2_2') && nietVideo) {
        document.querySelector('.item2_2').style.display = 'block';

        nietVideo.currentTime = 0; // Video von Anfang starten
        // Pause/Play beim Klick auf Video
        nietVideo.addEventListener('click', () => {
          if (nietVideo.paused) { 
            nietVideo.play();
          } else {
            nietVideo.pause();}
        });
      }
      break;

    case 'showShip':
      //Funktion einfügen, um beim Klick was auszulösen
      openInfoPanel('overview');
      break;

    case 'showNiet':
      // beliebige Aktion, z. B. Panel öffnen
      //document.querySelector('.item2_1').style.display = 'block';
            openInfoPanel('schiff', 'steering-ore');
      break;
  }
}

// 📌 Buttons für Modelle
function toggleModel(name) {
  if (models[name]) {
    models[name].visible = !models[name].visible;
    console.log(`${name} ist jetzt ${models[name].visible ? "sichtbar" : "unsichtbar"}`);
    
    // 📌 Greif-Button nur für Nietplatte sichtbar machen
    if (name === "Nietplatte") {
      document.getElementById("grab-nietplatte").style.display = models[name].visible ? "block" : "none";
    }
    if (name === "Schiffsniet_originalTextur") {
      document.getElementById("grab-schiffsniet").style.display =
        models[name].visible ? "block" : "none";
    }

  }
}

// ============================================================
// Typing/Text-Lernschritte
// ============================================================

const fullTexts = [
  'Hallo angehender Archäologe!',
              'Vor dir siehst Du zwei Artefakte, die 1990 bei Ausgrabungen genau hier in der Archäologischen-Zone gefunden wurden.',
              'Gehe näher an die Artefakten heran, wenn du sie erkunden möchtest!',

              'Genau hier haben mein Archäologen-Team und ich diese Metallstücke tief in der Erde gefunden. Hilf mir und befreie sie über drag&drop von der Korrosion!',
              //'Wenn du möchtest, kannst du sie mithilfe des Touchscreen beliebig drehen und ausrichten.',
              'Was glaubst du, wozu diese Metallstücke gehören könnten?',
              'Genau! Diese alten Metallstück sind Teil von einem Schiff! Es handelt sich um einen Nagel mit Platte und eine einzelne Platte. Typischerweise wurden sie von den Wikingern im skandinavischen Raum genutzt, um Schiffsplanken miteinander zu verbinden.', //Diese Art und Weise Bretter zu überlappen, nennt man Klinkerbauweise. Das Schiff ist damit im Wasser gleichzeitig stabil und beweglich genug, um die Kräfte der Wellen auszugleichen!

              'Vor dir siehst du einen Teil eines Wikingerschiffs aus dem 9. Jahrundert.', 
              'Hilf uns mit und baue das Wikingerschiff fertig. Greife dazu die Schiffsniete und bringe sie an die richtige Stelle zu den Brettern!',
              'Super! Du hast dein erstes Wikingerschiff gebaut!', 
              //'Laut Regino von Prüm sollen die Normannen im Jahr 883 Duisburg überfallen haben! Die Erdschicht, in dem der Schiffsniet gefunden wurde, ist genau dieser Zeit (dem 9. Jahrhundert) zuzuordnen. Es wurden nämlich Keramikgefäße gefunden, die genau aus dieser Zeit stammen.',
              'Erkunde nun weiter das Schiff!',
              'Diese Übersicht gibt dir weiterführende Informationen über das Schiff und Funde aus Duisburg.',
              //'Ist dieser Schiffsniet also ein Zeugnis davon, dass die Wikinger tatsächlich hier gewesen sind und Duisburg überfallen haben?!',
              //`Verdichten sich die Informationen über den Aufenthalt der Wikinger, oder ist es doch eher unwahrscheinlich, dass sie Duisburg überfallen haben? Finde es heraus, indem du weitere duisburger Funde erkundest!`,
              //'Erkunde nun das Schiff und sprich mit Björn über friedliches Handeln in Duisburg oder mit Bjarne über einen kämpferischen Überfall auf Duisburg',
              //'Klicke auf das Niet-Icon, wenn du mehr über den Schiffsniet erfahren möchtest. Klicke auf das Schiff-Icon, wenn du das Schiff erkunden und Björn kennenlernen möchtest. Das untere Icon zeigt dir weitere mögliche Funde aus Skandinavien.',
              

              
               
];

const charsPerPage = 100; // Anzahl Zeichen pro "Seite" (kannst du anpassen)
let currentStep = 0;   // startet bei Lernschritt 0
let currentPage = 0;   // Seite im aktuellen Schritt

let textBox, textBoxFeedback, nextButton, nextStepButton;
// Flags für korrektes Ablegen
let model_1placed = false;
let model_2placed = false;

function typeWriterEffect(text, callback) {
  let i = 0;
  textBox.textContent = "";
  const interval = setInterval(() => {
    textBox.textContent += text[i];
    i++;
    if (i >= text.length) {
      clearInterval(interval);
      callback();
    }
  }, 30); // Geschwindigkeit (ms pro Buchstabe)
}

function showPage(pageIndex) {
  const fullText = fullTexts[currentStep]; // Text vom aktuellen Lernschritt
  const start = pageIndex * charsPerPage;
  const end = start + charsPerPage;
  let pageText = fullText.slice(start, end);

  if (end < fullText.length) {
    pageText += "...";
  }

             typeWriterEffect(pageText, () => {
              if (end < fullText.length) {
                nextButton.style.display = "block";  // normale Weiter-Page
              } else {     // wir sind am Ende eines Textes
                //Wenn am Ende des ersten Textes, dann...
                      if (currentStep === 4) {
                        document.querySelector('.item2_1').style.display = 'block';
                      } else if (currentStep === 5) {
                        models["boatPart_wRivets"].visible = true;
                        nextStepButton.style.display = "block";
                      } else if (currentStep === 8) {
                        models["Schiff"].visible = true;
                        nextStepButton.style.display = "block";
                      } else if (currentStep === 9) {
                        openInfoPanel("schiff", "steering-ore");
                        nextStepButton.style.display = "block";
                      } else if (currentStep === 10) {
                        openInfoPanel('overview');
                      } else if (currentStep < fullTexts.length - 1) {//Wenn am Ende aller weiteren Texte, dann...
                        nextStepButton.style.display = "block"; // neuen Button für Lernschritt zeigen
                      }
              }
            });
}


export function startTextEngine() {
  // DOM-Refs
  textBox = document.getElementById('textBox');
  textBoxFeedback = document.getElementById('textBoxFeedback');
  nextButton = document.getElementById('nextButton');
  nextStepButton = document.getElementById('nextStepButton');

  // Auswahl der Buttons und definieren, was sie auslesen sollen
  nextStepButton.addEventListener('click', () => {
    currentStep++;       // nächster Lernschritt
    currentPage = 0;     // wieder von Seite 0 starten
    nextStepButton.style.display = "none";
    showPage(currentPage);
  });

  nextButton.addEventListener('click', () => {
    currentPage++;
    nextButton.style.display = "none";
    showPage(currentPage);
  });

  document.getElementById('schiff').addEventListener('click', () => {
    const cleanWorldModel = models["Nietplatte"];
    if (cleanWorldModel) {
      cleanWorldModel.visible = true;
      setTransparentState(cleanWorldModel, false);
    }

    const screenCleanModel = models["Nietplatte_screen"];
    if (screenCleanModel) {
      screenCleanModel.visible = false;
    }

    currentStep++;
    currentPage = 0;
    document.querySelector('.item2_1').style.display = 'none';
    showPage(currentPage);
    //models["boatPart"].visible = true;
  });

  // Start bei Seite 0
  showPage(0);
}

// ============================================================
// Öffentliche Initialisierung für UI (Buttons/Icons/Toggles)
// ============================================================
export function initUI() {
  // Button, um UI-Panel (grid-Layout) sichtbar/unsichtbar
  /*document.getElementById('toggle-panel').addEventListener('click', () => {
    document.querySelector('.grid-container').classList.toggle('hide'); 
  });*/

  // Start: Icon-Buttons
  document.querySelectorAll('.icon-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const action = btn.dataset.action;
      handleIconAction(action, e);
    });
  });
  // End: Icon-Buttons

  // 📌 Buttons für Modelle
  document.getElementById("toggle-nietplatte").addEventListener("click", () => toggleModel("Nietplatte"));
  document.getElementById("toggle-schiff").addEventListener("click", () => toggleModel("Schiff"));
  document.getElementById("toggle-nietplatte-rost").addEventListener("click", () => toggleModel("Nietplatte_mit_Rost"));
  document.getElementById("toggle-schiffsniet").addEventListener("click", () => toggleModel("Schiffsniet_originalTextur"));
  document.getElementById("toggle-schiff-wRivets").addEventListener("click", () => toggleModel("boatPart_wRivets"));

  
}



//für ft_dropTrigger --> Für Feedback-Text Anzeige, sobald Objekt an korrektem Platz abgelegt/kollidiert.Event mit den Namen 'nietplatte:placedCorrect' wird durch die Methode checkGrabModelAgainstTargets dispatcht!
  export function initFeedbackListener() {
    window.addEventListener('nietplatte:placedCorrect', (e) => {
      model_1placed = true;
      showFeedbackText('Korrekt, nun ziehe das andere Metallstück an die richtige Stelle');
      showNextStep();
      
      // Falls du zusätzlich UI-Logik starten willst (z. B. nächster Schritt):
      // document.getElementById('nextStepButton').style.display = 'block';
    });

    window.addEventListener('schiffsniet:placedCorrect', (e) => {
      model_2placed = true;
      showFeedbackText('Super! Der Schiffsniet sitzt an der richtigen Stelle.');
      showNextStep();
    });


  }

  export function showFeedbackText(message) {
    if (!textBoxFeedback) textBoxFeedback = document.getElementById('textBoxFeedback');
    if (!textBoxFeedback) return;
    // Zeige direkten Feedback-Text (ohne Typewriter, damit es "instant" wirkt)
    textBoxFeedback.textContent = message;
      textBoxFeedback.style.display = "block"; //TextBox sichtbar machen
    // Optional: optisch hervorheben
    textBoxFeedback.style.background = '#d8f5d1'; // sanftes Grün
    textBoxFeedback.style.borderRadius = '8px';


// Nach 5 Sekunden automatisch wieder ausblenden
    setTimeout(() => {
        textBoxFeedback.style.display = "none"; //TextBox wieder ausblenden
    }, 5000); // 5000 ms = 5 Sekunden

  }

  //Hilfsfunktion:
  function showNextStep() {
    if (model_1placed && model_2placed){
        currentStep++;       // nächster Lernschritt
        currentPage = 0;     // wieder von Seite 0 starten
        showPage(currentPage);
    }
  }


  // Optional: pro Frame UI-Updates
  export function updatePerFrameUI() {
    // z. B. Blur-Overlay-Handling auskommentiert in deinem Code (hier leer)
  }
