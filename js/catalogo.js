import { API_CONFIG } from "./config.js";

const SABORES_FALLBACK = [
  "Café",
  "Vainilla Suave",
  "Crema de Whisky",
  "Pie de Limón",
  "Arequipe",
  "Chocolatina",
  "Banana Cream",
  "Queso con Bocadillo",
  "Ron con Pasas",
  "Crema Maní",
  "Galleta Oreo",
  "Brownie",
  "Frutos Rojos",
  "Galleta Sultana",
  "Maracuyá",
  "Brevas con Arequipe",
  "Cheesecake de Mora",
  "Macadamia",
  "Vainilla Chips",
  "Chicle Masmelos",
  "Chocolate"
];

const PRODUCTOS_FALLBACK = [
  // 1. Cholados
  {
    nombre: "Cholado Nevada",
    categoria: { nombre: "Cholados" },
    precioTexto: "$16.000",
    descripcion: "Dos porciones de helado de vainilla, salsa de mora, leche condensada, chocolatina y frutas (piña en almíbar, papaya, mango, pulpa de maracuyá y banano).",
    imagenUrl: "img/productos/cholado-nevada.jpg"
  },
  {
    nombre: "Cholado Ice",
    categoria: { nombre: "Cholados" },
    precioTexto: "$15.500",
    descripcion: "Hielo triturado con esencia de kola, una porción de helado de vainilla, leche condensada, Milo y frutas (piña en almíbar, guanábana, mango, banano y pulpa de maracuyá).",
    imagenUrl: "img/productos/cholado-ice.jpg"
  },
  {
    nombre: "Cholado Paradise",
    categoria: { nombre: "Cholados" },
    precioTexto: "$15.500",
    descripcion: "Hielo triturado, pulpa de lulo, pulpa de maracuyá, guanábana, leche condensada, una porción de helado de maracuyá y Milo.",
    imagenUrl: "img/productos/cholado-paradise.jpg"
  },
  {
    nombre: "Cholado Clásico",
    categoria: { nombre: "Cholados" },
    precioTexto: "$17.000",
    descripcion: "Dos porciones de helado a elección, manzana, salsa de mora, leche condensada, chocolatina y frutas (piña en almíbar, papaya, mango, pulpa de maracuyá y banano).",
    imagenUrl: "img/productos/cholado-clasico.jpg"
  },
  {
    nombre: "Cholado School",
    categoria: { nombre: "Cholados" },
    precioTexto: "$17.500",
    descripcion: "Dos porciones de helado a elección, fresa, masmelos, frutas (piña en almíbar, papaya, mango, pulpa de maracuyá y fresa), salsa de mora, leche condensada y chocolatina.",
    imagenUrl: "img/productos/cholado-school.jpg"
  },
  {
    nombre: "Cholado Weekend",
    categoria: { nombre: "Cholados" },
    precioTexto: "$17.500",
    descripcion: "Dos porciones de helado a elección, fresa, durazno, frutas (piña en almíbar, papaya, mango, pulpa de maracuyá y banano), salsa de mora, leche condensada y chocolatina.",
    imagenUrl: "img/productos/cholado-weekend.jpg"
  },

  // 2. Especiales con Helado
  {
    nombre: "Ensalada de Frutas",
    categoria: { nombre: "Especiales con Helado" },
    precioTexto: "$18.500 / $19.900",
    descripcion: "Piña en almíbar, papaya, mango, fresa, manzana, banano, leche condensada, salsa de mora, crema de leche, queso doble crema, granola y una porción de helado a elección.",
    imagenUrl: "img/productos/ensalada-frutas.jpg"
  },
  {
    nombre: "Banana Split",
    categoria: { nombre: "Especiales con Helado" },
    precioTexto: "$17.500",
    descripcion: "Banano, tres porciones de helado a elección, crema chantilly, salsa de mora, leche condensada, salsa de chocolate, maní, chips de chocolate y barquillo.",
    imagenUrl: "img/productos/banana-split.jpg"
  },
  {
    nombre: "Merengón con Helado",
    categoria: { nombre: "Especiales con Helado" },
    precioTexto: "$17.800",
    descripcion: "Base de merengón, durazno, fresa, salsa de frutos rojos, porción de helado a elección y crema chantilly.",
    imagenUrl: "img/productos/merengon.jpg"
  },
  {
    nombre: "Peach Melba",
    categoria: { nombre: "Especiales con Helado" },
    precioTexto: "$15.300",
    descripcion: "Durazno en almíbar, tres porciones de helado a elección, crema chantilly, salsa de mora, leche condensada, salsa de chocolate, maní, chips de chocolate y barquillo.",
    imagenUrl: "img/productos/peach-melba.jpg"
  },
  {
    nombre: "Brownie + Helado",
    categoria: { nombre: "Especiales con Helado" },
    precioTexto: "$14.500",
    descripcion: "Brownie (caliente o frío), dos porciones de helado a elección, crema de leche, chips de chocolate y galleta.",
    imagenUrl: "img/productos/brownie-helado.jpg"
  },
  {
    nombre: "Fresas con Crema",
    categoria: { nombre: "Especiales con Helado" },
    precioTexto: "$15.500",
    descripcion: "Fresas frescas con crema chantilly y salsa de mora.",
    imagenUrl: "img/productos/fresas-crema.jpg"
  },
  {
    nombre: "Fresas con Granola",
    categoria: { nombre: "Especiales con Helado" },
    precioTexto: "$14.800",
    descripcion: "Fresas con helado suave de vainilla, crema chantilly, salsa de mora, granola y crema de leche.",
    imagenUrl: "img/productos/fresas-granola.jpg"
  },
  {
    nombre: "Copa Fit",
    categoria: { nombre: "Especiales con Helado" },
    precioTexto: "$15.500",
    descripcion: "Yogur griego, helado suave de vainilla, kiwi, fresa, mango, granola y salsa de mora.",
    imagenUrl: "img/productos/copa-fit.jpg"
  },
  {
    nombre: "Copa Light",
    categoria: { nombre: "Especiales con Helado" },
    precioTexto: "$15.500",
    descripcion: "Yogur griego, kiwi, fresa, mango y granola.",
    imagenUrl: "img/productos/copa-light.jpg"
  },
  {
    nombre: "Mix Maracuyá",
    categoria: { nombre: "Especiales con Helado" },
    precioTexto: "$12.800",
    descripcion: "Tres porciones de helado de maracuyá, pulpa de maracuyá, crema de leche, leche condensada y barquillo.",
    imagenUrl: "img/productos/mix-maracuya.jpg"
  },
  {
    nombre: "Mix Mango Maracuyá",
    categoria: { nombre: "Especiales con Helado" },
    precioTexto: "$13.000",
    descripcion: "Dos porciones de helado de maracuyá, mango, pulpa de maracuyá, crema de leche, leche condensada y barquillo.",
    imagenUrl: "img/productos/mix-mango-maracuya.jpg"
  },
  {
    nombre: "Salpicón / Salpicón con Helado",
    categoria: { nombre: "Especiales con Helado" },
    precioTexto: "$9.000 / $12.800",
    descripcion: "Salpicón tradicional con lecherita ($9.000) o acompañado con una porción de helado de tu preferencia ($12.800).",
    imagenUrl: "img/productos/salpicon.jpg"
  },

  // 3. Conos y Vasos
  {
    nombre: "Cono Sencillo / Vaso Sencillo",
    categoria: { nombre: "Conos y Vasos" },
    precioTexto: "$6.500",
    descripcion: "Una porción de helado del sabor de tu preferencia en cono o vaso con galleta y una salsa.",
    imagenUrl: "img/productos/cono-sencillo.jpg"
  },
  {
    nombre: "Cono Doble / Vaso Doble",
    categoria: { nombre: "Conos y Vasos" },
    precioTexto: "$8.000",
    descripcion: "Dos porciones de helado del sabor de tu preferencia en cono o vaso con galleta y una salsa.",
    imagenUrl: "img/productos/cono-doble.jpg"
  },
  {
    nombre: "Cono Vaso Sencillo / Doble",
    categoria: { nombre: "Conos y Vasos" },
    precioTexto: "$7.500 / $9.000",
    descripcion: "Porción sencilla ($7.500) o doble ($9.000) servida en vaso con cono galleta y salsa.",
    imagenUrl: "img/productos/cono-vaso.jpg"
  },
  {
    nombre: "Cono Especial",
    categoria: { nombre: "Conos y Vasos" },
    precioTexto: "$16.000",
    descripcion: "Base de galleta con tres porciones de helado a elección, crema chantilly, salsa de mora, leche condensada, salsa de chocolate, maní, chips de chocolate y galleta.",
    imagenUrl: "img/productos/cono-especial.jpg"
  },
  {
    nombre: "Sundae Clásico (3 porciones)",
    categoria: { nombre: "Conos y Vasos" },
    precioTexto: "$13.500",
    descripcion: "Tres porciones de helado a elección, chips de chocolate, maní, leche condensada, salsa de mora, salsa de chocolate y barquillo.",
    imagenUrl: "img/productos/sundae-clasico.jpg"
  },

  // 4. Helados Suaves
  {
    nombre: "Copas Suaves (M&Ms, Oreo, Brownie)",
    categoria: { nombre: "Helados Suaves" },
    precioTexto: "$9.900",
    descripcion: "Helado suave cremoso con topping a elección: M&Ms, Galleta Oreo o Brownie (Copa Gomosa a $7.800).",
    imagenUrl: "img/productos/copas-suaves.jpg"
  },
  {
    nombre: "Crocantes de Helado Suave",
    categoria: { nombre: "Helados Suaves" },
    precioTexto: "$7.000 – $11.200",
    descripcion: "Vainilla ($7.000), Chocolate ($10.200), Uvas Pasas ($10.200), Chococrispy ($11.000) o Chocomaní ($11.200).",
    imagenUrl: "img/productos/crocantes.jpg"
  },
  {
    nombre: "Copa Topping Suave",
    categoria: { nombre: "Helados Suaves" },
    precioTexto: "$12.900",
    descripcion: "Copa de helado suave, galleta y un topping (piña en almíbar, frutos rojos, guanábana, brevas, maracuyá, lechera o durazno). Cobertura de chocolate +$1.500.",
    imagenUrl: "img/productos/copa-topping.jpg"
  },
  {
    nombre: "Sundae Helado Suave (Pequeño / Mediano / Grande)",
    categoria: { nombre: "Helados Suaves" },
    precioTexto: "$7.500 / $14.000 / $22.000",
    descripcion: "Helado suave de vainilla con dos toppings: pulpa de maracuyá, lechera, chocolate, mora o arequipe.",
    imagenUrl: "img/productos/sundae-suave.jpg"
  },
  {
    nombre: "Instantáneos (Uvas Pasas, Chocolate, Chocomaní, Chococrispy)",
    categoria: { nombre: "Helados Suaves" },
    precioTexto: "$8.500 – $9.000",
    descripcion: "Uvas pasas ($8.500), Chocolate ($8.800), Chocomaní ($9.000) y Chococrispy ($9.000).",
    imagenUrl: "img/productos/instantaneos.jpg"
  },

  // 5. Frappes y Malteadas
  {
    nombre: "Frappe Café / Frappe Milo",
    categoria: { nombre: "Frappes y Malteadas" },
    precioTexto: "$14.500 / $14.800",
    descripcion: "Frappe cremoso con crema chantilly, chips de chocolate, barquillo y salsa de arequipe (Café $14.500) o salsa de chocolate (Milo $14.800).",
    imagenUrl: "img/productos/frappes.jpg"
  },
  {
    nombre: "Malteada Clásica",
    categoria: { nombre: "Frappes y Malteadas" },
    precioTexto: "$18.500",
    descripcion: "Batido de helado del sabor de tu preferencia, crema chantilly y topping según el sabor elegido.",
    imagenUrl: "img/productos/malteada-clasica.jpg"
  },
  {
    nombre: "Malteada Gourmet (Manjar de Chocolate o M&Ms)",
    categoria: { nombre: "Frappes y Malteadas" },
    precioTexto: "$19.800",
    descripcion: "Batido especial de manjar de chocolate o helado de M&Ms, con cobertura/salsa de chocolate, crema chantilly y galleta.",
    imagenUrl: "img/productos/malteada-gourmet.jpg"
  },

  // 6. Infantiles y Canastas
  {
    nombre: "Copas Infantiles (Payaso, Piñata o Abejita)",
    categoria: { nombre: "Infantiles y Canastas" },
    precioTexto: "$9.000",
    descripcion: "Dos porciones de helado a elección, galleta o cono, pepitas de colores, chicles, masmelos o gomita según referencia.",
    imagenUrl: "img/productos/copas-infantiles.jpg"
  },
  {
    nombre: "Canastas (Mini, Especial y ChocoCanasta)",
    categoria: { nombre: "Infantiles y Canastas" },
    precioTexto: "$9.000 – $13.000",
    descripcion: "Canasta de galleta con dos porciones de helado: Mini Canasta ($9.000), Canasta Especial ($12.500) y ChocoCanasta con cobertura ($13.000).",
    imagenUrl: "img/productos/canastas.jpg"
  },

  // 7. Refrescantes y Caseritos
  {
    nombre: "Nevado Tradicional / Nevado Especial",
    categoria: { nombre: "Refrescantes y Caseritos" },
    precioTexto: "$14.000 / $14.500",
    descripcion: "Tradicional ($14.000): mora, maracuyá, limón, fresa, mango o guanábana. Especial ($14.500): mango biche o limonada de coco.",
    imagenUrl: "img/productos/nevados.jpg"
  },
  {
    nombre: "Jugos Naturales / Raspados / Helado Casero",
    categoria: { nombre: "Refrescantes y Caseritos" },
    precioTexto: "$6.000 – $9.000",
    descripcion: "Helado casero tradicional ($6.000), Raspados ($7.500) y Jugos naturales en agua o leche de 1 o 2 frutas ($9.000).",
    imagenUrl: "img/productos/refrescantes.jpg"
  }
];

