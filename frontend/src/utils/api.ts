import request from './request';
import type { Note, Folder, Tag, SearchRequest } from '../types';

export const noteApi = {
  getAll: async (): Promise<Note[]> =>
    (await request.get<Note[]>('/notes')) as unknown as Note[],

  getByFolder: async (folderId: number): Promise<Note[]> =>
    (await request.get<Note[]>(`/notes/folder/${folderId}`)) as unknown as Note[],

  getStarred: async (): Promise<Note[]> =>
    (await request.get<Note[]>('/notes/starred')) as unknown as Note[],

  getPinned: async (): Promise<Note[]> =>
    (await request.get<Note[]>('/notes/pinned')) as unknown as Note[],

  getTrash: async (): Promise<Note[]> =>
    (await request.get<Note[]>('/notes/trash')) as unknown as Note[],

  getById: async (id: number): Promise<Note> =>
    (await request.get<Note>(`/notes/${id}`)) as unknown as Note,

  create: async (data: Partial<Note>): Promise<Note> =>
    (await request.post<Note>('/notes', data)) as unknown as Note,

  update: async (id: number, data: Partial<Note>): Promise<Note> =>
    (await request.put<Note>(`/notes/${id}`, data)) as unknown as Note,

  delete: async (id: number): Promise<void> =>
    (await request.delete<void>(`/notes/${id}`)) as unknown as void,

  restore: async (id: number): Promise<void> =>
    (await request.post<void>(`/notes/${id}/restore`)) as unknown as void,

  permanentDelete: async (id: number): Promise<void> =>
    (await request.delete<void>(`/notes/${id}/permanent`)) as unknown as void,

  toggleStar: async (id: number): Promise<Note> =>
    (await request.post<Note>(`/notes/${id}/star`)) as unknown as Note,

  togglePin: async (id: number): Promise<Note> =>
    (await request.post<Note>(`/notes/${id}/pin`)) as unknown as Note,

  move: async (noteId: number, folderId: number): Promise<Note> =>
    (await request.post<Note>(`/notes/${noteId}/move?folderId=${folderId}`)) as unknown as Note,

  search: async (params: SearchRequest): Promise<Note[]> =>
    (await request.post<Note[]>('/notes/search', params)) as unknown as Note[],

  quickSearch: async (keyword: string): Promise<Note[]> =>
    (await request.get<Note[]>(`/notes/search?keyword=${encodeURIComponent(keyword)}`)) as unknown as Note[],
};

export const folderApi = {
  getTree: async (): Promise<Folder[]> =>
    (await request.get<Folder[]>('/folders/tree')) as unknown as Folder[],

  getAll: async (): Promise<Folder[]> =>
    (await request.get<Folder[]>('/folders')) as unknown as Folder[],

  getById: async (id: number): Promise<Folder> =>
    (await request.get<Folder>(`/folders/${id}`)) as unknown as Folder,

  create: async (data: Partial<Folder>): Promise<Folder> =>
    (await request.post<Folder>('/folders', data)) as unknown as Folder,

  update: async (id: number, data: Partial<Folder>): Promise<Folder> =>
    (await request.put<Folder>(`/folders/${id}`, data)) as unknown as Folder,

  delete: async (id: number): Promise<void> =>
    (await request.delete<void>(`/folders/${id}`)) as unknown as void,
};

export const tagApi = {
  getAll: async (): Promise<Tag[]> =>
    (await request.get<Tag[]>('/tags')) as unknown as Tag[],

  getById: async (id: number): Promise<Tag> =>
    (await request.get<Tag>(`/tags/${id}`)) as unknown as Tag,

  create: async (data: Partial<Tag>): Promise<Tag> =>
    (await request.post<Tag>('/tags', data)) as unknown as Tag,

  update: async (id: number, data: Partial<Tag>): Promise<Tag> =>
    (await request.put<Tag>(`/tags/${id}`, data)) as unknown as Tag,

  delete: async (id: number): Promise<void> =>
    (await request.delete<void>(`/tags/${id}`)) as unknown as void,
};
