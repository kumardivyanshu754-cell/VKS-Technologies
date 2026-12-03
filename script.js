// VKS TECHNOLOGIES - ATLAS CONTROL SYSTEM

console.log("Welcome to VKS Technologies!");
console.log("ATLAS System Initialized");

// Active Navigation Highlight

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 150) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

// ATLAS Motor Control

function startMotor() {
    const temperature = Number(
        document.getElementById("temperatureValue")
            .innerText.replace("°C", "")
    );

    const battery = Number(
        document.getElementById("batteryLevel")
            .innerText.replace("%", "")
    );

    if (temperature >= 65 || battery <= 10) {
        stopMotor();
        alert("SAFETY ALERT: Critical condition! Motor cannot start.");
        updateSystemHealth();
        return;
    }

    document.getElementById("motorStatus").innerText = "RUNNING";
    document.getElementById("motorDescription").innerText = "MOTOR ACTIVE";
addEventLog("MOTOR", "Motor started successfully.");
    updateSystemHealth();
}

function stopMotor() {
    document.getElementById("motorStatus").innerText = "STOPPED";
    document.getElementById("motorDescription").innerText = "MOTOR INACTIVE";
    addEventLog("MOTOR", "Motor stopped.");
}

// Battery Update

function updateBattery() {
    const input = document.getElementById("batteryInput");
    const battery = Number(input.value);

    if (input.value === "" || !Number.isFinite(battery) ||
        battery < 0 || battery > 100) {
        alert("Enter battery level between 0 and 100.");
        return;
    }

    document.getElementById("batteryLevel").innerText = battery + "%";
updateBatteryBar(battery);
addEventLog("BATTERY", "Battery updated to " + battery + "%.");
    if (battery <= 10) {
        stopMotor();
        alert("CRITICAL BATTERY! Motor automatically stopped.");
    } else {
        alert("Battery updated successfully!");
    }

    updateSystemHealth();
}

// Temperature Update

function updateTemperature() {
    const input = document.getElementById("temperatureInput");
    const temperature = Number(input.value);

    if (input.value === "" || !Number.isFinite(temperature) ||
        temperature < 0 || temperature > 150) {
        alert("Enter temperature between 0 and 150.");
        return;
    }

    document.getElementById("temperatureValue").innerText =
        temperature + "°C";
updateTemperatureBar(temperature);
addEventLog("TEMPERATURE", "Temperature updated to " + temperature + "°C.");
    if (temperature >= 65) {
        stopMotor();
        addEventLog("EMERGENCY", "Critical temperature detected! Motor shutdown activated.");
        alert("EMERGENCY! Critical temperature. Motor stopped.");
    } else {
        alert("Temperature updated successfully!");
    }

    updateSystemHealth();
}

// ATLAS Intelligent System Health Monitor

function updateSystemHealth() {

    const battery = Number(
        document.getElementById("batteryLevel")
            .innerText.replace("%", "")
    );

    const temperature = Number(
        document.getElementById("temperatureValue")
            .innerText.replace("°C", "")
    );

    const healthElement = document.getElementById("systemHealth");

    if (battery <= 10 || temperature >= 65) {

        healthElement.innerText = "CRITICAL";
        healthElement.style.color = "#ef4444";

    } else if (battery <= 30 || temperature >= 50) {

        healthElement.innerText = "WARNING";
        healthElement.style.color = "#f59e0b";

    } else {

        healthElement.innerText = "HEALTHY";
        healthElement.style.color = "#22c55e";

    }
}

// Initialize System Health

updateSystemHealth();

// ATLAS Battery Progress Bar

function updateBatteryBar(battery) {

    const batteryBar = document.getElementById("batteryBar");

    batteryBar.style.width = battery + "%";

    if (battery <= 10) {
        batteryBar.style.backgroundColor = "#ef4444";
    } else if (battery <= 30) {
        batteryBar.style.backgroundColor = "#f59e0b";
    } else {
        batteryBar.style.backgroundColor = "#22c55e";
    }
}

updateBatteryBar(75);

// ATLAS Temperature Progress Bar

function updateTemperatureBar(temperature) {

    const temperatureBar =
        document.getElementById("temperatureBar");

    temperatureBar.style.width =
        (temperature / 150 * 100) + "%";

    if (temperature >= 65) {
        temperatureBar.style.backgroundColor = "#ef4444";
    } else if (temperature >= 50) {
        temperatureBar.style.backgroundColor = "#f59e0b";
    } else {
        temperatureBar.style.backgroundColor = "#22c55e";
    }
}

updateTemperatureBar(30);

// ATLAS System Event Logger

function addEventLog(category, message) {

    const eventLog = document.getElementById("eventLog");

    const eventItem = document.createElement("div");
    eventItem.className = "event-item";

    const time = new Date().toLocaleTimeString();

    eventItem.innerHTML = `
        <span>${category} | ${time}</span>
        <p>${message}</p>
    `;

    eventLog.prepend(eventItem);
}
