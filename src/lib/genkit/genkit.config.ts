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

import { genkit } from 'genkit';
import { enableFirebaseTelemetry } from '@genkit-ai/firebase';
import { vertexAI } from '@genkit-ai/vertexai';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCYPEMp6KJYET6kEPXDugA7wXJFMmGW8_U",
  authDomain: "today-9af74.firebaseapp.com",
  projectId: "today-9af74",
  storageBucket: "today-9af74.firebasestorage.app",
  messagingSenderId: "835331840717",
  appId: "1:835331840717:web:4b6144b3558814f6cca784"
};

export const getProjectId = () => firebaseConfig.projectId;


export const ai = genkit({
  plugins: [
    vertexAI({
      projectId: getProjectId(),
      location: 'us-central1',
    }),
  ],
});

enableFirebaseTelemetry({ projectId: getProjectId() });