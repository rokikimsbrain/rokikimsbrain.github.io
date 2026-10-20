import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const BASE_ARTISTS = [
  {
    name: "Helena",
    kind: "model",
    files: ["/models/Helena.glb", "/models/helena.glb"],
    materials: "Metal, held together by a metal stand.",
    audio: ["/models/Helena.mp3", "/models/helena.mp3", "/models/Helena.m4a"],
  },
  {
    name: "Amelia",
    kind: "model",
    files: ["/models/Amelia.glb", "/models/amelia.glb"],
    materials:
      "Sewn yarn, hanging from the ceiling. Plaster gives volume to the fabric.",
    audio: ["/models/Amelia.mp3", "/models/amelia.mp3", "/models/Amelia.m4a"],
  },
  {
    name: "Ella",
    kind: "model",
    files: ["/models/Ella.glb", "/models/ella.glb"],
    materials: "Wood, paper, and concrete, holding paper in dynamic shapes.",
    audio: ["/models/Ella.mp3", "/models/ella.mp3", "/models/Ella.m4a"],
  },
  {
    name: "Mary",
    kind: "video",
    files: [
      "/models/Mary.mp4",
      "/models/mary.mp4",
      "/models/Mary.mov",
      "/models/mary.mov",
      "/models/Mary.webm",
      "/models/mary.webm",
    ],
    materials: "China",
    materialsHref: "https://www.youtube.com/watch?v=ge--lgCKuTg",
  },
];

const HOME_AUDIO = ["/models/Home.mp3", "/models/home.mp3", "/models/Home.m4a"];
const STUDIO_KEY = "sculptors-studio";
const DB_NAME = "for-my-sculptors";

const WHITE = 0xffffff;
const canvas = document.getElementById("scene");
const namesEl = document.getElementById("names");
const statusEl = document.getElementById("status");
const artistLabelEl = document.getElementById("artistLabel");
const materialsEl = document.getElementById("materials");
const hintEl = document.getElementById("hint");
const enterEl = document.getElementById("enter");
const backEl = document.getElementById("back");
const artistsScreen = document.getElementById("artists");
const critZone = document.getElementById("critZone");
const critEl = document.getElementById("crit");
const studioEl = document.getElementById("studio");
const addArtistForm = document.getElementById("addArtistForm");
const addWorkForm = document.getElementById("addWorkForm");
const studioArtistSelect = document.getElementById("studioArtistSelect");
const worksNavEl = document.getElementById("worksNav");
const workTitleEl = document.getElementById("workTitle");
const prevWorkEl = document.getElementById("prevWork");
const nextWorkEl = document.getElementById("nextWork");

let renderer;
let scene;
let camera;
let controls;
let shadow;
let loader;
let current = {
  object: null,
  video: null,
  audio: null,
  audioKind: null,
  loadId: 0,
};
let started = false;
let homePlayId = 0;
let catalog = cloneBase();
let viewing = { artistName: null, workIndex: 0 };
let studioTimer = 0;
let studioOpen = false;

enterEl.addEventListener("click", () => {
  showScreen("artists");
  playHomeMusic();
});
backEl.addEventListener("click", () => {
  showScreen("artists");
  stopMusic();
  clearContent();
  showStatus("");
  showHint("");
  worksNavEl.hidden = true;
  playHomeMusic();
});

document.getElementById("home").addEventListener("pointerdown", () => {
  playHomeMusic();
});

playHomeMusic();
bootStudio();

canvas.addEventListener("pointerdown", () => {
  if (!current.video) return;
  current.video.muted = false;
  current.video.play().catch(() => {});
  showHint("");
});

prevWorkEl.addEventListener("click", () => shiftWork(-1));
nextWorkEl.addEventListener("click", () => shiftWork(1));

window.addEventListener("resize", onResize);

