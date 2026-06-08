// Initial events data
let events = [
    {
        id: 1,
        name: "Tech Conference 2024",
        date: "2024-12-15",
        description: "Annual technology conference featuring speakers from top tech companies. Network with industry leaders and learn about the latest trends."
    },
    {
        id: 2,
        name: "Music Festival",
        date: "2024-12-20",
        description: "Three days of amazing live music performances from local and international artists. Food trucks and activities for all ages."
    },
    {
        id: 3,
        name: "Business Networking Mixer",
        date: "2024-11-10",
        description: "Connect with local business professionals. Great opportunity for partnerships and learning from experienced entrepreneurs."
    },
    {
        id: 4,
        name: "Charity Gala Dinner",
        date: "2024-11-25",
        description: "Elegant evening supporting local charities. Includes dinner, auction, and entertainment."
    },
    {
        id: 5,
        name: "Startup Pitch Competition",
        date: "2025-01-05",
        description: "Watch innovative startups pitch their ideas to investors. Prize pool of $50,000."
    }
];

// Function to check if an event is past
function isPastEvent(dateString) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const eventDate = new Date(dateString);
    return eventDate < today;
}

// Function to sort events by date
function sortEventsByDate(eventsArray) {
    return eventsArray.sort((a, b) => new Date(a.date) - new Date(b.date));
}

// Function to display events (with search filter)
function displayEvents() {
    const eventsListDiv = document.getElementById('eventsList');
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    // Filter events based on search
    let filteredEvents = events.filter(event => {
        return event.name.toLowerCase().includes(searchTerm) || 
               event.date.includes(searchTerm);
    });
    
    // Sort events by date
    filteredEvents = sortEventsByDate([...filteredEvents]);
    
    if (filteredEvents.length === 0) {
        eventsListDiv.innerHTML = '<div class="empty-state">📭 No events found. Add some events!</div>';
        return;
    }
    
    // Generate HTML for each event
    eventsListDiv.innerHTML = filteredEvents.map(event => {
        const past = isPastEvent(event.date);
        const pastClass = past ? 'past-event' : '';
        const statusText = past ? 'Past Event' : 'Upcoming';
        const statusClass = past ? 'status-past' : 'status-upcoming';
        
        // Format date nicely
        const formattedDate = new Date(event.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        return `
            <div class="event-card ${pastClass}" data-id="${event.id}">
                <div class="event-name">${escapeHtml(event.name)}</div>
                <div class="event-date">📅 ${formattedDate}</div>
                <div class="event-status ${statusClass}">${statusText}</div>
                <div class="event-description">${escapeHtml(event.description)}</div>
                <button class="btn-delete" onclick="deleteEvent(${event.id})">🗑️ Delete Event</button>
            </div>
        `;
    }).join('');
}

// Helper function to prevent XSS attacks
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Function to add a new event
function addEvent(event) {
    event.preventDefault();
    
    // Get form values
    const name = document.getElementById('eventName').value.trim();
    const date = document.getElementById('eventDate').value;
    const description = document.getElementById('eventDesc').value.trim();
    const warningDiv = document.getElementById('warningMessage');
    
    // Validation
    if (!name || !date || !description) {
        warningDiv.textContent = '⚠️ Please fill in all fields!';
        warningDiv.style.color = '#ff4757';
        setTimeout(() => {
            warningDiv.textContent = '';
        }, 3000);
        return;
    }
    
    // Check if date is valid
    if (new Date(date).toString() === 'Invalid Date') {
        warningDiv.textContent = '⚠️ Please enter a valid date!';
        setTimeout(() => {
            warningDiv.textContent = '';
        }, 3000);
        return;
    }
    
    // Create new event object
    const newEvent = {
        id: Date.now(), // Unique ID using timestamp
        name: name,
        date: date,
        description: description
    };
    
    // Add to events array
    events.push(newEvent);
    
    // Sort events
    events = sortEventsByDate(events);
    
    // Clear form
    document.getElementById('eventForm').reset();
    
    // Show success message
    warningDiv.textContent = '✅ Event added successfully!';
    warningDiv.style.color = '#4CAF50';
    setTimeout(() => {
        warningDiv.textContent = '';
    }, 2000);
    
    // Refresh display
    displayEvents();
}

// Function to delete an event
function deleteEvent(eventId) {
    // Filter out the event with matching id
    events = events.filter(event => event.id !== eventId);
    
    // Refresh display
    displayEvents();
    
    // Show delete confirmation (optional)
    const warningDiv = document.getElementById('warningMessage');
    warningDiv.textContent = '🗑️ Event deleted successfully!';
    warningDiv.style.color = '#ff4757';
    setTimeout(() => {
        warningDiv.textContent = '';
    }, 2000);
}

// Function to set current year in footer
function setCurrentYear() {
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
}

// Initialize the page
function init() {
    // Sort initial events
    events = sortEventsByDate(events);
    
    // Display events
    displayEvents();
    
    // Set current year
    setCurrentYear();
    
    // Add event listener to form
    const form = document.getElementById('eventForm');
    form.addEventListener('submit', addEvent);
    
    // Add event listener to search bar
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', displayEvents);
}

// Start the app when page loads
document.addEventListener('DOMContentLoaded', init);