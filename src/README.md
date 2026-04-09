const report = {
  summary: {
    totalOrders: 0,          // количество заказов (всех)
    completedOrders: 0,     // количество completed заказов
    cancelledOrders: 0,     // количество cancelled заказов
    returnedOrders: 0,      // количество returned заказов
    totalRevenue: 0,        // выручка (сумма всех completed заказов)
    totalProfit: 0,         // прибыль (выручка минус себестоимость)
    averageCheck: 0         // средний чек (выручка / completedOrders)
  },

  products: {
    topByQuantity: [],      // топ продуктов по количеству проданных единиц
    topByRevenue: [],       // топ продуктов по выручке
    unsold: [],             // непроданные продукты (ни разу не заказаны)
    byCategory: []          // выручка по категориям (массив с суммами по категориям)
  },

  orders: {
    biggest: null,          // самый дорогой completed заказ (объект заказа или сумма)
    byStatus: [],           // количество заказов по статусам (completed, cancelled, returned)
    byPaymentMethod: []     // количество заказов по способам оплаты (card, cash, etc.)
  }
};

// ===== PRODUCTS =====
const product = {
  sku: "P1001",          // уникальный код товара
  name: "Смартфон Nova X", // название товара
  category: "electronics", // категория (например electronics, home и т.д.)
  price: 54990,           // текущая цена продажи
  cost: 40200,            // себестоимость (за сколько закупили)
  stock: 12,              // остаток на складе (сколько штук есть)
  active: true            // активен ли товар (можно ли продавать)
};


// ===== CUSTOMERS =====
const customer = {
  id: 1,                         // уникальный id клиента
  firstName: "Иван",            // имя
  lastName: "Петров",           // фамилия
  city: "Москва",               // город клиента
  segment: "regular",           // сегмент (new / regular / vip)
  registeredAt: "2025-11-10"    // дата регистрации
};


// ===== ORDERS =====
const order = {
  id: 10001,                    // id заказа
  customerId: 1,                // id клиента (кто сделал заказ)
  createdAt: "2026-03-01",      // дата создания заказа
  status: "completed",          // статус (например completed, pending)
  paymentMethod: "card",        // способ оплаты (card, cash и т.д.)
  deliveryCity: "Москва",       // город доставки

  items: [                      // список товаров в заказе
    {
      sku: "P1001",             // код товара
      quantity: 1,              // количество
      price: 54990,             // цена на момент покупки
      discountPercent: 0        // скидка в процентах
    },
    {
      sku: "P1003",
      quantity: 1,
      price: 7990,
      discountPercent: 10
    }
  ]
};


// ===== ORDER ITEM (одна позиция отдельно) =====
const orderItem = {
  sku: "P1003",         // код товара
  quantity: 2,          // сколько купили
  price: 7990,          // цена за единицу на момент покупки
  discountPercent: 5    // скидка (%)
};
