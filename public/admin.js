document.addEventListener('DOMContentLoaded', () => {
    loadOrders();
    loadMessages();
});

async function loadOrders() {
    const ordersList = document.getElementById('orders-list');
    const ordersCount = document.getElementById('orders-count');
    
    try {
       
        const response = await fetch('/api/orders');
        const orders = await response.json();
        
        ordersCount.innerText = orders.length;

        if (orders.length === 0) {
            ordersList.innerHTML = '<p class="empty-msg">No orders found.</p>';
            return;
        }

        orders.sort((a, b) => b.id - a.id); 

        let html = '';
        orders.forEach(order => {
            let itemsHtml = '<ul class="order-items">';
            order.items.forEach(item => {
                itemsHtml += `<li><span>${item.name}</span> <span>$${item.price}</span></li>`;
            });
            itemsHtml += '</ul>';

            html += `
                <div class="item-card">
                    <div class="item-header">
                        <span>Order #${order.id.toString().slice(-6)}</span>
                        <span>${order.date}</span>
                    </div>
                    <div class="item-content">
                        ${itemsHtml}
                        <div class="total-price">Total: $${order.total}</div>
                    </div>
                </div>
            `;
        });

        ordersList.innerHTML = html;
    } catch (error) {
        console.error("Error loading orders:", error);
        ordersList.innerHTML = '<p class="empty-msg" style="color:red;">Error loading orders from server.</p>';
    }
}

async function loadMessages() {
    const messagesList = document.getElementById('messages-list');
    const messagesCount = document.getElementById('messages-count');
    
    try {
        
        const response = await fetch('/api/messages');
        const messages = await response.json();
        
        messagesCount.innerText = messages.length;

        if (messages.length === 0) {
            messagesList.innerHTML = '<p class="empty-msg">No messages or reservations found.</p>';
            return;
        }

        messages.sort((a, b) => b.id - a.id); 

        let html = '';
        messages.forEach(msg => {
            html += `
                <div class="item-card">
                    <div class="item-header">
                        <strong>${msg.name}</strong>
                        <span>${msg.submittedAt}</span>
                    </div>
                    <div class="item-content">
                        <p><i class="fa-regular fa-envelope"></i> ${msg.email}</p>
                        <p><i class="fa-solid fa-users"></i> ${msg.persons} Persons</p>
                        <p><i class="fa-regular fa-calendar"></i> ${msg.date} at ${msg.time}</p>
                        ${msg.message ? `<p style="margin-top:0.5rem; padding:0.5rem; background:#f4f4f5; border-radius:4px;">"${msg.message}"</p>` : ''}
                    </div>
                </div>
            `;
        });

        messagesList.innerHTML = html;
    } catch (error) {
        console.error("Error loading messages:", error);
        messagesList.innerHTML = '<p class="empty-msg" style="color:red;">Error loading messages from server.</p>';
    }
}