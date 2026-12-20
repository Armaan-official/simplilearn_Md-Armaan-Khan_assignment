const EventEmitter = require('events');

const orderEmitter = new EventEmitter();

function payment(orderId, product, amount) {
    console.log(`Payment: of ${amount} received for order ${orderId}`);
}

function inventory(orderId, product, amount) {
    console.log(`Inventory updated for ${product} (order) ${orderId}`);
}


function customer(orderId, product, amount) {
    console.log(`Order ${orderId} placed`)
}

function firstOrder(orderId, product, amount) {
    console.log('This is you first order');
}

function cancelOrder(orderId, product, amount) {
    console.log(`Order ${orderId} cancelle`)
}

orderEmitter.on('orderPlaced', payment);
orderEmitter.on('orderPlaced', inventory);
orderEmitter.on('orderPlaced', customer);

orderEmitter.once('orderPlaced', firstOrder);

orderEmitter.on('orderCancelled', cancelOrder);
console.log('orderPlaced listeners:',  orderEmitter.listenerCount('orderPlaced'));
console.log('orderCancelled listeners:',  orderEmitter.listenerCount('orderCancelled'));

orderEmitter.emit('orderPlaced', 101, 'Laptop', 55000);

console.log('orderPlaced listener:', orderEmitter.listenerCount('orderPlaced'));

orderEmitter.removeListener('orderPlaced', inventory);
console.log('orderPlaced listeners:', orderEmitter.listenerCount('orderPlaced'));

orderEmitter.emit('orderPlaced', 102, 'Phone', 25000);
orderEmitter.emit('orderCancelled', 102, 'Phone', 25000);

const total = orderEmitter.listenerCount('orderPlaced') + orderEmitter.listenerCount('orderCancelled');
console.log('Total listeners:', total);

