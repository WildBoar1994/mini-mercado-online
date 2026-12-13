// ==========================================
// IMPORTS
// ==========================================
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAuth, signInAnonymously, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getFirestore, collection, doc, addDoc, updateDoc, deleteDoc, onSnapshot } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

import { 
    firebaseConfig, 
    APP_ID, 
    TELEFONO_WHATSAPP, 
    MONTO_MINIMO_PEDIDO,
    CLOUDINARY_CLOUD_NAME,
    CLOUDINARY_UPLOAD_PRESET
} from './config.js';

// ==========================================
// FIREBASE
// ==========================================
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = APP_ID;
const productosColRef = collection(db, 'artifacts', appId, 'public', 'data', 'productos');
const categoriasColRef = collection(db, 'artifacts', appId, 'public', 'data', 'categorias');
import { getFirestore, collection, doc, addDoc, updateDoc, deleteDoc, onSnapshot, increment } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

// ==========================================
// CATÁLOGO BASE
// ==========================================
let categorias = [{ id: 'Todos', nombre: 'Todos', icono: '🏪' }];

const svgs = {
    coca: `<svg viewBox="0 0 100 100" class="w-24 h-24 drop-shadow-sm"><path d="M35 25 L65 25 L60 85 C60 88 40 88 40 85 Z" fill="#ef5350" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/><rect x="32" y="20" width="36" height="8" rx="4" fill="#ffffff" stroke="#1e293b" stroke-width="4"/><path d="M55 20 L62 8 L70 10" fill="none" stroke="#e53935" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="37" y="45" width="26" height="16" fill="#ffffff" stroke="#1e293b" stroke-width="3"/></svg>`,
    pepsi: `<svg viewBox="0 0 100 100" class="w-24 h-24 drop-shadow-sm"><rect x="35" y="28" width="30" height="58" rx="6" fill="#42a5f5" stroke="#1e293b" stroke-width="4"/><rect x="42" y="18" width="16" height="10" rx="2" fill="#1e88e5" stroke="#1e293b" stroke-width="4"/><circle cx="50" cy="57" r="10" fill="#ffffff" stroke="#1e293b" stroke-width="3"/><path d="M41 57 A9 9 0 0 1 59 57 Z" fill="#ef5350"/></svg>`,
    agua: `<svg viewBox="0 0 100 100" class="w-24 h-24 drop-shadow-sm"><path d="M50 18 C50 18 26 48 26 66 C26 79.25 36.75 90 50 90 C63.25 90 74 79.25 74 66 C74 48 50 18 50 18 Z" fill="#4fc3f7" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/><path d="M38 62 C38 70 43 76 48 78" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/></svg>`,
    jugo: `<svg viewBox="0 0 100 100" class="w-24 h-24 drop-shadow-sm"><rect x="32" y="30" width="36" height="55" rx="4" fill="#81c784" stroke="#1e293b" stroke-width="4"/><path d="M50 30 L50 15 L64 12" fill="none" stroke="#ef5350" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="50" cy="58" r="10" fill="#ff7043" stroke="#1e293b" stroke-width="3"/></svg>`,
    papas: `<svg viewBox="0 0 100 100" class="w-24 h-24 drop-shadow-sm"><rect x="28" y="22" width="44" height="62" rx="8" fill="#ffd54f" stroke="#1e293b" stroke-width="4"/><circle cx="50" cy="53" r="14" fill="#ef5350" stroke="#1e293b" stroke-width="3"/><path d="M28 32 L72 32 M28 74 L72 74" stroke="#1e293b" stroke-width="3"/></svg>`,
    leche: `<svg viewBox="0 0 100 100" class="w-24 h-24 drop-shadow-sm"><polygon points="32,35 68,35 68,85 32,85" fill="#ffffff" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/><polygon points="32,35 50,20 68,35" fill="#90caf9" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/><rect x="32" y="50" width="36" height="18" fill="#42a5f5" stroke="#1e293b" stroke-width="3"/></svg>`,
    pan: `<svg viewBox="0 0 100 100" class="w-24 h-24 drop-shadow-sm"><path d="M22 65 C22 40 78 40 78 65 C78 75 70 78 50 78 C30 78 22 75 22 65 Z" fill="#ffb74d" stroke="#1e293b" stroke-width="4"/><path d="M38 48 L43 56 M50 46 L55 55 M62 48 L66 56" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/></svg>`,
    arroz: `<svg viewBox="0 0 100 100" class="w-24 h-24 drop-shadow-sm"><rect x="30" y="24" width="40" height="60" rx="6" fill="#ce93d8" stroke="#1e293b" stroke-width="4"/><circle cx="50" cy="54" r="13" fill="#ffffff" stroke="#1e293b" stroke-width="3"/></svg>`,
    limpieza: `<svg viewBox="0 0 100 100" class="w-24 h-24 drop-shadow-sm"><path d="M38 40 L62 40 L66 85 L34 85 Z" fill="#4dd0e1" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/><rect x="44" y="25" width="12" height="15" fill="#ffffff" stroke="#1e293b" stroke-width="4"/><path d="M40 25 L62 25 L66 32" fill="none" stroke="#ef5350" stroke-width="5" stroke-linecap="round"/></svg>`
};

