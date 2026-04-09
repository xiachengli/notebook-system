export interface Note {
  id?: number;
  title: string;
  content: string;
  contentType: 'MARKDOWN' | 'PLAIN_TEXT';
  folderId?: number;
  folderName?: string;
  tags?: Tag[];
  tagNames?: string[];
  isStarred?: boolean;
  isPinned?: boolean;
  sortOrder?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface Folder {
  id?: number;
  name: string;
  parentId?: number;
  sortOrder?: number;
  createdAt?: string;
  updatedAt?: string;
  children?: Folder[];
  noteCount?: number;
}

export interface Tag {
  id?: number;
  name: string;
  color?: string;
  createdAt?: string;
  noteCount?: number;
}

export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

export interface SearchRequest {
  keyword?: string;
  tagIds?: number[];
  folderId?: number;
  startDate?: string;
  endDate?: string;
  onlyStarred?: boolean;
  onlyPinned?: boolean;
}

export type ViewMode = 'list' | 'card';
export type Theme = 'light' | 'dark';