function cloneBase() {
  return BASE_ARTISTS.map((artist) => ({
    ...artist,
    builtin: true,
    works: [
      {
        id: `${artist.name.toLowerCase()}-origin`,
        title: artist.name,
        kind: artist.kind,
        files: artist.files,
        audio: artist.audio,
        materials: artist.materials,
        materialsHref: artist.materialsHref,
        builtin: true,
      },
    ],
  }));
}

function showScreen(name) {
  document.body.dataset.screen = name;
  if (name !== "artists") closeStudio(true);
}

function openWork(name, workIndex = 0) {
  const artist = findArtist(name);
  if (!artist) return;
  const index = Math.max(0, Math.min(workIndex, artist.works.length - 1));
  const work = artist.works[index];
  viewing.artistName = artist.name;
  viewing.workIndex = index;
  artistLabelEl.textContent = artist.name;
  setMaterials(captionSource(artist, work));
  showHint(work.kind === "video" ? "Click for sound" : "");
  updateWorksNav(artist, index);
  showScreen("work");
  ensureWorld();
  loadWork(artist, work);
}

function captionSource(artist, work) {
  if (work.materials || work.materialsHref) {
    return {
      materials: work.materials,
      materialsHref: work.materialsHref,
    };
  }
  return {
    materials: artist.materials,
    materialsHref: artist.materialsHref,
  };
}

function setMaterials(source) {
  materialsEl.replaceChildren();
  if (!source.materials && !source.materialsHref) {
    materialsEl.hidden = true;
    return;
  }
  materialsEl.hidden = false;
  if (source.materialsHref) {
    const link = document.createElement("a");
    link.href = source.materialsHref;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = source.materials || "China";
    materialsEl.append(link);
    return;
  }
  materialsEl.textContent = source.materials;
}

function updateWorksNav(artist, index) {
  if (!artist || artist.works.length < 2) {
    worksNavEl.hidden = true;
    return;
  }
  worksNavEl.hidden = false;
  workTitleEl.textContent = artist.works[index].title || `${index + 1}`;
}

function shiftWork(step) {
  const artist = findArtist(viewing.artistName);
  if (!artist || artist.works.length < 2) return;
  const next =
    (viewing.workIndex + step + artist.works.length) % artist.works.length;
  openWork(artist.name, next);
}

function ensureWorld() {
  if (started) {
    onResize();
    return;
  }
  started = true;

  renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  scene = new THREE.Scene();
  scene.background = new THREE.Color(WHITE);

  camera = new THREE.PerspectiveCamera(
    36,
    window.innerWidth / window.innerHeight,
    0.1,
    100,
  );
  camera.position.set(0.35, 0.2, 3.4);

  controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.55;
  controls.enablePan = false;
  controls.minDistance = 1.4;
  controls.maxDistance = 7;
  controls.target.set(0, 0, 0);

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;

  scene.add(new THREE.AmbientLight(0xffffff, 0.5));
  const key = new THREE.DirectionalLight(0xffffff, 1.1);
  key.position.set(2.2, 3.4, 4.2);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xf3f6ff, 0.35);
  fill.position.set(-3.2, 1.2, -1.6);
  scene.add(fill);

  shadow = makeContactShadow();
  shadow.visible = false;
  scene.add(shadow);

  loader = new GLTFLoader();
  const draco = new DRACOLoader();
  draco.setDecoderPath(
    "https://www.gstatic.com/draco/versioned/decoders/1.5.7/",
  );
  loader.setDRACOLoader(draco);

  animate();
}

