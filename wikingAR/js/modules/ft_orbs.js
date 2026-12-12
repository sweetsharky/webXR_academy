import * as THREE from 'three';
import { models } from './models.js';
import { openInfoPanel } from './infoPanel.js';

const ORBS = [
  {
    anchorName: 'Anker01',
    label: 'Ruder',
    imageUrl: '/webXR_academy/staticfiles/images/museumsniet.jpg',
    pageId: 'schiffsniet'
  },
  {
    anchorName: 'Anker02',
    label: 'Klinkerbauweise',
    imageUrl: '/webXR_academy/staticfiles/images/wikingerschiffsholz.jpg',
    pageId: 'schiff'
  },
  {
    anchorName: 'Anker03',
    label: 'Burg Broich',
    imageUrl: '/webXR_academy/staticfiles/images/chronik_prüm.png',
    pageId: 'chronik'
  },
  {
    anchorName: 'Anker04',
    label: 'Bjarne',
    imageUrl: '/webXR_academy/staticfiles/images/feuerstahlbeschlag_duisburg_einzeln.svg',
    pageId: 'weitere'
  }
];

const ORB_RADIUS_METERS = 0.25;

const LABEL_WIDTH_METERS = 1.4;
const LABEL_HEIGHT_METERS = 0.32;
const LABEL_GAP_METERS = 0.05;

let orbsCreated = false;
let interactionInitialized = false;
const orbMeshes = [];
const orbLabels = [];
const worldPosition = new THREE.Vector3();
const textureLoader = new THREE.TextureLoader();

function createGlowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;

  const context = canvas.getContext('2d');
  if (!context) {
    throw new Error('[ft_orbs] Canvas 2D-Kontext ist nicht verfügbar.');
  }

  const gradient = context.createRadialGradient(64, 64, 10, 64, 64, 64);
  gradient.addColorStop(0, 'rgba(100, 220, 255, 0.12)');
  gradient.addColorStop(0.35, 'rgba(80, 200, 255, 0.2)');
  gradient.addColorStop(1, 'rgba(60, 170, 255, 0)');

  context.fillStyle = gradient;
  context.fillRect(0, 0, 128, 128);

  const texture = new THREE.CanvasTexture(canvas);
  texture.encoding = THREE.sRGBEncoding;
  return texture;
}

function loadOrbTexture(imageUrl) {
  return textureLoader.load(
    imageUrl,
    (texture) => {
      texture.encoding = THREE.sRGBEncoding;
      texture.needsUpdate = true;
    },
    undefined,
    (error) => {
      console.error(`[ft_orbs] Bild konnte nicht geladen werden: ${imageUrl}`, error);
    }
  );
}

function createLabelSprite(text) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;

  const context = canvas.getContext('2d');
  if (!context) {
    throw new Error('[ft_orbs] Canvas 2D-Kontext ist nicht verfügbar.');
  }

  context.beginPath();
  context.roundRect(4, 4, 504, 120, 24);

  context.fillStyle = 'rgba(4, 22, 35, 0.9)';
  context.fill();

  context.strokeStyle = '#8be5ff';
  context.lineWidth = 6;
  context.stroke();

  let fontSize = 50;
  context.textAlign = 'center';
  context.textBaseline = 'middle';

  do {
    context.font = `bold ${fontSize}px Arial, sans-serif`;
    if (context.measureText(text).width <= 460) break;
    fontSize -= 2;
  } while (fontSize > 20);

  context.fillStyle = '#ffffff';
  context.fillText(text, 256, 64);

  const texture = new THREE.CanvasTexture(canvas);
  texture.encoding = THREE.sRGBEncoding;

  const label = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthWrite: false
    })
  );

  label.name = `Label_${text}`;

  label.scale.set(LABEL_WIDTH_METERS, LABEL_HEIGHT_METERS, 1);
  label.renderOrder = 3;

  return label;
}

const glowMaterial = new THREE.SpriteMaterial({
  map: createGlowTexture(),
  color: 0x8be5ff,
  transparent: true,
  opacity: 0.9,
  blending: THREE.AdditiveBlending,
  depthWrite: false
});

function addOrb(anchor, orbConfig, scene) {
  const worldScale = new THREE.Vector3();
  anchor.getWorldScale(worldScale);

  const averageWorldScale =
    (worldScale.x + worldScale.y + worldScale.z) / 3;

  if (!Number.isFinite(averageWorldScale) || averageWorldScale <= 0) {
    console.error(
      `[ft_orbs] Ungültige Skalierung am Anker "${orbConfig.anchorName}".`
    );
    return;
  }

  const localRadius = ORB_RADIUS_METERS / averageWorldScale;

  const orb = new THREE.Mesh(
    new THREE.SphereGeometry(localRadius, 40, 28),
    new THREE.MeshBasicMaterial({
      // map: loadOrbTexture(orbConfig.imageUrl), --> falls ich doch wieder die Bild-Textur auf den Orbs einschalten möchte
      color: 0x8be5ff
    })
  );

  orb.name = `Orb_${orbConfig.anchorName}`;
  orb.userData.infoPage = orbConfig.pageId; // Speichert die zugehörige Info-Seite im userData-Objekt, damit sie beim Touch geöffnet werden kann.
  orb.renderOrder = 1;
  anchor.add(orb);
  orbMeshes.push(orb);

  const glow = new THREE.Sprite(glowMaterial);
  glow.name = `Glow_${orbConfig.anchorName}`;
  glow.scale.set(localRadius * 3, localRadius * 3, 1);
  glow.renderOrder = 2;
  anchor.add(glow);

  const label = createLabelSprite(orbConfig.label);
  scene.add(label);
  orbLabels.push({ orb, label });

  console.info(`[ft_orbs] Orb an "${orbConfig.anchorName}" erstellt.`);
}

export function initOrbs(renderer, camera) {
  if (interactionInitialized) return;
  interactionInitialized = true;

  const raycaster = new THREE.Raycaster();
  const touchPosition = new THREE.Vector2();

  renderer.domElement.addEventListener('pointerdown', (event) => {
    const ship = models.Schiff;
    if (!ship || !ship.visible || orbMeshes.length === 0) return;

    const rect = renderer.domElement.getBoundingClientRect();
    touchPosition.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    touchPosition.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(touchPosition, camera);

    const [intersection] = raycaster.intersectObjects(orbMeshes, false);
    if (intersection) {
      openInfoPanel(intersection.object.userData.infoPage);
    }
  });
}

// Im Render-Loop aufrufen. Wartet, bis loadModels() das Schiff geladen hat.
export function updateOrbs(scene) {
  const ship = models.Schiff;
  if (!ship) return;

  ship.updateWorldMatrix(true, true);

  if (!orbsCreated) {
    orbsCreated = true;
    const missingAnchors = [];

    for (const orbConfig of ORBS) {
      const anchor = ship.getObjectByName(orbConfig.anchorName);

      if (!anchor) {
        missingAnchors.push(orbConfig.anchorName);
        continue;
      }

      addOrb(anchor, orbConfig, scene);
    }

    if (missingAnchors.length > 0) {
      console.error(
        `[ft_orbs] Anker im Schiff-GLTF nicht gefunden: ${missingAnchors.join(', ')}`
      );
    }
  }

  for (const { orb, label } of orbLabels) {
    orb.getWorldPosition(worldPosition);
    label.position.set(
      worldPosition.x,
      worldPosition.y + ORB_RADIUS_METERS + LABEL_HEIGHT_METERS / 2 + LABEL_GAP_METERS,
      worldPosition.z
    );
    label.visible = ship.visible;
  }
}