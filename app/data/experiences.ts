import type { Experience } from '~/types/experience'

// =============================================================================
// EXPERIENCES DATA
// =============================================================================
// Add your experiences here! Each experience needs:
// - id: unique identifier (string)
// - name: what you'll call it
// - description: short description
// - price: cost in £ (number)
// - duration: time in hours (e.g., 1.5 = 1h 30m, 24 = 1 day, 48 = 2 days)
// - hasFlights: does it involve flying? (true/false)
// - driveTime: if driving, how long? in hours (e.g., 2.5 = 2h 30m) - optional
// =============================================================================

export const experiences: Experience[] = [
  {
    id: '1',
    name: 'Weekend in Paris',
    description: 'Romantic getaway with Eiffel Tower views and amazing food',
    price: 350,
    duration: 48, // 2 days
    hasFlights: true,
    tags: ['romantic', 'city break', 'international']
  },
  {
    id: '2',
    name: 'Lake District Hike',
    description: 'Scenic walk through the fells with pub lunch',
    price: 50,
    duration: 6,
    hasFlights: false,
    driveTime: 2.5,
    tags: ['outdoors', 'nature', 'hiking']
  },
  {
    id: '3',
    name: 'Spa Day',
    description: 'Full day of relaxation with treatments and pool access',
    price: 120,
    duration: 8,
    hasFlights: false,
    driveTime: 1,
    tags: ['relaxation', 'wellness']
  },
  {
    id: '4',
    name: 'Edinburgh City Break',
    description: 'Explore the historic castle, Royal Mile and cosy pubs',
    price: 280,
    duration: 48, // 2 days
    hasFlights: true,
    tags: ['city break', 'history', 'culture']
  },
  {
    id: '5',
    name: 'Dinner Date Out',
    description: 'Nice meal out at a restaurant with good vibes',
    price: 60,
    duration: 3,
    hasFlights: false,
    tags: ['date night', 'local', 'food']
  },
  {
    id: '6',
    name: 'Coastal Walk',
    description: 'Bracing seaside walk followed by fish and chips',
    price: 30,
    duration: 5,
    hasFlights: false,
    driveTime: 1.5,
    tags: ['outdoors', 'beach', 'nature']
  },
  {
    id: '7',
    name: 'Murder Mystery Package',
    description: 'Immersive murder mystery dinner with actors and clues to solve',
    price: 95,
    duration: 4,
    hasFlights: false,
    driveTime: 1,
    tags: ['entertainment', 'unique', 'social']
  },
  {
    id: '8',
    name: 'Pablo Escobar Plane Bristol',
    description: 'Stay overnight in the legendary plane Airbnb in Bristol',
    price: 180,
    duration: 24,
    hasFlights: false,
    driveTime: 2.5,
    tags: ['unique', 'accommodation', 'quirky']
  },
  {
    id: '9',
    name: 'Visit HMP Shrewsbury',
    description: 'Explore the historic Victorian prison with ghost tours available',
    price: 15,
    duration: 2,
    hasFlights: false,
    driveTime: 2,
    tags: ['history', 'educational', 'unique']
  },
  {
    id: '10',
    name: 'Skydiving',
    description: 'Tandem skydive from 15,000ft with incredible views',
    price: 250,
    duration: 4,
    hasFlights: false,
    driveTime: 1.5,
    tags: ['adventure', 'extreme', 'outdoors']
  },
  {
    id: '11',
    name: 'Go to a Court',
    description: 'Watch real court proceedings at Crown or Magistrates Court',
    price: 0,
    duration: 3,
    hasFlights: false,
    driveTime: 0.5,
    tags: ['educational', 'unique', 'free']
  },
  {
    id: '12',
    name: 'Lapland',
    description: 'Winter wonderland trip to see Northern Lights and Santa',
    price: 1200,
    duration: 96, // 4 days
    hasFlights: true,
    tags: ['international', 'winter', 'magical', 'bucket list']
  },
  {
    id: '13',
    name: 'Car Boot Sale',
    description: 'Early morning treasure hunting at local car boot sale',
    price: 5,
    duration: 2,
    hasFlights: false,
    driveTime: 0.5,
    tags: ['local', 'bargain hunting', 'fun']
  },
  {
    id: '14',
    name: 'Trip Away with Disposable Camera',
    description: 'Spontaneous weekend away capturing memories on film',
    price: 200,
    duration: 48, // 2 days
    hasFlights: false,
    driveTime: 3,
    tags: ['adventure', 'road trip', 'photography', 'spontaneous']
  }

  // =============================================================================
  // ADD MORE EXPERIENCES BELOW:
  // =============================================================================
  // {
  //   id: '7',
  //   name: 'Your Experience Name',
  //   description: 'What makes it special',
  //   price: 100,
  //   duration: 4,
  //   hasFlights: false,
  //   driveTime: 1,
  //   tags: ['tag1', 'tag2']
  // },
]
