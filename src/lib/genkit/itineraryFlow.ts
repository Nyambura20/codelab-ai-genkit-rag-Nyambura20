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

import {
  Place,
  Destination,
  ItineraryFlowInput,
  ItineraryFlowOutput,
} from './types';

import {
  getActivitiesForDestination,
  placesRetriever,
} from './placesRetriever';
import { ai } from './genkit.config';

import { z } from 'genkit';

export const ItineraryGeneratorPromptInput = ai.defineSchema(
  'ItineraryGeneratorPromptInput',
  z.object({
    request: z.string(),
    place: z.string(),
    placeDescription: z.string(),
    activities: z.array(
      z.object({
        name: z.string(),
        description: z.string(),
        imageUrl: z.string().optional(),
      }),
    ),
  }),
);

const generateItinerary = async (request: string, place: Place) => {
  const activities = await getActivitiesForDestination(place.ref);

  console.log('generateItinerary called with:', {
    request,
    placeName: place.name,
    placeDescription: place.knownFor,
    activitiesCount: activities.length,
    placeRef: place.ref
  });

  const itineraryGenerator = await ai.prompt<
    typeof ItineraryGeneratorPromptInput,
    typeof Destination,
    z.ZodTypeAny
  >('itineraryGen');
  const response = await itineraryGenerator({
    request,
    place: place.name,
    placeDescription: place.knownFor,
    activities,
  });

  const destination = response.output;
  if (!destination) {
    return null;
  }
  destination.itineraryImageUrl = place.imageUrl;
  destination.placeRef = place.ref;
  return destination;
};

export const itineraryFlow = ai.defineFlow(
  {
    name: 'itineraryFlow',
    inputSchema: ItineraryFlowInput,
    outputSchema: ItineraryFlowOutput,
  },

  async (tripDetails) => {
    const imgDescription = await ai.run('imgDescription', async () => {
      if (!tripDetails.imageUrls?.length) {
        return '';
      }
      console.log('Generating image description for', tripDetails.imageUrls.length, 'images...');
      
      try {
        // Use the imgDescription prompt
        const imgDescriptionPrompt = await ai.prompt('imgDescription');
        
        const response = await imgDescriptionPrompt({
          imageUrls: tripDetails.imageUrls,
        });
        
        console.log('Image description generated successfully:', response.output);
        return response.output || '';
      } catch (error) {
        console.error('Error generating image description:', error);
        console.log('Falling back to text-only processing...');
        return ''; // Graceful fallback - continue without image description
      }
    });

    const places = await ai.run(
      'Retrieve matching places',
      { imgDescription, request: tripDetails.request },
      async () => {
        console.log('Querying with:', `${tripDetails.request}\n${imgDescription}`);
        const docs = await ai.retrieve({
          retriever: placesRetriever,
          query: `${tripDetails.request}\n${imgDescription}`,
          options: {
            limit: 3,
          },
        });
        console.log('Retrieved docs count:', docs.length);
        return docs.map((doc, index) => {
          const data = doc.toJSON();
          console.log(`Doc ${index}:`, { content: data.content, metadata: data.metadata });
          const place: Place = {
            continent: '',
            country: '',
            imageUrl: '',
            knownFor: '',
            name: '',
            ref: '',
            tags: [],
            ...data.metadata,
          };
          if (data.content[0].text) {
            place.knownFor = data.content[0].text;
          }
          delete place.embedding;
          console.log(`Processed place ${index}:`, place);
          return place;
        });
      },
    );

    const itineraries = await Promise.all(
      places.map((place, i) =>
        ai.run(`Generate itinerary #${i + 1}`, () =>
          generateItinerary(tripDetails.request, place),
        ),
      ),
    );
    return itineraries.filter((itinerary) => itinerary !== null);
  },
);
