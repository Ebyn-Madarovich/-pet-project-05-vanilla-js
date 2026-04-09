//      Что далось наиболее тяжело: 
// 1. Тяжело самому формулировать и составлять, какие данные должны входить в финальные отчёты блоков
// 2. весь второй блок с аналитикой продуктов, особенно Непроданные продукты функция computeUnsold. 
// Нужно было найти более чистое решение через предварительный сбор всех проданных sku в объект, а потом уже сравнить его со списком всех товаров 



// Система аналитики продаж интернет-магазина (MVP) //

// ========================================
// ========================================
// 1. DATA данные
// ========================================
// ========================================

const data = dataset;
console.log("data", data);
const {products, customers, orders} = data;

if (!data
    || !Array.isArray(products)
    || !Array.isArray(customers)
    || !Array.isArray(orders)
    || products.length === 0
    || customers.length === 0
    || orders.length === 0
) {
    throw new Error('Некорректные входные данные')
}



// ========================================
// ========================================
// 2. HELPERS / BASE FUNCTIONS
// ========================================
// ========================================

// --------------------
// СЛОВАРИ
// --------------------

// buildProductIndex Создаю словарь. В виде объекта со свойствами, чтобы была возможность  быстро обратиться к продукту в значении свойства по ключу
const productIndex = buildProductIndex(products);
const completedOrders = getCompletedOrders(orders);


function buildProductIndex(products) { 
    const productIndex = products.map(product => {
        return [product.sku, product]
    });
    return Object.fromEntries(productIndex);
}
// console.log("productIndex", buildProductIndex(products));


// фильтрую только выполненные заказы по бизнес-правилу
function getCompletedOrders(orders) {
    const completedOrders = orders.filter(order => {
        return order.status === "completed";
    });
    return completedOrders;
}
// console.log("completedOrders", completedOrders);



// --------------------
// SUMMARY
// --------------------


// Выручку ОДНОГО заказа --------------------------------------------------------------------------------
function calculateOrderRevenue(order) {
    const orderRevenue = order.items.reduce((acc, item) => {
        const discountedPrice = item.price * (1 - item.discountPercent / 100);
        return acc + item.quantity * discountedPrice;
    },0);
    return orderRevenue;
}
// console.log("Выручка одного конкретного заказа (orderRevenue[0]):", calculateOrderRevenue(completedOrders[0]))


// Выручка (сумма всех completed заказов) --------------------------------------------------------------------------------
function calculateTotalRevenue(orders) {
    return orders.reduce((acc, order) => {
        return acc + calculateOrderRevenue(order)
    }, 0);
}
// const totalRevenue = calculateTotalRevenue(completedOrders); // SUMMARY.TOTALREVENUE
// console.log("Общая выручка всех завершенных заказов (totalRevenue):", totalRevenue);


// Прибыль (выручка минус себестоимость) --------------------------------------------------------------------------------
function calculateTotalProfit(productIndex, orders) { 
    const totalCost = orders.reduce((acc, order) => {
        const orderCost = order.items.reduce((acc, item) => {
            return acc + productIndex[item.sku].cost * item.quantity
        },0)
        // console.log("orderCost:", orderCost)
        return acc + orderCost
    },0)
    return calculateTotalRevenue(orders) - totalCost;
}
// const totalProfit = calculateTotalProfit(completedOrders, totalRevenue);
// console.log("Общая прибыль всех завершенных заказов (totalProfit):", totalProfit)


// Общее количество заказов по каждому статусу --------------------------------------------------------------------------------
function countOrdersByStatus(orders) {
    let total = 0;
    let completed = 0;
    let cancelled = 0;
    let returned = 0;
    orders.forEach(order =>{
        total++
        if (order.status === "completed") {
            completed++
        } else if (order.status === "cancelled") {
            cancelled++
        } else if (order.status === "returned") {
            returned++
        }
    })
    return {
        total,
        completed,
        cancelled,
        returned,
    }
}
// const ordersStatus = countOrdersByStatus(orders)
// console.log("Общее количество заказов по каждому статусу (ordersStatus):", ordersStatus)


