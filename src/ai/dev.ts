'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-and-reason-solution.ts';
import '@/ai/flows/suggest-automation-solutions.ts';
