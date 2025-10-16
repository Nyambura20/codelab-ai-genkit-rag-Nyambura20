/**
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { Activity } from './types';
import { ai } from './genkit.config';

// TODO: When authentication is configured, uncomment and use these imports:
// import { defineFirestoreRetriever } from '@genkit-ai/firebase';
// import { vertexAI } from '@genkit-ai/vertexai';
// import { getApp, initializeApp } from 'firebase-admin/app';
// import { getFirestore } from 'firebase-admin/firestore';

/**
 * Returns activities linked with a known `placeId` using mock data for development.
 * TODO: Replace with actual Firebase admin sdk when authentication is configured.
 */
export const getActivitiesForDestination = async (placeId: string) => {
  if (!placeId) {
    return [];
  }

  console.log('getActivitiesForDestination called with placeId:', placeId);

  // Mock activities data for different destinations
  const mockActivities: { [key: string]: Activity[] } = {
    'paris-france': [
      {
        name: 'Eiffel Tower Visit',
        description: 'Iconic iron lattice tower and symbol of Paris',
        imageUrl: 'https://storage.googleapis.com/tripedia-images/activities/eiffel-tower.jpg',
        destination: 'paris-france',
        duration: 2,
        familyFriendly: true,
        locationName: 'Champ de Mars, Paris',
        price: 25,
        ref: 'eiffel-tower-visit',
        timeOfDay: 'morning'
      },
      {
        name: 'Louvre Museum Tour',
        description: 'World famous art museum with Mona Lisa',
        imageUrl: 'https://storage.googleapis.com/tripedia-images/activities/louvre-museum.jpg',
        destination: 'paris-france',
        duration: 3,
        familyFriendly: true,
        locationName: 'Rue de Rivoli, Paris',
        price: 17,
        ref: 'louvre-museum-tour',
        timeOfDay: 'afternoon'
      },
      {
        name: 'Seine River Cruise',
        description: 'Romantic boat tour along the Seine',
        imageUrl: 'https://storage.googleapis.com/tripedia-images/activities/seine-cruise.jpg',
        destination: 'paris-france',
        duration: 1.5,
        familyFriendly: true,
        locationName: 'Various departure points, Paris',
        price: 15,
        ref: 'seine-river-cruise',
        timeOfDay: 'evening'
      }
    ],
    'rome-italy': [
      {
        name: 'Colosseum Tour',
        description: 'Explore the ancient Roman Colosseum and learn its history',
        destination: 'rome-italy',
        duration: 3,
        familyFriendly: true,
        imageUrl: 'https://storage.googleapis.com/tripedia-images/activities/colosseum.jpg',
        locationName: 'Piazza del Colosseo',
        price: 20,
        ref: 'colosseum-tour',
        timeOfDay: 'morning'
      },
      {
        name: 'Vatican City Visit',
        description: 'Visit St Peters Basilica and the Sistine Chapel',
        destination: 'rome-italy',
        duration: 4,
        familyFriendly: true,
        imageUrl: 'https://storage.googleapis.com/tripedia-images/activities/vatican.jpg',
        locationName: 'Vatican City',
        price: 30,
        ref: 'vatican-city-visit',
        timeOfDay: 'afternoon'
      },
      {
        name: 'Roman Forum Walk',
        description: 'Walk through ancient Roman ruins and archaeological sites',
        destination: 'rome-italy',
        duration: 2,
        familyFriendly: true,
        imageUrl: 'https://storage.googleapis.com/tripedia-images/activities/roman-forum.jpg',
        locationName: 'Via della Salara Vecchia',
        price: 12,
        ref: 'roman-forum-walk',
        timeOfDay: 'morning'
      }
    ],
    'tokyo-japan': [
      {
        name: 'Tokyo Skytree Visit',
        description: 'Visit the tallest tower in Japan for amazing city views',
        destination: 'tokyo-japan',
        duration: 2,
        familyFriendly: true,
        imageUrl: 'https://storage.googleapis.com/tripedia-images/activities/tokyo-skytree.jpg',
        locationName: 'Sumida City',
        price: 18,
        ref: 'tokyo-skytree-visit',
        timeOfDay: 'afternoon'
      },
      {
        name: 'Senso-ji Temple Tour',
        description: 'Experience traditional Japanese culture at ancient temple',
        destination: 'tokyo-japan',
        duration: 2,
        familyFriendly: true,
        imageUrl: 'https://storage.googleapis.com/tripedia-images/activities/sensoji.jpg',
        locationName: 'Asakusa',
        price: 0,
        ref: 'sensoji-temple-tour',
        timeOfDay: 'morning'
      },
      {
        name: 'Shibuya Crossing Experience',
        description: 'Experience the worlds busiest pedestrian crossing',
        destination: 'tokyo-japan',
        duration: 1,
        familyFriendly: true,
        imageUrl: 'https://storage.googleapis.com/tripedia-images/activities/shibuya.jpg',
        locationName: 'Shibuya',
        price: 0,
        ref: 'shibuya-crossing-experience',
        timeOfDay: 'evening'
      }
    ]
  };

  // Return activities for the requested place, or default activities if not found
  const activities = mockActivities[placeId] || mockActivities['paris-france'];
  
  console.log(`Returning ${activities.length} activities for ${placeId}`);
  return activities;
};

