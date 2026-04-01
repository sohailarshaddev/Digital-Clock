
const time = document.getElementById('time');
    const amElement = document.getElementById('am');
const dateElement = document.getElementById('date');
const dayElement = document.getElementById('day');


function updateDisplay() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
        const ampm = hours >= 12 ? 'pm' : 'am';
    time.textContent = `${hours}:${minutes}:${seconds} ${ampm}`;
    dateElement.textContent = now.toLocaleDateString();
    dayElement.textContent = now.toLocaleDateString('en-US', { weekday: 'long' });
}

updateDisplay();
setInterval(updateDisplay, 1000);


