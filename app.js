// SERVICE WORKER REGISTRATION
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('service-worker.js')
        .then(reg => console.log("Service Worker Registered"))
        .catch(err => console.log("SW Error:", err));
    });
}

// Notification Button Logic
const notifyBtn = document.getElementById("notifyBtn");

notifyBtn.addEventListener("click", () => {
    if (Notification.permission === "granted") {
        sendDemoNotification();
    } else {
        Notification.requestPermission().then(permission => {
            if (permission === "granted") {
                sendDemoNotification();
            }
        });
    }
});

function sendDemoNotification() {
    new Notification("BabyBliss 💗", {
        body: "New baby products are now available!",
        icon: "https://i.ibb.co/8Nx6khy/baby-soap.jpg",
    });
}
