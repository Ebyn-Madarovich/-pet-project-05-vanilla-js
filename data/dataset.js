const dataset = {
  products: [
    { sku: "P1001", name: "Смартфон Nova X", category: "electronics", price: 54990, cost: 40200, stock: 12, active: true },
    { sku: "P1002", name: "Ноутбук AirBook 14", category: "electronics", price: 89990, cost: 71500, stock: 7, active: true },
    { sku: "P1003", name: "Беспроводные наушники SonicPods", category: "electronics", price: 7990, cost: 4300, stock: 35, active: true },
    { sku: "P1004", name: "Игровая мышь Falcon", category: "electronics", price: 3490, cost: 1800, stock: 40, active: true },
    { sku: "P1005", name: "Механическая клавиатура KeyPro", category: "electronics", price: 6990, cost: 3900, stock: 18, active: true },

    { sku: "P2001", name: "Кружка керамическая White", category: "home", price: 890, cost: 290, stock: 60, active: true },
    { sku: "P2002", name: "Термос SteelHeat", category: "home", price: 2490, cost: 1200, stock: 22, active: true },
    { sku: "P2003", name: "Настольная лампа Glow", category: "home", price: 3190, cost: 1700, stock: 15, active: true },
    { sku: "P2004", name: "Плед Cozy", category: "home", price: 2790, cost: 1400, stock: 10, active: true },

    { sku: "P3001", name: "Футболка Basic Black", category: "clothes", price: 1490, cost: 650, stock: 50, active: true },
    { sku: "P3002", name: "Худи Urban Gray", category: "clothes", price: 4590, cost: 2200, stock: 20, active: true },
    { sku: "P3003", name: "Кроссовки RunFast", category: "clothes", price: 6990, cost: 3900, stock: 14, active: true },

    { sku: "P4001", name: "Книга JavaScript для новичков", category: "books", price: 1290, cost: 500, stock: 80, active: true },
    { sku: "P4002", name: "Книга Алгоритмы на пальцах", category: "books", price: 1590, cost: 700, stock: 55, active: true },

    { sku: "P5001", name: "Рюкзак CityPack", category: "accessories", price: 3990, cost: 2100, stock: 16, active: true },
    { sku: "P5002", name: "Чехол для ноутбука SoftCase", category: "accessories", price: 2190, cost: 1100, stock: 24, active: false }
  ],
  customers: [
    { id: 1, firstName: "Иван", lastName: "Петров", city: "Москва", segment: "regular", registeredAt: "2025-11-10" },
    { id: 2, firstName: "Анна", lastName: "Смирнова", city: "Санкт-Петербург", segment: "vip", registeredAt: "2025-09-23" },
    { id: 3, firstName: "Олег", lastName: "Кузнецов", city: "Казань", segment: "regular", registeredAt: "2025-12-01" },
    { id: 4, firstName: "Мария", lastName: "Волкова", city: "Екатеринбург", segment: "new", registeredAt: "2026-01-15" },
    { id: 5, firstName: "Дмитрий", lastName: "Орлов", city: "Новосибирск", segment: "regular", registeredAt: "2025-10-05" },
    { id: 6, firstName: "Елена", lastName: "Морозова", city: "Самара", segment: "regular", registeredAt: "2025-08-17" },
    { id: 7, firstName: "Артем", lastName: "Федоров", city: "Краснодар", segment: "new", registeredAt: "2026-02-08" },
    { id: 8, firstName: "Светлана", lastName: "Лебедева", city: "Нижний Новгород", segment: "vip", registeredAt: "2025-07-29" }
  ],
  orders: [
    {
      id: 10001,
      customerId: 1,
      createdAt: "2026-03-01",
      status: "completed",
      paymentMethod: "card",
      deliveryCity: "Москва",
      items: [
        { sku: "P1001", quantity: 1, price: 54990, discountPercent: 0 },
        { sku: "P1003", quantity: 1, price: 7990, discountPercent: 10 },
        { sku: "P2001", quantity: 2, price: 890, discountPercent: 0 }
      ]
    },
    {
      id: 10002,
      customerId: 2,
      createdAt: "2026-03-02",
      status: "completed",
      paymentMethod: "card",
      deliveryCity: "Санкт-Петербург",
      items: [
        { sku: "P4001", quantity: 1, price: 1290, discountPercent: 0 },
        { sku: "P4002", quantity: 1, price: 1590, discountPercent: 5 },
        { sku: "P2003", quantity: 1, price: 3190, discountPercent: 0 }
      ]
    },
    {
      id: 10003,
      customerId: 3,
      createdAt: "2026-03-03",
      status: "completed",
      paymentMethod: "cash",
      deliveryCity: "Казань",
      items: [
        { sku: "P3002", quantity: 1, price: 4590, discountPercent: 15 },
        { sku: "P3001", quantity: 2, price: 1490, discountPercent: 0 }
      ]
    },
    {
      id: 10004,
      customerId: 4,
      createdAt: "2026-03-04",
      status: "completed",
      paymentMethod: "card",
      deliveryCity: "Екатеринбург",
      items: [
        { sku: "P1002", quantity: 1, price: 89990, discountPercent: 5 },
        { sku: "P1004", quantity: 1, price: 3490, discountPercent: 0 },
        { sku: "P1005", quantity: 1, price: 6990, discountPercent: 0 }
      ]
    },
    {
      id: 10005,
      customerId: 5,
      createdAt: "2026-03-05",
      status: "cancelled",
      paymentMethod: "card",
      deliveryCity: "Новосибирск",
      items: [
        { sku: "P2002", quantity: 1, price: 2490, discountPercent: 0 },
        { sku: "P2004", quantity: 1, price: 2790, discountPercent: 0 },
        { sku: "P5001", quantity: 1, price: 3990, discountPercent: 0 }
      ]
    },
    {
      id: 10006,
      customerId: 1,
      createdAt: "2026-03-06",
      status: "completed",
      paymentMethod: "sbp",
      deliveryCity: "Москва",
      items: [
        { sku: "P1003", quantity: 2, price: 7990, discountPercent: 5 },
        { sku: "P1004", quantity: 1, price: 3490, discountPercent: 0 }
      ]
    },
    {
      id: 10007,
      customerId: 6,
      createdAt: "2026-03-07",
      status: "completed",
      paymentMethod: "card",
      deliveryCity: "Самара",
      items: [
        { sku: "P3003", quantity: 1, price: 6990, discountPercent: 0 },
        { sku: "P3001", quantity: 1, price: 1490, discountPercent: 0 }
      ]
    },
    {
      id: 10008,
      customerId: 7,
      createdAt: "2026-03-08",
      status: "completed",
      paymentMethod: "card",
      deliveryCity: "Краснодар",
      items: [
        { sku: "P1005", quantity: 1, price: 6990, discountPercent: 10 },
        { sku: "P4001", quantity: 2, price: 1290, discountPercent: 0 }
      ]
    },
    {
      id: 10009,
      customerId: 8,
      createdAt: "2026-03-09",
      status: "returned",
      paymentMethod: "card",
      deliveryCity: "Нижний Новгород",
      items: [
        { sku: "P2001", quantity: 4, price: 890, discountPercent: 0 },
        { sku: "P2002", quantity: 1, price: 2490, discountPercent: 0 }
      ]
    },
    {
      id: 10010,
      customerId: 2,
      createdAt: "2026-03-10",
      status: "completed",
      paymentMethod: "card",
      deliveryCity: "Санкт-Петербург",
      items: [
        { sku: "P1001", quantity: 1, price: 53990, discountPercent: 0 },
        { sku: "P5001", quantity: 1, price: 3990, discountPercent: 20 }
      ]
    },
    {
      id: 10011,
      customerId: 3,
      createdAt: "2026-03-11",
      status: "completed",
      paymentMethod: "cash",
      deliveryCity: "Казань",
      items: [
        { sku: "P3002", quantity: 1, price: 4590, discountPercent: 0 },
        { sku: "P3003", quantity: 1, price: 6990, discountPercent: 10 },
        { sku: "P2004", quantity: 1, price: 2790, discountPercent: 0 }
      ]
    },
    {
      id: 10012,
      customerId: 4,
      createdAt: "2026-03-12",
      status: "completed",
      paymentMethod: "sbp",
      deliveryCity: "Екатеринбург",
      items: [
        { sku: "P4002", quantity: 3, price: 1590, discountPercent: 0 },
        { sku: "P2001", quantity: 1, price: 890, discountPercent: 0 }
      ]
    },
    {
      id: 10013,
      customerId: 5,
      createdAt: "2026-03-13",
      status: "completed",
      paymentMethod: "card",
      deliveryCity: "Новосибирск",
      items: [
        { sku: "P1003", quantity: 1, price: 7990, discountPercent: 0 },
        { sku: "P1004", quantity: 2, price: 3490, discountPercent: 0 },
        { sku: "P3001", quantity: 1, price: 1490, discountPercent: 5 }
      ]
    },
    {
      id: 10014,
      customerId: 6,
      createdAt: "2026-03-14",
      status: "completed",
      paymentMethod: "card",
      deliveryCity: "Самара",
      items: [
        { sku: "P1002", quantity: 1, price: 89990, discountPercent: 0 }
      ]
    },
    {
      id: 10015,
      customerId: 7,
      createdAt: "2026-03-15",
      status: "completed",
      paymentMethod: "sbp",
      deliveryCity: "Краснодар",
      items: [
        { sku: "P2003", quantity: 1, price: 3190, discountPercent: 0 },
        { sku: "P2004", quantity: 2, price: 2790, discountPercent: 10 },
        { sku: "P4001", quantity: 1, price: 1290, discountPercent: 0 }
      ]
    },
    {
      id: 10016,
      customerId: 8,
      createdAt: "2026-03-16",
      status: "completed",
      paymentMethod: "card",
      deliveryCity: "Нижний Новгород",
      items: [
        { sku: "P3003", quantity: 2, price: 6990, discountPercent: 0 },
        { sku: "P5001", quantity: 1, price: 3990, discountPercent: 0 }
      ]
    },
    {
      id: 10017,
      customerId: 1,
      createdAt: "2026-03-17",
      status: "completed",
      paymentMethod: "cash",
      deliveryCity: "Москва",
      items: [
        { sku: "P1004", quantity: 3, price: 3490, discountPercent: 0 },
        { sku: "P4002", quantity: 1, price: 1590, discountPercent: 0 }
      ]
    },
    {
      id: 10018,
      customerId: 2,
      createdAt: "2026-03-18",
      status: "cancelled",
      paymentMethod: "card",
      deliveryCity: "Санкт-Петербург",
      items: [
        { sku: "P3002", quantity: 2, price: 4590, discountPercent: 0 },
        { sku: "P2002", quantity: 1, price: 2490, discountPercent: 0 }
      ]
    },
    {
      id: 10019,
      customerId: 3,
      createdAt: "2026-03-19",
      status: "completed",
      paymentMethod: "sbp",
      deliveryCity: "Казань",
      items: [
        { sku: "P1003", quantity: 1, price: 7990, discountPercent: 0 },
        { sku: "P2001", quantity: 2, price: 890, discountPercent: 0 },
        { sku: "P4001", quantity: 1, price: 1290, discountPercent: 0 }
      ]
    },
    {
      id: 10020,
      customerId: 4,
      createdAt: "2026-03-20",
      status: "completed",
      paymentMethod: "card",
      deliveryCity: "Екатеринбург",
      items: [
        { sku: "P1001", quantity: 1, price: 54990, discountPercent: 10 },
        { sku: "P3001", quantity: 3, price: 1490, discountPercent: 0 },
        { sku: "P2003", quantity: 1, price: 3190, discountPercent: 0 }
      ]
    }
  ]
};