async function loadWork(artist, work) {
  const loadId = ++current.loadId;
  stopMusic();
  if (shadow) shadow.visible = false;
  showStatus("");
  await clearContent();
  playMusic(artist, work, loadId);
  if (loadId !== current.loadId) return;

  const url = await findExistingFile(work.files);
  if (loadId !== current.loadId) return;

  if (!url) {
    showStatus(
      work.kind === "video"
        ? `Add ${artist.name}.mp4 to the models folder.`
        : `Add ${artist.name}.glb to the models folder.`,
    );
    return;
  }

  showStatus("…");

  try {
    if (work.kind === "model") {
      const object = await loadModel(url);
      if (loadId !== current.loadId) {
        disposeObject(object);
        return;
      }
      current.object = object;
      scene.add(object);
      fitObject(object);
    } else {
      const { group, video } = await loadVideoSculpture(url);
      if (loadId !== current.loadId) {
        video.pause();
        video.src = "";
        disposeObject(group);
        return;
      }
      current.object = group;
      current.video = video;
      scene.add(group);
      fitObject(group);
      const dist = camera.position.distanceTo(controls.target);
      camera.position.set(dist * 0.62, dist * 0.18, dist * 0.62);
      controls.update();
    }
    if (shadow) shadow.visible = true;
    showStatus("");
  } catch {
    if (loadId !== current.loadId) return;
    showStatus(`Could not open ${work.title || artist.name}'s work.`);
  }
}

function loadModel(url) {
  return new Promise((resolve, reject) => {
    loader.load(url, (gltf) => resolve(gltf.scene), undefined, reject);
  });
}

function loadVideoSculpture(url) {
  return new Promise((resolve, reject) => {
    const video = document.createElement("video");
    video.src = url;
    video.crossOrigin = "anonymous";
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";

    const fail = () => reject(new Error(`Could not load ${url}`));
    video.addEventListener("error", fail, { once: true });
    video.addEventListener(
      "loadedmetadata",
      async () => {
        try {
          await video.play().catch(() => {});
          resolve({ group: buildVideoBox(video), video });
        } catch (error) {
          reject(error);
        }
      },
      { once: true },
    );
  });
}

async function playMusic(artist, work, loadId) {
  if (work.kind === "video") return;
  const urls = work.audio || artist.audio;
  if (!urls) return;
  const url = await findExistingFile(urls);
  if (loadId !== current.loadId || !url) return;
  const audio = new Audio(url);
  audio.loop = true;
  current.audio = audio;
  current.audioKind = "artist";
  audio.play().catch(() => {});
}

async function playHomeMusic() {
  if (current.audioKind === "home" && current.audio) {
    current.audio.play().catch(() => {});
    return;
  }
  const playId = ++homePlayId;
  stopMusic();
  const url = await findExistingFile(HOME_AUDIO);
  if (playId !== homePlayId || !url) return;
  if (document.body.dataset.screen === "work") return;
  const audio = new Audio(url);
  audio.loop = true;
  current.audio = audio;
  current.audioKind = "home";
  audio.play().catch(() => {});
}

function stopMusic() {
  if (!current.audio) return;
  current.audio.pause();
  current.audio.removeAttribute("src");
  current.audio.load();
  current.audio = null;
  current.audioKind = null;
}

async function findExistingFile(urls) {
  if (!urls) return null;
  for (const url of urls) {
    if (url.startsWith("blob:") || url.startsWith("data:")) return url;
    try {
      const response = await fetch(url, { method: "HEAD" });
      if (response.ok) return url;
    } catch {
      /* try the next name */
    }
  }
  return null;
}

function buildVideoBox(video) {
  const texture = new THREE.VideoTexture(video);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.offset.set(0.125, 0.25);
  texture.repeat.set(0.75, 0.5);

  const sourceWidth = video.videoWidth || 16;
  const sourceHeight = video.videoHeight || 9;
  const contentAspect = (0.75 * sourceWidth) / (0.5 * sourceHeight);
  const width = 1.8;
  const height = width / contentAspect;
  const depth = width;

  const side = new THREE.MeshBasicMaterial({ map: texture });

  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), [
    side,
    side,
    side,
    side,
    side,
    side,
  ]);

  const group = new THREE.Group();
  group.add(mesh);
  return group;
}

