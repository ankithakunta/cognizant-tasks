// ============================================================
// data.js — Mock event data (Exercise 2: Data Types)
// ============================================================

// Using const for fixed data, let where values may change
const MOCK_EVENTS_RAW = [
  {
    id: 1,
    name: "Indie Music Fest",
    category: "music",
    date: "2026-06-15",
    location: "Banjara Hills",
    seats: 120,
    totalSeats: 150,
    price: 499,
    description: "An evening of indie artists from across Telangana performing live under the stars at People's Plaza.",
    organizer: "HyderabadLive"
  },
  {
    id: 2,
    name: "Workshop on Baking",
    category: "workshop",
    date: "2026-06-20",
    location: "Jubilee Hills",
    seats: 20,
    totalSeats: 30,
    price: 799,
    description: "A hands-on baking masterclass covering artisan breads, sourdough starters, and French pastries.",
    organizer: "The Bake Studio"
  },
  {
    id: 3,
    name: "React & Node Meetup",
    category: "tech",
    date: "2026-06-22",
    location: "HiTech City",
    seats: 80,
    totalSeats: 100,
    price: 0,
    description: "Monthly developer meetup for frontend and backend enthusiasts. Lightning talks, networking, and Q&A.",
    organizer: "HydJS Community"
  },
  {
    id: 4,
    name: "Organic Farmers Market",
    category: "food",
    date: "2026-06-28",
    location: "Madhapur",
    seats: 200,
    totalSeats: 200,
    price: 0,
    description: "Fresh organic produce, artisan cheeses, cold-pressed juices, and sustainable goods from local farmers.",
    organizer: "GreenHyd"
  },
  {
    id: 5,
    name: "5K Community Run",
    category: "sports",
    date: "2026-07-04",
    location: "Secunderabad",
    seats: 5,
    totalSeats: 300,
    price: 200,
    description: "Annual 5K fun run open to all ages. Celebrate community health with medals, refreshments, and prizes.",
    organizer: "RunHyd"
  },
  {
    id: 6,
    name: "Watercolor Art Workshop",
    category: "art",
    date: "2026-07-10",
    location: "Banjara Hills",
    seats: 15,
    totalSeats: 25,
    price: 1200,
    description: "A two-day workshop exploring watercolor techniques — wet-on-wet, glazing, and loose floral styles.",
    organizer: "Palette Studio"
  },
  {
    id: 7,
    name: "Classical Carnatic Evening",
    category: "music",
    date: "2026-07-18",
    location: "Jubilee Hills",
    seats: 60,
    totalSeats: 80,
    price: 350,
    description: "A soulful Carnatic classical music performance featuring renowned vocalist Subha Ganesh.",
    organizer: "Shruti Sabha"
  },
  {
    id: 8,
    name: "Python for Beginners",
    category: "tech",
    date: "2026-07-25",
    location: "HiTech City",
    seats: 35,
    totalSeats: 40,
    price: 599,
    description: "A beginner-friendly Python bootcamp covering variables, loops, functions, and building small projects.",
    organizer: "CodeHyd"
  },
  {
    id: 9,
    name: "Street Photography Walk",
    category: "art",
    date: "2026-08-02",
    location: "Secunderabad",
    seats: 18,
    totalSeats: 20,
    price: 300,
    description: "Explore the heritage streets of Secunderabad through a guided photography walk with a pro photographer.",
    organizer: "LensHyd"
  },
  {
    id: 10,
    name: "Food Truck Festival",
    category: "food",
    date: "2026-08-08",
    location: "Madhapur",
    seats: 500,
    totalSeats: 500,
    price: 0,
    description: "50+ food trucks, live music, and family fun. Sample cuisines from around the world in one place.",
    organizer: "FoodieHyd"
  },
  {
    id: 11,
    name: "Yoga & Mindfulness Camp",
    category: "sports",
    date: "2026-08-15",
    location: "Banjara Hills",
    seats: 0,
    totalSeats: 50,
    price: 800,
    description: "A full-day wellness retreat with sunrise yoga, guided meditation, pranayama, and nutritious meals.",
    organizer: "ZenHyd"
  },
  {
    id: 12,
    name: "Jazz Under the Stars",
    category: "music",
    date: "2025-12-01",
    location: "Jubilee Hills",
    seats: 0,
    totalSeats: 100,
    price: 650,
    description: "(Past Event) A magical jazz evening that has already taken place.",
    organizer: "JazzHyd"
  }
];

// Simulate network delay — mimics real API fetch behavior
const SIMULATED_API_DELAY = 1200; // ms

// Mock API endpoint simulation (Exercise 12: AJAX & Fetch)
function mockFetchEvents() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate occasional network error (for demo/testing)
      if (Math.random() < 0.02) {
        reject(new Error("Network error: Could not reach server."));
      } else {
        resolve([...MOCK_EVENTS_RAW]); // spread to avoid mutation
      }
    }, SIMULATED_API_DELAY);
  });
}

// Mock POST registration to server (Exercise 12)
function mockPostRegistration(payload) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!payload.name || !payload.email || !payload.eventId) {
        reject(new Error("Invalid registration payload."));
      } else {
        resolve({ success: true, confirmationId: "CNF-" + Date.now() });
      }
    }, 1000);
  });
}
