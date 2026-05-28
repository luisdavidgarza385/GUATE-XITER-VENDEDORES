// ==========================================
// 🚀 NAVEGACIÓN Y CAMBIO DE SECCIONES (TABS)
// ==========================================
function show(id) {
  // Ocultar todas las secciones
  document.querySelectorAll(".section").forEach(sec => {
    sec.classList.remove("active");
  });

  if (id === 'buy') {
    renderBuySection();
  }

  // Mostrar sección activa
  const targetSec = document.getElementById(id);
  if (targetSec) {
    targetSec.classList.add("active");
  }

  // Actualizar estado activo en la barra de navegación
  document.querySelectorAll("nav ul li").forEach(tab => {
    tab.classList.remove("active");
  });

  let tabId = "tab-" + id;
  const activeTab = document.getElementById(tabId);
  if (activeTab) {
    activeTab.classList.add("active");
  }
  
  // Agregar log a la consola si está logueado
  if (isLoggedIn()) {
    addConsoleLog(`Navegó a la sección: ${id.toUpperCase()}`, 'info');
  }
}

// Alternar entre pestañas del login gateway
function switchGatewayTab(tabName) {
  document.querySelectorAll('.gateway-tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.gateway-form-panel').forEach(panel => panel.classList.remove('active'));
  
  const activeBtn = document.getElementById(`gateway-btn-${tabName}`);
  const activePanel = document.getElementById(`gateway-form-${tabName}`);
  if (activeBtn) activeBtn.classList.add('active');
  if (activePanel) activePanel.classList.add('active');
}
window.switchGatewayTab = switchGatewayTab;

// Sonido de clic
function clickSound() {
  new Audio("https://www.myinstants.com/media/sounds/click.mp3").play().catch(() => {});
}

// ==========================================
// 🎵 REPRODUCTOR DE MÚSICA PREMIUM 3D
// ==========================================
const music = document.getElementById("bgmusic");
const musicWidget = document.getElementById("music-widget");
const musicCd = document.getElementById("music-cd");
const musicPlayBtn = document.getElementById("music-play-btn");
const musicVolume = document.getElementById("music-volume");

// Configurar volumen por defecto
if (music) {
  music.volume = 0.5;
}

// Evento de volumen
if (musicVolume) {
  musicVolume.addEventListener("input", (e) => {
    if (music) {
      music.volume = e.target.value;
    }
  });
}

// Reproducción alternada
function togglePlayMusic() {
  if (!music) return;
  
  if (music.paused) {
    music.play().then(() => {
      musicPlayBtn.innerText = "⏸";
      musicCd.classList.add("playing");
      if (isLoggedIn()) addConsoleLog("Reproductor de música: INICIADO", 'info');
    }).catch(err => console.log("Error al reproducir audio:", err));
  } else {
    music.pause();
    musicPlayBtn.innerText = "▶";
    musicCd.classList.remove("playing");
    if (isLoggedIn()) addConsoleLog("Reproductor de música: PAUSADO", 'info');
  }
}

// Auto-play con primera interacción del usuario en la página
document.body.addEventListener("click", () => {
  if (music && music.paused) {
    music.play().then(() => {
      if (musicPlayBtn) musicPlayBtn.innerText = "⏸";
      if (musicCd) musicCd.classList.add("playing");
    }).catch(err => console.log("Auto-play bloqueado por políticas del navegador."));
  }
}, { once: true });


// ==========================================
// 🌌 SISTEMA DE PARTÍCULAS INTERACTIVAS (NEON PLEXUS CONSTELLATION)
// ==========================================
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let w = canvas.width = window.innerWidth;
let h = canvas.height = window.innerHeight;

let numParticles = 100;
let particles = [];
let mouse = { x: null, y: null, radius: 150 };

// Clase Partícula
class Particle {
  constructor() {
    this.x = Math.random() * w;
    this.y = Math.random() * h;
    this.vx = (Math.random() - 0.5) * 0.8;
    this.vy = (Math.random() - 0.5) * 0.8;
    this.radius = Math.random() * 2.5 + 1.2;
    this.color = Math.random() > 0.6 
      ? "rgba(0, 240, 255, 0.85)"   // cyan
      : (Math.random() > 0.5 
         ? "rgba(255, 0, 170, 0.85)" // primary pink
         : "rgba(142, 45, 226, 0.85)"); // purple
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 10;
    ctx.shadowColor = this.color;
    ctx.fill();
    ctx.shadowBlur = 0; // reset
  }

  update() {
    // Rebotar en bordes
    if (this.x < 0 || this.x > w) this.vx = -this.vx;
    if (this.y < 0 || this.y > h) this.vy = -this.vy;

    this.x += this.vx;
    this.y += this.vy;

    // Interacción con ratón: atracción leve
    if (mouse.x !== null && mouse.y !== null) {
      let dx = mouse.x - this.x;
      let dy = mouse.y - this.y;
      let dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < mouse.radius) {
        let force = (mouse.radius - dist) / mouse.radius;
        // Mover levemente hacia el ratón
        this.x += (dx / dist) * force * 0.5;
        this.y += (dy / dist) * force * 0.5;
      }
    }
  }
}

function initParticles() {
  particles = [];
  for (let i = 0; i < numParticles; i++) {
    particles.push(new Particle());
  }
}
initParticles();

window.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

window.addEventListener("mouseleave", () => {
  mouse.x = null;
  mouse.y = null;
});