const coloresCategoria = {
    'Bebidas': 'bg-[#fce4ec]', 'Snacks': 'bg-[#fff8e1]', 'Lácteos': 'bg-[#e3f2fd]', 'Panadería': 'bg-[#fff3e0]', 'Abarrotes': 'bg-[#f3e5f5]', 'Almacén': 'bg-[#f3e5f5]', 'Limpieza': 'bg-[#e0f7fa]'
};

const productosIniciales = [
    { nombre: "Coca-Cola 1.5L", descripcion: "Gaseosa clásica bien fría", precio: 2200, stock: 10, categoria: "Bebidas", iconoKey: "coca" },
    { nombre: "Pepsi 2L", descripcion: "Gaseosa sabor cola", precio: 1900, stock: 5, categoria: "Bebidas", iconoKey: "pepsi" },
    { nombre: "Agua Mineral 2L", descripcion: "Agua pura sin gas", precio: 1100, stock: 20, categoria: "Bebidas", iconoKey: "agua" },
    { nombre: "Papas Fritas Clásicas", descripcion: "Bolsa grande 150g", precio: 1800, stock: 15, categoria: "Snacks", iconoKey: "papas" },
    { nombre: "Leche Entera 1L", descripcion: "Larga vida fortificada", precio: 1350, stock: 8, categoria: "Lácteos", iconoKey: "leche" },
    { nombre: "Pan Casero x Kg", descripcion: "Horneado del día", precio: 1600, stock: 12, categoria: "Panadería", iconoKey: "pan" }
];

// ==========================================
// ESTADO
// ==========================================
let productos = [];
let categoriaActual = 'Todos';
let carrito = [];
let esAdminAutenticado = false;
let usuarioActual = null;
let fotoActualBase64 = ''; // Ahora guardará la URL de Cloudinary

// ==========================================
// INICIALIZACIÓN
// ==========================================
async function iniciarBaseDeDatos() {
    try {
        await signInAnonymously(auth);

        onAuthStateChanged(auth, (user) => {
            usuarioActual = user;
            if (user && !user.isAnonymous) {
                esAdminAutenticado = true;
                document.getElementById('icono-candado').textContent = '🔓';
            } else {
                esAdminAutenticado = false;
                document.getElementById('icono-candado').textContent = '🔒';
            }
        });

        onSnapshot(categoriasColRef, (snapshot) => {
            let cats = [{ id: 'Todos', nombre: 'Todos', icono: '🏪' }];
            snapshot.forEach(docSnap => {
                const data = docSnap.data();
                cats.push({ id: data.nombre, docId: docSnap.id, nombre: data.nombre, icono: data.icono || '📦' });
            });
            categorias = cats;
            renderizarCategorias();
            actualizarSelectCategorias();
            if (esAdminAutenticado) renderizarListaCategoriasAdmin();
        });

        onSnapshot(productosColRef, async (snapshot) => {
            if (snapshot.empty) {
                for (const prod of productosIniciales) {
                    await addDoc(productosColRef, prod);
                }
                return;
            }

            productos = snapshot.docs.map(docSnap => {
                const data = docSnap.data();
                return {
                    id: docSnap.id,
                    nombre: data.nombre || 'Producto',
                    descripcion: data.descripcion || '',
                    precio: Number(data.precio) || 0,
                    stock: Number(data.stock) || 0,
                    categoria: data.categoria || 'Abarrotes',
                    iconoKey: data.iconoKey || 'arroz',
                    imagenUrl: data.imagenUrl || '',
                    bgCard: coloresCategoria[data.categoria] || 'bg-[#e3f2fd]',
                    svg: svgs[data.iconoKey] || svgs.arroz
                };
            });

            productos.sort((a, b) => a.nombre.localeCompare(b.nombre));
            renderizarProductos();
            if (carrito.length > 0) renderizarCarrito();
            if (esAdminAutenticado) renderizarListaAdmin();
        });

    } catch (err) { console.error("Error init:", err); }
}

