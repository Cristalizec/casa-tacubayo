const menu = [
  {cat:"hamburguesas", name:"Tradicional Legado", desc:"Hamburguesa clásica de la casa.", price:"$70"},
  {cat:"hamburguesas", name:"Tradicional Legado + papas", desc:"Con papas artesanales.", price:"$105"},
  {cat:"hamburguesas", name:"Chicken Especial", desc:"Pollo especial estilo Tacubayo.", price:"$80"},
  {cat:"hamburguesas", name:"Chicken Especial + papas", desc:"Con papas artesanales.", price:"$115"},
  {cat:"hamburguesas", name:"Hawaiana Aloha", desc:"Toque hawaiano dulce y salado.", price:"$75"},
  {cat:"hamburguesas", name:"Hawaiana Aloha + papas", desc:"Con papas artesanales.", price:"$110"},
  {cat:"hamburguesas", name:"Doble Carne Imperial", desc:"Doble carne para antojo grande.", price:"$90"},
  {cat:"hamburguesas", name:"Doble Carne Imperial + papas", desc:"Con papas artesanales.", price:"$130"},
  {cat:"hamburguesas", name:"3 Quesos Mega", desc:"Mezcla cremosa de tres quesos.", price:"$105"},
  {cat:"hamburguesas", name:"3 Quesos Mega + papas", desc:"Con papas artesanales.", price:"$140"},
  {cat:"hamburguesas", name:"Chesse Melt", desc:"Queso derretido y sabor intenso.", price:"$100"},
  {cat:"hamburguesas", name:"Chesse Melt + papas", desc:"Con papas artesanales.", price:"$135"},
  {cat:"hamburguesas", name:"Camarón Mar y Tierra", desc:"Especial con camarón y carne.", price:"$120"},
  {cat:"hamburguesas", name:"Camarón Mar y Tierra + papas", desc:"Con papas artesanales.", price:"$155"},

  {cat:"zincronizadas", name:"Tradicional House", desc:"Zincronizada tradicional.", price:"$50"},
  {cat:"zincronizadas", name:"Tradicional House + papas", desc:"Con papas artesanales.", price:"$85"},
  {cat:"zincronizadas", name:"Especial", desc:"Zincronizada especial.", price:"$60"},
  {cat:"zincronizadas", name:"Especial + papas", desc:"Con papas artesanales.", price:"$95"},
  {cat:"zincronizadas", name:"3 Quesos Mega", desc:"Extra queso, extra sabor.", price:"$75"},
  {cat:"zincronizadas", name:"3 Quesos Mega + papas", desc:"Con papas artesanales.", price:"$110"},
  {cat:"zincronizadas", name:"Chesse Melt", desc:"Queso fundido estilo house.", price:"$75"},
  {cat:"zincronizadas", name:"Chesse Melt + papas", desc:"Con papas artesanales.", price:"$110"},

  {cat:"tortas", name:"Tradicional Legado", desc:"Torta clásica de la casa.", price:"$70"},
  {cat:"tortas", name:"Tradicional Legado + papas", desc:"Con papas artesanales.", price:"$105"},
  {cat:"tortas", name:"Hawaiana Aloha", desc:"Sabor hawaiano.", price:"$75"},
  {cat:"tortas", name:"Hawaiana Aloha + papas", desc:"Con papas artesanales.", price:"$110"},
  {cat:"tortas", name:"Doble Carne Imperial", desc:"Doble carne.", price:"$90"},
  {cat:"tortas", name:"Doble Carne Imperial + papas", desc:"Con papas artesanales.", price:"$125"},
  {cat:"tortas", name:"Choriqueso", desc:"Chorizo con queso fundido.", price:"$100"},
  {cat:"tortas", name:"Choriqueso + papas", desc:"Con papas artesanales.", price:"$135"},
  {cat:"tortas", name:"Cubana", desc:"Torta cubana completa.", price:"$105"},
  {cat:"tortas", name:"Cubana + papas", desc:"Con papas artesanales.", price:"$140"},

  {cat:"hotdogs", name:"Tradicional", desc:"Hot dog clásico.", price:"$25"},
  {cat:"hotdogs", name:"Tradicional + papas", desc:"Con papas artesanales.", price:"$60"},
  {cat:"hotdogs", name:"Especial", desc:"Hot dog especial.", price:"$50"},
  {cat:"hotdogs", name:"Especial + papas", desc:"Con papas artesanales.", price:"$85"},
  {cat:"hotdogs", name:"Milanesa", desc:"Hot dog con milanesa.", price:"$50"},
  {cat:"hotdogs", name:"Milanesa + papas", desc:"Con papas artesanales.", price:"$85"},
  {cat:"hotdogs", name:"Chicken", desc:"Hot dog de pollo.", price:"$50"},
  {cat:"hotdogs", name:"Chicken + papas", desc:"Con papas artesanales.", price:"$85"},
  {cat:"hotdogs", name:"Super", desc:"Hot dog super cargado.", price:"$50"},
  {cat:"hotdogs", name:"Super + papas", desc:"Con papas artesanales.", price:"$85"},
  {cat:"hotdogs", name:"Crush", desc:"Hot dog con queso, tocino y salsa.", price:"$50"},
  {cat:"hotdogs", name:"Crush + papas", desc:"Con papas artesanales.", price:"$85"},
  {cat:"hotdogs", name:"Culichi", desc:"Hot dog estilo culichi.", price:"$80"},
  {cat:"hotdogs", name:"Culichi + papas", desc:"Con papas artesanales.", price:"$115"},
  {cat:"hotdogs", name:"Camarón Tacubayo", desc:"Especial de camarón.", price:"$85"},
  {cat:"hotdogs", name:"Camarón Tacubayo + papas", desc:"Con papas artesanales.", price:"$120"},

  {cat:"papitas", name:"Francesas artesanal orden", desc:"Papas francesas artesanales.", price:"$60"},
  {cat:"papitas", name:"Francesas artesanal ½ orden", desc:"Media orden.", price:"$35"},
  {cat:"papitas", name:"Queso fundido orden", desc:"Papas con queso fundido.", price:"$75"},
  {cat:"papitas", name:"Queso fundido ½ orden", desc:"Media orden.", price:"$40"},
  {cat:"papitas", name:"Salchipapa orden", desc:"Papas con salchicha.", price:"$75"},
  {cat:"papitas", name:"Salchipapa ½ orden", desc:"Media orden.", price:"$40"},
  {cat:"papitas", name:"Choripapa orden", desc:"Papas con chorizo.", price:"$85"},
  {cat:"papitas", name:"Choripapa ½ orden", desc:"Media orden.", price:"$45"},

  {cat:"alitas", name:"5 piezas", desc:"Sabores: BBQ, Búfalo, Lemon Pepper, Mango Habanero, Red Hot, Valentina o Takis Fuego.", price:"$100"},
  {cat:"alitas", name:"8 piezas", desc:"Elige tu salsa favorita.", price:"$160"},
  {cat:"alitas", name:"17 piezas", desc:"Perfectas para compartir.", price:"$300"},
  {cat:"alitas", name:"24 piezas", desc:"Orden familiar.", price:"$420"},
  {cat:"alitas", name:"30 piezas", desc:"Para la mesa completa.", price:"$500"},

  {cat:"bebidas", name:"Refresco 600 ml vidrio", desc:"Coca-Cola / Fanta fresa / naranja.", price:"$30"},
  {cat:"bebidas", name:"Refresco lata", desc:"Pepsi / Miranda / 7Up / Manzanita Sol / Chiva Cola.", price:"$30"},
  {cat:"bebidas", name:"Jugo del Valle lata", desc:"Bebida fría.", price:"$30"},
  {cat:"bebidas", name:"Botella agua pura", desc:"Agua natural.", price:"$20"},
  {cat:"bebidas", name:"Aguas natural del día", desc:"Bebida natural.", price:"$30"},
  {cat:"bebidas", name:"Jarra agua natural", desc:"Ideal para compartir.", price:"$70"},
  {cat:"bebidas", name:"Mojito de limón", desc:"Coctelería 0% alcohol.", price:"$60"},
  {cat:"bebidas", name:"Mojito de frutos rojos", desc:"Coctelería 0% alcohol.", price:"$60"},
  {cat:"bebidas", name:"Chocolate House", desc:"Bebida caliente.", price:"$50"},
  {cat:"bebidas", name:"Café olla taza", desc:"Café de olla.", price:"$30"},
  {cat:"bebidas", name:"Café de olla termo", desc:"Termo de café.", price:"$90"},
  {cat:"bebidas", name:"Té", desc:"Manzanilla, limón o relajante.", price:"$30"}
];

