import { useState, useEffect } from 'react';
import { Layout, Input, Button } from 'antd';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  SearchOutlined,
  CloseOutlined,
} from '@ant-design/icons';
import Sidebar from '../components/Sidebar';
import NoteList from '../components/NoteList';
import NoteEditor from '../components/NoteEditor';
import { useAppStore } from '../store/useAppStore';
import { useDebounce } from '../hooks/useDebounce';

const { Header, Content, Sider } = Layout;

const MainLayout: React.FC = () => {
  const [currentView, setCurrentView] = useState('all');
  const {
    collapsed,
    setCollapsed,
    selectedNoteId,
    setSelectedNoteId,
    isSearching,
    setIsSearching,
    setSearchKeyword,
    theme,
  } = useAppStore();

  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput, 300);

  // 当搜索词变化时触发搜索
  useEffect(() => {
    if (debouncedSearch) {
      setSearchKeyword(debouncedSearch);
      setIsSearching(true);
    } else {
      setIsSearching(false);
    }
  }, [debouncedSearch]);

  const getViewType = () => {
    if (isSearching) return 'search';
    return currentView as 'all' | 'folder' | 'starred' | 'trash' | 'search';
  };

  return (
    <Layout className={`main-layout ${theme}`}>
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        collapsedWidth={80}
        width={260}
        className="main-sider"
      >
        <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      </Sider>

      <Layout>
        <Header className="main-header">
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
          />

          <div className="header-search">
            <Input
              prefix={<SearchOutlined />}
              placeholder="全文搜索笔记..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              allowClear
              style={{ width: 300 }}
            />
          </div>

          <div className="header-actions">
            {/* 可以添加设置、导出等按钮 */}
          </div>
        </Header>

        <Content className="main-content">
          <div className="content-wrapper">
            {/* 笔记列表 */}
            <div className={`note-list-panel ${selectedNoteId ? 'has-selection' : ''}`}>
              <NoteList type={getViewType()} />
            </div>

            {/* 笔记编辑器 */}
            {selectedNoteId && (
              <div className="note-editor-panel">
                <div className="editor-close-btn">
                  <Button
                    type="text"
                    icon={<CloseOutlined />}
                    onClick={() => setSelectedNoteId(null)}
                  />
                </div>
                <NoteEditor
                  noteId={selectedNoteId}
                  onClose={() => setSelectedNoteId(null)}
                />
              </div>
            )}
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;