// ==========================================
// RENDERIZADO
// ==========================================
window.renderizarCategorias = function() {
    const contenedor = document.getElementById('contenedor-categorias');
    if (!contenedor) return;
    contenedor.innerHTML = categorias.map(cat => {
        const activa = cat.id === categoriaActual;
        const clasesBase = activa 
            ? 'bg-[#1976d2] text-white border-[3px] border-[#1e293b] shadow-[3px_3px_0px_#1e293b]' 
            : 'bg-white text-[#1e293b] border-[3px] border-[#64b5f6] hover:border-[#1e293b]';
        return `<button onclick="filtrarCategoria('${cat.id}')" class="${clasesBase} px-5 py-2.5 rounded-full font-cartoon font-bold text-base whitespace-nowrap flex items-center gap-2 transition-all cursor-pointer select-none"><span>${cat.icono}</span><span>${cat.nombre}</span></button>`;
    }).join('');
};

window.renderizarProductos = function() {
    const grilla = document.getElementById('grilla-productos');
    const sinResultados = document.getElementById('sin-resultados');
    const buscador = document.getElementById('input-buscador');
    if (!grilla || !sinResultados) return;

    const textoBusqueda = buscador ? buscador.value.toLowerCase().trim() : '';
    const filtrados = productos.filter(prod => {
        const coincideCat = categoriaActual === 'Todos' || prod.categoria === categoriaActual;
        const coincideTexto = prod.nombre.toLowerCase().includes(textoBusqueda) || prod.descripcion.toLowerCase().includes(textoBusqueda);
        return coincideCat && coincideTexto;
    });

    if (filtrados.length === 0) {
        grilla.innerHTML = '';
        sinResultados.classList.remove('hidden');
        return;
    }
    sinResultados.classList.add('hidden');

    grilla.innerHTML = filtrados.map(prod => {
        const itemEnCarrito = carrito.find(i => i.id === prod.id);
        const cantidad = itemEnCarrito ? itemEnCarrito.cantidad : 0;
        const isAgotado = prod.stock <= 0;
        const contenidoVisual = prod.imagenUrl 
            ? `<img src="${prod.imagenUrl}" alt="${prod.nombre}" class="h-32 w-32 object-contain rounded-2xl border-[3px] border-[#1e293b] bg-white p-1.5 shadow-[3px_3px_0px_#1e293b] ${isAgotado ? 'grayscale opacity-50' : ''}">`
            : `<div class="${isAgotado ? 'grayscale opacity-50' : ''}">${prod.svg}</div>`;

        return `
            <div class="bg-white rounded-3xl cartoon-box overflow-hidden flex flex-col justify-between ${isAgotado ? 'opacity-90' : ''}">
                <div class="${prod.bgCard} p-5 relative flex items-center justify-center h-44 border-b-[3px] border-dashed border-[#1e293b]">
                    <span class="absolute top-3 right-3 ${isAgotado ? 'bg-[#ef5350] text-white' : 'bg-[#81c784] text-[#1e293b]'} text-xs font-extrabold px-3 py-1 rounded-full border-2 border-[#1e293b] z-10">
                        ${isAgotado ? 'SIN STOCK' : `Stock: ${prod.stock}`}
                    </span>
                    <span class="absolute top-3 left-3 bg-white text-[#1e293b] text-xs font-extrabold px-2 py-1 rounded-full border-2 border-[#1e293b] z-10">
                        ${prod.categoria}
                    </span>
                    <div class="transform transition-transform duration-200 flex items-center justify-center">${contenidoVisual}</div>
                </div>
                <div class="p-4 flex flex-col flex-grow justify-between">
                    <div>
                        <h3 class="text-xl font-bold text-[#1e293b] leading-tight">${prod.nombre}</h3>
                        <p class="text-sm text-slate-500 font-semibold mt-1">${prod.descripcion}</p>
                    </div>
                    <div class="flex items-center justify-between mt-4 pt-2">
                        <span class="text-2xl font-cartoon font-extrabold text-[#1976d2]">$${prod.precio.toLocaleString('es-AR')}</span>
                        <div class="flex items-center gap-2">
                            ${cantidad > 0 ? `<span class="bg-[#ffeb3b] text-[#1e293b] border-2 border-[#1e293b] font-extrabold text-sm px-2.5 py-1 rounded-full">${cantidad} en carrito</span>` : ''}
                            <button ${isAgotado ? 'disabled' : `onclick="agregarAlCarrito('${prod.id}')"`} class="w-11 h-11 ${isAgotado ? 'bg-slate-300 cursor-not-allowed' : 'bg-[#81c784] hover:bg-[#66bb6a] cursor-pointer cartoon-box-sm cartoon-btn-sm'} text-[#1e293b] rounded-full flex items-center justify-center font-extrabold text-2xl">
                                ${isAgotado ? '✕' : '+'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>`;
    }).join('');
};