// calculateSummary --------------------------------------------------------------------------------
function calculateSummary(productIndex, orders, completedOrders) {
    const ordersStatus = countOrdersByStatus(orders);
    const totalRevenue = calculateTotalRevenue(completedOrders);
    const totalProfit = calculateTotalProfit(productIndex, completedOrders);

    return {
        totalOrders: ordersStatus.total,
        completedOrders: ordersStatus.completed,
        cancelledOrders: ordersStatus.cancelled,
        returnedOrders: ordersStatus.returned,
        totalRevenue: +totalRevenue.toFixed(2),
        totalProfit: +totalProfit.toFixed(2),
        averageCheck: +(totalRevenue / completedOrders.length).toFixed(2),
    };
}
// const summary = calculateSummary(productIndex, orders, completedOrders);
// console.log("summary", summary);



// ========================================
// ========================================
// 3. ANALYTICS     Функции блоков аналитики
// ========================================
// ========================================


// --------------------
// PRODUCTS ANALYTICS
// --------------------


// Топ продуктов по КОЛИЧЕСТВУ проданных единиц --------------------------------------------------------------------------------
function computeTopByQuantity(productIndex, completedOrders) {

    const productTopByQuantityRaw = {};

    completedOrders.forEach(order => {
        order.items.forEach(item => {
            if(productTopByQuantityRaw[item.sku] === undefined) {
                productTopByQuantityRaw[item.sku] = 0;
            }
            
            productTopByQuantityRaw[item.sku] += item.quantity
        })
    })

    const productTopByQuantity = Object.entries(productTopByQuantityRaw)
    .map(item => {
        return {
            sku: item[0],
            name: productIndex[item[0]].name,
            quantitySold: item[1],
        }
    })
    .sort((a, b) => b.quantitySold - a.quantitySold)
    .slice(0, 5);

    return productTopByQuantity
}
// const topByQuantity = computeTopByQuantity(productIndex, completedOrders)
// console.log("topByQuantity:", topByQuantity)


// Топ продуктов по ВЫРУЧКЕ --------------------------------------------------------------------------------
function computeTopByRevenue(productIndex, completedOrders) {

    const computeTopByRevenueRaw = {};

    completedOrders.forEach(order => {
        order.items.forEach(item => {
            if(computeTopByRevenueRaw[item.sku] === undefined) {
                computeTopByRevenueRaw[item.sku] = 0;
            }
            
            computeTopByRevenueRaw[item.sku] += item.price * item.quantity * (1 - item.discountPercent / 100)
        })
    })

    const topByRevenue = Object.entries(computeTopByRevenueRaw)
    .map(item => {
        return {
            sku: item[0],
            name: productIndex[item[0]].name,
            revenue: +item[1].toFixed(2),
        }
    })
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);
    
    return topByRevenue
}
// const topByRevenue = computeTopByRevenue(productIndex, completedOrders)
// console.log("topByRevenue:", topByRevenue)


// Непроданные продукты (ни разу не заказаны) --------------------------------------------------------------------------------
function computeUnsold(productIndex, completedOrders) {

    const unsoldProductsRaw = {}

    for(let i in productIndex) {
        let wasSold = false;
        completedOrders.forEach(order => {
            order.items.forEach(item =>{
                if (item.sku === i) {
                    wasSold = true
                }
            })
        })
        if (wasSold === false) {
            if(unsoldProductsRaw[i] === undefined) {
                unsoldProductsRaw[i] = productIndex[i].name;
            }
        }
    }

    const unsoldProducts = Object.entries(unsoldProductsRaw).map(item => {
        return {
            sku: item[0],
            name: item[1],
        }
    })
    return unsoldProducts
}
// const unsold = computeUnsold (productIndex, completedOrders)
// console.log("Непроданные продукты (unsold):", unsold)