/**
 * Retriever for places based on the `knownFor` field using the Genkit retriever for Firestore.
 */
export const placesRetriever = ai.defineRetriever(
  { name: 'placesRetriever' },
  async (query) => {
    // For now, return mock data to avoid authentication issues
    // TODO: Replace with actual Firestore retriever when authentication is properly configured
    console.log('placesRetriever called with query:', query);
    return { 
      documents: [
        { 
          content: [{ text: 'Paris, France - Known for the Eiffel Tower, Louvre Museum, and romantic atmosphere' }],
          metadata: {
            continent: 'Europe',
            country: 'France',
            imageUrl: 'https://storage.googleapis.com/tripedia-images/destinations/paris-eiffel-tower.jpg',
            knownFor: 'Eiffel Tower, Louvre Museum, and romantic atmosphere',
            name: 'Paris',
            ref: 'paris-france',
            tags: ['romantic', 'culture', 'art', 'historical']
          }
        },
        { 
          content: [{ text: 'Rome, Italy - Known for Colosseum, Vatican City, and ancient history' }],
          metadata: {
            continent: 'Europe',
            country: 'Italy',
            imageUrl: 'https://storage.googleapis.com/tripedia-images/destinations/rome-colosseum.jpg',
            knownFor: 'Colosseum, Vatican City, and ancient history',
            name: 'Rome',
            ref: 'rome-italy',
            tags: ['historical', 'culture', 'ancient', 'unesco']
          }
        },
        { 
          content: [{ text: 'Tokyo, Japan - Known for modern technology, temples, and vibrant culture' }],
          metadata: {
            continent: 'Asia',
            country: 'Japan',
            imageUrl: 'https://storage.googleapis.com/tripedia-images/destinations/tokyo-skyline.jpg',
            knownFor: 'Modern technology, temples, and vibrant culture',
            name: 'Tokyo',
            ref: 'tokyo-japan',
            tags: ['modern', 'technology', 'culture', 'temples']
          }
        }
      ] 
    };
  }
);

// TODO: 1. Replace the lines above with this when authentication is configured:
// export const placesRetriever = defineFirestoreRetriever(ai, {
//   name: 'placesRetriever',
//   firestore,
//   collection: 'places',
//   contentField: 'knownFor',
//   vectorField: 'embedding',
//   embedder: vertexAI.embedder('text-embedding-005', {
//     outputDimensionality: 768,
//   }),
//   distanceMeasure: 'COSINE',
// });
