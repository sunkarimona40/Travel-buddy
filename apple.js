// script.js
const form = document.getElementById('activity-form');
const itineraryList = document.getElementById('itinerary-list');

function loadItinerary() {
  const itinerary = JSON.parse(localStorage.getItem('travelBuddyItinerary')) || [];
  itineraryList.innerHTML = '';
  itinerary.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'activity-card';
    card.innerHTML = `
      <strong>${item.destination}</strong> - ${item.date}<br/>
      ${item.activity}
      <button onclick="deleteActivity(${index})">Delete</button>
    `;
    itineraryList.appendChild(card);
  });
}

function deleteActivity(index) {
  const itinerary = JSON.parse(localStorage.getItem('travelBuddyItinerary')) || [];
  itinerary.splice(index, 1);
  localStorage.setItem('travelBuddyItinerary', JSON.stringify(itinerary));
  loadItinerary();
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const destination = document.getElementById('destination').value;
  const date = document.getElementById('date').value;
  const activity = document.getElementById('activity').value;

  const newActivity = { destination, date, activity };
  const itinerary = JSON.parse(localStorage.getItem('travelBuddyItinerary')) || [];
  itinerary.push(newActivity);
  localStorage.setItem('travelBuddyItinerary', JSON.stringify(itinerary));
  form.reset();
  loadItinerary();
});

loadItinerary();