window.renderizarCarrito = function() {
    const lista = document.getElementById('lista-carrito');
    const footer = document.getElementById('footer-carrito');
    const contador = document.getElementById('contador-carrito');
    const totalEl = document.getElementById('total-carrito');
    if (!lista || !footer || !contador || !totalEl) return;

    const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    contador.textContent = totalItems;

    if (carrito.length === 0) {
        footer.classList.add('hidden');
        lista.innerHTML = `<div class="h-full flex flex-col items-center justify-center text-center p-6"><div class="text-6xl mb-3">🛍️</div><h3 class="text-xl font-bold text-[#1e293b]">Tu carrito está vacío</h3></div>`;
        return;
    }
    footer.classList.remove('hidden');

    let totalPrecio = 0;
    lista.innerHTML = carrito.map(item => {
        const subtotal = item.precio * item.cantidad;
        totalPrecio += subtotal;
        const miniatura = item.imagenUrl 
            ? `<img src="${item.imagenUrl}" alt="${item.nombre}" class="w-full h-full object-contain rounded-lg bg-white">`
            : item.svg;
            
        const productoActual = productos.find(p => p.id === item.id);
        const stockMax = productoActual ? productoActual.stock : item.cantidad;

        return `
            <div class="bg-white p-3 rounded-2xl cartoon-box-sm flex items-center justify-between gap-3">
                <div class="flex items-center gap-3">
                    <div class="w-12 h-12 ${item.bgCard} rounded-xl border-2 border-[#1e293b] flex items-center justify-center p-1 shrink-0 overflow-hidden">${miniatura}</div>
                    <div>
                        <h4 class="font-bold text-[#1e293b] leading-tight">${item.nombre}</h4>
                        <p class="text-sm font-extrabold text-[#1976d2]">$${subtotal.toLocaleString('es-AR')}</p>
                        <p class="text-[10px] text-slate-500 font-bold">Máx: ${stockMax}</p>
                    </div>
                </div>
                <div class="flex items-center gap-2 bg-[#eef6fc] px-2 py-1 rounded-full border-2 border-[#1e293b]">
                    <button onclick="cambiarCantidad('${item.id}', -1)" class="w-7 h-7 bg-[#e57373] text-[#1e293b] rounded-full font-extrabold flex items-center justify-center border border-[#1e293b] active:scale-95">-</button>
                    <span class="font-extrabold text-sm w-5 text-center">${item.cantidad}</span>
                    <button onclick="cambiarCantidad('${item.id}', 1)" class="w-7 h-7 ${item.cantidad >= stockMax ? 'bg-slate-300 cursor-not-allowed' : 'bg-[#81c784] active:scale-95'} text-[#1e293b] rounded-full font-extrabold flex items-center justify-center border border-[#1e293b]">+</button>
                </div>
            </div>`;
    }).join('');

    totalEl.textContent = `$${totalPrecio.toLocaleString('es-AR')}`;

    const alertaMinimo = document.getElementById('alerta-minimo-carrito');
    const btnWsp = document.getElementById('btn-enviar-wsp');
    const textoBtnWsp = document.getElementById('texto-btn-wsp');

    if (alertaMinimo && btnWsp && textoBtnWsp) {
        const porcentaje = Math.min(100, Math.round((totalPrecio / MONTO_MINIMO_PEDIDO) * 100));
        if (totalPrecio < MONTO_MINIMO_PEDIDO) {
            const faltante = MONTO_MINIMO_PEDIDO - totalPrecio;
            alertaMinimo.className = 'p-3 rounded-2xl border-[2.5px] border-[#1e293b] text-xs font-extrabold bg-[#fff9c4] text-[#1e293b] space-y-1.5';
            alertaMinimo.innerHTML = `<div class="flex items-center justify-between"><span>⚠️ Mínimo: $${MONTO_MINIMO_PEDIDO.toLocaleString('es-AR')}</span><span class="text-[#d32f2f]">Faltan $${faltante.toLocaleString('es-AR')}</span></div><div class="w-full h-3 bg-white rounded-full border-2 border-[#1e293b] overflow-hidden"><div class="h-full bg-[#ffb74d] transition-all duration-300" style="width: ${porcentaje}%"></div></div>`;
            btnWsp.classList.remove('bg-[#25D366]', 'hover:bg-[#20bd5a]');
            btnWsp.classList.add('bg-slate-300', 'opacity-80');
            textoBtnWsp.textContent = `Faltan $${faltante.toLocaleString('es-AR')}`;
        } else {
            alertaMinimo.className = 'p-3 rounded-2xl border-[2.5px] border-[#1e293b] text-xs font-extrabold bg-[#c8e6c9] text-[#1e293b]';
            alertaMinimo.innerHTML = `<div class="flex items-center justify-between"><span>🎉 ¡Mínimo alcanzado!</span><span class="bg-[#81c784] px-2 py-0.5 rounded-full border border-[#1e293b]">ENVÍO GRATIS 🛵</span></div>`;
            btnWsp.classList.remove('bg-slate-300', 'opacity-80');
            btnWsp.classList.add('bg-[#25D366]', 'hover:bg-[#20bd5a]');
            textoBtnWsp.textContent = 'Aceptar y Enviar por WhatsApp';
        }
    }
};