let productosCargados = [];

async function cargarDatosCatalogo() {
  try {
    const [respProd, respSab, respCat] = await Promise.all([
      fetch(`${API_CONFIG.BACKEND_BASE_URL}/api/productos`),
      fetch(`${API_CONFIG.BACKEND_BASE_URL}/api/sabores`),
      fetch(`${API_CONFIG.BACKEND_BASE_URL}/api/categorias`)
    ]);

    if (!respProd.ok || !respSab.ok) {
      throw new Error("Respuesta no válida del backend");
    }

    const productosApi = await respProd.json();
    const saboresApi = await respSab.json();

    if (!Array.isArray(productosApi) || productosApi.length === 0) {
      throw new Error("Base de datos conectada pero sin productos cargados aún");
    }

    productosCargados = productosApi;
    renderizarSabores(saboresApi.map((s) => s.nombre));

    if (respCat.ok) {
      const categoriasApi = await respCat.json();
      if (Array.isArray(categoriasApi) && categoriasApi.length > 0) {
        renderizarFiltros(categoriasApi);
      }
    }
  } catch (error) {
    console.warn("Cargando catálogo local completo:", error.message);
    productosCargados = PRODUCTOS_FALLBACK;
    renderizarSabores(SABORES_FALLBACK);
  }

  renderizarCatalogo("todos");
}