function fitObject(object) {
  const box = new THREE.Box3().setFromObject(object);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  object.position.sub(center);

  const maxDim = Math.max(size.x, size.y, size.z, 0.001);
  object.scale.multiplyScalar(1 / maxDim);

  const fitted = new THREE.Box3().setFromObject(object);
  const fittedSize = fitted.getSize(new THREE.Vector3());
  const fittedCenter = fitted.getCenter(new THREE.Vector3());
  object.position.sub(fittedCenter);

  const fov = camera.fov * (Math.PI / 180);
  const distHeight = fittedSize.y / 2 / Math.tan(fov / 2);
  const distWidth = fittedSize.x / 2 / Math.tan(fov / 2) / camera.aspect;
  const distance = Math.max(distHeight, distWidth, 0.8) * 2.4;

  shadow.position.y = -fittedSize.y * 0.52;
  shadow.scale.setScalar(Math.max(fittedSize.x, fittedSize.z) * 1.2);

  controls.target.set(0, 0, 0);
  camera.position.set(distance * 0.1, distance * 0.06, distance);
  controls.minDistance = distance * 0.55;
  controls.maxDistance = distance * 3.2;
  controls.update();
}

function makeContactShadow() {
  const canvas2d = document.createElement("canvas");
  canvas2d.width = 256;
  canvas2d.height = 256;
  const ctx = canvas2d.getContext("2d");
  const gradient = ctx.createRadialGradient(128, 128, 12, 128, 128, 128);
  gradient.addColorStop(0, "rgba(40, 34, 28, 0.16)");
  gradient.addColorStop(1, "rgba(40, 34, 28, 0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 256, 256);
  const map = new THREE.CanvasTexture(canvas2d);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.4, 2.4),
    new THREE.MeshBasicMaterial({
      map,
      transparent: true,
      depthWrite: false,
    }),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = -0.85;
  return mesh;
}

async function clearContent() {
  if (current.video) {
    current.video.pause();
    current.video.removeAttribute("src");
    current.video.load();
    current.video = null;
  }
  if (current.object && scene) {
    scene.remove(current.object);
    disposeObject(current.object);
    current.object = null;
  }
  if (shadow) shadow.visible = false;
}

function disposeObject(object) {
  const textures = new Set();
  const materials = new Set();
  object.traverse((child) => {
    if (child.geometry) child.geometry.dispose();
    const list = child.material
      ? Array.isArray(child.material)
        ? child.material
        : [child.material]
      : [];
    for (const material of list) {
      materials.add(material);
      for (const key of Object.keys(material)) {
        const value = material[key];
        if (value && value.isTexture) textures.add(value);
      }
    }
  });
  for (const texture of textures) texture.dispose();
  for (const material of materials) material.dispose();
}

function showStatus(message) {
  if (!message) {
    statusEl.hidden = true;
    statusEl.textContent = "";
    return;
  }
  statusEl.hidden = false;
  statusEl.textContent = message;
}

function showHint(message) {
  if (!message) {
    hintEl.hidden = true;
    hintEl.textContent = "";
    return;
  }
  hintEl.hidden = false;
  hintEl.textContent = message;
}

function onResize() {
  if (!renderer || !camera) return;
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
  requestAnimationFrame(animate);
  if (document.body.dataset.screen !== "work" || !renderer) return;
  controls.update();
  renderer.render(scene, camera);
}

function findArtist(name) {
  const key = String(name || "")
    .trim()
    .toLowerCase();
  return catalog.find((artist) => artist.name.toLowerCase() === key);
}

function renderNames() {
  namesEl.replaceChildren();
  catalog.forEach((artist, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = artist.name;
    button.style.animationDelay = `${0.08 + index * 0.1}s`;
    button.addEventListener("click", () => openWork(artist.name, 0));
    namesEl.append(button);
  });
  renderStudioSelect();
}

function renderStudioSelect() {
  const currentName = studioArtistSelect.value;
  studioArtistSelect.replaceChildren();
  for (const artist of catalog) {
    const option = document.createElement("option");
    option.value = artist.name;
    option.textContent = artist.name;
    studioArtistSelect.append(option);
  }
  if ([...studioArtistSelect.options].some((item) => item.value === currentName)) {
    studioArtistSelect.value = currentName;
  }
}