// ==========================================
// ACCIONES CLIENTE
// ==========================================
window.filtrarCategoria = function(catId) { categoriaActual = catId; renderizarCategorias(); renderizarProductos(); };
window.resetearFiltros = function() { categoriaActual = 'Todos'; document.getElementById('input-buscador').value = ''; renderizarCategorias(); renderizarProductos(); };

window.agregarAlCarrito = function(idProducto) {
    const producto = productos.find(p => p.id === idProducto);
    if (!producto || producto.stock <= 0) return;

    const existente = carrito.find(item => item.id === idProducto);
    const cantidadActual = existente ? existente.cantidad : 0;

    if (cantidadActual >= producto.stock) {
        mostrarToast(`Solo hay ${producto.stock} unidades de ${producto.nombre}`, '⚠️');
        return;
    }

    if (existente) existente.cantidad += 1;
    else carrito.push({ ...producto, cantidad: 1 });

    const btnHeader = document.getElementById('btn-carrito-header');
    if (btnHeader) { btnHeader.classList.remove('animate-pop'); void btnHeader.offsetWidth; btnHeader.classList.add('animate-pop'); }
    
    mostrarToast(`¡Agregaste ${producto.nombre}!`, '🛒');
    renderizarProductos();
    renderizarCarrito();
};

window.cambiarCantidad = function(idProducto, delta) {
    const index = carrito.findIndex(item => item.id === idProducto);
    if (index === -1) return;

    const producto = productos.find(p => p.id === idProducto);
    const nuevaCantidad = carrito[index].cantidad + delta;

    if (delta > 0 && nuevaCantidad > producto.stock) {
        mostrarToast(`Solo hay ${producto.stock} unidades disponibles`, '⚠️');
        return;
    }

    carrito[index].cantidad = nuevaCantidad;
    if (carrito[index].cantidad <= 0) carrito.splice(index, 1);
    
    renderizarProductos();
    renderizarCarrito();
};

window.abrirCarrito = function() { document.getElementById('overlay-carrito')?.classList.remove('hidden'); document.getElementById('panel-carrito')?.classList.remove('translate-x-full'); };
window.cerrarCarrito = function() { document.getElementById('overlay-carrito')?.classList.add('hidden'); document.getElementById('panel-carrito')?.classList.add('translate-x-full'); };

window.mostrarToast = function(mensaje, icono = '✅') {
    const toast = document.getElementById('toast');
    const toastMensaje = document.getElementById('toast-mensaje');
    const toastIcono = document.getElementById('toast-icono');
    if (!toast) return;
    toastMensaje.textContent = mensaje;
    toastIcono.textContent = icono;
    toast.classList.remove('opacity-0', 'translate-y-2');
    toast.classList.add('opacity-100', 'translate-y-0');
    clearTimeout(window.toastTimeout);
    window.toastTimeout = setTimeout(() => {
        toast.classList.remove('opacity-100', 'translate-y-0');
        toast.classList.add('opacity-0', 'translate-y-2');
    }, 2500);
};

