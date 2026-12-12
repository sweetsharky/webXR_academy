
// main.js
// ============================================================
// Master-Datei: orchestriert Scene, XR, Models, UI, Interactions
// Startet Render-Loop (XR-kompatibel) + Resize
// ============================================================

import { initScene, scene, camera, renderer, clock } from './modules/scene.js';
import { initXR } from './modules/xr.js';
import { loadModels, models, mixers, updateDebugBoxesVisibilityAndBounds } from './modules/models.js';
import { initInteractions, updateGrabFollowCamera, updatePerFrameCollisionNietplatte } from './modules/interactions.js';
import { initUI, startTextEngine, initFeedbackListener, updatePerFrameUI } from './modules/ui.js';
import { initTranSeq, updateTranSeq } from './modules/ft_tranSeq.js';
import { initInfoPanel } from './modules/infoPanel.js';
import { initOrbs, updateOrbs } from './modules/ft_orbs.js';

// ------------------------------------------------------------
// Bootstrapping-Reihenfolge --> entspricht Unity's start()!
// ------------------------------------------------------------
initScene();                 // Szene/Kamera/Renderer + Canvas
initXR(renderer);            // ARButton + Intro/Session Handling
loadModels(scene);           // GLTFs laden + Registry/Animations
initUI();    // Buttons/Panels/Video/Modell-Toggles
initInfoPanel();             // Informationspanel initialisieren
initOrbs(renderer, camera);  // Orbs erstellen und Interaktion vorbereiten

initFeedbackListener();     //für ft_dragTrigger: Feedback bei korrekter Kollision durch aktivieren einiger Eventlistener
initInteractions(models, camera, renderer); // Rotation/Drag&Drop/Greifen
initTranSeq(camera);
startTextEngine();           // Text/Steps starten (showPage(0))

// ------------------------------------------------------------
// Render-Loop (XR-kompatibel) --> entspricht Unity's update()
// ------------------------------------------------------------
renderer.setAnimationLoop(() => {
  // Start: für natürliche Animation über deltaTime
  // update aller Mixer
  const delta = clock.getDelta();
  updateOrbs(scene); // Orbs erstellen, sobald Schiff geladen ist
  
  if (mixers.length > 0) {
    for (let i = 0; i < mixers.length; i++) {
      mixers[i].update(delta);
    }
  }
  // Ende: für natürliche Animation


  // Greifen: Modell vor Kamera positionieren, Objekt vor Kamera halten (funktion prüft intern, ob isGrabbed=true)
  updateGrabFollowCamera(camera);
  //updatePerFrameCollisionNietplatte(); // optional, nur wenn continuous Kollisionstest gewünscht ist (siehe interactions.js)
  //Debugging: visible bounding boxes: pro Frame BoxHelper aktualisieren
  updateDebugBoxesVisibilityAndBounds();

  updateTranSeq();

  // Optional: pro Frame UI-Updates
  //updatePerFrameUI?.();

  renderer.render(scene, camera);
});

// ------------------------------------------------------------
// Globale-EventListener --> entspricht den Listener in Unitys Eventsystem, die getriggert werden, sobald ausgelöst (OnTriggerEnter(), OnMouseDown()...)
// ------------------------------------------------------------
window.addEventListener('resize', () => {
  // Three.js anpassen
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