// Выручка по категориям (массив с суммами по категориям) --------------------------------------------------------------------------------
function computeByCategory(productIndex, completedOrders) {
    const soldByCategoryRaw = {}

    completedOrders.forEach(order => {
        order.items.forEach(item => {
            let key = productIndex[item.sku].category;
            if(soldByCategoryRaw[key] === undefined) {
                soldByCategoryRaw[key] = 0;
            }
            soldByCategoryRaw[key] += item.price * item.quantity * (1 - item.discountPercent / 100)
        })
    })

    const soldByCategory = Object.entries(soldByCategoryRaw)
    .map(item => {
        return {
            category: item[0],
            revenue: +item[1].toFixed(2),
        }
    })

    return soldByCategory

}
// const byCategory = computeByCategory(productIndex, completedOrders)
// console.log("byCategory", byCategory)


// calculateProductAnalytics --------------------------------------------------------------------------------
function calculateProductAnalytics(productIndex, completedOrders) {
    const topByQuantity = computeTopByQuantity(productIndex, completedOrders);
    const topByRevenue = computeTopByRevenue(productIndex, completedOrders);
    const unsold = computeUnsold(productIndex, completedOrders);
    const byCategory = computeByCategory(productIndex, completedOrders);

    return {
        topByQuantity,
        topByRevenue,
        unsold,
        byCategory,
    };
}
// console.log("productsAnalytics", calculateProductAnalytics(productIndex, completedOrders))


// --------------------
// ORDERS ANALYTICS
// --------------------


// biggest --------------------------------------------------------------------------------
function computeBiggestOrder(completedOrders) {
    const formattedCompletedOrders = completedOrders
    .map(order => {
        return {
            orderId: order.id,
            customerId: order.customerId,
            revenue: calculateOrderRevenue(order)
        }
    })
    .sort((a, b) => {
        return b.revenue - a.revenue
    })
    return formattedCompletedOrders[0]
}
// console.log("computeBiggestOrder", computeBiggestOrder(completedOrders))


// byStatus --------------------------------------------------------------------------------
function computeByStatus(orders) {
    const ordersStatus = countOrdersByStatus(orders);

    return [
        { status: "completed", count: ordersStatus.completed },
        { status: "cancelled", count: ordersStatus.cancelled },
        { status: "returned", count: ordersStatus.returned },
    ];
}
// console.log("computeByStatus", computeByStatus(orders))


// byPaymentMethod --------------------------------------------------------------------------------
function computePaymentMethod(orders) {
    const paymentMethodStatisticsRaw = {}
    orders.forEach(order => {
        if (paymentMethodStatisticsRaw[order.paymentMethod] === undefined) {
            paymentMethodStatisticsRaw[order.paymentMethod] = 0
        }
        paymentMethodStatisticsRaw[order.paymentMethod] += 1
    })

    const paymentMethodStatistics = Object.entries(paymentMethodStatisticsRaw).map(item => {
        return {
            paymentMethod: item[0],
            count: item[1],
        }
    })

    return paymentMethodStatistics
}
// console.log("computePaymentMethod", computePaymentMethod(orders))


// calculateOrderAnalytics(data) --------------------------------------------------------------------------------
function calculateOrderAnalytics (orders, completedOrders) {
    const biggest = computeBiggestOrder(completedOrders);
    const byStatus = computeByStatus(orders);
    const byPaymentMethod = computePaymentMethod(orders);
    return {
        biggest,
        byStatus,
        byPaymentMethod,
    }
}
// console.log("orderAnalytics", calculateOrderAnalytics (orders, completedOrders))



// ========================================
// ========================================
// 4. REPORT        Главная функция-сборщик
// ========================================
// ========================================

function createReport(data) {
    const {products, orders} = data;
    const productIndex = buildProductIndex(products);
    const completedOrders = getCompletedOrders(orders);

    const summary = calculateSummary(productIndex, orders, completedOrders);
    const productsAnalytics = calculateProductAnalytics(productIndex, completedOrders);
    const ordersAnalytics = calculateOrderAnalytics(orders, completedOrders);

    return {
        summary,
        products: productsAnalytics,
        orders: ordersAnalytics,
    }
}