window.enviarPedidoWhatsApp = async function() {
    if (carrito.length === 0) return;
    const totalActual = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
    
    if (totalActual < MONTO_MINIMO_PEDIDO) {
        mostrarToast(`¡Faltan $${(MONTO_MINIMO_PEDIDO - totalActual).toLocaleString('es-AR')} para el mínimo!`, '⚠️');
        return;
    }

    const nombre = document.getElementById('cliente-nombre').value.trim();
    const direccion = document.getElementById('cliente-direccion').value.trim();
    const pago = document.getElementById('cliente-pago').value;
    if (!nombre || !direccion) {
        mostrarToast('Completá nombre y dirección', '⚠️');
        return;
    }

    const btnWsp = document.getElementById('btn-enviar-wsp');
    btnWsp.disabled = true;
    btnWsp.textContent = 'Descontando stock... ⏳';

    try {
        // 1. Descontar el stock en Firebase de cada producto
        for (const item of carrito) {
            const prodRef = doc(db, 'artifacts', appId, 'public', 'data', 'productos', item.id);
            // increment(-item.cantidad) resta la cantidad al stock actual de forma segura
            await updateDoc(prodRef, {
                stock: increment(-item.cantidad) 
            });
        }

        // 2. Armar el mensaje
        const hoy = new Date();
        const fechaStr = hoy.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' });
        let detalleProductos = '';
        
        carrito.forEach(item => {
            const sub = item.precio * item.cantidad;
            detalleProductos += `▪ ${item.cantidad}x ${item.nombre} ($${sub.toLocaleString('es-AR')})\n`;
        });

        const mensaje = `🏪 *NUEVO PEDIDO - MINI-MERCADO* 🛒\n📅 *Fecha:* ${fechaStr}\n⏰ *Entrega:* Hoy 14:00 a 16:00 hs\n🚚 *Envío:* GRATIS\n\n👤 *Cliente:* ${nombre}\n📍 *Dirección:* ${direccion}\n💳 *Pago:* ${pago}\n\n📦 *Detalle:*\n${detalleProductos}\n💰 *TOTAL: $${totalActual.toLocaleString('es-AR')}*\n\n_Confirmo mi pedido._ 🛵`;

        // 3. Limpiar el carrito
        carrito = [];
        renderizarCarrito();
        renderizarProductos();

        // 4. Abrir WhatsApp
        window.open(`https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`, '_blank');
        mostrarToast('¡Pedido enviado y stock actualizado!', '🚀');

    } catch (error) {
        console.error("Error al descontar stock:", error);
        mostrarToast('Hubo un error. Avisá al dueño por WhatsApp.', '❌');
    } finally {
        btnWsp.disabled = false;
        if(carrito.length === 0) {
             document.getElementById('footer-carrito').classList.add('hidden');
             btnWsp.textContent = 'Aceptar y Enviar por WhatsApp';
        }
    }
};

// ==========================================
// ADMIN
// ==========================================
window.abrirModalAdmin = function() {
    if (esAdminAutenticado) {
        document.getElementById('modal-panel-admin').classList.remove('hidden');
        actualizarSelectCategorias();
        renderizarListaAdmin();
        renderizarListaCategoriasAdmin();
    } else {
        document.getElementById('admin-email').value = '';
        document.getElementById('admin-password').value = '';
        document.getElementById('modal-login-admin').classList.remove('hidden');
        setTimeout(() => document.getElementById('admin-email').focus(), 100);
    }
};

window.cerrarModalLogin = function() { document.getElementById('modal-login-admin').classList.add('hidden'); };

window.iniciarSesionAdmin = async function() {
    const email = document.getElementById('admin-email').value.trim();
    const password = document.getElementById('admin-password').value;
    if (!email || !password) { mostrarToast('Completá email y contraseña', '⚠️'); return; }
    try {
        await signInWithEmailAndPassword(auth, email, password);
        cerrarModalLogin();
        document.getElementById('modal-panel-admin').classList.remove('hidden');
        actualizarSelectCategorias();
        renderizarListaAdmin();
        renderizarListaCategoriasAdmin();
        mostrarToast('¡Bienvenido, Dueño!', '👑');
    } catch (error) { mostrarToast('Email o contraseña incorrectos', '⛔'); }
};

window.cerrarPanelAdmin = function() { document.getElementById('modal-panel-admin').classList.add('hidden'); limpiarFormAdmin(); };

window.cerrarSesionAdmin = async function() {
    try {
        await signOut(auth);
        cerrarPanelAdmin();
        mostrarToast('Panel bloqueado', '🔒');
    } catch (error) { console.error(error); }
};

// --- CATEGORÍAS ---
window.actualizarSelectCategorias = function() {
    const select = document.getElementById('admin-categoria');
    if (!select) return;
    const valorActual = select.value;
    select.innerHTML = categorias.filter(c => c.id !== 'Todos').map(c => `<option value="${c.id}">${c.icono} ${c.nombre}</option>`).join('');
    if (valorActual) select.value = valorActual;
};

window.renderizarListaCategoriasAdmin = function() {
    const lista = document.getElementById('admin-lista-categorias');
    if (!lista) return;
    const catsAdmin = categorias.filter(c => c.id !== 'Todos');
    if (catsAdmin.length === 0) { lista.innerHTML = '<p class="text-sm text-slate-500 font-bold">No hay categorías.</p>'; return; }
    lista.innerHTML = catsAdmin.map(cat => `
        <div class="bg-[#eef6fc] p-2 rounded-xl border-2 border-[#1e293b] flex items-center justify-between">
            <span class="font-bold text-sm text-[#1e293b]">${cat.icono} ${cat.nombre}</span>
            <button onclick="eliminarCategoriaAdmin('${cat.docId}', '${cat.nombre}')" class="bg-[#e57373] text-[#1e293b] px-2.5 py-1 rounded-lg border-2 border-[#1e293b] font-bold text-xs">Borrar 🗑️</button>
        </div>
    `).join('');
};

