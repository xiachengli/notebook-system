import { Menu, Button, Space, Tooltip, Modal, Input } from 'antd';
import {
  FileTextOutlined,
  StarOutlined,
  DeleteOutlined,
  PlusOutlined,
  AppstoreOutlined,
  UnorderedListOutlined,
  BulbOutlined,
  MoonOutlined,
} from '@ant-design/icons';
import FolderTree from './FolderTree';
import { useAppStore } from '../store/useAppStore';
import { useState } from 'react';
import { useNoteMutation } from '../hooks/useNotes';

interface SidebarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView }) => {
  const { collapsed, viewMode, setViewMode, theme, setTheme, setSelectedFolderId, setIsSearching } = useAppStore();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const { create } = useNoteMutation();

  const handleCreateNote = () => {
    setIsCreateModalOpen(true);
    setNewNoteTitle('');
  };

  const handleConfirmCreate = () => {
    if (!newNoteTitle.trim()) return;
    create.mutate({
      title: newNoteTitle,
      content: '',
      contentType: 'MARKDOWN',
    }, {
      onSuccess: () => {
        setIsCreateModalOpen(false);
        setNewNoteTitle('');
      },
    });
  };

  const menuItems = [
    {
      key: 'all',
      icon: <FileTextOutlined />,
      label: '全部笔记',
      onClick: () => {
        setCurrentView('all');
        setSelectedFolderId(null);
        setIsSearching(false);
      },
    },
    {
      key: 'starred',
      icon: <StarOutlined />,
      label: '星标笔记',
      onClick: () => {
        setCurrentView('starred');
        setIsSearching(false);
      },
    },
    {
      key: 'trash',
      icon: <DeleteOutlined />,
      label: '回收站',
      onClick: () => {
        setCurrentView('trash');
        setIsSearching(false);
      },
    },
  ];

  return (
    <div className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div className="logo">
          {!collapsed && <span>📝 笔记系统</span>}
        </div>
      </div>

      <div className="sidebar-toolbar">
        <Button
          type="primary"
          icon={<PlusOutlined />}
          block
          onClick={handleCreateNote}
        >
          {!collapsed && '新建笔记'}
        </Button>
      </div>

      <Menu
        mode="inline"
        selectedKeys={[currentView]}
        items={menuItems}
        inlineCollapsed={collapsed}
      />

      {!collapsed && <div className="sidebar-divider" />}

      {!collapsed && (
        <div className="folder-section">
          <FolderTree />
        </div>
      )}

      <div className="sidebar-footer">
        <Space>
          <Tooltip title={viewMode === 'list' ? '卡片视图' : '列表视图'}>
            <Button
              type="text"
              icon={viewMode === 'list' ? <AppstoreOutlined /> : <UnorderedListOutlined />}
              onClick={() => setViewMode(viewMode === 'list' ? 'card' : 'list')}
            />
          </Tooltip>
          <Tooltip title={theme === 'light' ? '暗黑模式' : '明亮模式'}>
            <Button
              type="text"
              icon={theme === 'light' ? <MoonOutlined /> : <BulbOutlined />}
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            />
          </Tooltip>
        </Space>
      </div>

      <Modal
        title="新建笔记"
        open={isCreateModalOpen}
        onOk={handleConfirmCreate}
        onCancel={() => setIsCreateModalOpen(false)}
        okButtonProps={{ disabled: !newNoteTitle.trim() }}
      >
        <Input
          placeholder="输入笔记标题"
          value={newNoteTitle}
          onChange={(e) => setNewNoteTitle(e.target.value)}
          onPressEnter={handleConfirmCreate}
          autoFocus
        />
      </Modal>
    </div>
  );
};

export default Sidebar;