const grid = document.getElementById("menuGrid");
const tabs = document.querySelectorAll(".tab");
const searchInput = document.getElementById("searchInput");

function categoryName(cat){
  const names = {
    hamburguesas:"Hamburguesas",
    zincronizadas:"Zincronizadas",
    tortas:"Tortas",
    hotdogs:"Hot Dogs",
    papitas:"Papitas",
    alitas:"Alitas",
    bebidas:"Bebidas"
  };
  return names[cat] || cat;
}

function renderMenu(items){
  grid.innerHTML = "";

  if(items.length === 0){
    grid.innerHTML = `<p class="no-results">No encontramos ese producto.</p>`;
    return;
  }

  items.forEach(item => {
    const card = document.createElement("article");
    card.className = "menu-card";
    card.dataset.category = item.cat;

    card.innerHTML = `
      <span class="category">${categoryName(item.cat)}</span>
      <h3>${item.name}</h3>
      <p>${item.desc}</p>
      <div class="price-row">
        <span class="price">${item.price}</span>
        <span class="add">Disponible</span>
      </div>
    `;

    grid.appendChild(card);
  });
}

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    const category = tab.dataset.category;
    searchInput.value = "";

    if(category === "all"){
      renderMenu(menu);
    } else {
      renderMenu(menu.filter(item => item.cat === category));
    }
  });
});

searchInput.addEventListener("input", () => {
  const text = searchInput.value.toLowerCase();

  tabs.forEach(t => t.classList.remove("active"));
  document.querySelector('[data-category="all"]').classList.add("active");

  const filtered = menu.filter(item =>
    item.name.toLowerCase().includes(text) ||
    item.desc.toLowerCase().includes(text) ||
    categoryName(item.cat).toLowerCase().includes(text)
  );

  renderMenu(filtered);
});

window.addEventListener("load", () => {
  renderMenu(menu);

  setTimeout(() => {
    document.getElementById("loader").classList.add("hide");
  }, 900);
});