// Dibujar conexiones entre partículas
function connect() {
  let maxDistance = 100;
  for (let a = 0; a < particles.length; a++) {
    for (let b = a + 1; b < particles.length; b++) {
      let dx = particles[a].x - particles[b].x;
      let dy = particles[a].y - particles[b].y;
      let dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < maxDistance) {
        let alpha = (1 - dist / maxDistance) * 0.15;
        ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
        
        // Si una de las partículas es rosada, hacer la línea morada/rosa
        if (particles[a].color.includes("255, 0") || particles[b].color.includes("255, 0")) {
          ctx.strokeStyle = `rgba(255, 0, 170, ${alpha})`;
        }
        
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(particles[a].x, particles[a].y);
        ctx.lineTo(particles[b].x, particles[b].y);
        ctx.stroke();
      }
    }
    
    // Conectar partículas con el ratón
    if (mouse.x !== null && mouse.y !== null) {
      let dx = particles[a].x - mouse.x;
      let dy = particles[a].y - mouse.y;
      let dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < mouse.radius) {
        let alpha = (1 - dist / mouse.radius) * 0.25;
        ctx.strokeStyle = `rgba(142, 45, 226, ${alpha})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(particles[a].x, particles[a].y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }
    }
  }
}

function drawParticles() {
  ctx.clearRect(0, 0, w, h);
  
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  
  connect();
  requestAnimationFrame(drawParticles);
}

drawParticles();

// Ajuste del lienzo al redimensionar
window.addEventListener("resize", () => {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
  initParticles();
});


// ==========================================
// 📐 EFECTO INCLINACIÓN 3D INTERACTIVO (TILT)
// ==========================================
function initTiltEffect() {
  document.querySelectorAll(".tilt-3d").forEach(card => {
    card.addEventListener("mousemove", e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      // Inclinación máxima de 12 grados
      const rotateX = ((centerY - y) / centerY) * 12;
      const rotateY = ((x - centerX) / centerX) * 12;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
      
      // Resplandor que sigue al ratón
      card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255, 0, 170, 0.15), var(--card-bg) 65%)`;
    });
    
    card.addEventListener("mouseleave", () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)`;
      card.style.background = `var(--card-bg)`;
      card.style.transition = "transform 0.5s ease, background 0.5s ease";
    });

    card.addEventListener("mouseenter", () => {
      card.style.transition = "none";
    });
  });
}

initTiltEffect();


// ==========================================
// 🔥 CONFIGURACIÓN GLOBAL DE FIREBASE
// ==========================================
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBgX47h1BmvdfgeU0EMAW0X3OOjF203TxM",
  authDomain: "guate-eadf9.firebaseapp.com",
  databaseURL: "https://guate-eadf9-default-rtdb.firebaseio.com",
  projectId: "guate-eadf9",
  storageBucket: "guate-eadf9.firebasestorage.app",
  messagingSenderId: "279811102333",
  appId: "1:279811102333:web:46481e22052e6eebd8c314",
  measurementId: "G-CCMZB6GM6V"
};

let firebaseDB = null; // Referencia global a Firebase Database

function isFirebaseConfigured() {
  return FIREBASE_CONFIG.apiKey && 
         FIREBASE_CONFIG.apiKey !== "REPLACE_WITH_YOUR_API_KEY" &&
         FIREBASE_CONFIG.databaseURL && 
         FIREBASE_CONFIG.databaseURL !== "REPLACE_WITH_YOUR_DATABASE_URL";
}

// Inicializar Firebase de forma global (una sola vez)
function initFirebaseGlobal() {
  if (firebaseDB) return; // Ya inicializado
  if (!isFirebaseConfigured()) return;
  try {
    if (!firebase.apps.length) {
      firebase.initializeApp(FIREBASE_CONFIG);
    }
    firebaseDB = firebase.database();
    console.log("%c🔥 Firebase conectado globalmente", "color:#39ff14; font-weight:bold;");
  } catch (error) {
    console.error("Error al inicializar Firebase:", error);
    firebaseDB = null;
  }
}

// Inicializar Firebase al cargar el script
initFirebaseGlobal();

// ==========================================
// 🔐 BASE DE DATOS DE USUARIOS (FIREBASE + LOCALSTORAGE)
// ==========================================
const DB_KEY = "guate_users";
const SESSION_KEY = "guate_logged_in";
const PAYPAL_ME = "https://paypal.me/david639935"; // Tu PayPal personal
const BG_URL_KEY = "guate_bg_url";
const PRODUCTS_KEY = "guate_products";
const CLAIMED_KEYS_KEY = "guate_claimed_keys";

// 🔥 Guardar productos en Firebase (sincronización global de precios)
function firebaseSaveProducts(products) {
  if (!firebaseDB || !products) return;
  firebaseDB.ref('products').set(products)
    .then(() => console.log("%c🔥 Productos sincronizados a Firebase", "color:#39ff14; font-weight:bold;"))
    .catch(err => console.error('Error guardando productos en Firebase:', err));
}

// 🔥 Recomendaciones globales (Firebase Realtime Database)
function parseRecommendationsSnapshot(val) {
  if (!val) return [];
  if (Array.isArray(val)) return val.filter(r => r && r.id != null);
  return Object.values(val).filter(r => r && r.id != null);
}

function sortRecommendations(list) {
  return [...list].sort((a, b) => (Number(b.id) || 0) - (Number(a.id) || 0));
}

function getRecommendations() {
  try {
    return JSON.parse(localStorage.getItem(DB_RECOM_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function setRecommendationsCache(list) {
  localStorage.setItem(DB_RECOM_KEY, JSON.stringify(sortRecommendations(list)));
}

function firebaseSaveRecommendation(recom) {
  if (!firebaseDB || !recom || recom.id == null) return Promise.resolve();
  return firebaseDB.ref("recommendations/" + recom.id).set(recom);
}

function firebaseDeleteRecommendation(id) {
  if (!firebaseDB || id == null) return Promise.resolve();
  return firebaseDB.ref("recommendations/" + id).remove();
}

function firebaseLoadRecommendations() {
  return new Promise((resolve) => {
    if (!firebaseDB) {
      resolve(null);
      return;
    }
    firebaseDB.ref("recommendations").once("value")
      .then(snapshot => resolve(parseRecommendationsSnapshot(snapshot.val())))
      .catch(err => {
        console.error("Error cargando recomendaciones de Firebase:", err);
        resolve(null);
      });
  });
}

function firebaseSeedRecommendations() {
  return firebaseLoadRecommendations().then(async (fbList) => {
    if (fbList && fbList.length > 0) {
      setRecommendationsCache(fbList);
      return fbList;
    }
    const local = getRecommendations();
    const toSeed = local.length > 0 ? local : DEFAULT_RECOMMENDATIONS;
    setRecommendationsCache(toSeed);
    if (firebaseDB) {
      const updates = {};
      toSeed.forEach(r => { updates[r.id] = r; });
      await firebaseDB.ref("recommendations").update(updates);
    }
    return toSeed;
  });
}

let recommendationsFirebaseListener = false;

function attachRecommendationsRealtimeListener() {
  if (!firebaseDB || recommendationsFirebaseListener) return;
  recommendationsFirebaseListener = true;
  firebaseDB.ref("recommendations").on("value", (snapshot) => {
    const list = sortRecommendations(parseRecommendationsSnapshot(snapshot.val()));
    setRecommendationsCache(list);
    renderRecommendations();
  });
}

// 🔥 Cargar productos desde Firebase (retorna Promise)
function firebaseLoadProducts() {
  return new Promise((resolve) => {
    if (!firebaseDB) {
      resolve(null);
      return;
    }
    firebaseDB.ref('products').once('value')
      .then(snapshot => {
        const data = snapshot.val();
        if (!data || !Array.isArray(data) || data.length < 8) {
          resolve(null);
          return;
        }
        resolve(data);
      })
      .catch(err => {
        console.error('Error cargando productos de Firebase:', err);
        resolve(null);
      });
  });
}

// Marca de tiempo para resolver conflictos de saldo entre navegadores
function touchBalance(user) {
  if (user) user.balanceUpdatedAt = Date.now();
  return user;
}

// Combinar registro local + Firebase sin pisar el saldo más reciente
function mergeUserRecords(localUser, fbUser) {
  if (!localUser) return fbUser ? { ...fbUser } : null;
  if (!fbUser) return { ...localUser };

  const localTs = Number(localUser.balanceUpdatedAt) || 0;
  const fbTs = Number(fbUser.balanceUpdatedAt) || 0;
  const balanceFromLocal = localTs > fbTs;
  const balanceSource = balanceFromLocal ? localUser : fbUser;

  return {
    ...localUser,
    ...fbUser,
    balance: balanceSource.balance !== undefined && balanceSource.balance !== null
      ? balanceSource.balance
      : (localUser.balance ?? fbUser.balance ?? 0),
    balanceUpdatedAt: Math.max(localTs, fbTs),
    purchases: balanceSource.purchases?.length
      ? balanceSource.purchases
      : (fbUser.purchases || localUser.purchases || []),
    licenseKey: fbUser.licenseKey || localUser.licenseKey,
    panelKey: fbUser.panelKey || localUser.panelKey
  };
}

// 🔥 Guardar un usuario en Firebase (retorna Promise para poder esperar)
function firebaseSaveUser(user) {
  if (!firebaseDB || !user || !user.username) return Promise.resolve();
  const safeKey = user.username.toLowerCase().replace(/[.#$\/\[\]]/g, '_');
  return firebaseDB.ref('users/' + safeKey).set(user)
    .catch(err => {
      console.error('Error guardando usuario en Firebase:', err);
      throw err;
    });
}

// 🔥 Cargar todos los usuarios desde Firebase (retorna Promise)
function firebaseLoadAllUsers() {
  return new Promise((resolve) => {
    if (!firebaseDB) {
      resolve(null); // Sin Firebase, retornar null para usar localStorage
      return;
    }
    firebaseDB.ref('users').once('value')
      .then(snapshot => {
        const data = snapshot.val();
        if (!data) {
          resolve([]);
          return;
        }
        const users = Object.values(data);
        resolve(users);
      })
      .catch(err => {
        console.error('Error cargando usuarios de Firebase:', err);
        resolve(null); // En caso de error, usar localStorage como respaldo
      });
  });
}

// 🔥 Sincronizar todos los usuarios locales a Firebase (subir lo local a la nube)
function firebaseSyncAllUsersUp() {
  if (!firebaseDB) return;
  const users = JSON.parse(localStorage.getItem(DB_KEY)) || [];
  users.forEach(u => firebaseSaveUser(u));
}

// 🔥 Sincronizar usuarios de Firebase a localStorage (bajar la nube a lo local)
async function firebaseSyncAllUsersDown() {
  const fbUsers = await firebaseLoadAllUsers();
  if (!fbUsers || fbUsers.length === 0) return { merged: null, fbUsers: [] };

  const localUsers = JSON.parse(localStorage.getItem(DB_KEY)) || [];
  const mergedMap = {};

  localUsers.forEach(u => {
    mergedMap[u.username.toLowerCase()] = { ...u };
  });

  fbUsers.forEach(fbUser => {
    const key = fbUser.username.toLowerCase();
    mergedMap[key] = mergedMap[key]
      ? mergeUserRecords(mergedMap[key], fbUser)
      : fbUser;
  });

  const merged = Object.values(mergedMap);
  localStorage.setItem(DB_KEY, JSON.stringify(merged));
  return { merged, fbUsers };
}

// Obtener el registro global de keys reclamadas
function getClaimedKeys() {
  try {
    return JSON.parse(localStorage.getItem(CLAIMED_KEYS_KEY)) || [];
  } catch(e) {
    return [];
  }
}

// Registrar una key como reclamada en el registro global
function markKeyAsClaimed(key) {
  if (!key || key === "VINCULA_TU_CUENTA_PARA_GENERAR") return;
  const claimed = getClaimedKeys();
  if (!claimed.includes(key)) {
    claimed.push(key);
    localStorage.setItem(CLAIMED_KEYS_KEY, JSON.stringify(claimed));
  }
}

// Inicializar y aplicar fondo de pantalla dinámico
function initBackground() {
  const bgUrl = localStorage.getItem(BG_URL_KEY);
  if (bgUrl) {
    document.documentElement.style.setProperty('--bg-image', `url('${bgUrl}')`);
  }
}
initBackground();

const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: "Panel de 24 Horas",
    description: "Prueba el Panel completo y todas las herramientas durante un día de juego intenso.",
    price: 1,
    image: "https://file.vahalla.cc/1442f9d8.jpeg",
    badge: "DIARIO",
    badgeColor: "rgba(0, 240, 255, 0.1)",
    textColor: "var(--secondary)",
    keyType: "panel",
    features: ["Panel Anti-Cheat (24h)", "Actualizaciones al instante", "Soporte prioritario", "Panel SaaS completo"]
  },
  {
    id: 2,
    name: "Panel Semanal",
    description: "Acceso por 7 días de Panel activo y soporte para inyecciones ilimitadas en el juego.",
    price: 8,
    image: "https://file.vahalla.cc/1442f9d8.jpeg",
    badge: "SEMANAL",
    badgeColor: "rgba(142, 45, 226, 0.15)",
    textColor: "#c084fc",
    keyType: "panel",
    features: ["Panel Anti-Cheat (7 días)", "Soporte por WhatsApp", "Limpiador de HWID", "Soporte 24/7 prioritario"]
  },
  {
    id: 3,
    name: "Panel Mensual",
    description: "Acceso completo por 30 días a todo el arsenal: Panel indetectado y Panel SaaS Pro.",
    price: 18,
    image: "https://file.vahalla.cc/1442f9d8.jpeg",
    badge: "⭐ RECOMENDADO",
    badgeColor: "rgba(255,0,170,0.2)",
    textColor: "var(--primary)",
    keyType: "panel",
    features: ["Panel Anti-Cheat (30 días)", "Panel SaaS Pro Completo", "Soporte 24/7 dedicado", "Licencia HWID exclusiva"]
  },
  {
    id: 4,
    name: "Panel de por Vida",
    description: "Acceso permanente de por vida a todas las actualizaciones del Panel, soporte VIP y HWID Reset.",
    price: 45,
    image: "https://file.vahalla.cc/1442f9d8.jpeg",
    badge: "VIP LIFETIME",
    badgeColor: "rgba(57, 255, 20, 0.15)",
    textColor: "#39ff14",
    keyType: "panel",
    features: ["Acceso de por vida (Lifetime)", "Actualizaciones VIP automáticas", "Soporte del Programador", "HWID Reset ilimitado"]
  },
  {
    id: 5,
    name: "Bypass Diario VIP",
    description: "Bypass de seguridad ultra estable de 1 día para inyección directa sin riesgos.",
    price: 1,
    image: "https://file.vahalla.cc/65aecf90.jpg",
    badge: "BYPASS DIARIO",
    badgeColor: "rgba(0, 240, 255, 0.1)",
    textColor: "var(--secondary)",
    keyType: "bypass",
    features: ["Bypass Anti-Cheat (24h)", "Actualizaciones instantáneas", "Soporte dedicado", "Uso seguro 100%"]
  },
  {
    id: 6,
    name: "Bypass Semanal VIP",
    description: "Acceso semanal de Bypass activo. Soporte completo e inyecciones ilimitadas.",
    price: 6,
    image: "https://file.vahalla.cc/65aecf90.jpg",
    badge: "BYPASS SEMANAL",
    badgeColor: "rgba(142, 45, 226, 0.15)",
    textColor: "#c084fc",
    keyType: "bypass",
    features: ["Bypass Anti-Cheat (7 días)", "Limpiador HWID incluido", "Soporte prioritario", "Actualización automática"]
  },
  {
    id: 7,
    name: "Bypass Mensual VIP",
    description: "Bypass mensual completo para evitar baneos por firmas y emulación.",
    price: 15,
    image: "https://file.vahalla.cc/65aecf90.jpg",
    badge: "BYPASS MENSUAL",
    badgeColor: "rgba(255,0,170,0.2)",
    textColor: "var(--primary)",
    keyType: "bypass",
    features: ["Bypass Anti-Cheat (30 días)", "HWID Vinculación única", "Soporte dedicado 24/7", "Ejecución oculta en la nube"]
  },
  {
    id: 8,
    name: "Bypass Permanente VIP",
    description: "Acceso permanente e ilimitado de por vida a nuestro Bypass. Actualizaciones VIP gratis.",
    price: 35,
    image: "https://file.vahalla.cc/65aecf90.jpg",
    badge: "BYPASS DE POR VIDA",
    badgeColor: "rgba(57, 255, 20, 0.15)",
    textColor: "#39ff14",
    keyType: "bypass",
    features: ["Acceso de por vida (Bypass)", "Actualizaciones VIP gratis", "HWID Reset ilimitado", "Soporte prioritario programador"]
  }
];

function initProducts() {
  let products = localStorage.getItem(PRODUCTS_KEY);
  if (!products) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(DEFAULT_PRODUCTS));
  } else {
    try {
      const parsed = JSON.parse(products);
      if (!parsed || !Array.isArray(parsed) || parsed.length < 8) {
        localStorage.setItem(PRODUCTS_KEY, JSON.stringify(DEFAULT_PRODUCTS));
      } else {
        let needsSave = false;
        parsed.forEach(p => {
          if (p.keyType === "both") {
            p.keyType = "panel";
            needsSave = true;
          }
        });
        if (needsSave) {
          localStorage.setItem(PRODUCTS_KEY, JSON.stringify(parsed));
        }
      }
    } catch (e) {
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(DEFAULT_PRODUCTS));
    }
  }

  // 🔥 Sincronizar productos desde Firebase (los precios globales tienen prioridad)
  if (firebaseDB) {
    firebaseLoadProducts().then(fbProducts => {
      if (fbProducts && fbProducts.length >= 8) {
        localStorage.setItem(PRODUCTS_KEY, JSON.stringify(fbProducts));
        console.log("%c🔥 Productos cargados desde Firebase (precios globales)", "color:#39ff14; font-weight:bold;");
        // Refrescar la sección de compra si está visible
        if (typeof renderBuySection === 'function') renderBuySection();
      } else {
        // Si Firebase no tiene productos, subir los locales
        const localProducts = JSON.parse(localStorage.getItem(PRODUCTS_KEY)) || DEFAULT_PRODUCTS;
        firebaseSaveProducts(localProducts);
      }
    });
  }
}
initProducts();

// Renderiza dinámicamente la sección de compra (8 cuadros personalizables)
function renderBuySection() {
  const container = document.getElementById("buy-products-grid");
  if (!container) return;

  const products = JSON.parse(localStorage.getItem(PRODUCTS_KEY)) || DEFAULT_PRODUCTS;
  
  container.innerHTML = products.map(p => {
    const featuresHTML = p.features ? p.features.map(f => `
      <div class="price-feature">${f}</div>
    `).join('') : '';

    return `
      <div class="card tilt-3d price-card ${p.badge.includes('RECOMENDADO') ? 'price-featured' : ''}">
        <div class="price-tier-badge" style="background: ${p.badgeColor || 'rgba(0, 240, 255, 0.1)'}; color: ${p.textColor || 'var(--secondary)'};">${p.badge}</div>
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <div class="price-feature-list">
          ${featuresHTML}
        </div>
        <div style="font-size: 24px; color: ${p.textColor || 'var(--secondary)'}; font-family: var(--font-tech); font-weight: bold; margin: 15px 0;">$${parseFloat(p.price).toFixed(2)} USD</div>
        <div class="product-buy-options">
          <button class="btn secondary-btn" style="flex:1" onclick="buyWithBalance('${p.name}', ${p.price})">💰 Usar Saldo</button>
          <button class="btn paypal-btn-small" onclick="openPayPalProduct('${p.name}', ${p.price})">🅿 PayPal</button>
        </div>
      </div>
    `;
  }).join('');

  if (typeof initTiltEffect === 'function') {
    initTiltEffect();
  }
}

// Renderiza dinámicamente el ranking VIP de gastos
async function renderRankSection() {
  const container = document.getElementById("rank-list-container");
  if (!container) return;

  // 🔥 Cargar usuarios desde Firebase para mostrar ranking global
  let users = JSON.parse(localStorage.getItem(DB_KEY)) || [];
  if (firebaseDB) {
    const fbUsers = await firebaseLoadAllUsers();
    if (fbUsers && fbUsers.length > 0) {
      const mergedMap = {};
      users.forEach(u => { mergedMap[u.username.toLowerCase()] = { ...u }; });
      fbUsers.forEach(fbUser => {
        const key = fbUser.username.toLowerCase();
        mergedMap[key] = mergedMap[key]
          ? mergeUserRecords(mergedMap[key], fbUser)
          : fbUser;
      });
      users = Object.values(mergedMap);
    }
  }
  
  // Calcular total gastado para cada usuario (excluyendo a la cuenta genérica admin)
  const rankedUsers = users
    .filter(u => u.username.toLowerCase() !== "xdavid" && u.username.toLowerCase() !== "luisdavid" && u.username.toLowerCase() !== "revendedores")
    .map(u => {
      const totalSpent = u.purchases ? u.purchases.reduce((sum, p) => sum + parseFloat(p.price || 0), 0) : 0;
      return { ...u, totalSpent };
    })
    .sort((a, b) => b.totalSpent - a.totalSpent);

  if (rankedUsers.length === 0) {
    container.innerHTML = `
      <p style="color: var(--text-muted); text-align: center; padding: 30px; font-size: 14px;">
        Aún no hay compras registradas en la plataforma. ¡Sé el primero en aparecer aquí!
      </p>
    `;
    return;
  }

  container.innerHTML = `
    <div class="leaderboard-header">
      <span class="leaderboard-col-rank">Posición</span>
      <span class="leaderboard-col-user">Usuario</span>
      <span class="leaderboard-col-status">Honores</span>
      <span class="leaderboard-col-spent">Total Gastado</span>
    </div>
    <div class="leaderboard-body">
      ${rankedUsers.map((u, index) => {
        let rankBadge = '';
        let rankClass = '';
        if (index === 0) {
          rankBadge = '👑 🥇';
          rankClass = 'first-place';
        } else if (index === 1) {
          rankBadge = '🥈';
          rankClass = 'second-place';
        } else if (index === 2) {
          rankBadge = '🥉';
          rankClass = 'third-place';
        } else {
          rankBadge = `#${index + 1}`;
        }

        // Título de honor según gasto
        let spentTitle = "Aspirante";
        let spentColor = "var(--text-muted)";
        if (u.totalSpent >= 100) {
          spentTitle = "👑 Magnate Supremo";
          spentColor = "#ffd700";
        } else if (u.totalSpent >= 50) {
          spentTitle = "💎 Inversor VIP";
          spentColor = "var(--secondary)";
        } else if (u.totalSpent >= 20) {
          spentTitle = "🔥 Comprador Fiel";
          spentColor = "var(--primary)";
        } else if (u.totalSpent > 0) {
          spentTitle = "⚡ Miembro Activo";
          spentColor = "#ffaa00";
        }

        return `
          <div class="leaderboard-row ${rankClass}">
            <div class="leaderboard-col-rank font-tech">${rankBadge}</div>
            <div class="leaderboard-col-user">
              <img src="${u.logoUrl || 'https://file.vahalla.cc/66b93f29.png'}" class="leaderboard-avatar" alt="avatar">
              <span class="leaderboard-username">${u.username}</span>
            </div>
            <div class="leaderboard-col-status">
              <span class="rank-badge" style="background: rgba(255,255,255,0.03); color: ${spentColor}; border: 1px solid ${spentColor}33; font-size:11px; padding: 4px 8px; border-radius: 8px;">
                ${spentTitle}
              </span>
            </div>
            <div class="leaderboard-col-spent font-tech" style="color: #39ff14; font-weight: bold; font-size: 13.5px;">
              $${u.totalSpent.toFixed(2)} USD
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

// Helper para buscar el tipo de key dinámicamente
function getProductKeyType(productName) {
  const products = JSON.parse(localStorage.getItem(PRODUCTS_KEY)) || DEFAULT_PRODUCTS;
  const prod = products.find(p => p.name === productName);
  if (prod) return prod.keyType;
  return "bypass";
}

// Crear base de datos de usuarios por defecto
function initDatabase() {
  let users = JSON.parse(localStorage.getItem(DB_KEY));
  if (!users) {
    users = [];
  }

  // Asegurar que el usuario admin siempre exista con la contraseña y el correo correctos
  // Migración: si existe un usuario "admin" antiguo en la DB, lo renombramos a "xDavid"
  let adminIndex = users.findIndex(u => u.username.toLowerCase() === "admin");
  if (adminIndex !== -1) {
    users[adminIndex].username = "xDavid";
    users[adminIndex].email = "xdavid@guatexiter.pro";
    users[adminIndex].password = "GuateXiter";
  }

  const xdavidIndex = users.findIndex(u => u.username.toLowerCase() === "xdavid");
  const xdavidUser = {
    username: "xDavid",
    email: "xdavid@guatexiter.pro",
    password: "GuateXiter",
    logoUrl: "https://file.vahalla.cc/66b93f29.png",
    rank: "DEVELOPER PRO",
    regDate: "19/05/2026",
    downloads: 14,
    balance: 90000000.00,
    licenseKey: "VINCULA_TU_CUENTA_PARA_GENERAR",
    panelKey: "VINCULA_TU_CUENTA_PARA_GENERAR",
    purchases: [],
    isAdmin: true
  };

  if (xdavidIndex === -1) {
    users.unshift(xdavidUser);
  } else {
    users[xdavidIndex].email = "xdavid@guatexiter.pro";
    users[xdavidIndex].password = "GuateXiter";
    users[xdavidIndex].isAdmin = true;
    if (!users[xdavidIndex].rank) users[xdavidIndex].rank = "DEVELOPER PRO";
    // NO resetear el saldo si ya existe — respetar el saldo real de Firebase/transacciones
    if (users[xdavidIndex].balance === undefined || users[xdavidIndex].balance === null) {
      users[xdavidIndex].balance = 90000000.00;
    }
  }

  // Asegurar que el nuevo admin luisdavid exista
  const luisdavidIndex = users.findIndex(u => u.username.toLowerCase() === "luisdavid");
  const luisdavidUser = {
    username: "luisdavid",
    email: "luisdavid@guatexiter.pro",
    password: "GuateXiter",
    logoUrl: "https://file.vahalla.cc/66b93f29.png",
    rank: "DEVELOPER PRO",
    regDate: "23/05/2026",
    downloads: 18,
    balance: 90000000.00,
    licenseKey: "VINCULA_TU_CUENTA_PARA_GENERAR",
    panelKey: "VINCULA_TU_CUENTA_PARA_GENERAR",
    purchases: [],
    isAdmin: true
  };

  if (luisdavidIndex === -1) {
    users.push(luisdavidUser);
  } else {
    users[luisdavidIndex].email = "luisdavid@guatexiter.pro";
    users[luisdavidIndex].password = "GuateXiter";
    users[luisdavidIndex].isAdmin = true;
    if (!users[luisdavidIndex].rank) users[luisdavidIndex].rank = "DEVELOPER PRO";
    // NO resetear el saldo si ya existe — respetar el saldo real de Firebase/transacciones
    if (users[luisdavidIndex].balance === undefined || users[luisdavidIndex].balance === null) {
      users[luisdavidIndex].balance = 90000000.00;
    }
  }

  // Asegurar que el nuevo admin revendedores exista
  const revendedoresIndex = users.findIndex(u => u.username.toLowerCase() === "revendedores");
  const revendedoresUser = {
    username: "revendedores",
    email: "revendedores@guatexiter.pro",
    password: "GuateXiter",
    logoUrl: "https://file.vahalla.cc/66b93f29.png",
    rank: "DEVELOPER PRO",
    regDate: "27/05/2026",
    downloads: 25,
    balance: 90000000.00,
    licenseKey: "VINCULA_TU_CUENTA_PARA_GENERAR",
    panelKey: "VINCULA_TU_CUENTA_PARA_GENERAR",
    purchases: [],
    isAdmin: true
  };

  if (revendedoresIndex === -1) {
    users.push(revendedoresUser);
  } else {
    users[revendedoresIndex].email = "revendedores@guatexiter.pro";
    users[revendedoresIndex].password = "GuateXiter";
    users[revendedoresIndex].isAdmin = true;
    if (!users[revendedoresIndex].rank) users[revendedoresIndex].rank = "DEVELOPER PRO";
    if (users[revendedoresIndex].balance === undefined || users[revendedoresIndex].balance === null) {
      users[revendedoresIndex].balance = 90000000.00;
    }
  }

  // Si el admin tiene sesión activa, asegurar que tenga flag de admin
  let activeUser = JSON.parse(localStorage.getItem(SESSION_KEY));
  if (activeUser && (activeUser.username.toLowerCase() === "xdavid" || activeUser.username.toLowerCase() === "luisdavid" || activeUser.username.toLowerCase() === "revendedores" || activeUser.username.toLowerCase() === "admin")) {
    activeUser.username = activeUser.username.toLowerCase() === "admin" ? "xDavid" : activeUser.username;
    activeUser.isAdmin = true;
    // Sincronizar el saldo actual del admin desde la DB (no resetear)
    const adminInDB = users.find(u => u.username.toLowerCase() === activeUser.username.toLowerCase());
    if (adminInDB) activeUser.balance = adminInDB.balance;
    localStorage.setItem(SESSION_KEY, JSON.stringify(activeUser));
  }

  localStorage.setItem(DB_KEY, JSON.stringify(users));

  // 🔥 Sincronizar con Firebase: PRIMERO bajar datos frescos, DESPUÉS subir locales nuevos
  if (firebaseDB) {
    // PASO 1: Bajar usuarios de Firebase PRIMERO (tienen prioridad — contienen saldos reales)
    firebaseSyncAllUsersDown().then(({ merged, fbUsers }) => {
      if (merged && merged.length > 0) {
        console.log(`%c🔥 ${merged.length} usuarios sincronizados DESDE Firebase (saldos reales)`, "color:#39ff14; font-weight:bold;");
        
        // Actualizar la sesión activa con los datos frescos de Firebase
        let currentSession = JSON.parse(localStorage.getItem(SESSION_KEY));
        if (currentSession) {
          const freshUser = merged.find(u => u.username.toLowerCase() === currentSession.username.toLowerCase());
          if (freshUser) {
            currentSession.balance = freshUser.balance;
            currentSession.balanceUpdatedAt = freshUser.balanceUpdatedAt;
            currentSession.purchases = freshUser.purchases || currentSession.purchases;
            currentSession.licenseKey = freshUser.licenseKey || currentSession.licenseKey;
            currentSession.panelKey = freshUser.panelKey || currentSession.panelKey;
            localStorage.setItem(SESSION_KEY, JSON.stringify(currentSession));
            if (typeof updateUserState === 'function') updateUserState();
            if (typeof updateTransactionHistory === 'function') updateTransactionHistory();
          }
        }
      }
      
      // PASO 2: Solo subir usuarios que NO existen en Firebase (evitar pisar saldos)
      const fbKeys = new Set((fbUsers || []).map(u => u.username.toLowerCase()));
      const localUsers = JSON.parse(localStorage.getItem(DB_KEY)) || [];
      const newOnly = localUsers.filter(u => !fbKeys.has(u.username.toLowerCase()));
      newOnly.forEach(u => firebaseSaveUser(u));
      if (newOnly.length > 0) {
        console.log(`%c🔥 ${newOnly.length} usuario(s) nuevo(s) subidos a Firebase`, "color:#ff00aa; font-weight:bold;");
      }
    });
  }
}

initDatabase();

// Comprobar si hay sesión activa
function isLoggedIn() {
  return localStorage.getItem(SESSION_KEY) !== null;
}

// Obtener usuario activo
function getActiveUser() {
  return JSON.parse(localStorage.getItem(SESSION_KEY));
}

// Guardar/Actualizar perfil de usuario en base de datos local + Firebase
function saveUserInDB(user) {
  const users = JSON.parse(localStorage.getItem(DB_KEY)) || [];
  const index = users.findIndex(u => u.username.toLowerCase() === user.username.toLowerCase());
  if (index !== -1) {
    users[index] = user;
  } else {
    users.push(user);
  }
  localStorage.setItem(DB_KEY, JSON.stringify(users));
  return firebaseSaveUser(user);
}

// Generación de rangos aleatorios graciosos/premium
function getRandomRank() {
  const ranks = [
    "VIP MEMBER", "BYPASS MASTER", "PRO CHEATER", 
    "PREMIUM ACCESS", "ELITE GAMER", "CHITER PLATINUM"
  ];
  return ranks[Math.floor(Math.random() * ranks.length)];
}


// Alternar giro de tarjeta de Login/Registro
function toggleAuthCard() {
  const authCard = document.getElementById("auth-card");
  if (authCard) {
    authCard.classList.toggle("flipped");
    clickSound();
  }
}

// Registrar Usuario
async function handleRegister(e) {
  e.preventDefault();
  clickSound();

  const regUsername = document.getElementById("reg-username").value.trim();
  const regEmail = document.getElementById("reg-email").value.trim();
  const regPassword = document.getElementById("reg-password").value;
  const regLogo = document.getElementById("reg-logo").value.trim();

  if (regPassword.length < 6) {
    alert("La contraseña debe tener al menos 6 caracteres.");
    return;
  }

  // 🔥 Primero verificar en Firebase si el usuario ya existe (para ver registros de otros navegadores)
  let allUsers = JSON.parse(localStorage.getItem(DB_KEY)) || [];
  if (firebaseDB) {
    const fbUsers = await firebaseLoadAllUsers();
    if (fbUsers && fbUsers.length > 0) {
      // Combinar para tener la lista más completa
      const mergedMap = {};
      allUsers.forEach(u => { mergedMap[u.username.toLowerCase()] = u; });
      fbUsers.forEach(u => { mergedMap[u.username.toLowerCase()] = u; });
      allUsers = Object.values(mergedMap);
    }
  }

  // Comprobar si existe el nombre de usuario o correo
  const exists = allUsers.some(u => u.username.toLowerCase() === regUsername.toLowerCase() || u.email.toLowerCase() === regEmail.toLowerCase());
  if (exists) {
    alert("El nombre de usuario o correo ya está registrado.");
    return;
  }

  // Establecer logotipo (por defecto el de Guate Xiter)
  const defaultLogo = "https://file.vahalla.cc/66b93f29.png";
  const finalLogo = regLogo || defaultLogo;

  const newUser = {
    username: regUsername,
    email: regEmail,
    password: regPassword,
    logoUrl: finalLogo,
    rank: getRandomRank(),
    regDate: new Date().toLocaleDateString(),
    downloads: 0,
    balance: 0,
    purchases: [],
    licenseKey: "VINCULA_TU_CUENTA_PARA_GENERAR"
  };

  // Guardar en localStorage
  const users = JSON.parse(localStorage.getItem(DB_KEY)) || [];
  users.push(newUser);
  localStorage.setItem(DB_KEY, JSON.stringify(users));

  // 🔥 Guardar en Firebase
  firebaseSaveUser(newUser);

  alert("¡Registro Exitoso! Ahora puedes iniciar sesión.");
  
  // Limpiar campos y voltear a la pantalla de login
  document.getElementById("register-form").reset();
  toggleAuthCard();
  
  // Rellenar usuario en login
  document.getElementById("login-username").value = regUsername;
}

// Iniciar Sesión
async function handleLogin(e) {
  e.preventDefault();
  clickSound();

  const usernameInput = document.getElementById("login-username").value.trim();
  const passwordInput = document.getElementById("login-password").value;

  // 🔥 Intentar cargar usuarios desde Firebase primero (PRIORIDAD en saldo)
  let users = JSON.parse(localStorage.getItem(DB_KEY)) || [];
  if (firebaseDB) {
    const fbUsers = await firebaseLoadAllUsers();
    if (fbUsers && fbUsers.length > 0) {
      // Combinar: Firebase tiene PRIORIDAD en saldo y compras
      const mergedMap = {};
      users.forEach(u => { mergedMap[u.username.toLowerCase()] = { ...u }; });
      fbUsers.forEach(fbUser => {
        const key = fbUser.username.toLowerCase();
        mergedMap[key] = mergedMap[key]
          ? mergeUserRecords(mergedMap[key], fbUser)
          : fbUser;
      });
      users = Object.values(mergedMap);
      localStorage.setItem(DB_KEY, JSON.stringify(users));
    }
  }
  
  // Buscar usuario
  const user = users.find(u => u.username.toLowerCase() === usernameInput.toLowerCase() && u.password === passwordInput);

  if (!user) {
    alert("Usuario o contraseña incorrectos.");
    return;
  }

  // Recordar credenciales
  const rememberChecked = document.getElementById("login-remember").checked;
  if (rememberChecked) {
    localStorage.setItem("guate_saved_user", usernameInput);
    localStorage.setItem("guate_saved_pass", passwordInput);
  } else {
    localStorage.removeItem("guate_saved_user");
    localStorage.removeItem("guate_saved_pass");
  }

  // Guardar sesión activa
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));

  // Actualizar estado del panel y cambiar de vista
  updateUserState();
  updateTransactionHistory();
  show("profile");

  // Mostrar botón admin si es admin
  const adminBtn = document.getElementById("admin-panel-btn");
  if (adminBtn) adminBtn.style.display = (user.username.toLowerCase() === "xdavid" || user.username.toLowerCase() === "luisdavid" || user.username.toLowerCase() === "revendedores") ? "block" : "none";
  
  // Limpiar formulario
  document.getElementById("login-form").reset();

  addConsoleLog(`Sesión iniciada correctamente por el usuario: ${user.username}`, 'info');
  addConsoleLog(`HWID: ${generateSimulatedHWID()} verificado con éxito.`, 'info');
}

// Alternar vista de login normal / login de administrador
function toggleAdminLogin(showAdmin) {
  clickSound();
  const normalCard = document.getElementById("normal-login-card");
  const adminCard = document.getElementById("admin-login-card");
  
  if (showAdmin) {
    if (normalCard) normalCard.style.display = "none";
    if (adminCard) adminCard.style.display = "flex";
  } else {
    if (normalCard) normalCard.style.display = "flex";
    if (adminCard) adminCard.style.display = "none";
  }
}

// Iniciar sesión desde el portal de administrador
function handleAdminLogin(e) {
  e.preventDefault();
  clickSound();

  const usernameInput = document.getElementById("admin-username").value.trim();
  const passwordInput = document.getElementById("admin-password").value;

  const users = JSON.parse(localStorage.getItem(DB_KEY)) || [];
  
  // Buscar usuario administrador
  const user = users.find(u => u.username.toLowerCase() === usernameInput.toLowerCase() && u.password === passwordInput);

  if (!user || (user.username.toLowerCase() !== "xdavid" && user.username.toLowerCase() !== "luisdavid" && user.username.toLowerCase() !== "revendedores")) {
    alert("Acceso denegado: Credenciales de administrador inválidas.");
    showToast("❌ Intento de acceso administrativo no autorizado.", "error");
    return;
  }

  // Recordar credenciales admin
  const rememberChecked = document.getElementById("admin-remember").checked;
  if (rememberChecked) {
    localStorage.setItem("guate_saved_admin_user", usernameInput);
    localStorage.setItem("guate_saved_admin_pass", passwordInput);
  } else {
    localStorage.removeItem("guate_saved_admin_user");
    localStorage.removeItem("guate_saved_admin_pass");
  }

  // Guardar sesión activa
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));

  // Actualizar estado del panel y cambiar de vista
  updateUserState();
  updateTransactionHistory();
  show("profile");

  // Mostrar panel de administración inmediatamente
  showAdminPanel();

  // Limpiar formulario y restablecer vista normal
  document.getElementById("admin-login-form").reset();

  showToast(`🔓 Portal admin iniciado por: ${user.username}`, "success");
  addConsoleLog(`Portal administrativo iniciado con éxito por el usuario: ${user.username}`, 'info');
}

// Cerrar Sesión
function handleLogout() {
  clickSound();
  const user = getActiveUser();
  if (user) {
    addConsoleLog(`Cerrando sesión del usuario: ${user.username}`, 'warn');
  }

  localStorage.removeItem(SESSION_KEY);
  updateUserState();
}

// Actualizar elementos dinámicos según el estado de sesión
function updateUserState() {
  const loggedIn = isLoggedIn();
  const navbar = document.getElementById("navbar");
  const gateway = document.getElementById("login-gateway");
  const navLogo = document.getElementById("nav-logo");

  const defaultLogo = "https://file.vahalla.cc/66b93f29.png";

  if (loggedIn) {
    const user = getActiveUser();
    
    // Mostrar Navbar y Ocultar Login Gateway
    if (navbar) navbar.style.display = "flex";
    if (gateway) gateway.classList.add("hidden");

    // Actualizar logotipos e imágenes en toda la interfaz
    if (navLogo) navLogo.src = user.logoUrl || defaultLogo;
    
    // Rellenar información en la sección Mi Perfil
    const nameEl = document.getElementById("user-name");
    const emailEl = document.getElementById("user-email");
    const avatarEl = document.getElementById("user-avatar");
    const rankEl = document.getElementById("user-rank");
    const downloadEl = document.getElementById("download-count");
    const keyEl = document.getElementById("generated-key");

    if (nameEl) nameEl.innerText = user.username;
    if (emailEl) emailEl.innerText = user.email;
    if (avatarEl) avatarEl.src = user.logoUrl || defaultLogo;
    if (rankEl) {
      rankEl.innerText = user.rank;
      if (user.rank.includes("DEV") || user.rank.includes("ELITE")) {
        rankEl.style.background = "linear-gradient(135deg, #00f0ff, #8e2de2)";
      } else {
        rankEl.style.background = "linear-gradient(135deg, #ff00aa, #8e2de2)";
      }
    }
    if (downloadEl) downloadEl.innerText = user.downloads;
    if (keyEl) keyEl.innerText = user.licenseKey || "VINCULA_TU_CUENTA_PARA_GENERAR";

    // Clave de Panel omitida

    // Mostrar saldo actualizado
    updateBalanceDisplay(user);

    // Mostrar/Ocultar botón admin en perfil
    const adminBtn = document.getElementById("admin-panel-btn");
    if (adminBtn) {
      adminBtn.style.display = (user.username.toLowerCase() === "xdavid" || user.username.toLowerCase() === "luisdavid" || user.username.toLowerCase() === "revendedores") ? "block" : "none";
    }

    // Inicializar la consola virtual del dashboard
    initConsoleLogs(user.username, user.rank);

  } else {
    // Si no está logueado
    if (navbar) navbar.style.display = "none";
    if (gateway) gateway.classList.remove("hidden");
    if (navLogo) navLogo.src = defaultLogo;
  }
  
  // Actualizar historial de keys
  updateKeysHistory();
}

// Actualizar todos los displays de saldo en la página
function updateBalanceDisplay(user) {
  const balance = parseFloat(user.balance || 0).toFixed(2);
  const displays = [
    document.getElementById("user-balance-display"),
    document.getElementById("recharge-balance-display")
  ];
  displays.forEach(el => {
    if (el) el.innerText = `$${balance} USD`;
  });
}


// ==========================================
// 🖥 CONSOLA DIGITAL SAAS SIMULADA
// ==========================================
const consoleBox = document.getElementById("console-logs");

function getTimeString() {
  const now = new Date();
  return now.toTimeString().split(' ')[0];
}

function addConsoleLog(message, type = 'info') {
  if (!consoleBox) return;

  const line = document.createElement("div");
  line.className = `console-line ${type}`;
  line.innerText = `[${getTimeString()}] ${message}`;
  
  consoleBox.appendChild(line);
  consoleBox.scrollTop = consoleBox.scrollHeight;
}

function initConsoleLogs(username, rank) {
  if (!consoleBox) return;

  consoleBox.innerHTML = ""; // Limpiar
  addConsoleLog("Iniciando consola virtual de inyección...", "info");
  addConsoleLog("Conectando con el servidor central Guate Xiter...", "info");
  addConsoleLog(`Usuario activo: ${username} (Rango: ${rank})`, "info");
  addConsoleLog("Integridad del archivo de seguridad: COMPLETO (OK)", "info");
  addConsoleLog("Esperando instrucción de inyección...", "warn");
}

function generateSimulatedHWID() {
  const chars = "ABCDEF0123456789";
  let hwid = "";
  for (let i = 0; i < 16; i++) {
    hwid += chars[Math.floor(Math.random() * chars.length)];
    if (i === 3 || i === 7 || i === 11) hwid += "-";
  }
  return hwid;
}

// Bucle para añadir eventos en consola aleatoriamente mientras esté logueado
setInterval(() => {
  if (isLoggedIn()) {
    const events = [
      { text: "Ping al servidor de licencias: 18ms", type: "info" },
      { text: "Bypass anti-firmas ejecutando en segundo plano...", type: "info" },
      { text: "Limpiador de memoria RAM virtual activado.", type: "info" },
      { text: "HWID verificado contra base de datos SaaS.", type: "info" },
      { text: "Estado del juego detectado: Esperando ejecución...", type: "warn" }
    ];
    const event = events[Math.floor(Math.random() * events.length)];
    addConsoleLog(event.text, event.type);
  }
}, 15000);


// ==========================================
// 🔑 POOL DE LICENCIAS DE ACCESO POR TIER Y DURACIÓN
// ==========================================
// Pool de keys: bypass + panel (daily, weekly, monthly, permanent)
const KEYS_POOL = {
  bypass: {
    daily: [
      "wHrGuate-XiteryYLR7", "yVdGuate-XiterY8ucn", "kA6Guate-XiterQSiuS", "CIVGuate-XiterIuHJY", "ioeGuate-Xiterj5YmV",
      "KpDGuate-XiterLVRUs", "g2PGuate-XiterEG6AP", "H9qGuate-Xiter7HzNJ", "R3wGuate-XiterZcIbz", "5DVGuate-Xitero84R4",
      "9O7Guate-Xiterv3IEI", "yY6Guate-XiterdYnZZ", "GPEGuate-XiterE1DdE", "Z7HGuate-XiterMnszN", "gzxGuate-XiterXLAwo",
      "rTgGuate-Xiter4Cur3", "DlKGuate-Xiterae86E", "N36Guate-XiterPv2yy", "QKBGuate-XiterwoHdB", "O7cGuate-XiterDOA0Z",
      "RY5Guate-Xiter0FXEu", "wPAGuate-XiterflC8Z", "wKiGuate-XitervGYIj", "vyUGuate-Xiter7tILS", "h3HGuate-Xiter1X3Ri",
      "nRJGuate-XiterdyHNZ", "28rGuate-XiterC31Fb", "8frGuate-XiterdtXsi", "mHSGuate-Xiter4dMy8", "fXTGuate-XiterAndJo",
      "VDaGuate-XiteroNVQs", "qKKGuate-XiterwfQ5W", "WzYGuate-XiterO1v4k", "jniGuate-XiterfcfrZ", "EZzGuate-XiterHCOFs",
      "LKJGuate-Xitery6tIs", "p5ZGuate-XitergmeGo", "bbIGuate-XiterLRnBy", "ommGuate-Xiterk5nUT", "iFtGuate-XiterS5B9E",
      "FTPGuate-XiterhyWrG", "VNhGuate-XiterB2rn1", "MP5Guate-XiterHSNmW", "7NQGuate-Xiter5rGgZ", "RrsGuate-XiteraG4Qu",
      "aE1Guate-Xitery5e1z", "rfEGuate-Xiterl40gZ", "6HmGuate-Xiter8Q8qk", "cd1Guate-Xiter8Ohvj", "RhkGuate-Xiterh07hT"
    ],
    weekly: [
      "ud1Guate-XiterqrJvG", "2GLGuate-Xiter13CjE", "8J0Guate-XiterkICxO", "RMCGuate-XiterzPHIT", "l6fGuate-XiteraLpxK",
      "ZixGuate-Xiterp3ePP", "BegGuate-Xiter3bZba", "g1EGuate-Xiter9qhlp", "t1tGuate-XiterCFk3D", "Zw3Guate-XiteriXCoB",
      "wKhGuate-XiterzADUd", "GMQGuate-XiterRkxX9", "Kd0Guate-XiterikN8T", "GgcGuate-XitereYYpS", "d6PGuate-XiterBPnOr",
      "Oi7Guate-Xiterzt9Bb", "C5rGuate-XiterlWE2k", "lCjGuate-Xiteryj31F", "017Guate-XiterP60hh", "XWiGuate-XiteryzcM8",
      "fLlGuate-XiterQYxN0", "IMXGuate-XiterPUsbn", "fpZGuate-XitersTnsk", "EQ2Guate-XiteryHKtu", "OY4Guate-Xiter7SSoI",
      "sPtGuate-XiterDMKRK", "ZPRGuate-XiterDguaH", "tEHGuate-Xiter2mOim", "BTJGuate-Xitere4BVQ", "rSuGuate-XiterzmgoF",
      "lvLGuate-XiterKN3NB", "0rUGuate-Xiterh46En", "oBbGuate-Xiter9dRFK", "mkiGuate-XiterEbIH4", "NSvGuate-XiterFDkJB",
      "YaPGuate-XiterTY0k9", "f9nGuate-XiterMshz4", "tXEGuate-XiternsekD", "N2QGuate-Xiter6ha65", "GLGGuate-XiterUu4pX",
      "7rKGuate-XiterQqmXt", "q3sGuate-XiterFJbSo", "9YsGuate-XiterUnlSE", "tYLGuate-XiterVnLdX", "V9HGuate-Xiter6uGhk",
      "3iFGuate-Xiter1Fcoy", "YpVGuate-Xiter0M9Fh", "dtEGuate-Xiter5hkp3", "aveGuate-XiterwRbL1", "1teGuate-Xiter2DTzh"
    ],
    monthly: [
      "FFHGuate-Xiter9L49S", "PfdGuate-XiterQ4xln", "pGOGuate-Xiter4W6K6", "7AiGuate-XiterMnNlf", "RscGuate-Xiter4Z2xo",
      "yquGuate-XiterbYSF7", "O60Guate-XitermpnaH", "XKwGuate-XiterbctMT", "BRgGuate-XiterEm1RV", "VqbGuate-XiterGWo7H",
      "nRgGuate-XiterIJKjd", "bDOGuate-XiterGl6kl", "vuuGuate-XiterXbb1Z", "sb5Guate-XiterxPxap", "upQGuate-XiterRPjJ4",
      "4UxGuate-XiterMhgzn", "rYYGuate-XiterIMzw7", "AttGuate-XiterOZtrJ", "OD0Guate-Xiter1zqBl", "dFnGuate-XiterT1RaJ",
      "WyfGuate-XiterGKhBB", "3BIGuate-XitermrEgW", "v9TGuate-XiterDj4PV", "K6DGuate-Xiter2GCgS", "DSfGuate-XiterCAfy8",
      "XemGuate-Xiterht5pF", "0C7Guate-XiterR6p1m", "cJWGuate-Xiter29ro1", "Q2tGuate-XiteriW1KC", "gFdGuate-XiterbAZNB",
      "oxgGuate-XiteroIG0a", "ly0Guate-XiterQtAze", "koZGuate-XiterwuIcY", "HMOGuate-Xiter4D0Wr", "CvZGuate-Xiterl0tRc"
    ],
    permanent: [
      "jz3Guate-XiterDDfYW", "FpxGuate-Xitermg6PB", "qmCGuate-Xiter2Nlrq", "KPDGuate-Xiter9v0lV", "btkGuate-Xiter0WJKX",
      "BS6Guate-Xiterknr3I", "O1gGuate-XiteruieBD", "pgNGuate-XiterYQJZ1", "Ov3Guate-XiteridcAF", "a8JGuate-XiterTarbX",
      "YjcGuate-XiterZ3xhp", "3JJGuate-XiterQKc5I", "0SJGuate-Xiterd5mLA", "3zfGuate-XiterBLAn8", "1b7Guate-XiterEd9YT",
      "BdqGuate-XitervE7dL", "WfRGuate-XiterjHC4C", "H0iGuate-Xiter8aAnV", "Y3AGuate-XiterUS3za", "tTUGuate-XiterR1EJR",
      "wGwGuate-XiterDXF05", "oh1Guate-XitertO9Vy", "rNoGuate-XiterCdRch", "f6eGuate-XiterQiLwe", "1B9Guate-Xiter0jemb"
    ]
  },
  panel: {
    daily: [
      "pNvGuate-XiterAHK7W", "IiFGuate-XiterglAQ2", "OctGuate-XiterP9YWu", "rYGGuate-Xiter7Ulmf", "dSsGuate-XiterUg7Wa",
      "SwUGuate-XiterHQhoR", "OZ0Guate-XiterLN1yU", "6K2Guate-XiterWrSAZ", "yevGuate-XiterWlWDq", "gS8Guate-XiterZM7Iw",
      "PeYGuate-XiterzgAby", "xfhGuate-XiterCS5Ci", "0I7Guate-XitertCimK", "An8Guate-XiterbWtrf", "YYOGuate-Xiter9MEAh",
      "sPdGuate-XiterPua7Q", "DQXGuate-XitervtuNL", "z90Guate-XiterAZSaL", "BChGuate-XiterjzZvc", "Yx1Guate-XitersOZiw",
      "ZteGuate-XiterYkNVW", "wNqGuate-XiterE46st", "p20Guate-XiteresvcE", "KENGuate-Xiter4rm0t", "3IsGuate-XiterqhDHe",
      "5lbGuate-Xiter5nctc", "lyqGuate-XitertONJ3", "bALGuate-XiterfyVVO", "ExBGuate-XiterwbO65", "n4lGuate-Xiterm1IiM",
      "7LaGuate-XitergH4TP", "DJ4Guate-XiterBPN5l", "rFoGuate-XiterfXLSL", "SXFGuate-XiteryG88M", "8RLGuate-XitervEFlE",
      "8lmGuate-XiterTx6Y7", "uhZGuate-XiterUGVhJ", "4o7Guate-XiternrPpx", "h2kGuate-Xiterz7aBh", "2rNGuate-Xitere0w8u",
      "s3dGuate-Xiter0qjgQ", "Wu5Guate-XiterQDYNO", "t7KGuate-XiterwRdKi", "PFuGuate-XiteruBksE", "LRyGuate-Xiteri5u6O",
      "qQiGuate-XiterqxFxe", "dUEGuate-XiteraqNvc", "0HkGuate-XiterqPPNY", "TSZGuate-XiterGIOIO", "DaYGuate-XiterXvnqf"
    ],
    weekly: [
      "2wIGuate-XiterOwAZ6", "Z59Guate-XiterPouuY", "mCPGuate-XiterHuDvr", "zHwGuate-XiterMqjvz", "02FGuate-Xiterr403c",
      "oS1Guate-XiterNFFZd", "yDjGuate-XiteroZ7Wp", "00QGuate-XiterqhPek", "btkGuate-XitersIcLb", "H1uGuate-XiterW17lI",
      "5f3Guate-XiterVMudK", "cgPGuate-Xiterj1JdZ", "YE4Guate-XiterA8BOh", "QB7Guate-Xitera2QEj", "qGsGuate-Xiter3YjQU",
      "xR8Guate-XiterrvsAs", "YYAGuate-XiterB8NaX", "TZjGuate-XiterQeThl", "KjKGuate-XitergKsbS", "JsUGuate-Xiter5M7fo",
      "BGQGuate-XiterpldWD", "4SOGuate-XiterLLnIo", "4BxGuate-XiterQpkpN", "WyqGuate-XitercO7dQ", "aqcGuate-XiterfY8ls",
      "psLGuate-XitertJiwC", "sTQGuate-XiterwJxrL", "44ZGuate-Xiter4qN8D", "kyJGuate-XiterSEdm1", "dsiGuate-XiterkQEkV",
      "xf5Guate-XitermQQ9t", "modGuate-XiterOTBHc", "UFeGuate-XiterHIX0k", "RSuGuate-XiterAUDNr", "ZMNGuate-XitercssAM",
      "LzlGuate-XiterQIfSg", "ZpJGuate-XiterpSDZs", "IU5Guate-XitergbwWT", "JVIGuate-XiterHTTTJ", "FpzGuate-XiterowZZg",
      "Fa2Guate-Xiter4ZHyz", "JKAGuate-Xiter0xLUx", "qxsGuate-XiterXdgwU", "FlhGuate-XiterMNSe9", "h66Guate-XiterPgPpY",
      "C0WGuate-Xiternueef", "8ACGuate-XiterFvzb7", "dttGuate-XiterNYsnS", "youGuate-XiterA7wSn", "krOGuate-XiterSTlAf"
    ],
    monthly: [
      "PGwGuate-XiterFEn86", "IuqGuate-XiterfsGYF", "L5hGuate-XiterVanuj", "ohlGuate-Xiter7n5YT", "F88Guate-XiterCLEkV",
      "1XFGuate-XiterKgsHd", "SFHGuate-XiterbosfS", "jlJGuate-Xiter8bIhm", "0W4Guate-XiterNiS6e", "8MWGuate-XiterNXAFt",
      "YkTGuate-XiterrWSIw", "guBGuate-Xiter3eBfG", "mieGuate-XiterkxaMM", "J1YGuate-XiterOwC3P", "H3AGuate-XiterGnidJ",
      "nI7Guate-Xiterze7K6", "ir7Guate-XiteraFAxE", "4PBGuate-XiterSC6Wx", "immGuate-XiterGhJKu", "X62Guate-XiterHGJZd",
      "3qGGuate-XiterhRvSa", "X5LGuate-XitersdWHJ", "8wzGuate-XitervLZKZ", "sGbGuate-XiterwlsTu", "hjkGuate-Xiter0jmAr",
      "X8YGuate-XiterfeC11", "57XGuate-XiterDhzub", "eNjGuate-XiterE7iEe", "t8AGuate-Xiteryx9B0", "kz4Guate-XiterxeERj",
      "dS4Guate-Xiterxj6TA", "PBjGuate-XiterAZr2n", "3TcGuate-XiterwL6n8", "fNbGuate-XiterKfw9e", "LpxGuate-Xiterf2QmT"
    ],
    permanent: [
      "ncPGuate-Xiter67reS", "D7eGuate-XiterL4yjw", "D2eGuate-XiterPZKit", "pxqGuate-XiterJpm92", "6hzGuate-Xiter9eJd9",
      "tS1Guate-XitermUFln", "IwYGuate-XiterzcP3R", "OYDGuate-XiterpO3xz", "4J2Guate-XiterCgALK", "dBKGuate-XiterSwNfx",
      "hbWGuate-Xiter2oXmm", "OY3Guate-XiterZRN2L", "VztGuate-XiterhuWVq", "e6YGuate-XiterojGbm", "199Guate-XiterB6T1R",
      "YHCGuate-XiteruGu2k", "OhLGuate-XiteryuX7D", "diiGuate-XiterZdLCx", "RUeGuate-Xitere1NRo", "tRBGuate-XiterZsAGF",
      "Ra0Guate-Xitera76yV", "Z1CGuate-XiterkKfAl", "FaQGuate-XiterbkoKn", "gssGuate-Xiterq16HE", "tkXGuate-XiterADTht"
    ]
  }
};

// Limpieza única del registro local de keys reclamadas (pool anterior eliminado)
(function clearLegacyClaimedKeys() {
  if (localStorage.getItem("guate_keys_pool_cleared_v1")) return;
  localStorage.removeItem(CLAIMED_KEYS_KEY);
  localStorage.setItem("guate_keys_pool_cleared_v1", "true");
})();

function getProductDuration(productName) {
  const nameLower = productName.toLowerCase();
  if (nameLower.includes("semanal") || nameLower.includes("semana")) return "weekly";
  if (nameLower.includes("mensual") || nameLower.includes("mes")) return "monthly";
  if (nameLower.includes("vida") || nameLower.includes("permanente") || nameLower.includes("lifetime") || nameLower.includes("permante")) return "permanent";
  return "daily";
}

function getAvailableKey(keyType, duration) {
  const pool = KEYS_POOL[keyType] ? KEYS_POOL[keyType][duration] : null;
  if (!pool || pool.length === 0) return null;

  const assignedKeys = new Set();
  getClaimedKeys().forEach(k => assignedKeys.add(k));

  const users = JSON.parse(localStorage.getItem(DB_KEY)) || [];
  users.forEach(u => {
    if (u.licenseKey && u.licenseKey !== "VINCULA_TU_CUENTA_PARA_GENERAR") assignedKeys.add(u.licenseKey);
    if (u.panelKey && u.panelKey !== "VINCULA_TU_CUENTA_PARA_GENERAR") assignedKeys.add(u.panelKey);
    if (u.purchases) {
      u.purchases.forEach(p => {
        if (p.keys) p.keys.forEach(k => assignedKeys.add(k.key));
      });
    }
    if (u.keyHistory) u.keyHistory.forEach(k => assignedKeys.add(k));
  });

  for (const key of pool) {
    if (!assignedKeys.has(key)) return key;
  }
  return null;
}

function generateLicenseKey() {
  clickSound();
  if (!isLoggedIn()) {
    alert("Inicia sesión para poder generar claves de licencia.");
    return;
  }

  const user = getActiveUser();

  if (user.licenseKey && user.licenseKey !== "VINCULA_TU_CUENTA_PARA_GENERAR") {
    alert("Ya has generado tu clave de licencia. Solo puedes obtener una.");
    return;
  }

  const key = getAvailableKey("bypass", "daily");
  if (!key) {
    showToast("❌ No hay keys Bypass disponibles. Contacta al admin.", "error");
    return;
  }

  user.licenseKey = key;
  markKeyAsClaimed(key);
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  saveUserInDB(user);

  document.getElementById("generated-key").innerText = key;

  addConsoleLog(`Nueva clave Bypass asignada: ${key}`, 'info');
  addConsoleLog("Actualiza la clave en tu cliente .exe para sincronizar.", 'warn');
  updateKeysHistory();
}

function copyLicenseKey() {
  clickSound();
  const keyText = document.getElementById("generated-key").innerText;
  
  if (keyText === "VINCULA_TU_CUENTA_PARA_GENERAR") {
    alert("Primero genera una licencia.");
    return;
  }

  navigator.clipboard.writeText(keyText).then(() => {
    alert("Clave de licencia copiada al portapapeles: " + keyText);
    if (isLoggedIn()) addConsoleLog("Clave de licencia copiada al portapapeles.", 'info');
  }).catch(err => {
    console.error("Error al copiar clave:", err);
  });
}

function generatePanelKey() {
  clickSound();
  if (!isLoggedIn()) {
    alert("Inicia sesión para poder generar claves de Panel.");
    return;
  }

  const user = getActiveUser();

  if (user.panelKey && user.panelKey !== "VINCULA_TU_CUENTA_PARA_GENERAR") {
    alert("Ya has generado tu clave de Panel. Solo puedes obtener una.");
    document.getElementById("generated-panel-key").innerText = user.panelKey;
    return;
  }

  // Omitida generación de panel key
}


// ==========================================
// 📦 SIMULACIÓN DE DESCARGAS DIGITALES
// ==========================================
let isDownloading = false;

function simulateDownload(fileName) {
  if (isDownloading) {
    alert("Ya hay una descarga simulada en progreso.");
    return;
  }

  isDownloading = true;
  const progressContainer = document.getElementById("download-progress-container");
  const progressBar = document.getElementById("download-progress-bar");
  const percentText = document.getElementById("download-percent");
  const fileNameText = document.getElementById("downloading-file-name");

  if (progressContainer && progressBar && percentText && fileNameText) {
    progressContainer.style.display = "block";
    fileNameText.innerText = `Descargando: ${fileName}...`;
    
    if (isLoggedIn()) {
      addConsoleLog(`Iniciando descarga simulada de: ${fileName}`, 'info');
    }

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 8) + 4;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        
        // Completar descarga
        progressBar.style.width = "100%";
        percentText.innerText = "100%";
        
        setTimeout(() => {
          progressContainer.style.display = "none";
          progressBar.style.width = "0%";
          percentText.innerText = "0%";
          isDownloading = false;
          
          alert(`¡Descarga completada de: ${fileName}!`);

          if (isLoggedIn()) {
            const user = getActiveUser();
            user.downloads = (user.downloads || 0) + 1;
            
            // Guardar cambios
            localStorage.setItem(SESSION_KEY, JSON.stringify(user));
            saveUserInDB(user);
            
            // Refrescar perfil
            updateUserState();
            addConsoleLog(`Archivo descargo con éxito: ${fileName}. Contador de descargas incrementado.`, 'info');
          }
        }, 800);
      } else {
        progressBar.style.width = `${progress}%`;
        percentText.innerText = `${progress}%`;
      }
    }, 100);
  }
}


// ==========================================
// 💰 SISTEMA DE COMPRAS CON SALDO + ENTREGA AUTOMÁTICA DE KEYS
// ==========================================

// Comprar con saldo: descuenta, asigna key, registra transacción
function buyWithBalance(productName, price) {
  clickSound();

  if (!isLoggedIn()) {
    showToast("⚠️ Inicia sesión primero para comprar con saldo.", "warn");
    show('auth');
    return;
  }

  const user = getActiveUser();
  const balance = parseFloat(user.balance || 0);

  if (balance < price) {
    showToast(`❌ Saldo insuficiente. Tienes $${balance.toFixed(2)} y necesitas $${price.toFixed(2)}.`, "error");
    show('recharge');
    return;
  }

  // Confirmar compra
  if (!confirm(`¿Confirmas la compra de "${productName}" por $${price}.00 USD?\n\nSaldo actual: $${balance.toFixed(2)}`)) return;

  // Descontar saldo
  user.balance = parseFloat((balance - price).toFixed(2));
  touchBalance(user);

  // Asignar key automáticamente (Licencia única)
  const duration = getProductDuration(productName);
  let deliveredKeys = [];
  const licenseKey = assignBypassKey(user, duration);
  if (licenseKey) {
    deliveredKeys.push({ type: "Licencia", key: licenseKey });
  }

  if (deliveredKeys.length === 0) {
    showToast("⚠️ Compra registrada pero sin stock de keys. El admin te las enviará.", "warn");
  }

  // Registrar compra en historial
  if (!user.purchases) user.purchases = [];
  user.purchases.unshift({
    date: new Date().toLocaleString(),
    product: productName,
    price: price,
    method: "Saldo",
    keys: deliveredKeys
  });

  // Guardar usuario actualizado
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  saveUserInDB(user);

  // Refrescar UI
  updateUserState();
  updateTransactionHistory();

  // Mostrar modal de confirmación con las keys
  showPurchaseSuccessModal(productName, price, deliveredKeys);
  addConsoleLog(`✅ Compra exitosa: "${productName}" por $${price} USD (saldo restante: $${user.balance})`, 'info');
}

// Asignar key de bypass al usuario
function assignBypassKey(user, duration = "daily") {
  const key = getAvailableKey("bypass", duration);
  if (key) {
    // Guardar la key anterior en el historial del usuario para no perderla
    if (user.licenseKey && user.licenseKey !== "VINCULA_TU_CUENTA_PARA_GENERAR") {
      if (!user.keyHistory) user.keyHistory = [];
      if (!user.keyHistory.includes(user.licenseKey)) {
        user.keyHistory.push(user.licenseKey);
      }
    }
    user.licenseKey = key;
    // Registrar en el registro global de keys reclamadas
    markKeyAsClaimed(key);
  }
  return key;
}

// Asignar key de panel al usuario
function assignPanelKey(user, duration = "daily") {
  const key = getAvailableKey("panel", duration);
  if (key) {
    // Guardar la key anterior en el historial del usuario para no perderla
    if (user.panelKey && user.panelKey !== "VINCULA_TU_CUENTA_PARA_GENERAR") {
      if (!user.keyHistory) user.keyHistory = [];
      if (!user.keyHistory.includes(user.panelKey)) {
        user.keyHistory.push(user.panelKey);
      }
    }
    user.panelKey = key;
    // Registrar en el registro global de keys reclamadas
    markKeyAsClaimed(key);
  }
  return key;
}

// Modal de compra exitosa con keys
function showPurchaseSuccessModal(productName, price, deliveredKeys) {
  // Crear modal dinámico
  const existing = document.getElementById("purchase-success-modal");
  if (existing) existing.remove();

  let keysHTML = "";
  if (deliveredKeys.length > 0) {
    keysHTML = deliveredKeys.map(k => `
      <div style="background: rgba(57,255,20,0.08); border: 1px solid rgba(57,255,20,0.3); border-radius: 10px; padding: 15px; margin: 10px 0; text-align:left;">
        <div style="color:#39ff14; font-size:13px; margin-bottom:6px;">🔑 Tu Key de ${k.type}:</div>
        <div style="font-family: 'Orbitron', monospace; color: var(--secondary); font-size: 13px; word-break: break-all; letter-spacing: 1px;">${k.key}</div>
        <button onclick="copyText('${k.key}')" style="margin-top:8px; background:rgba(0,240,255,0.15); border:1px solid rgba(0,240,255,0.3); color:var(--secondary); padding:5px 14px; border-radius:6px; cursor:pointer; font-size:12px;">📋 Copiar</button>
      </div>
    `).join('');
  } else {
    keysHTML = `<p style="color: var(--text-muted); font-size: 13px;">Tus claves ya están asignadas en tu perfil.</p>`;
  }

  const modal = document.createElement("div");
  modal.id = "purchase-success-modal";
  modal.style.cssText = `
    position: fixed; inset: 0; background: rgba(0,0,0,0.85); z-index: 9999;
    display: flex; align-items: center; justify-content: center; padding: 20px;
  `;
  modal.innerHTML = `
    <div style="
      background: linear-gradient(135deg, #0d0d1a, #11111f);
      border: 1px solid rgba(57,255,20,0.4);
      border-radius: 20px; padding: 35px; max-width: 480px; width: 100%;
      box-shadow: 0 0 40px rgba(57,255,20,0.2); text-align: center;
    ">
      <div style="font-size: 3rem; margin-bottom: 10px;">✅</div>
      <h3 style="color: #39ff14; font-family: 'Orbitron', sans-serif; margin-bottom: 6px;">¡COMPRA EXITOSA!</h3>
      <p style="color: var(--text-muted); margin-bottom: 5px;">${productName}</p>
      <p style="color: var(--secondary); font-family: 'Orbitron'; font-size: 1.3rem; margin-bottom: 20px;">-$${price}.00 USD</p>
      <div style="margin-bottom: 20px;">
        ${keysHTML}
      </div>
      <p style="color: var(--text-muted); font-size: 12px; margin-bottom: 20px;">
        📌 Ve a <strong>Mi Perfil → Generador de Licencias</strong> para ver todas tus claves en cualquier momento.
      </p>
      <button onclick="document.getElementById('purchase-success-modal').remove(); show('profile');"
        style="background: linear-gradient(135deg, #39ff14, #00f0ff); color: #000; border: none;
        padding: 12px 30px; border-radius: 10px; font-family: 'Orbitron'; font-weight: bold;
        cursor: pointer; font-size: 14px; width: 100%;">
        Ver Mi Perfil
      </button>
    </div>
  `;
  document.body.appendChild(modal);
}

function copyText(text) {
  navigator.clipboard.writeText(text).then(() => {
    showToast("✅ Clave copiada al portapapeles!", "success");
  });
}

// Actualizar historial de transacciones en el perfil
function updateTransactionHistory() {
  const container = document.getElementById("transaction-history");
  if (!container) return;
  
  if (!isLoggedIn()) {
    container.innerHTML = `<p style="color: var(--text-muted); font-size: 13px; text-align: center; padding: 20px;">Inicia sesión para ver el historial.</p>`;
    return;
  }

  const user = getActiveUser();
  const purchases = user.purchases || [];

  if (purchases.length === 0) {
    container.innerHTML = `<p style="color: var(--text-muted); font-size: 13px; text-align: center; padding: 20px;">No hay transacciones aún.</p>`;
    return;
  }

  container.innerHTML = purchases.slice(0, 10).map(p => {
    const isCredit = p.type === "credit";
    const color = isCredit ? "#39ff14" : "#ff4444";
    const sign = isCredit ? "+" : "-";
    return `
      <div style="display:flex; justify-content:space-between; align-items:center;
        padding: 10px 12px; border-bottom: 1px solid rgba(255,255,255,0.05);
        font-size: 13px;">
        <div>
          <div style="color: var(--text-primary); font-weight: 600;">${p.product}</div>
          <div style="color: var(--text-muted); font-size: 11px;">${p.date} · ${p.method}</div>
        </div>
        <div style="color: ${color}; font-family: 'Orbitron'; font-weight: bold;">${sign}$${parseFloat(p.price).toFixed(2)}</div>
      </div>
    `;
  }).join('');
}

// Actualizar historial de keys adquiridas en el perfil
function updateKeysHistory() {
  const container = document.getElementById("keys-history");
  if (!container) return;

  if (!isLoggedIn()) {
    container.innerHTML = `<p style="color: var(--text-muted); font-size: 13px; text-align: center; padding: 20px;">Inicia sesión para ver tu historial de keys.</p>`;
    return;
  }

  const user = getActiveUser();
  let keysList = [];

  // 1. Claves del perfil generadas manualmente
  if (user.licenseKey && user.licenseKey !== "VINCULA_TU_CUENTA_PARA_GENERAR" && !user.licenseKey.includes("DEV")) {
    keysList.push({
      type: "Licencia (Perfil)",
      key: user.licenseKey,
      source: "Generada desde Perfil",
      date: user.regDate || "N/A"
    });
  }

  // 2. Claves de compras exitosas
  const purchases = user.purchases || [];
  purchases.forEach(p => {
    if (p.keys && p.keys.length > 0) {
      p.keys.forEach(k => {
        keysList.push({
          type: k.type,
          key: k.key,
          source: p.product,
          date: p.date.split(',')[0] // solo la fecha
        });
      });
    }
  });

  if (keysList.length === 0) {
    container.innerHTML = `<p style="color: var(--text-muted); font-size: 13px; text-align: center; padding: 20px;">No hay keys adquiridas aún.</p>`;
    return;
  }

  container.innerHTML = keysList.map(k => `
    <div style="display:flex; justify-content:space-between; align-items:center;
      padding: 12px; border-bottom: 1px solid rgba(255,255,255,0.05);
      font-size: 13px; gap: 10px;">
      <div style="flex: 1; min-width: 0; text-align: left;">
        <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 3px;">
          <span class="rank-badge" style="background: ${k.type.includes('Panel') ? 'linear-gradient(135deg, #ff00aa, #8e2de2)' : 'linear-gradient(135deg, #00f0ff, #8e2de2)'}; font-size: 10px; padding: 2px 6px; border-radius: 4px;">
            ${k.type}
          </span>
          <span style="color: var(--text-muted); font-size: 11px;">${k.date}</span>
        </div>
        <div style="font-family: 'Orbitron', monospace; color: var(--secondary); font-size: 12px; word-break: break-all; letter-spacing: 0.5px; text-shadow: 0 0 5px rgba(0, 240, 255, 0.2);">
          ${k.key}
        </div>
        <div style="color: var(--text-muted); font-size: 10px; margin-top: 2px;">Origen: ${k.source}</div>
      </div>
      <button onclick="copyText('${k.key}')" 
        style="background: rgba(0, 240, 255, 0.1); border: 1px solid rgba(0, 240, 255, 0.3); 
        color: var(--secondary); padding: 6px 12px; border-radius: 6px; cursor: pointer; 
        font-size: 12px; font-weight: bold; white-space: nowrap; transition: all 0.2s;"
        onmouseover="this.style.background='rgba(0, 240, 255, 0.2)'"
        onmouseout="this.style.background='rgba(0, 240, 255, 0.1)'">
        📋 Copiar
      </button>
    </div>
  `).join('');
}


// ==========================================
// 🅿 SISTEMA DE PAGO CON PAYPAL.ME (TU PAYPAL REAL)
// ==========================================

// Abrir PayPal para comprar un producto directo
function openPayPalProduct(productName, price) {
  clickSound();

  if (!isLoggedIn()) {
    showToast("⚠️ Inicia sesión primero para comprar.", "warn");
    show('auth');
    return;
  }

  // Nota: PayPal.me /amount redirige al pago
  const paypalURL = `${PAYPAL_ME}/${price}USD`;
  
  const existing = document.getElementById("paypal-product-modal");
  if (existing) existing.remove();

  const modal = document.createElement("div");
  modal.id = "paypal-product-modal";
  modal.style.cssText = `
    position: fixed; inset: 0; background: rgba(0,0,0,0.85); z-index: 9999;
    display: flex; align-items: center; justify-content: center; padding: 20px;
  `;
  modal.innerHTML = `
    <div style="
      background: linear-gradient(135deg, #0d0d1a, #11111f);
      border: 1px solid rgba(0,112,240,0.5); border-radius: 20px; padding: 35px;
      max-width: 460px; width: 100%; box-shadow: 0 0 40px rgba(0,112,240,0.2); text-align: center;
    ">
      <div style="font-size: 3rem; margin-bottom: 10px;">🅿</div>
      <h3 style="color: #009cde; font-family: 'Orbitron', sans-serif; margin-bottom: 6px;">PAGAR CON PAYPAL</h3>
      <p style="color: var(--text-muted); margin-bottom: 5px;">${productName}</p>
      <p style="color: #009cde; font-family: 'Orbitron'; font-size: 1.5rem; margin-bottom: 20px; font-weight: bold;">$${price}.00 USD</p>

      <div style="background: rgba(255,170,0,0.1); border: 1px solid rgba(255,170,0,0.3); border-radius: 12px; padding: 15px; margin-bottom: 20px; text-align: left;">
        <p style="color: #ffaa00; font-size: 13px; margin: 0 0 8px 0;"><strong>📋 Instrucciones:</strong></p>
        <ol style="color: var(--text-muted); font-size: 12px; padding-left: 18px; margin: 0; line-height: 1.8;">
          <li>Haz clic en "Pagar con PayPal" abajo</li>
          <li>Completa el pago de <strong style="color:#009cde;">$${price} USD</strong></li>
          <li>Toma captura del comprobante de pago</li>
          <li>Envía la captura por WhatsApp: <strong style="color: #25d366;">+502 3250 9982</strong></li>
          <li>El admin recargará tu saldo y recibirás tu key</li>
        </ol>
      </div>

      <a href="${paypalURL}" target="_blank" onclick="document.getElementById('paypal-product-modal').remove();"
        style="display: block; background: linear-gradient(135deg, #009cde, #003087);
        color: white; text-decoration: none; padding: 15px; border-radius: 12px;
        font-family: 'Orbitron'; font-weight: bold; font-size: 15px;
        box-shadow: 0 0 20px rgba(0,156,222,0.4); margin-bottom: 12px;">
        🅿 Pagar $${price} USD con PayPal
      </a>
      <a href="https://wa.me/50232509982?text=Hola!%20Acabo%20de%20pagar%20$${price}%20por%20${encodeURIComponent(productName)}%20en%20PayPal.%20Adjunto%20comprobante." 
        target="_blank"
        style="display: block; background: rgba(37,211,102,0.15); border: 1px solid rgba(37,211,102,0.4);
        color: #25d366; text-decoration: none; padding: 12px; border-radius: 12px;
        font-size: 13px; margin-bottom: 12px;">
        📱 Enviar comprobante por WhatsApp
      </a>
      <button onclick="document.getElementById('paypal-product-modal').remove();"
        style="background: transparent; border: 1px solid rgba(255,255,255,0.15); color: var(--text-muted);
        padding: 10px 25px; border-radius: 10px; cursor: pointer; font-size: 13px; width: 100%;">
        Cancelar
      </button>
    </div>
  `;
  document.body.appendChild(modal);
}


// ==========================================
// 💳 SISTEMA DE RECARGA CON PAYPAL.ME
// ==========================================

let selectedRechargeAmount = 0;

function selectRechargePackage(el, amount) {
  clickSound();
  selectedRechargeAmount = amount;

  // Resaltar la tarjeta seleccionada
  document.querySelectorAll(".recharge-card").forEach(c => c.classList.remove("selected"));
  el.classList.add("selected");

  // Mostrar texto del monto seleccionado
  const textEl = document.getElementById("paypal-selected-amount-text");
  if (textEl) textEl.innerText = `Paquete seleccionado: $${amount} USD. Haz clic abajo para pagar.`;

  // Mostrar botón de pago PayPal real
  const container = document.getElementById("paypal-recharge-buttons");
  if (!container) return;

  let bonusAmount = 0;
  if (amount === 15) bonusAmount = 1.5;
  else if (amount === 30) bonusAmount = 3.5;
  else if (amount === 50) bonusAmount = 7;
  else if (amount === 90) bonusAmount = 15;
  const totalCredit = amount + bonusAmount;

  container.innerHTML = `
    <div style="text-align: center;">
      <a href="${PAYPAL_ME}/${amount}USD" target="_blank" id="paypal-recharge-link"
        style="display: block; background: linear-gradient(135deg, #009cde, #003087);
        color: white; text-decoration: none; padding: 16px; border-radius: 14px;
        font-family: 'Orbitron'; font-weight: bold; font-size: 15px;
        box-shadow: 0 0 25px rgba(0,156,222,0.4); margin-bottom: 12px;
        transition: transform 0.2s, box-shadow 0.2s;"
        onmouseover="this.style.transform='scale(1.03)'; this.style.boxShadow='0 0 35px rgba(0,156,222,0.6)';"
        onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='0 0 25px rgba(0,156,222,0.4)';">
        🅿 Pagar $${amount} USD con PayPal
      </a>
      <p style="color: var(--text-muted); font-size: 12px; margin-bottom: 12px;">
        Después de pagar → envía captura por WhatsApp y el admin acredita tu saldo de
        <strong style="color: #39ff14;">$${totalCredit} USD</strong> ${bonusAmount > 0 ? `(+$${bonusAmount} bonus)` : ''} 
      </p>
      <a href="https://wa.me/50232509982?text=Hola!%20Pague%20$${amount}%20USD%20para%20recargar%20mi%20saldo.%20Adjunto%20comprobante%20de%20PayPal." 
        target="_blank"
        style="display: block; background: rgba(37,211,102,0.12); border: 1px solid rgba(37,211,102,0.35);
        color: #25d366; text-decoration: none; padding: 12px; border-radius: 12px;
        font-size: 13px; margin-bottom: 10px;">
        📱 Enviar comprobante de pago por WhatsApp
      </a>
    </div>
  `;
}


// ==========================================
// 🔧 PANEL DE ADMINISTRADOR (Solo usuario admin)
// ==========================================

async function showAdminPanel() {
  if (!isLoggedIn()) return;
  const user = getActiveUser();
  if (user.username.toLowerCase() !== "xdavid" && user.username.toLowerCase() !== "luisdavid") {
    showToast("❌ Solo el administrador puede acceder a este panel.", "error");
    return;
  }

  const existing = document.getElementById("admin-modal");
  if (existing) existing.remove();

  // 🔥 Cargar usuarios desde Firebase para ver TODOS los registrados
  let users = JSON.parse(localStorage.getItem(DB_KEY)) || [];
  if (firebaseDB) {
    const fbUsers = await firebaseLoadAllUsers();
    if (fbUsers && fbUsers.length > 0) {
      const mergedMap = {};
      users.forEach(u => { mergedMap[u.username.toLowerCase()] = { ...u }; });
      fbUsers.forEach(fbUser => {
        const key = fbUser.username.toLowerCase();
        mergedMap[key] = mergedMap[key]
          ? mergeUserRecords(mergedMap[key], fbUser)
          : fbUser;
      });
      users = Object.values(mergedMap);
      localStorage.setItem(DB_KEY, JSON.stringify(users));
    }
  }
  const userListHTML = users.filter(u => u.username.toLowerCase() !== "xdavid" && u.username.toLowerCase() !== "luisdavid").map(u => `
    <div data-admin-user-row="${u.username}" style="display:flex; justify-content:space-between; align-items:center; padding:10px;
      border-bottom: 1px solid rgba(255,255,255,0.07); font-size:13px; gap: 10px; flex-wrap: wrap;">
      <div>
        <strong style="color: var(--secondary);">${u.username}</strong>
        <span style="color: var(--text-muted); font-size:11px;"> · Saldo: <span style="color:#39ff14;">$${parseFloat(u.balance||0).toFixed(2)}</span></span>
      </div>
      <div style="display:flex; gap:6px; align-items:center;">
        <input type="number" id="add-balance-${u.username}" placeholder="$USD" min="0" step="0.01"
          style="width:80px; background: rgba(0,240,255,0.08); border: 1px solid rgba(0,240,255,0.3);
          color: var(--secondary); padding: 5px 8px; border-radius:6px; font-size:12px;">
        <button onclick="adminAddBalance('${u.username}')"
          style="background: rgba(57,255,20,0.15); border: 1px solid rgba(57,255,20,0.35);
          color: #39ff14; padding: 5px 10px; border-radius:6px; cursor:pointer; font-size:12px; white-space:nowrap;">
          ➕ Recargar
        </button>
      </div>
    </div>
  `).join('');

  const recommendations = getRecommendations();
  const recomListHTML = recommendations.map(r => `
    <div style="display:flex; justify-content:space-between; align-items:center; padding:10px;
      border-bottom: 1px solid rgba(255,255,255,0.07); font-size:12px; gap: 10px; flex-wrap: wrap;">
      <div style="flex: 1; min-width: 200px;">
        <strong style="color: var(--secondary);">${r.name}</strong> 
        <span style="color:#ffaa00;">${"★".repeat(r.rating)}</span>
        <p style="margin:4px 0 0 0; color:#e2e8f0; font-size:11.5px; line-height:1.4;">${r.message}</p>
      </div>
      <div style="display:flex; gap:6px;">
        <button onclick="adminDeleteRecom(${r.id})"
          style="background: rgba(255,51,51,0.15); border: 1px solid rgba(255,51,51,0.35);
          color: #ff3333; padding: 5px 8px; border-radius:6px; cursor:pointer; font-size:11px; white-space:nowrap;">
          🗑 Eliminar
        </button>
      </div>
    </div>
  `).join('');

  const modal = document.createElement("div");
  modal.id = "admin-modal";
  modal.style.cssText = `
    position: fixed; inset: 0; background: rgba(0,0,0,0.9); z-index: 9999;
    display: flex; align-items: center; justify-content: center; padding: 20px;
  `;
  modal.innerHTML = `
    <div style="
      background: linear-gradient(135deg, #0d0d1a, #11111f);
      border: 1px solid rgba(255,0,170,0.4); border-radius: 20px; padding: 30px;
      max-width: 550px; width: 100%; max-height: 80vh; overflow-y: auto;
      box-shadow: 0 0 40px rgba(255,0,170,0.2);
    ">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
        <h3 style="color: var(--primary); font-family:'Orbitron'; margin:0;">🔧 PANEL ADMIN</h3>
        <button onclick="document.getElementById('admin-modal').remove();"
          style="background:transparent; border:1px solid rgba(255,255,255,0.2); color:white;
          padding:5px 12px; border-radius:6px; cursor:pointer;">✕</button>
      </div>
      
      <!-- Pestañas de Administración -->
      <div class="admin-tabs" style="display:flex; gap:5px; flex-wrap:wrap; margin-bottom:15px;">
        <button class="admin-tab-btn active" onclick="switchAdminTab('users')" style="flex:1; min-width:100px;">👥 Usuarios</button>
        <button class="admin-tab-btn" onclick="switchAdminTab('background')" style="flex:1; min-width:100px;">🖼️ Fondo</button>
        <button class="admin-tab-btn" onclick="switchAdminTab('products')" style="flex:1; min-width:100px;">🛍️ Productos</button>
        <button class="admin-tab-btn" onclick="switchAdminTab('recoms')" style="flex:1; min-width:100px;">💬 Moderación</button>
      </div>

      <!-- SECCIÓN USUARIOS -->
      <div id="admin-sec-users" class="admin-section active">
        <p style="color: var(--text-muted); font-size:12px; margin-bottom:15px;">
          Recarga el saldo de usuarios después de verificar su pago de PayPal.
        </p>
        <div style="position: relative; margin-bottom: 15px;">
          <span style="position: absolute; left: 12px; top: 50%; transform: translateY(-50%); font-size: 16px; color: var(--secondary); pointer-events: none;">🔍</span>
          <input type="text" id="admin-user-search" class="input-glass" placeholder="Buscar usuario..." oninput="adminFilterUsers()" style="width: 100%; padding-left: 38px; box-sizing: border-box; font-size: 13px;">
        </div>
        <div id="admin-users-list-container">
          ${userListHTML || `<p style="color:var(--text-muted); text-align:center;">No hay otros usuarios registrados.</p>`}
        </div>
      </div>

      <!-- SECCIÓN FONDO -->
      <div id="admin-sec-background" class="admin-section">
        <p style="color: var(--text-muted); font-size:12px; margin-bottom:15px;">
          Ingresa un enlace (URL) de imagen para cambiar el fondo de pantalla del sitio web instantáneamente.
        </p>
        <div class="admin-form-group">
          <label>Enlace de la Imagen (URL)</label>
          <input type="url" id="admin-bg-url-input" class="input-glass" placeholder="https://..." value="${localStorage.getItem(BG_URL_KEY) || ''}">
        </div>
        <button onclick="adminSaveBackground()" class="btn" style="width: 100%; margin-top: 10px;">💾 Guardar Fondo</button>
      </div>

      <!-- SECCIÓN PRODUCTOS -->
      <div id="admin-sec-products" class="admin-section">
        <p style="color: var(--text-muted); font-size:12px; margin-bottom:15px;">
          Modifica los detalles y precios de los 8 productos del catálogo dinámico "Comprar".
        </p>
        
        <div class="admin-form-group">
          <label>Seleccionar Producto a Editar</label>
          <select id="admin-product-select" class="admin-select" onchange="adminLoadProductToEdit()">
            <!-- Rellenado con JS -->
          </select>
        </div>

        <div id="admin-product-editor-fields" style="border: 1px solid rgba(255,255,255,0.05); padding: 15px; border-radius: 12px; background: rgba(0,0,0,0.25);">
          <div class="admin-form-group">
            <label>Título del Producto / Plan</label>
            <input type="text" id="admin-prod-name" class="input-glass">
          </div>
          <div class="admin-form-group">
            <label>Descripción Corta</label>
            <textarea id="admin-prod-desc" class="admin-textarea"></textarea>
          </div>
          <div class="admin-form-group">
            <label>Precio (USD)</label>
            <input type="number" id="admin-prod-price" class="input-glass" min="0" step="0.01">
          </div>
          <div class="admin-form-group">
            <label>URL de la Imagen</label>
            <input type="url" id="admin-prod-image" class="input-glass">
          </div>
          <div class="admin-form-group">
            <label>Tipo de Entrega Key</label>
            <select id="admin-prod-keytype" class="admin-select">
              <option value="bypass">🔑 Clave Bypass</option>
              <option value="panel">🛡️ Clave Panel</option>
            </select>
          </div>
          <button onclick="adminSaveProduct()" class="btn" style="width: 100%; margin-top: 10px; background: linear-gradient(135deg, var(--secondary), var(--accent));">💾 Guardar Cambios del Producto</button>
        </div>
      </div>

      <!-- SECCIÓN RECOMENDACIONES -->
      <div id="admin-sec-recoms" class="admin-section">
        <p style="color: var(--text-muted); font-size:12px; margin-bottom:15px;">
          Modera las opiniones y recomendaciones de los usuarios. Elimina las no deseadas o copia el bloque JSON completo para pegarlo en tu código fuente y dejarlas fijas.
        </p>
        <div style="max-height: 250px; overflow-y: auto; border: 1px solid rgba(255,255,255,0.06); border-radius:12px; padding:10px; background: rgba(0,0,0,0.25); margin-bottom:15px;">
          ${recomListHTML || `<p style="color:var(--text-muted); text-align:center; font-size:12px; padding: 20px 0;">No hay recomendaciones registradas.</p>`}
        </div>
        <button onclick="adminExportRecoms()" class="btn" style="width: 100%; margin-top: 5px; background: linear-gradient(135deg, var(--primary), var(--accent)); box-shadow: 0 5px 15px rgba(255,0,170,0.15);">📋 Copiar Código de Publicación (JSON)</button>
      </div>

    </div>
  `;
  document.body.appendChild(modal);

  // Inicializar cargando la lista de productos
  setTimeout(adminLoadProductsList, 50);
}

// Funciones globales expuestas al objeto window para el panel de administración
window.switchAdminTab = function(tabName) {
  clickSound();
  document.querySelectorAll(".admin-tab-btn").forEach(btn => btn.classList.remove("active"));
  document.querySelectorAll(".admin-section").forEach(sec => sec.classList.remove("active"));

  const clickedBtn = Array.from(document.querySelectorAll(".admin-tab-btn")).find(btn => 
    btn.innerText.toLowerCase().includes(
      tabName === 'users' ? 'usuarios' : 
      tabName === 'background' ? 'fondo' : 
      tabName === 'recoms' ? 'moderación' : 'productos'
    )
  );
  if (clickedBtn) clickedBtn.classList.add("active");

  const targetSec = document.getElementById(`admin-sec-${tabName}`);
  if (targetSec) targetSec.classList.add("active");
};

// 🔍 Función de búsqueda/filtro de usuarios en el panel admin
window.adminFilterUsers = function() {
  const searchInput = document.getElementById("admin-user-search");
  if (!searchInput) return;
  const query = searchInput.value.trim().toLowerCase();
  const container = document.getElementById("admin-users-list-container");
  if (!container) return;

  const userRows = container.querySelectorAll("[data-admin-user-row]");
  let visibleCount = 0;

  userRows.forEach(row => {
    const username = row.getAttribute("data-admin-user-row").toLowerCase();
    if (query === "" || username.includes(query)) {
      row.style.display = "flex";
      visibleCount++;
    } else {
      row.style.display = "none";
    }
  });

  // Mostrar mensaje si no se encontraron resultados
  let noResultsMsg = container.querySelector("#admin-no-results-msg");
  if (visibleCount === 0 && query !== "") {
    if (!noResultsMsg) {
      noResultsMsg = document.createElement("p");
      noResultsMsg.id = "admin-no-results-msg";
      noResultsMsg.style.cssText = "color: #ff6b6b; text-align: center; padding: 20px 0; font-size: 13px; animation: fadeIn 0.3s ease;";
      container.appendChild(noResultsMsg);
    }
    noResultsMsg.innerHTML = `🔍 No se encontró ningún usuario con "<strong style="color: var(--secondary);">${query}</strong>"`;
    noResultsMsg.style.display = "block";
  } else if (noResultsMsg) {
    noResultsMsg.style.display = "none";
  }
};

window.adminSaveBackground = function() {
  clickSound();
  const bgInput = document.getElementById("admin-bg-url-input");
  if (!bgInput) return;
  const url = bgInput.value.trim();

  if (url === "") {
    localStorage.removeItem(BG_URL_KEY);
    document.documentElement.style.removeProperty('--bg-image');
    showToast("ℹ️ Fondo restablecido al original.", "info");
  } else {
    localStorage.setItem(BG_URL_KEY, url);
    document.documentElement.style.setProperty('--bg-image', `url('${url}')`);
    showToast("✅ Fondo de pantalla actualizado.", "success");
    addConsoleLog(`El administrador cambió el fondo de pantalla: ${url}`, 'info');
  }
};

window.adminLoadProductsList = function() {
  const select = document.getElementById("admin-product-select");
  if (!select) return;

  const products = JSON.parse(localStorage.getItem(PRODUCTS_KEY)) || DEFAULT_PRODUCTS;
  select.innerHTML = products.map(p => `
    <option value="${p.id}">${p.id}. ${p.name} ($${parseFloat(p.price).toFixed(2)})</option>
  `).join('');
  
  adminLoadProductToEdit();
};

window.adminLoadProductToEdit = function() {
  const select = document.getElementById("admin-product-select");
  if (!select) return;
  const productId = parseInt(select.value);

  const products = JSON.parse(localStorage.getItem(PRODUCTS_KEY)) || DEFAULT_PRODUCTS;
  const product = products.find(p => p.id === productId);
  if (!product) return;

  document.getElementById("admin-prod-name").value = product.name;
  document.getElementById("admin-prod-desc").value = product.description;
  document.getElementById("admin-prod-price").value = product.price;
  document.getElementById("admin-prod-image").value = product.image;
  document.getElementById("admin-prod-keytype").value = product.keyType || "bypass";
};

window.adminSaveProduct = function() {
  clickSound();
  const select = document.getElementById("admin-product-select");
  if (!select) return;
  const productId = parseInt(select.value);

  const name = document.getElementById("admin-prod-name").value.trim();
  const desc = document.getElementById("admin-prod-desc").value.trim();
  const price = parseFloat(document.getElementById("admin-prod-price").value);
  const image = document.getElementById("admin-prod-image").value.trim();
  const keyType = document.getElementById("admin-prod-keytype").value;

  if (!name || !desc || isNaN(price) || price < 0 || !image) {
    showToast("⚠️ Rellena todos los campos con valores válidos.", "warn");
    return;
  }

  const products = JSON.parse(localStorage.getItem(PRODUCTS_KEY)) || DEFAULT_PRODUCTS;
  const idx = products.findIndex(p => p.id === productId);
  if (idx === -1) return;

  products[idx].name = name;
  products[idx].description = desc;
  products[idx].price = price;
  products[idx].image = image;
  products[idx].keyType = keyType;

  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  
  // 🔥 Sincronizar productos actualizados a Firebase (precios globales para todos)
  firebaseSaveProducts(products);
  
  showToast(`✅ Producto "${name}" actualizado con éxito. Precio global sincronizado.`, "success");
  addConsoleLog(`El administrador actualizó el producto ${productId}: "${name}" a $${price} USD (sincronizado globalmente)`, 'info');

  adminLoadProductsList();
  
  // Si estamos en la pestaña buy, recargarla
  const buySec = document.getElementById("buy");
  if (buySec && buySec.classList.contains("active")) {
    renderBuySection();
  }
};

function adminAddBalance(username) {
  const input = document.getElementById(`add-balance-${username}`);
  if (!input) return;
  const amount = parseFloat(input.value);
  if (isNaN(amount) || amount <= 0) {
    showToast("⚠️ Ingresa un monto válido.", "warn");
    return;
  }

  const activeUser = getActiveUser();
  if (!activeUser || !activeUser.isAdmin) {
    showToast("❌ Solo los admins pueden recargar saldo.", "error");
    return;
  }

  // Verificar que el admin tenga suficiente saldo
  if ((activeUser.balance || 0) < amount) {
    showToast(`❌ No tienes suficiente saldo. Tu saldo: $${(activeUser.balance || 0).toFixed(2)}`, "error");
    return;
  }

  const users = JSON.parse(localStorage.getItem(DB_KEY)) || [];
  const idx = users.findIndex(u => u.username.toLowerCase() === username.toLowerCase());
  if (idx === -1) { showToast("Usuario no encontrado.", "error"); return; }

  // Encontrar al admin en la base de datos
  const adminIdx = users.findIndex(u => u.username.toLowerCase() === activeUser.username.toLowerCase());
  if (adminIdx === -1) { showToast("Error: admin no encontrado en DB.", "error"); return; }

  // 💰 Descontar del admin
  users[adminIdx].balance = parseFloat(((users[adminIdx].balance || 0) - amount).toFixed(2));
  touchBalance(users[adminIdx]);

  // Log de la transacción del admin (débito)
  if (!users[adminIdx].purchases) users[adminIdx].purchases = [];
  users[adminIdx].purchases.unshift({
    date: new Date().toLocaleString(),
    product: `Envío de Saldo a ${username}`,
    price: amount,
    method: "Transferencia Admin",
    type: "debit"
  });

  // 💰 Añadir al usuario
  users[idx].balance = parseFloat(((users[idx].balance || 0) + amount).toFixed(2));
  touchBalance(users[idx]);

  // Log de la transacción del usuario (crédito)
  if (!users[idx].purchases) users[idx].purchases = [];
  users[idx].purchases.unshift({
    date: new Date().toLocaleString(),
    product: `Recarga Recibida de ${activeUser.username}`,
    price: amount,
    method: "Transferencia Admin",
    type: "credit"
  });

  localStorage.setItem(DB_KEY, JSON.stringify(users));

  // 🔥 Sincronizar ambos a Firebase (esperar para no perder el saldo al recargar)
  Promise.all([
    firebaseSaveUser(users[idx]),
    firebaseSaveUser(users[adminIdx])
  ]).catch(() => showToast("⚠️ Error guardando en Firebase. Revisa tu conexión.", "error"));

  // Actualizar sesión del admin
  activeUser.balance = users[adminIdx].balance;
  activeUser.purchases = users[adminIdx].purchases;
  localStorage.setItem(SESSION_KEY, JSON.stringify(activeUser));
  updateBalanceDisplay(activeUser);
  updateTransactionHistory();

  // Si el usuario receptor está logueado en esta sesión, actualizar también
  if (activeUser.username.toLowerCase() === username.toLowerCase()) {
    activeUser.balance = users[idx].balance;
    activeUser.purchases = users[idx].purchases;
    localStorage.setItem(SESSION_KEY, JSON.stringify(activeUser));
    updateBalanceDisplay(activeUser);
    updateTransactionHistory();
  }

  showToast(`✅ Se enviaron $${amount} USD a ${username}. Tu saldo restante: $${users[adminIdx].balance.toFixed(2)}`, "success");
  input.value = "";
  
  // Refrescar modal
  document.getElementById("admin-modal").remove();
  setTimeout(showAdminPanel, 100);
}

// Toast notification helper
function showToast(msg, type = "info") {
  const container = document.getElementById("toast-container");
  if (!container) return;
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerText = msg;
  container.appendChild(toast);
  setTimeout(() => toast.classList.add("show"), 10);
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}


// ==========================================
// 🛡 PROTECCIONES DE SEGURIDAD (CON EXCEPCIÓN LOCAL)
// ==========================================
// Desactiva las protecciones al estar en localhost para facilitar el desarrollo
const isLocalhost = window.location.hostname === 'localhost' || 
                    window.location.hostname === '127.0.0.1' || 
                    window.location.href.includes("antigravity");

if (!isLocalhost) {
  // Desactivar clic derecho
  document.addEventListener("contextmenu", e => {
    e.preventDefault();
  });

  // Desactivar atajos de desarrollo
  document.onkeydown = function(e) {
    // F12
    if (e.keyCode == 123) {
      return false;
    }
    // Ctrl + Shift + I
    if (e.ctrlKey && e.shiftKey && e.keyCode == 73) {
      return false;
    }
    // Ctrl + Shift + J
    if (e.ctrlKey && e.shiftKey && e.keyCode == 74) {
      return false;
    }
    // Ctrl + U (Código fuente)
    if (e.ctrlKey && e.keyCode == 85) {
      return false;
    }
    // Ctrl + S (Guardar página)
    if (e.ctrlKey && e.keyCode == 83) {
      return false;
    }
  };

  // Detección de DevTools por tamaño de ventana
  setInterval(() => {
    const widthThreshold = window.outerWidth - window.innerWidth > 160;
    const heightThreshold = window.outerHeight - window.innerHeight > 160;

    if (widthThreshold || heightThreshold) {
      document.body.innerHTML = `
        <div style="
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #06060c;
          color: #ff00aa;
          font-size: 35px;
          font-family: 'Orbitron', sans-serif;
          text-shadow: 0 0 15px rgba(255, 0, 170, 0.6);
          letter-spacing: 2px;
          text-align: center;
          padding: 20px;
        ">
          ACCESO DENEGADO / PROTOCOLO ANTI-DEPURACIÓN
        </div>
      `;
    }
  }, 1200);
}


// ==========================================
// 👁️ SISTEMA DE RASTREO DE VISITANTES EN TIEMPO REAL
// ==========================================

// ID único por navegador (persiste aunque cierres la pestaña)
function getVisitorId() {
  let id = localStorage.getItem("guate_visitor_id");
  if (!id) {
    id = "v_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 12);
    localStorage.setItem("guate_visitor_id", id);
  }
  return id.replace(/[.#$\/\[\]]/g, "_");
}

function hasThisBrowserCountedView(visitorId) {
  return localStorage.getItem("guate_view_registered_" + visitorId) === "true";
}

function markThisBrowserCountedView(visitorId) {
  localStorage.setItem("guate_view_registered_" + visitorId, "true");
}

// Cuenta 1 vista solo la primera vez que este navegador entra (no en cada recarga)
async function registerUniqueView(db) {
  const visitorId = getVisitorId();
  if (hasThisBrowserCountedView(visitorId)) return;

  if (db) {
    const viewedRef = db.ref("stats/viewed_visitors/" + visitorId);
    const snap = await viewedRef.once("value");
    if (snap.val()) {
      markThisBrowserCountedView(visitorId);
      return;
    }
    const tx = await db.ref("stats/total_views").transaction((current) => (current || 0) + 1);
    if (!tx.committed) return;
    await viewedRef.set({ at: firebase.database.ServerValue.TIMESTAMP });
    markThisBrowserCountedView(visitorId);
    return;
  }

  // Modo sin Firebase: contador local solo para este navegador
  let total = parseInt(localStorage.getItem("guate_simulated_views") || "0", 10);
  if (total < 1) total = 37;
  else total += 1;
  localStorage.setItem("guate_simulated_views", String(total));
  markThisBrowserCountedView(visitorId);
}

function initOnlinePresence(db, activeEl) {
  const onlineUsersRef = db.ref("stats/online_users");
  const myUserRef = onlineUsersRef.push();

  db.ref(".info/connected").on("value", (snap) => {
    if (snap.val() === true) {
      myUserRef.set({ timestamp: firebase.database.ServerValue.TIMESTAMP });
      myUserRef.onDisconnect().remove();
    }
  });

  onlineUsersRef.on("value", (snapshot) => {
    const activeCount = snapshot.numChildren() || 0;
    if (activeEl) activeEl.innerText = activeCount;
  });
}

function initVisitorCounter() {
  const viewsEl = document.getElementById("total-views-count");
  const activeEl = document.getElementById("active-users-count");
  const statusEl = document.getElementById("visitor-db-status");

  if (firebaseDB) {
    try {
      const db = firebaseDB;

      if (statusEl) {
        statusEl.innerText = "Real";
        statusEl.classList.add("real");
      }
      if (isLoggedIn()) {
        addConsoleLog("Módulo de visitas: CONECTADO A FIREBASE (Modo Real)", "info");
      }

      // Mostrar total global en tiempo real (todas las visitas únicas)
      db.ref("stats/total_views").on("value", (snapshot) => {
        const count = snapshot.val();
        if (viewsEl) viewsEl.innerText = count != null ? count : 0;
      });

      // 1 vista por navegador (no suma al recargar F5 ni abrir otra pestaña del mismo PC)
      registerUniqueView(db).catch((err) => {
        console.error("Error registrando vista única:", err);
      });

      initOnlinePresence(db, activeEl);
    } catch (error) {
      console.error("Error al inicializar contador. Modo simulado:", error);
      startSimulation(viewsEl, activeEl, statusEl);
    }
  } else {
    startSimulation(viewsEl, activeEl, statusEl);
  }
}

function startSimulation(viewsEl, activeEl, statusEl) {
  if (statusEl) {
    statusEl.innerText = "Simulado";
    statusEl.classList.remove("real");
  }

  const visitorId = getVisitorId();
  let simulatedViews = parseInt(localStorage.getItem("guate_simulated_views") || "37", 10);

  if (!hasThisBrowserCountedView(visitorId)) {
    if (localStorage.getItem("guate_simulated_views")) {
      simulatedViews += 1;
    }
    localStorage.setItem("guate_simulated_views", String(simulatedViews));
    markThisBrowserCountedView(visitorId);
  }

  if (viewsEl) viewsEl.innerText = simulatedViews;

  if (isLoggedIn()) {
    addConsoleLog("Módulo de visitas: INICIADO (Modo Simulado)", "info");
  }

  let currentActive = Math.floor(Math.random() * 3) + 2;
  if (activeEl) activeEl.innerText = currentActive;

  setInterval(() => {
    const change = Math.floor(Math.random() * 3) - 1;
    currentActive += change;
    if (currentActive < 1) currentActive = 1;
    if (currentActive > 6) currentActive = 6;
    if (activeEl) activeEl.innerText = currentActive;
  }, 12000);
}

// ==========================================
// 💬 SITEMA DE RECOMENDACIONES Y SUGERENCIAS
// ==========================================
const DB_RECOM_KEY = "guate_recommendations";

const DEFAULT_RECOMMENDATIONS = [
  {
    id: 1,
    name: "xDavid",
    message: "¡Bienvenidos a la plataforma oficial de Guate Xiter Pro! Este sistema ha sido actualizado con el nuevo bypass indetectable y un centro de descargas integrado de alta velocidad. Deja tu recomendación o sugerencia aquí.",
    rating: 5,
    date: "23/5/2026, 21:05:00",
    avatar: "https://file.vahalla.cc/66b93f29.png",
    isAdmin: true
  },
  {
    id: 2,
    name: "SAMU (Vendedor)",
    message: "Excelente actualización. Mis clientes están encantados con el soporte del Panel SaaS. Las inyecciones son súper rápidas y sin lag. 10/10 recomendado.",
    rating: 5,
    date: "23/5/2026, 18:30:00",
    avatar: "https://file.vahalla.cc/be77f985.png",
    isAdmin: false
  },
  {
    id: 3,
    name: "Lucrecia_GT",
    message: "El bypass para Free Fire es el mejor de toda Guatemala, llevo 2 semanas seguidas jugando torneos y todo va perfecto, muy estable.",
    rating: 5,
    date: "23/5/2026, 14:15:00",
    avatar: "https://file.vahalla.cc/66b93f29.png",
    isAdmin: false
  },
  {
    id: 4,
    name: "Zero_Player",
    message: "Me gustaría que agregaran una opción de modo oscuro extremo en el menú de perfil, pero por lo demás el panel v3.2 está brutal.",
    rating: 4,
    date: "22/5/2026, 10:45:00",
    avatar: "https://file.vahalla.cc/88e302f9.png",
    isAdmin: false
  }
];

function initRecommendationsLocal() {
  const data = localStorage.getItem(DB_RECOM_KEY);
  if (!data) {
    localStorage.setItem(DB_RECOM_KEY, JSON.stringify(DEFAULT_RECOMMENDATIONS));
  }
}

function initRecommendationsSync() {
  initRecommendationsLocal();
  if (!firebaseDB) return;
  firebaseSeedRecommendations()
    .then(() => {
      attachRecommendationsRealtimeListener();
      renderRecommendations();
      console.log("%c🔥 Recomendaciones conectadas a Firebase (tiempo real)", "color:#39ff14; font-weight:bold;");
    })
    .catch(err => console.error("Error sincronizando recomendaciones:", err));
}

initRecommendationsSync();

function setRecomRating(rating) {
  clickSound();
  const hiddenInput = document.getElementById("recom-rating");
  if (hiddenInput) {
    hiddenInput.value = rating;
  }
  
  const starsContainer = document.getElementById("stars-container");
  if (starsContainer) {
    const stars = starsContainer.querySelectorAll(".star-btn");
    stars.forEach((star, index) => {
      if (index < rating) {
        star.style.color = "#ffaa00";
        star.style.textShadow = "0 0 8px rgba(255, 170, 0, 0.6)";
        star.style.transform = "scale(1.15)";
      } else {
        star.style.color = "rgba(255, 255, 255, 0.2)";
        star.style.textShadow = "none";
        star.style.transform = "scale(1)";
      }
    });
  }
}

async function handleSendRecommendation(e) {
  e.preventDefault();
  clickSound();

  const nameInput = document.getElementById("recom-name");
  const messageInput = document.getElementById("recom-message");
  const ratingInput = document.getElementById("recom-rating");
  const submitBtn = e.target.querySelector("button[type='submit']");

  if (!nameInput || !messageInput || !ratingInput) return;

  const name = nameInput.value.trim();
  const message = messageInput.value.trim();
  const rating = parseInt(ratingInput.value) || 5;

  if (!name || !message) {
    alert("Por favor, completa todos los campos.");
    return;
  }

  const allUsers = JSON.parse(localStorage.getItem(DB_KEY)) || [];
  const activeUser = getActiveUser();
  const isRegisteredName = allUsers.some(u => u.username.toLowerCase() === name.toLowerCase());

  if (isRegisteredName && (!activeUser || activeUser.username.toLowerCase() !== name.toLowerCase())) {
    let warningEl = document.getElementById("recom-username-warning");
    if (!warningEl) {
      warningEl = document.createElement("div");
      warningEl.id = "recom-username-warning";
      nameInput.parentNode.appendChild(warningEl);
    }
    warningEl.style.cssText = `
      background: rgba(255, 68, 68, 0.12); border: 1px solid rgba(255, 68, 68, 0.35);
      border-radius: 8px; padding: 10px 14px; margin-top: 8px; font-size: 12px;
      color: #ff6b6b; animation: fadeIn 0.3s ease; display: flex; align-items: center; gap: 8px;
    `;
    warningEl.innerHTML = `
      <span style="font-size: 18px;">⚠️</span>
      <div>
        <strong style="color: #ff4444;">¡Usuario ya registrado!</strong><br>
        El alias "<strong style="color: var(--secondary);">${name}</strong>" ya pertenece a un usuario registrado.
        Cambia tu alias para enviar tu recomendación.
      </div>
    `;
    nameInput.style.borderColor = "rgba(255, 68, 68, 0.6)";
    nameInput.style.boxShadow = "0 0 10px rgba(255, 68, 68, 0.2)";
    nameInput.focus();
    showToast("⚠️ Ese alias ya está registrado. Usa otro nombre.", "warn");
    return;
  }

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerText = "☁️ Publicando...";
  }

  let avatar = "https://file.vahalla.cc/66b93f29.png";
  let isAdmin = false;

  if (activeUser) {
    avatar = activeUser.logoUrl || avatar;
    if (activeUser.username.toLowerCase() === "xdavid" || activeUser.username.toLowerCase() === "luisdavid") {
      isAdmin = true;
    }
  } else {
    const randomAvatars = [
      "https://file.vahalla.cc/be77f985.png",
      "https://file.vahalla.cc/8f0089d0.png",
      "https://file.vahalla.cc/d3b17e2a.png",
      "https://file.vahalla.cc/66b93f29.png"
    ];
    avatar = randomAvatars[Math.floor(Math.random() * randomAvatars.length)];
  }

  const newRecom = {
    id: Date.now(),
    name: name,
    message: message,
    rating: rating,
    date: new Date().toLocaleString(),
    avatar: avatar,
    isAdmin: isAdmin
  };

  try {
    if (firebaseDB) {
      await firebaseSaveRecommendation(newRecom);
    } else {
      const recommendations = getRecommendations();
      recommendations.unshift(newRecom);
      setRecommendationsCache(recommendations);
      renderRecommendations();
    }

    messageInput.value = "";
    setRecomRating(5);

    const warningEl = document.getElementById("recom-username-warning");
    if (warningEl) warningEl.remove();
    nameInput.style.borderColor = "";
    nameInput.style.boxShadow = "";

    showToast("✅ ¡Publicado! Todos pueden ver tu mensaje.", "success");

    if (isLoggedIn()) {
      addConsoleLog(`Recomendación publicada: ${name} (${rating}★)`, "info");
    }
  } catch (err) {
    console.error("Error publicando recomendación:", err);
    showToast("❌ No se pudo publicar. Revisa tu conexión o las reglas de Firebase.", "error");
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerText = "🚀 Enviar Recomendación";
    }
  }
}

// 🔍 Validación en tiempo real del alias en el formulario de recomendaciones
(function() {
  // Ejecutar después de que el DOM cargue
  const initRecomValidation = () => {
    const nameInput = document.getElementById("recom-name");
    if (!nameInput) return;
    
    nameInput.addEventListener("input", function() {
      const name = this.value.trim().toLowerCase();
      const warningEl = document.getElementById("recom-username-warning");
      
      if (name.length === 0) {
        if (warningEl) warningEl.remove();
        this.style.borderColor = "";
        this.style.boxShadow = "";
        return;
      }
      
      const allUsers = JSON.parse(localStorage.getItem(DB_KEY)) || [];
      const activeUser = getActiveUser();
      const isRegisteredName = allUsers.some(u => u.username.toLowerCase() === name);
      
      if (isRegisteredName && (!activeUser || activeUser.username.toLowerCase() !== name)) {
        if (!warningEl) {
          const warning = document.createElement("div");
          warning.id = "recom-username-warning";
          warning.style.cssText = `
            background: rgba(255, 68, 68, 0.12); border: 1px solid rgba(255, 68, 68, 0.35);
            border-radius: 8px; padding: 10px 14px; margin-top: 8px; font-size: 12px;
            color: #ff6b6b; animation: fadeIn 0.3s ease; display: flex; align-items: center; gap: 8px;
          `;
          warning.innerHTML = `
            <span style="font-size: 18px;">⚠️</span>
            <div>
              <strong style="color: #ff4444;">¡Usuario ya registrado!</strong><br>
              Cambia tu alias, "<strong style="color: var(--secondary);">${this.value.trim()}</strong>" ya está en uso.
            </div>
          `;
          this.parentNode.appendChild(warning);
        }
        this.style.borderColor = "rgba(255, 68, 68, 0.6)";
        this.style.boxShadow = "0 0 10px rgba(255, 68, 68, 0.2)";
      } else {
        if (warningEl) warningEl.remove();
        if (isRegisteredName && activeUser && activeUser.username.toLowerCase() === name) {
          // Es el usuario actual logueado - borde verde
          this.style.borderColor = "rgba(57, 255, 20, 0.5)";
          this.style.boxShadow = "0 0 10px rgba(57, 255, 20, 0.15)";
        } else {
          this.style.borderColor = "";
          this.style.boxShadow = "";
        }
      }
    });
  };
  
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initRecomValidation);
  } else {
    setTimeout(initRecomValidation, 100);
  }
})();

function renderRecommendations() {
  const container = document.getElementById("recommendations-list");
  if (!container) return;

  const recommendations = getRecommendations();
  
  if (recommendations.length === 0) {
    container.innerHTML = `
      <p style="color: var(--text-muted); text-align: center; padding: 30px; font-size: 14px;">
        Aún no hay recomendaciones. ¡Sé el primero en dejar tu opinión!
      </p>
    `;
    return;
  }
  
  container.innerHTML = recommendations.map(r => {
    let starsHTML = "";
    for (let i = 0; i < 5; i++) {
      if (i < r.rating) {
        starsHTML += '<span style="color: #ffaa00; text-shadow: 0 0 5px rgba(255, 170, 0, 0.4);">★</span>';
      } else {
        starsHTML += '<span style="color: rgba(255,255,255,0.15);">★</span>';
      }
    }
    
    const adminBadgeHTML = r.isAdmin ? `
      <span class="rank-badge" style="position: static; transform: none; display: inline-block; font-size: 8px; margin-left: 6px; padding: 2px 6px; background: linear-gradient(135deg, #ff00aa, #8e2de2); border-radius: 4px; vertical-align: middle;">
        DEVELOPER PRO
      </span>
    ` : '';
    
    return `
      <div class="recom-item" style="display: flex; gap: 15px; align-items: start; padding: 15px; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.06); border-radius: 12px; margin-bottom: 2px; transition: all 0.3s ease;">
        <img src="${r.avatar || 'https://file.vahalla.cc/66b93f29.png'}" alt="avatar" style="width: 40px; height: 40px; border-radius: 50%; object-fit: cover; border: 1px solid rgba(255,255,255,0.1); flex-shrink: 0; box-shadow: 0 0 10px rgba(0,240,255,0.2);">
        <div style="flex: 1; min-width: 0;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px; flex-wrap: wrap; gap: 5px;">
            <div>
              <strong style="color: var(--secondary); font-size: 13px;">${r.name}</strong>
              ${adminBadgeHTML}
            </div>
            <div style="font-size: 13px;">
              ${starsHTML}
            </div>
          </div>
          <p style="color: #e2e8f0; font-size: 12.5px; line-height: 1.5; margin: 0; word-break: break-word;">${r.message}</p>
          <div style="font-size: 10px; color: var(--text-muted); text-align: right; margin-top: 5px; font-family: var(--font-tech);">${r.date}</div>
        </div>
      </div>
    `;
  }).join('');
}


// ==========================================
// 🛡️ PROTECCIÓN DE CÓDIGO FUENTE (SEGURIDAD)
// ==========================================
function preventCodeInspection() {
  // 1. Deshabilitar menú contextual (clic derecho)
  document.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    showToast("⚠️ Seguridad: Inspección deshabilitada en esta plataforma.", "warn");
  });

  // 2. Deshabilitar atajos de teclado para herramientas de desarrollo
  document.addEventListener("keydown", (e) => {
    if (
      // F12
      e.key === "F12" ||
      // Ctrl + Shift + I (Inspeccionar)
      (e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "i" || e.keyCode === 73)) ||
      // Ctrl + Shift + J (Consola)
      (e.ctrlKey && e.shiftKey && (e.key === "J" || e.key === "j" || e.keyCode === 74)) ||
      // Ctrl + Shift + C (Selector de elementos)
      (e.ctrlKey && e.shiftKey && (e.key === "C" || e.key === "c" || e.keyCode === 67)) ||
      // Ctrl + U (Código fuente)
      (e.ctrlKey && (e.key === "U" || e.key === "u" || e.keyCode === 85)) ||
      // Ctrl + S (Guardar página)
      (e.ctrlKey && (e.key === "S" || e.key === "s" || e.keyCode === 83))
    ) {
      e.preventDefault();
      showToast("⚠️ Seguridad: Acceso al código fuente bloqueado.", "warn");
    }
  });

  console.log("%c[SEGURIDAD] Protección de código activa - Bloqueo de F12 / Clic Derecho habilitado.", "color:#ff3333; font-weight:bold;");
}

// ==========================================
// 💬 MODERACIÓN Y EXPORTACIÓN DE RECOMENDACIONES
// ==========================================
window.adminDeleteRecom = async function(id) {
  clickSound();
  try {
    if (firebaseDB) {
      await firebaseDeleteRecommendation(id);
    } else {
      const recommendations = getRecommendations().filter(r => r.id !== id);
      setRecommendationsCache(recommendations);
      renderRecommendations();
    }
    showToast("🗑 Recomendación eliminada.", "info");
  } catch (err) {
    console.error("Error eliminando recomendación:", err);
    showToast("❌ No se pudo eliminar en Firebase.", "error");
    return;
  }

  const modal = document.getElementById("admin-modal");
  if (modal) modal.remove();
  showAdminPanel();
  switchAdminTab("recoms");
};

window.adminExportRecoms = function() {
  clickSound();
  const recommendations = getRecommendations();
  const codeStr = JSON.stringify(recommendations, null, 2);
  
  navigator.clipboard.writeText(codeStr).then(() => {
    showToast("📋 ¡Código JSON copiado! Pégalo en DEFAULT_RECOMMENDATIONS.", "success");
  }).catch(() => {
    alert("No se pudo copiar automáticamente. Aquí está el código:\n\n" + codeStr);
  });
};


// ==========================================
// 🏁 INICIALIZACIÓN DE LA APLICACIÓN
// ==========================================
window.addEventListener("load", () => {
  updateUserState();
  
  // Cargar credenciales guardadas si existen
  const savedUser = localStorage.getItem("guate_saved_user");
  const savedPass = localStorage.getItem("guate_saved_pass");
  if (savedUser && savedPass) {
    const userField = document.getElementById("login-username");
    const passField = document.getElementById("login-password");
    const rememberBox = document.getElementById("login-remember");
    if (userField) userField.value = savedUser;
    if (passField) passField.value = savedPass;
    if (rememberBox) rememberBox.checked = true;
  }

  const savedAdminUser = localStorage.getItem("guate_saved_admin_user");
  const savedAdminPass = localStorage.getItem("guate_saved_admin_pass");
  if (savedAdminUser && savedAdminPass) {
    const userField = document.getElementById("admin-username");
    const passField = document.getElementById("admin-password");
    const rememberBox = document.getElementById("admin-remember");
    if (userField) userField.value = savedAdminUser;
    if (passField) passField.value = savedAdminPass;
    if (rememberBox) rememberBox.checked = true;
  }

  if (isLoggedIn()) {
    show('profile');
  }

  // Inicializar contador de visitantes
  initVisitorCounter();

  // Inicializar seguridad de código fuente
  preventCodeInspection();
  
  console.log("%cPAGINA WEB PARA REVENDEDORES v3.0 - LOADED", "color:#ff00aa; font-family: 'Orbitron'; font-size:18px; font-weight:bold; text-shadow:0 0 10px rgba(255,0,170,0.5)");
});