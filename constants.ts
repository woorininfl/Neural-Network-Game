
import { StudentData } from './types';

export const TRAINING_DATA: StudentData[] = [
  { id: '1', name: 'Student 1', ca: 5, hw: 1, actualOutcome: 0 },
  { id: '2', name: 'Student 2', ca: 12, hw: 2, actualOutcome: 0 },
  { id: '3', name: 'Student 3', ca: 3, hw: 4, actualOutcome: 0 },
  { id: '4', name: 'Student 4', ca: 28, hw: 7, actualOutcome: 1 },
  { id: '5', name: 'Student 5', ca: 26, hw: 5, actualOutcome: 1 },
  { id: '6', name: 'Student 6', ca: 14, hw: 0, actualOutcome: 0 },
  { id: '7', name: 'Student 7', ca: 9, hw: 0, actualOutcome: 0 },
];

export const TESTING_DATA: StudentData[] = [
  { id: 'TA', name: 'Student A', ca: 22, hw: 5, actualOutcome: 1 },
  { id: 'TB', name: 'Student B', ca: 30, hw: 6, actualOutcome: 1 },
  { id: 'TC', name: 'Student C', ca: 25, hw: 0, actualOutcome: 0 },
];

export const INITIAL_WEIGHTS = {
  ca_w: 1.0,
  hw_w: 1.0,
  bw: 0.0,
};

export const THRESHOLD = 0.5;