async function bootStudio() {
  await restoreStudio();
  renderNames();
  bindStudio();
}

function bindStudio() {
  const linger = () => {
    window.clearTimeout(studioTimer);
    openStudio();
  };
  const leave = () => {
    window.clearTimeout(studioTimer);
    studioTimer = window.setTimeout(() => closeStudio(), 220);
  };

  critZone.addEventListener("pointerenter", linger);
  critZone.addEventListener("pointerleave", leave);
  studioEl.addEventListener("pointerenter", linger);
  studioEl.addEventListener("pointerleave", leave);
  critEl.addEventListener("click", (event) => {
    event.preventDefault();
    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    if (canHover) {
      openStudio();
      return;
    }
    if (studioOpen) closeStudio(true);
    else openStudio();
  });

  addArtistForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    await handleAddArtist(new FormData(addArtistForm));
  });
  addWorkForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    await handleAddWork(new FormData(addWorkForm));
  });
}

function openStudio() {
  studioOpen = true;
  artistsScreen.classList.add("is-studio");
  studioEl.classList.add("is-open");
  studioEl.setAttribute("aria-hidden", "false");
}

function closeStudio(immediate = false) {
  studioOpen = false;
  artistsScreen.classList.remove("is-studio");
  studioEl.classList.remove("is-open");
  studioEl.setAttribute("aria-hidden", "true");
  if (immediate) window.clearTimeout(studioTimer);
}

function loadSaved() {
  try {
    return (
      JSON.parse(localStorage.getItem(STUDIO_KEY) || "null") || {
        addedArtists: [],
        addedWorks: [],
      }
    );
  } catch {
    return { addedArtists: [], addedWorks: [] };
  }
}

function saveSaved(data) {
  localStorage.setItem(STUDIO_KEY, JSON.stringify(data));
}

function openDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore("files");
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function idbPut(key, blob) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("files", "readwrite");
    tx.objectStore("files").put(blob, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function idbGet(key) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("files", "readonly");
    const request = tx.objectStore("files").get(key);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function uid(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 8)}`;
}

function kindFromFile(file) {
  const name = (file.name || "").toLowerCase();
  const type = file.type || "";
  if (
    type.startsWith("video/") ||
    name.endsWith(".mp4") ||
    name.endsWith(".webm") ||
    name.endsWith(".mov")
  ) {
    return "video";
  }
  return "model";
}

async function storeFile(prefix, file) {
  if (!file || !file.size) return null;
  const key = uid(prefix);
  await idbPut(key, file);
  return key;
}

async function hydrateWork(meta) {
  const files = [];
  if (meta.modelKey) {
    const blob = await idbGet(meta.modelKey);
    if (blob) files.push(URL.createObjectURL(blob));
  }
  const audio = [];
  if (meta.audioKey) {
    const blob = await idbGet(meta.audioKey);
    if (blob) audio.push(URL.createObjectURL(blob));
  }
  return {
    id: meta.id,
    title: meta.title,
    kind: meta.kind,
    materials: meta.materials,
    materialsHref: meta.materialsHref,
    files,
    audio: audio.length ? audio : undefined,
    builtin: false,
    modelKey: meta.modelKey,
    audioKey: meta.audioKey,
  };
}

function workMeta(work) {
  return {
    id: work.id,
    title: work.title,
    kind: work.kind,
    materials: work.materials,
    materialsHref: work.materialsHref,
    modelKey: work.modelKey,
    audioKey: work.audioKey,
  };
}

async function restoreStudio() {
  const saved = loadSaved();
  for (const extra of saved.addedArtists || []) {
    if (findArtist(extra.name)) continue;
    const artist = {
      name: extra.name,
      materials: extra.materials,
      materialsHref: extra.materialsHref,
      builtin: false,
      works: [],
    };
    catalog.push(artist);
    for (const meta of extra.works || []) {
      artist.works.push(await hydrateWork(meta));
    }
  }
  for (const item of saved.addedWorks || []) {
    const artist = findArtist(item.artistName);
    if (!artist || !item.work) continue;
    if (artist.works.some((work) => work.id === item.work.id)) continue;
    artist.works.push(await hydrateWork(item.work));
  }
}

async function persistNewArtist(artist) {
  const saved = loadSaved();
  saved.addedArtists = saved.addedArtists || [];
  saved.addedArtists.push({
    name: artist.name,
    materials: artist.materials,
    materialsHref: artist.materialsHref,
    works: artist.works.filter((work) => !work.builtin).map(workMeta),
  });
  saveSaved(saved);
}

async function persistAddedWork(artistName, work) {
  const saved = loadSaved();
  saved.addedWorks = saved.addedWorks || [];
  const already = saved.addedArtists?.find(
    (item) => item.name.toLowerCase() === artistName.toLowerCase(),
  );
  if (already) {
    already.works = already.works || [];
    already.works.push(workMeta(work));
  } else {
    saved.addedWorks.push({ artistName, work: workMeta(work) });
  }
  saveSaved(saved);
}

async function workFromForm(data, fallbackTitle) {
  const model = data.get("model");
  if (!(model instanceof File) || !model.size) {
    throw new Error("Choose a 3D file or video.");
  }
  const audioFile = data.get("audio");
  const id = uid("work");
  const modelKey = await storeFile("model", model);
  const audioKey =
    audioFile instanceof File && audioFile.size
      ? await storeFile("audio", audioFile)
      : null;
  const title = String(data.get("title") || fallbackTitle || "").trim();
  const materials = String(data.get("materials") || "").trim();
  const link = String(data.get("link") || "").trim();
  const work = await hydrateWork({
    id,
    title,
    kind: kindFromFile(model),
    materials,
    materialsHref: link || undefined,
    modelKey,
    audioKey,
  });
  return work;
}

async function handleAddArtist(data) {
  const name = String(data.get("name") || "").trim();
  if (!name) return;
  const submit = addArtistForm.querySelector('button[type="submit"]');
  submit.disabled = true;
  try {
    const existing = findArtist(name);
    const work = await workFromForm(data, name);
    if (existing) {
      existing.works.push(work);
      await persistAddedWork(existing.name, work);
      markDone(addArtistForm, "Added to portfolio");
    } else {
      const artist = {
        name,
        materials: String(data.get("materials") || "").trim(),
        materialsHref: String(data.get("link") || "").trim() || undefined,
        builtin: false,
        works: [work],
      };
      catalog.push(artist);
      await persistNewArtist(artist);
      markDone(addArtistForm, "Artist added");
    }
    addArtistForm.reset();
    renderNames();
  } catch (error) {
    markDone(addArtistForm, error.message || "Could not add artist");
  } finally {
    submit.disabled = false;
  }
}

async function handleAddWork(data) {
  const artist = findArtist(data.get("artist"));
  if (!artist) return;
  const submit = addWorkForm.querySelector('button[type="submit"]');
  submit.disabled = true;
  try {
    const work = await workFromForm(data, artist.name);
    artist.works.push(work);
    await persistAddedWork(artist.name, work);
    addWorkForm.reset();
    studioArtistSelect.value = artist.name;
    renderNames();
    markDone(addWorkForm, "Work added");
  } catch (error) {
    markDone(addWorkForm, error.message || "Could not add work");
  } finally {
    submit.disabled = false;
  }
}

function markDone(form, message) {
  const button = form.querySelector('button[type="submit"]');
  const original = button.dataset.label || button.textContent;
  button.dataset.label = original;
  form.classList.add("is-done");
  button.textContent = message;
  window.setTimeout(() => {
    form.classList.remove("is-done");
    button.textContent = original;
  }, 1600);
}
