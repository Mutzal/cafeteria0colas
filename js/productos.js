/* js/productos.js */

const inventarioProductos = [
    // ==========================================
    // ☕ BEBIDAS CALIENTES (IDs 100-199)
    // ==========================================
    { id: 101, nombre: "Café Americano", precio: 15.00, categoria: "bebidas", tipo: "caliente", icono: "bi-cup-hot-fill", desc: "Espresso con agua caliente." },
    { id: 102, nombre: "Cappuccino", precio: 20.00, categoria: "bebidas", tipo: "caliente", icono: "bi-cup-fill", desc: "Espresso, leche y mucha espuma." },
    { id: 103, nombre: "Café Latte", precio: 22.00, categoria: "bebidas", tipo: "caliente", icono: "bi-cup", desc: "Más leche vaporizada, menos espuma." },
    { id: 104, nombre: "Mochaccino", precio: 24.00, categoria: "bebidas", tipo: "caliente", icono: "bi-cup-hot", desc: "Con jarabe de chocolate." },
    { id: 105, nombre: "Espresso Doble", precio: 18.00, categoria: "bebidas", tipo: "caliente", icono: "bi-circle-fill", desc: "Carga intensa de café puro." },
    { id: 106, nombre: "Chocolate Artesanal", precio: 20.00, categoria: "bebidas", tipo: "caliente", icono: "bi-heart-fill", desc: "Con leche o agua." },
    { id: 107, nombre: "Chai Latte", precio: 25.00, categoria: "bebidas", tipo: "caliente", icono: "bi-flower1", desc: "Té especiado con leche." },
    { id: 108, nombre: "Macchiato", precio: 18.00, categoria: "bebidas", tipo: "caliente", icono: "bi-cup", desc: "Espresso manchado con leche." },
    { id: 109, nombre: "Té Variado", precio: 12.00, categoria: "bebidas", tipo: "caliente", icono: "bi-droplet-fill", desc: "Manzanilla, Negro, Verde." },
    { id: 110, nombre: "Café con Leche", precio: 15.00, categoria: "bebidas", tipo: "caliente", icono: "bi-cup-fill", desc: "El clásico de siempre." },

    // ==========================================
    // ❄️ BEBIDAS FRÍAS (IDs 200-299)
    // ==========================================
    { id: 201, nombre: "Iced Coffee", precio: 18.00, categoria: "bebidas", tipo: "fria", icono: "bi-cup-straw", desc: "Café frío con hielo." },
    { id: 202, nombre: "Frappé Clásico", precio: 25.00, categoria: "bebidas", tipo: "fria", icono: "bi-snow", desc: "Granizado cremoso de café." },
    { id: 203, nombre: "Frappé Moka", precio: 28.00, categoria: "bebidas", tipo: "fria", icono: "bi-suit-heart-fill", desc: "Con chocolate y crema batida." },
    { id: 204, nombre: "Frappé Caramelo", precio: 28.00, categoria: "bebidas", tipo: "fria", icono: "bi-star-fill", desc: "Dulce toque de caramelo." },
    { id: 205, nombre: "Frappé Cookies", precio: 30.00, categoria: "bebidas", tipo: "fria", icono: "bi-cookie", desc: "Base de galleta oreo." },
    { id: 206, nombre: "Licuado Natural", precio: 15.00, categoria: "bebidas", tipo: "fria", icono: "bi-basket-fill", desc: "Fresa, Banano, Papaya o Melón." },
    { id: 207, nombre: "Limonada", precio: 15.00, categoria: "bebidas", tipo: "fria", icono: "bi-droplet-half", desc: "Con soda o agua (Frozen opcional)." },
    { id: 208, nombre: "Naranjada", precio: 15.00, categoria: "bebidas", tipo: "fria", icono: "bi-sun-fill", desc: "Jugo natural con soda." },
    { id: 209, nombre: "Soda Italiana", precio: 22.00, categoria: "bebidas", tipo: "fria", icono: "bi-glass-citrus", desc: "Sabores: Fresa, Mora, Melocotón." },
    { id: 210, nombre: "Granizada Café", precio: 10.00, categoria: "bebidas", tipo: "fria", icono: "bi-cup-straw", desc: "Hielo picado con esencia de café." },

    // ==========================================
    // 🍳 DESAYUNOS (IDs 300-399)
    // ==========================================
    { id: 301, nombre: "Desayuno Chapín", precio: 35.00, categoria: "desayunos", tipo: "plato", icono: "bi-egg-fried", desc: "Huevos, frijoles, plátanos, crema." },
    { id: 302, nombre: "Americano", precio: 40.00, categoria: "desayunos", tipo: "plato", icono: "bi-flag-fill", desc: "Huevos, tocino, hashbrowns." },
    { id: 303, nombre: "Panqueques", precio: 30.00, categoria: "desayunos", tipo: "plato", icono: "bi-circle", desc: "Con miel de abeja o maple." },
    { id: 304, nombre: "Omelette", precio: 35.00, categoria: "desayunos", tipo: "plato", icono: "bi-egg-fill", desc: "Jamón y queso o vegetales." },
    { id: 305, nombre: "Avena (Mosh)", precio: 15.00, categoria: "desayunos", tipo: "plato", icono: "bi-cup-hot", desc: "Caliente con leche y canela." },
    { id: 306, nombre: "Bowl de Frutas", precio: 25.00, categoria: "desayunos", tipo: "plato", icono: "bi-lightning-fill", desc: "Fruta fresca, yogurt y granola." },
    { id: 307, nombre: "French Toast", precio: 30.00, categoria: "desayunos", tipo: "plato", icono: "bi-bread-slice", desc: "Pan tostado con huevo y canela." },
    { id: 308, nombre: "Burrito", precio: 20.00, categoria: "desayunos", tipo: "plato", icono: "bi-check-circle-fill", desc: "Huevo, frijol y salsa en tortilla." },
    { id: 309, nombre: "Huevos Rancheros", precio: 35.00, categoria: "desayunos", tipo: "plato", icono: "bi-egg", desc: "Bañados en salsa roja natural." },
    { id: 310, nombre: "Ligero", precio: 25.00, categoria: "desayunos", tipo: "plato", icono: "bi-feather", desc: "Huevo duro, pan integral y fruta." },

    // ==========================================
    // 🍔 ALMUERZOS (IDs 400-499)
    // ==========================================
    { id: 401, nombre: "Hamburguesa", precio: 45.00, categoria: "almuerzos", tipo: "plato", icono: "bi-list", desc: "Carne de res, queso y papas." },
    { id: 402, nombre: "Club Sandwich", precio: 40.00, categoria: "almuerzos", tipo: "plato", icono: "bi-layers-fill", desc: "Pollo, jamón, tocino y vegetales." },
    { id: 403, nombre: "Panini Pollo", precio: 38.00, categoria: "almuerzos", tipo: "plato", icono: "bi-layout-sidebar", desc: "Pechuga, queso y pesto." },
    { id: 404, nombre: "Ensalada César", precio: 35.00, categoria: "almuerzos", tipo: "plato", icono: "bi-flower2", desc: "Lechuga, aderezo, pollo y crotones." },
    { id: 405, nombre: "Pasta Alfredo", precio: 42.00, categoria: "almuerzos", tipo: "plato", icono: "bi-cloud-haze2-fill", desc: "Salsa blanca cremosa con pollo." },
    { id: 406, nombre: "Quesadillas", precio: 35.00, categoria: "almuerzos", tipo: "plato", icono: "bi-pie-chart-fill", desc: "Pollo o Res, con guacamole." },
    { id: 407, nombre: "Wrap de Atún", precio: 32.00, categoria: "almuerzos", tipo: "plato", icono: "bi-file-text-fill", desc: "Fresco y saludable." },
    { id: 408, nombre: "Nachos Supremos", precio: 40.00, categoria: "almuerzos", tipo: "plato", icono: "bi-triangle-fill", desc: "Queso derretido, carne y jalapeños." },
    { id: 409, nombre: "Sopa del Día", precio: 20.00, categoria: "almuerzos", tipo: "plato", icono: "bi-bucket-fill", desc: "Crema de verduras o pollo." },
    { id: 410, nombre: "Tacos de Pollo", precio: 30.00, categoria: "almuerzos", tipo: "plato", icono: "bi-moon-fill", desc: "Estilo flautas con repollo y salsa." },

    // ==========================================
    // 🍰 POSTRES (IDs 600-699)
    // ==========================================
    { id: 601, nombre: "Pastel de Choco", precio: 20.00, categoria: "postres", tipo: "pastel", icono: "bi-cake2-fill", desc: "Porción húmeda y deliciosa." },
    { id: 602, nombre: "Cheesecake", precio: 25.00, categoria: "postres", tipo: "pastel", icono: "bi-heart-half", desc: "Con mermelada de fresa." },
    { id: 603, nombre: "Tres Leches", precio: 22.00, categoria: "postres", tipo: "pastel", icono: "bi-droplet-fill", desc: "El postre clásico." },
    { id: 604, nombre: "Pie de Queso", precio: 18.00, categoria: "postres", tipo: "pastel", icono: "bi-pie-chart", desc: "Suave y cremoso." },
    { id: 605, nombre: "Brownie", precio: 15.00, categoria: "postres", tipo: "pastel", icono: "bi-square-fill", desc: "Con nueces (Helado opcional)." },
    { id: 606, nombre: "Galleta Gigante", precio: 10.00, categoria: "postres", tipo: "pastel", icono: "bi-circle", desc: "Chispas de chocolate." },
    { id: 607, nombre: "Muffin", precio: 12.00, categoria: "postres", tipo: "pastel", icono: "bi-star", desc: "Vainilla, Chocolate o Arándanos." },
    { id: 608, nombre: "Donas", precio: 10.00, categoria: "postres", tipo: "pastel", icono: "bi-circle-fill", desc: "Glaseadas o rellenas." },
    { id: 609, nombre: "Crepa Dulce", precio: 25.00, categoria: "postres", tipo: "pastel", icono: "bi-cone-striped", desc: "Nutella, banano y fresa." },
    { id: 610, nombre: "Flan Antigueño", precio: 15.00, categoria: "postres", tipo: "pastel", icono: "bi-egg-fill", desc: "Receta casera con caramelo." },

    // ==========================================
    // 🥨 SNACKS (IDs 500-599)
    // ==========================================
    { id: 501, nombre: "Croissant", precio: 15.00, categoria: "snacks", tipo: "reposteria", icono: "bi-moon", desc: "Jamón y queso gratinado." },
    { id: 502, nombre: "Bagel Cream Cheese", precio: 18.00, categoria: "snacks", tipo: "reposteria", icono: "bi-record-circle", desc: "Tostado con queso crema." },
    { id: 503, nombre: "Deditos de Queso", precio: 25.00, categoria: "snacks", tipo: "fritura", icono: "bi-pause-fill", desc: "Mozzarella empanizado." },
    { id: 504, nombre: "Papas Fritas", precio: 15.00, categoria: "snacks", tipo: "fritura", icono: "bi-grid-3x3", desc: "Sazonadas con paprika." },
    { id: 505, nombre: "Aros de Cebolla", precio: 20.00, categoria: "snacks", tipo: "fritura", icono: "bi-circle", desc: "Crujientes con aderezo." },
    { id: 506, nombre: "Empanada", precio: 12.00, categoria: "snacks", tipo: "reposteria", icono: "bi-caret-up-fill", desc: "Rellena de pollo o carne." },
    { id: 507, nombre: "Pastelito", precio: 8.00, categoria: "snacks", tipo: "reposteria", icono: "bi-triangle", desc: "Relleno de piña caliente." },
    { id: 508, nombre: "Tostadas (3)", precio: 15.00, categoria: "snacks", tipo: "antojito", icono: "bi-circle-half", desc: "Frijol, salsa y guacamole." },
    { id: 509, nombre: "Chuchitos (2)", precio: 10.00, categoria: "snacks", tipo: "antojito", icono: "bi-box-seam", desc: "Tradicionales con salsa y queso." },
    { id: 510, nombre: "Pan con Pollo", precio: 15.00, categoria: "snacks", tipo: "antojito", icono: "bi-egg-fill", desc: "Estilo refacción escolar." }
];