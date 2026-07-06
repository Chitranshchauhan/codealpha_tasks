const API_URL = "http://localhost:5000/api/events";

// Load Events
async function loadEvents() {
    try {
        const response = await fetch(API_URL);
        const events = await response.json();

        const eventList = document.getElementById("eventList");
        eventList.innerHTML = "";

        events.forEach(event => {
            const li = document.createElement("li");
            li.innerHTML = `
                <strong>${event.title}</strong><br>
                ${event.description}<br>
                📅 ${new Date(event.date).toLocaleDateString()}<br>
                📍 ${event.location}
            `;
            eventList.appendChild(li);
        });

    } catch (error) {
        alert("Error loading events");
        console.error(error);
    }
}

// Create Event
async function createEvent() {

    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;
    const date = document.getElementById("date").value;
    const location = document.getElementById("location").value;

    if (!title || !description || !date || !location) {
        alert("Please fill all fields.");
        return;
    }

    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title,
            description,
            date,
            location
        })
    });

    if (response.ok) {
        alert("✅ Event Created Successfully!");

        document.getElementById("title").value = "";
        document.getElementById("description").value = "";
        document.getElementById("date").value = "";
        document.getElementById("location").value = "";

        loadEvents();

    } else {
        alert("Failed to create event.");
    }
}

loadEvents();