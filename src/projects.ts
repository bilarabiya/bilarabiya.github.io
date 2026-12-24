import { getCollection, type CollectionEntry } from 'astro:content';

export type Entry = CollectionEntry<'projects'>;
export type Project = Entry & { data: Extract<Entry['data'], { kind: 'project' }> };
export type Study = CollectionEntry<'research'>;

const all = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);

export const root = (entry: Entry) => entry.id.split('/')[0];
export const address = (entry: Entry) => `/projects/${entry.id}/`;
export const projects = all.filter((e): e is Project => e.data.kind === 'project');
export const recent = [...projects].sort((a, b) => b.data.published.getTime() - a.data.published.getTime()).slice(0, 7);
export const partsOf = (project: Project) => all.filter((e) => e.data.kind === 'part' && root(e) === root(project));
export const entries = all;

export const english = await getCollection('english');
export const englishOf = (entry: Entry) => english.find((e) => e.id === entry.id);

export const studies = (await getCollection('research')).sort((a, b) => a.data.order - b.data.order);
export const studyAddress = (study: Study) => `/research/${study.id}/`;
