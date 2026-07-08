export const demoAccounts = [
  {
    id: "maya",
    name: "Maya Schneider",
    email: "maya.schneider@example.com",
    city: "Berlin",
    avatar: "MS",
    age: 32,
    abflugort: "Berlin Brandenburg",
    preferredBudget: "Mittel",
    preferredTravelType: "Solo-Trip",
    interests: ["Kultur", "Food", "Natur"],
    bio: "Reist gern leicht, zentral und mit viel Zeit für lokale Küche.",
    travelHistory: [
      {
        destination: "Lissabon",
        country: "Portugal",
        year: 2025,
        days: 5,
        budget: "Mittel",
        type: "Solo-Trip",
        highlights: ["Alfama", "Pastelarias", "Tagesausflug nach Sintra"],
        rating: 5
      },
      {
        destination: "Kyoto",
        country: "Japan",
        year: 2024,
        days: 8,
        budget: "Komfort",
        type: "Solo-Trip",
        highlights: ["Tempel", "Matcha-Kultur", "Arashiyama"],
        rating: 5
      },
      {
        destination: "Madeira",
        country: "Portugal",
        year: 2023,
        days: 7,
        budget: "Mittel",
        type: "Solo-Trip",
        highlights: ["Levadas", "Klippen", "Markthalle Funchal"],
        rating: 4
      }
    ]
  },
  {
    id: "jonas",
    name: "Jonas Weber",
    email: "jonas.weber@example.com",
    city: "Hamburg",
    avatar: "JW",
    age: 38,
    abflugort: "Hamburg",
    preferredBudget: "Komfort",
    preferredTravelType: "Paarreise",
    interests: ["Strand", "Wellness", "Food"],
    bio: "Sucht entspannte Hotels, schöne Restaurants und kurze Wege zum Wasser.",
    travelHistory: [
      {
        destination: "Mallorca",
        country: "Spanien",
        year: 2025,
        days: 6,
        budget: "Komfort",
        type: "Paarreise",
        highlights: ["Cala Deià", "Palma", "Boutique-Hotel"],
        rating: 5
      },
      {
        destination: "Santorini",
        country: "Griechenland",
        year: 2024,
        days: 7,
        budget: "Luxus",
        type: "Paarreise",
        highlights: ["Oia", "Sunset Dinner", "Bootstour"],
        rating: 4
      },
      {
        destination: "Amalfiküste",
        country: "Italien",
        year: 2023,
        days: 5,
        budget: "Komfort",
        type: "Paarreise",
        highlights: ["Positano", "Zitronengärten", "Küstenstraße"],
        rating: 5
      }
    ]
  },
  {
    id: "amina",
    name: "Amina Kaya",
    email: "amina.kaya@example.com",
    city: "München",
    avatar: "AK",
    age: 29,
    abflugort: "München",
    preferredBudget: "Klein",
    preferredTravelType: "Freunde",
    interests: ["Abenteuer", "Natur", "Kultur"],
    bio: "Plant aktiv, budgetbewusst und gern mit Wanderungen oder Roadtrips.",
    travelHistory: [
      {
        destination: "Island",
        country: "Island",
        year: 2025,
        days: 9,
        budget: "Mittel",
        type: "Freunde",
        highlights: ["Ringstraße", "Wasserfälle", "Heiße Quellen"],
        rating: 5
      },
      {
        destination: "Slowenien",
        country: "Slowenien",
        year: 2024,
        days: 6,
        budget: "Klein",
        type: "Freunde",
        highlights: ["Bled", "Triglav", "Ljubljana"],
        rating: 4
      },
      {
        destination: "Marokko",
        country: "Marokko",
        year: 2023,
        days: 8,
        budget: "Klein",
        type: "Freunde",
        highlights: ["Marrakesch", "Atlas", "Wüstencamp"],
        rating: 5
      }
    ]
  }
];

export const recommendationCatalog = [
  {
    destination: "Sevilla",
    country: "Spanien",
    duration: "5 Tage",
    budget: "Mittel",
    travelType: "Solo-Trip",
    interests: ["Kultur", "Food"],
    tags: ["Kultur", "Food", "Stadt"],
    season: "Frühling oder Herbst",
    reason: "Viel Kultur, kurze Wege und starke Food-Szene."
  },
  {
    destination: "Bali",
    country: "Indonesien",
    duration: "10 Tage",
    budget: "Mittel",
    travelType: "Paarreise",
    interests: ["Strand", "Wellness", "Natur"],
    tags: ["Strand", "Wellness", "Natur"],
    season: "Mai bis Oktober",
    reason: "Gute Mischung aus Strand, Erholung und Naturausflügen."
  },
  {
    destination: "Azoren",
    country: "Portugal",
    duration: "7 Tage",
    budget: "Mittel",
    travelType: "Freunde",
    interests: ["Natur", "Abenteuer"],
    tags: ["Natur", "Abenteuer", "Roadtrip"],
    season: "Mai bis September",
    reason: "Vulkanlandschaften, Wanderungen und bezahlbare Outdoor-Erlebnisse."
  },
  {
    destination: "Kreta",
    country: "Griechenland",
    duration: "7 Tage",
    budget: "Komfort",
    travelType: "Paarreise",
    interests: ["Strand", "Food", "Kultur"],
    tags: ["Strand", "Food", "Kultur"],
    season: "Mai, Juni oder September",
    reason: "Sehr passend für entspannte Strandtage, Tavernen und antike Orte."
  },
  {
    destination: "Edinburgh",
    country: "Schottland",
    duration: "5 Tage",
    budget: "Mittel",
    travelType: "Solo-Trip",
    interests: ["Kultur", "Natur"],
    tags: ["Kultur", "Natur", "Stadt"],
    season: "Mai bis Oktober",
    reason: "Historische Stadt, gute Tagesausflüge und viel Atmosphäre."
  },
  {
    destination: "Georgien",
    country: "Georgien",
    duration: "10 Tage",
    budget: "Klein",
    travelType: "Freunde",
    interests: ["Abenteuer", "Natur", "Food"],
    tags: ["Abenteuer", "Natur", "Food"],
    season: "Juni bis September",
    reason: "Starke Landschaften, Roadtrip-Potenzial und gutes Preisniveau."
  }
];

export function getDemoAccountById(id) {
  return demoAccounts.find((account) => account.id === id);
}

export function getRecommendationsForAccount(account, limit = 3) {
  const visitedDestinations = new Set(
    account.travelHistory.map((trip) => trip.destination.toLowerCase())
  );

  return recommendationCatalog
    .filter((item) => !visitedDestinations.has(item.destination.toLowerCase()))
    .map((item) => {
      const interestScore = item.tags.filter((tag) => account.interests.includes(tag)).length * 3;
      const budgetScore = item.budget === account.preferredBudget ? 2 : 0;
      const travelTypeScore = item.travelType === account.preferredTravelType ? 2 : 0;
      const similarCountryScore = account.travelHistory.some((trip) => trip.country === item.country) ? 1 : 0;

      return {
        ...item,
        score: interestScore + budgetScore + travelTypeScore + similarCountryScore
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
