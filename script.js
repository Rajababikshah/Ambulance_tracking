// Simulated smart emergency response frontend logic

const notifications = document.getElementById('notifications');
const ambulanceStatus = document.getElementById('ambulanceStatus');
const hospitalStatus = document.getElementById('hospitalStatus');
const detectBtn = document.getElementById('detectBtn');
const reportBtn = document.getElementById('reportBtn');
const gpsInput = document.getElementById('gpsInput');
const routeInfo = document.getElementById('routeInfo');
const chatPanel = document.getElementById('chatPanel');
const chatInput = document.getElementById('chatInput');
const sendChat = document.getElementById('sendChat');

// Track last notification to avoid duplicates
let lastNotification = '';
let notificationSet = new Set();

function getTimeString() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

function addNotification(msg) {
    if (notificationSet.has(msg)) return;
    notificationSet.add(msg);
    const li = document.createElement('li');
    li.innerHTML = `<span class="notif-msg">${msg}</span><span class="notif-time">${getTimeString()}</span>`;
    notifications.appendChild(li);
}

function clearNotifications() {
    notifications.innerHTML = '';
    notificationSet.clear();
}

function simulateAmbulanceFlow() {
    clearNotifications();
    ambulanceStatus.textContent = 'Assigning nearest ambulance...';
    addNotification('Accident detected! Assigning ambulance.');
    setTimeout(() => {
        ambulanceStatus.textContent = 'Ambulance A101 assigned. Status: En Route';
        addNotification('Ambulance A101 assigned and dispatched.');
        hospitalStatus.textContent = 'Notifying nearest hospital...';
        setTimeout(() => {
            hospitalStatus.textContent = 'Apollo Hospital notified. ER team preparing.';
            addNotification('Hospital notified with patient arrival details.');
            routeInfo.textContent = 'Route optimized to avoid traffic (Anna Salai → Apollo Hospital)';
            setTimeout(() => {
                ambulanceStatus.textContent = 'Ambulance A101: Near Arrival';
                addNotification('Ambulance is near the accident site.');
                setTimeout(() => {
                    ambulanceStatus.textContent = 'Ambulance A101: Patient Picked Up';
                    addNotification('Patient picked up. Heading to hospital.');
                    setTimeout(() => {
                        ambulanceStatus.textContent = 'Ambulance A101: Arrived at Hospital';
                        addNotification('Ambulance arrived at hospital. Handover complete.');
                    }, 4000);
                }, 4000);
            }, 4000);
        }, 3000);
    }, 2000);
}

detectBtn.onclick = () => {
    clearNotifications();
    addNotification('Automatic accident detection triggered.');
    simulateAmbulanceFlow();
};

reportBtn.onclick = () => {
    clearNotifications();
    addNotification('Manual accident report submitted.');
    simulateAmbulanceFlow();
};

sendChat.onclick = () => {
    const msg = chatInput.value.trim();
    if (!msg) return;
    const div = document.createElement('div');
    div.className = 'chat-msg reporter';
    div.textContent = 'Reporter: ' + msg;
    chatPanel.appendChild(div);
    chatInput.value = '';
    chatPanel.scrollTop = chatPanel.scrollHeight;
};
function updateLocation() {
    let eta = document.getElementById("eta");

    let randomTime = Math.floor(Math.random() * 15) + 5;
    eta.innerText = randomTime + " mins";

    alert("Ambulance location updated!");
}