function renderizarFiltros(categoriasApi) {
  const contenedorFiltros = document.getElementById("filtros-categoria");
  if (!contenedorFiltros) return;

  contenedorFiltros.innerHTML = `
    <button type="button" class="filtro-btn active" data-categoria="todos">Todos</button>
    ${categoriasApi
      .map(
        (cat) =>
          `<button type="button" class="filtro-btn" data-categoria="${cat.nombre}">${cat.nombre}</button>`
      )
      .join("")}
  `;

  contenedorFiltros.querySelectorAll(".filtro-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activarFiltroCategoria(btn.dataset.categoria);
    });
  });
}

function renderizarCatalogo(categoria = "todos") {
  const grid = document.getElementById("productos-grid");
  if (!grid) return;
  grid.innerHTML = "";

  const lista = categoria === "todos"
    ? productosCargados
    : productosCargados.filter((p) => (p.categoria?.nombre || p.categoria) === categoria);

  if (lista.length === 0) {
    grid.innerHTML = `<p class="nota-llevar">No hay productos disponibles en esta categoría por el momento.</p>`;
    return;
  }

  lista.forEach((prod) => {
    const catNombre = prod.categoria?.nombre || prod.categoria || "Especialidad";
    const precio = prod.precioTexto || prod.precio || "";
    const imagen = prod.imagenUrl || "img/placeholder.jpg";

    const card = document.createElement("article");
    card.className = "producto-card";
    card.innerHTML = `
      <div class="producto-img-wrap">
        <img src="${imagen}" alt="${prod.nombre}" onerror="this.onerror=null; this.src='img/placeholder.jpg';" />
      </div>
      <div class="producto-body">
        <span class="producto-cat">${catNombre}</span>
        <h3>${prod.nombre}</h3>
        <p class="producto-desc">${prod.descripcion}</p>
      </div>
      <div class="producto-footer">
        <span class="precio">${precio}</span>
        <button type="button" class="btn-ask-ia" data-producto="${prod.nombre}">
          <i class="fa-solid fa-robot"></i> Preguntar a IA
        </button>
      </div>
    `;
    grid.appendChild(card);
  });

  grid.querySelectorAll(".btn-ask-ia").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nombre = btn.dataset.producto;
      window.dispatchEvent(
        new CustomEvent("nevada:consultarProducto", {
          detail: `¿Qué incluye exactamente "${nombre}" y cuánto cuesta?`
        })
      );
    });
  });
}

