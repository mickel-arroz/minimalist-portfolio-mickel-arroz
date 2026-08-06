import type { CV } from './src/cv';
import { cv as cvEsData } from './cv.es';
import { cv as cvEnData } from './cv.en';

export const cvEs: CV = cvEsData;
export const cvEn: CV = cvEnData;

export const cv = cvEsData;

export const {
  basics,
  work,
  volunteer,
  education,
  awards,
  certificates,
  publications,
  skills,
  languages,
  interests,
  references,
  projects,
  openGraph,
} = cvEsData;

export default cv;