window.agregarCategoriaAdmin = async function() {
    const input = document.getElementById('admin-nueva-categoria');
    const nombre = input.value.trim();
    const icono = document.getElementById('admin-nuevo-icono').value;
    if (!nombre) { mostrarToast('Escribí un nombre', '⚠️'); return; }
    try {
        await addDoc(categoriasColRef, { nombre: nombre, icono: icono });
        mostrarToast(`Categoría "${nombre}" creada`, '📂');
        input.value = '';
    } catch (error) { mostrarToast('No se pudo crear', '❌'); }
};

window.eliminarCategoriaAdmin = async function(docId, nombre) {
    if (!esAdminAutenticado) return;
    if (!confirm(`¿Seguro que querés borrar la categoría "${nombre}"?`)) return;
    try {
        await deleteDoc(doc(db, 'artifacts', appId, 'public', 'data', 'categorias', docId));
        mostrarToast(`Categoría eliminada`, '🗑️');
    } catch (error) { mostrarToast('No se pudo borrar', '❌'); }
};

// --- PRODUCTOS ---

// NUEVA FUNCIÓN PARA SUBIR A CLOUDINARY
window.procesarFotoProducto = function(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        const img = new Image();
        img.onload = async function() {
            const canvas = document.createElement('canvas');
            const maxDim = 500; // Un poco más de resolución ya que Cloudinary lo optimiza
            let width = img.width, height = img.height;
            if (width > height) {
                if (width > maxDim) { height *= maxDim / width; width = maxDim; }
            } else {
                if (height > maxDim) { width *= maxDim / height; height = maxDim; }
            }
            canvas.width = width;
            canvas.height = height;
            canvas.getContext('2d').drawImage(img, 0, 0, width, height);

            const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/webp', 0.8));
            if (!blob) {
                mostrarToast("No se pudo procesar la imagen", "❌");
                return;
            }

            const formData = new FormData();
            formData.append('file', blob, 'producto.webp');
            formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);

            try {
                mostrarToast("Subiendo imagen...", "⏳");
                const response = await fetch(
                    `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
                    { method: 'POST', body: formData }
                );

                if (!response.ok) {
                    const errorData = await response.json();
                    throw new Error(errorData.error?.message || 'Error en la subida');
                }

                const data = await response.json();
                fotoActualBase64 = data.secure_url; // Guardamos la URL de Cloudinary

                document.getElementById('admin-preview-img').src = fotoActualBase64;
                document.getElementById('admin-preview-container').classList.remove('hidden');
                document.getElementById('admin-preview-container').classList.add('flex');
                mostrarToast("¡Imagen subida a la nube!", "✅");

            } catch (error) {
                console.error("Error al subir a Cloudinary:", error);
                mostrarToast(`Error: ${error.message}`, "❌");
            }
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
};

window.quitarFotoAdmin = function() {
    fotoActualBase64 = '';
    document.getElementById('admin-foto-input').value = '';
    document.getElementById('admin-preview-img').src = '';
    document.getElementById('admin-preview-container').classList.add('hidden');
    document.getElementById('admin-preview-container').classList.remove('flex');
};

window.guardarProductoAdmin = async function() {
    if (!esAdminAutenticado || !usuarioActual) { mostrarToast('No logueado', '⛔'); return; }
    
    const idEdit = document.getElementById('admin-prod-id').value;
    const nombre = document.getElementById('admin-nombre').value.trim();
    const precio = Number(document.getElementById('admin-precio').value);
    const stock = Number(document.getElementById('admin-stock').value);
    const categoria = document.getElementById('admin-categoria').value;
    const iconoKey = document.getElementById('admin-icono').value;
    const descripcion = document.getElementById('admin-descripcion').value.trim();

    if (!nombre || !precio || precio <= 0 || !categoria || isNaN(stock) || stock < 0) {
        mostrarToast('Completá nombre, precio y un stock válido (0 o más)', '⚠️');
        return;
    }

    const btnGuardar = document.getElementById('btn-guardar-admin');
    btnGuardar.disabled = true;
    btnGuardar.textContent = 'Guardando... ⏳';

    try {
        const datosProducto = { nombre, precio, stock, categoria, iconoKey, descripcion, imagenUrl: fotoActualBase64 };
        if (idEdit) {
            await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'productos', idEdit), datosProducto);
            mostrarToast('¡Producto actualizado!', '✅');
        } else {
            await addDoc(productosColRef, datosProducto);
            mostrarToast('¡Producto agregado!', '🎉');
        }
        limpiarFormAdmin();
    } catch (error) {
        console.error(error);
        if (error.code === 'permission-denied') mostrarToast('Error de permisos en Firebase', '🔒');
        else mostrarToast(`Error: ${error.message}`, '❌');
    } finally {
        btnGuardar.disabled = false;
        btnGuardar.textContent = 'Guardar ✅';
    }
};

window.cargarEdicionAdmin = function(idProd) {
    const prod = productos.find(p => p.id === idProd);
    if (!prod) return;
    document.getElementById('admin-prod-id').value = prod.id;
    document.getElementById('admin-nombre').value = prod.nombre;
    document.getElementById('admin-precio').value = prod.precio;
    document.getElementById('admin-stock').value = prod.stock;
    document.getElementById('admin-categoria').value = prod.categoria;
    document.getElementById('admin-icono').value = prod.iconoKey;
    document.getElementById('admin-descripcion').value = prod.descripcion;
    if (prod.imagenUrl) {
        fotoActualBase64 = prod.imagenUrl;
        document.getElementById('admin-preview-img').src = prod.imagenUrl;
        document.getElementById('admin-preview-container').classList.remove('hidden');
        document.getElementById('admin-preview-container').classList.add('flex');
    } else { quitarFotoAdmin(); }
    document.getElementById('titulo-form-admin').innerHTML = '<span>✏️</span> Editando Producto';
    document.getElementById('btn-guardar-admin').textContent = 'Actualizar 💾';
    document.getElementById('btn-cancelar-edicion').classList.remove('hidden');
};

window.limpiarFormAdmin = function() {
    document.getElementById('admin-prod-id').value = '';
    document.getElementById('admin-nombre').value = '';
    document.getElementById('admin-precio').value = '';
    document.getElementById('admin-stock').value = '';
    document.getElementById('admin-descripcion').value = '';
    quitarFotoAdmin();
    document.getElementById('titulo-form-admin').innerHTML = '<span>➕</span> Cargar Nuevo Producto';
    document.getElementById('btn-guardar-admin').textContent = 'Guardar ✅';
    document.getElementById('btn-cancelar-edicion').classList.add('hidden');
};

window.eliminarProductoAdmin = async function(idProd) {
    if (!esAdminAutenticado || !usuarioActual) return;
    if (!confirm('¿Seguro que querés eliminar este producto?')) return;
    try {
        await deleteDoc(doc(db, 'artifacts', appId, 'public', 'data', 'productos', idProd));
        mostrarToast('Producto eliminado', '🗑️');
    } catch (error) { mostrarToast('No se pudo eliminar', '❌'); }
};

window.renderizarListaAdmin = function() {
    const lista = document.getElementById('admin-lista-productos');
    const totalProds = document.getElementById('admin-total-prods');
    if (!lista || !totalProds) return;
    totalProds.textContent = productos.length;
    if (productos.length === 0) { lista.innerHTML = '<p class="text-sm text-slate-500 font-bold">No hay productos.</p>'; return; }
    
    lista.innerHTML = productos.map(prod => {
        const miniaturaAdmin = prod.imagenUrl ? `<img src="${prod.imagenUrl}" alt="${prod.nombre}" class="w-full h-full object-contain rounded-lg bg-white">` : prod.svg;
        return `
        <div class="bg-white p-3 rounded-2xl border-2 border-[#1e293b] flex items-center justify-between gap-2">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 ${prod.bgCard} rounded-xl border border-[#1e293b] flex items-center justify-center p-1 shrink-0 overflow-hidden">${miniaturaAdmin}</div>
                <div>
                    <h4 class="font-bold text-sm text-[#1e293b]">${prod.nombre}</h4>
                    <span class="text-xs font-extrabold text-[#1976d2]">$${prod.precio.toLocaleString('es-AR')} • Stock: ${prod.stock} • ${prod.categoria}</span>
                </div>
            </div>
            <div class="flex items-center gap-1.5">
                <button onclick="cargarEdicionAdmin('${prod.id}')" class="bg-[#4fc3f7] text-[#1e293b] px-2.5 py-1 rounded-lg border-2 border-[#1e293b] font-bold text-xs">Editar ✏️</button>
                <button onclick="eliminarProductoAdmin('${prod.id}')" class="bg-[#e57373] text-[#1e293b] px-2.5 py-1 rounded-lg border-2 border-[#1e293b] font-bold text-xs">Borrar 🗑️</button>
            </div>
        </div>`;
    }).join('');
};

// ==========================================
// INICIO
// ==========================================
window.addEventListener('load', () => {
    renderizarCategorias();
    renderizarCarrito();
    iniciarBaseDeDatos();
});
