import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { noteApi, folderApi, tagApi } from '../utils/api';
import type { Note, Folder, Tag, SearchRequest } from '../types';

export const useFolders = () => {
  return useQuery<Folder[]>({
    queryKey: ['folders'],
    queryFn: async () => await folderApi.getTree(),
    initialData: [],
  });
};

export const useFolderMutation = () => {
  const queryClient = useQueryClient();

  const create = useMutation({
    mutationFn: folderApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['folders'] });
    },
  });

  const update = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Folder> }) =>
      folderApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['folders'] });
    },
  });

  const remove = useMutation({
    mutationFn: folderApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['folders'] });
    },
  });

  return { create, update, remove };
};

export const useAllNotes = () => {
  return useQuery<Note[]>({
    queryKey: ['notes', 'all'],
    queryFn: async () => await noteApi.getAll(),
    initialData: [],
  });
};

export const useNotesByFolder = (folderId: number | null) => {
  return useQuery<Note[]>({
    queryKey: ['notes', 'folder', folderId],
    queryFn: async () => {
      if (!folderId) return [];
      return await noteApi.getByFolder(folderId);
    },
    enabled: !!folderId,
    initialData: [],
  });
};

export const useNote = (id: number | null) => {
  return useQuery<Note | null>({
    queryKey: ['note', id],
    queryFn: async () => (id ? await noteApi.getById(id) : null),
    enabled: !!id,
  });
};

export const useNoteMutation = () => {
  const queryClient = useQueryClient();

  const create = useMutation<Note, Error, Partial<Note>>({
    mutationFn: async (data) => await noteApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  const update = useMutation<Note, Error, { id: number; data: Partial<Note> }>({
    mutationFn: async ({ id, data }) => await noteApi.update(id, data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['note', data.id] });
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  const remove = useMutation({
    mutationFn: noteApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  const restore = useMutation({
    mutationFn: noteApi.restore,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  const permanentDelete = useMutation({
    mutationFn: noteApi.permanentDelete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  const toggleStar = useMutation({
    mutationFn: noteApi.toggleStar,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  const togglePin = useMutation({
    mutationFn: noteApi.togglePin,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  const move = useMutation({
    mutationFn: ({ noteId, folderId }: { noteId: number; folderId: number }) =>
      noteApi.move(noteId, folderId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  return {
    create,
    update,
    remove,
    restore,
    permanentDelete,
    toggleStar,
    togglePin,
    move,
  };
};

export const useStarredNotes = () => {
  return useQuery<Note[]>({
    queryKey: ['notes', 'starred'],
    queryFn: async () => await noteApi.getStarred(),
    initialData: [],
  });
};

export const useTrashNotes = () => {
  return useQuery<Note[]>({
    queryKey: ['notes', 'trash'],
    queryFn: async () => await noteApi.getTrash(),
    initialData: [],
  });
};

export const useSearchNotes = (params: SearchRequest, enabled: boolean) => {
  return useQuery<Note[]>({
    queryKey: ['notes', 'search', params],
    queryFn: async () => await noteApi.search(params),
    enabled,
    initialData: [],
  });
};

export const useTags = () => {
  return useQuery<Tag[]>({
    queryKey: ['tags'],
    queryFn: async () => await tagApi.getAll(),
    initialData: [],
  });
};

export const useTagMutation = () => {
  const queryClient = useQueryClient();

  const create = useMutation({
    mutationFn: tagApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tags'] });
    },
  });

  const update = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Tag> }) =>
      tagApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tags'] });
    },
  });

  const remove = useMutation({
    mutationFn: tagApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tags'] });
    },
  });

  return { create, update, remove };
};
