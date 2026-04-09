import { useState } from 'react';
import { List, Card, Tag, Button, Empty, Spin, Dropdown, Input } from 'antd';
import {
  StarOutlined,
  StarFilled,
  PushpinOutlined,
  PushpinFilled,
  MoreOutlined,
  EditOutlined,
  DeleteOutlined,
  FolderOpenOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import { useNotesByFolder, useNoteMutation, useSearchNotes, useStarredNotes, useTrashNotes, useAllNotes } from '../hooks/useNotes';
import { useAppStore } from '../store/useAppStore';
import type { Note } from '../types';
import dayjs from 'dayjs';

interface NoteListProps {
  type?: 'all' | 'folder' | 'starred' | 'trash' | 'search';
}

const NoteList: React.FC<NoteListProps> = ({ type = 'folder' }) => {
  const {
    selectedFolderId,
    selectedNoteId,
    setSelectedNoteId,
    searchKeyword,
    isSearching,
    viewMode,
  } = useAppStore();

  const { toggleStar, togglePin, remove, restore, permanentDelete } = useNoteMutation();
  const [localSearch, setLocalSearch] = useState('');

  const { data: allNotes, isLoading: allLoading } = useAllNotes();
  const { data: folderNotes, isLoading: folderLoading } = useNotesByFolder(
    type === 'folder' ? selectedFolderId : null
  );
  const { data: starredNotes, isLoading: starredLoading } = useStarredNotes();
  const { data: trashNotes, isLoading: trashLoading } = useTrashNotes();
  const { data: searchResults, isLoading: searchLoading } = useSearchNotes(
    { keyword: searchKeyword },
    isSearching && searchKeyword.length > 0
  );

  let notes: Note[] = [];
  let isLoading = false;

  switch (type) {
    case 'all':
      notes = allNotes || [];
      isLoading = allLoading;
      break;
    case 'folder':
      notes = folderNotes || [];
      isLoading = folderLoading;
      break;
    case 'starred':
      notes = starredNotes || [];
      isLoading = starredLoading;
      break;
    case 'trash':
      notes = trashNotes || [];
      isLoading = trashLoading;
      break;
    case 'search':
      notes = searchResults || [];
      isLoading = searchLoading;
      break;
  }

  // 本地搜索过滤
  const filteredNotes = localSearch
    ? notes.filter(
        (n) =>
          n.title.toLowerCase().includes(localSearch.toLowerCase()) ||
          n.content?.toLowerCase().includes(localSearch.toLowerCase())
      )
    : notes;

  const handleStar = (e: React.MouseEvent, note: Note) => {
    e.stopPropagation();
    toggleStar.mutate(note.id!);
  };

  const handlePin = (e: React.MouseEvent, note: Note) => {
    e.stopPropagation();
    togglePin.mutate(note.id!);
  };

  const handleDelete = (e: React.MouseEvent, note: Note) => {
    e.stopPropagation();
    if (type === 'trash') {
      permanentDelete.mutate(note.id!);
    } else {
      remove.mutate(note.id!);
    }
  };

  const handleRestore = (e: React.MouseEvent, note: Note) => {
    e.stopPropagation();
    restore.mutate(note.id!);
  };

  const renderNoteActions = (note: Note) => {
    if (type === 'trash') {
      return [
        {
          key: 'restore',
          icon: <FolderOpenOutlined />,
          label: '恢复',
          onClick: (e: any) => handleRestore(e, note),
        },
        {
          key: 'delete',
          icon: <DeleteOutlined />,
          label: '彻底删除',
          danger: true,
          onClick: (e: any) => handleDelete(e, note),
        },
      ];
    }

    return [
      {
        key: 'edit',
        icon: <EditOutlined />,
        label: '编辑',
        onClick: () => setSelectedNoteId(note.id!),
      },
      {
        key: 'delete',
        icon: <DeleteOutlined />,
        label: '删除',
        danger: true,
        onClick: (e: any) => handleDelete(e, note),
      },
    ];
  };

  const renderNoteItem = (note: Note) => {
    const isSelected = selectedNoteId === note.id;

    const content = (
      <div className={`note-item ${isSelected ? 'selected' : ''}`}>
        <div className="note-item-header">
          <span className="note-title">{note.title || '无标题'}</span>
          <div className="note-actions">
            {type !== 'trash' && (
              <>
                <Button
                  type="text"
                  size="small"
                  icon={note.isStarred ? <StarFilled style={{ color: '#faad14' }} /> : <StarOutlined />}
                  onClick={(e) => handleStar(e, note)}
                />
                <Button
                  type="text"
                  size="small"
                  icon={note.isPinned ? <PushpinFilled style={{ color: '#1890ff' }} /> : <PushpinOutlined />}
                  onClick={(e) => handlePin(e, note)}
                />
              </>
            )}
            <Dropdown menu={{ items: renderNoteActions(note) }} trigger={['click']}>
              <Button type="text" size="small" icon={<MoreOutlined />} onClick={(e) => e.stopPropagation()} />
            </Dropdown>
          </div>
        </div>
        <p className="note-preview">{note.content?.slice(0, 100).replace(/[#*`]/g, '') || '暂无内容'}</p>
        <div className="note-footer">
          <div className="note-tags">
            {note.tags?.map((tag) => (
              <Tag key={tag.id} color={tag.color || 'default'}>
                {tag.name}
              </Tag>
            ))}
          </div>
          <span className="note-time">{dayjs(note.updatedAt).format('MM-DD HH:mm')}</span>
        </div>
      </div>
    );

    if (viewMode === 'card') {
      return (
        <Card
          key={note.id}
          size="small"
          className={`note-card ${isSelected ? 'selected' : ''}`}
          onClick={() => setSelectedNoteId(note.id!)}
        >
          {content}
        </Card>
      );
    }

    return (
      <div key={note.id} className="note-list-item" onClick={() => setSelectedNoteId(note.id!)}>
        {content}
      </div>
    );
  };

  return (
    <div className="note-list">
      <div className="note-list-header">
        <Input
          prefix={<SearchOutlined />}
          placeholder="搜索笔记..."
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
          allowClear
        />
      </div>

      {isLoading ? (
        <div className="note-list-loading">
          <Spin />
        </div>
      ) : filteredNotes.length === 0 ? (
        <Empty description={type === 'trash' ? '回收站是空的' : '暂无笔记'} />
      ) : viewMode === 'card' ? (
        <div className="note-card-grid">{filteredNotes.map(renderNoteItem)}</div>
      ) : (
        <List>{filteredNotes.map(renderNoteItem)}</List>
      )}
    </div>
  );
};

export default NoteList;