function renderizarSabores(listaSabores) {
  const container = document.getElementById("sabores-cloud");
  if (!container) return;
  container.innerHTML = "";

  listaSabores.forEach((sabor) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sabor-pill";
    btn.textContent = sabor;
    btn.addEventListener("click", () => {
      window.dispatchEvent(
        new CustomEvent("nevada:consultarProducto", {
          detail: `¿En qué presentaciones o productos puedo pedir helado sabor ${sabor}?`
        })
      );
    });
    container.appendChild(btn);
  });
}

function activarFiltroCategoria(categoria) {
  document.querySelectorAll(".filtro-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.categoria === categoria);
  });
  renderizarCatalogo(categoria);
}

document.addEventListener("DOMContentLoaded", () => {
  cargarDatosCatalogo();

  // Botones de filtro estáticos iniciales
  document.querySelectorAll(".filtro-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activarFiltroCategoria(btn.dataset.categoria);
    });
  });

  // Botones "Ver más" del Collage inicial -> baja a #carta y filtra la categoría
  document.querySelectorAll(".btn-ver-mas[data-ir-categoria]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const categoria = btn.dataset.irCategoria;
      activarFiltroCategoria(categoria);
      document.getElementById("carta")?.scrollIntoView({ behavior: "smooth" });
    });
  });
});