import { ConditionDetail } from '../types';

let cachedConditions: ConditionDetail[] = [];
let classIndexMap: Record<string, ConditionDetail> = {};
let idMap: Record<string, ConditionDetail> = {};

export async function initKnowledgeBase(): Promise<ConditionDetail[]> {
  if (cachedConditions.length > 0) {
    return cachedConditions;
  }

  try {
    const res = await fetch('/model/crop_conditions.json');
    if (!res.ok) {
      throw new Error(`Failed to load crop conditions: ${res.statusText}`);
    }
    const data: ConditionDetail[] = await res.json();
    cachedConditions = data;

    classIndexMap = {};
    idMap = {};
    for (const item of data) {
      classIndexMap[item.raw_class] = item;
      idMap[item.id] = item;
    }
    return cachedConditions;
  } catch (err) {
    console.warn('Could not fetch /model/crop_conditions.json, trying fallback', err);
    return [];
  }
}

export function getAllConditionsSync(): ConditionDetail[] {
  return cachedConditions;
}

export function getConditionByRawClass(rawClass: string): ConditionDetail | undefined {
  return classIndexMap[rawClass];
}

export function getConditionById(id: string): ConditionDetail | undefined {
  return idMap[id];
}

export function getSupportedCrops(): string[] {
  return ['Corn (Maize)', 'Potato', 'Tomato'];
}

export function getCategories(): string[] {
  return ['All', 'Healthy', 'Fungal', 'Bacterial', 'Viral', 'Pest', 'Oomycete'];
}
