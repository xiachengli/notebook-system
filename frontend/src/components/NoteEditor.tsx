import { useState, useEffect, useCallback } from 'react';
import { Input, Button, Space, Select, message } from 'antd';
import {
  SaveOutlined,
  EyeOutlined,
  EditOutlined,
} from '@ant-design/icons';
import { useNote, useNoteMutation, useTags } from '../hooks/useNotes';
import { useAppStore } from '../store/useAppStore';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import type { Tag } from '../types';
import { useDebounce } from '../hooks/useDebounce';

const { TextArea } = Input;

interface NoteEditorProps {
  noteId: number | null;
  onClose?: () => void;
}

const NoteEditor: React.FC<NoteEditorProps> = ({ noteId, onClose }) => {
  const { data: note, isLoading } = useNote(noteId);
  const { data: allTags } = useTags();
  const { update, create } = useNoteMutation();
  const { selectedFolderId } = useAppStore();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [isPreview, setIsPreview] = useState(false);

  // 加载笔记数据
  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content || '');
      setSelectedTags(note.tagNames || []);
    } else {
      setTitle('');
      setContent('');
      setSelectedTags([]);
    }
  }, [note]);

  // 自动保存（防抖）
  const debouncedContent = useDebounce(content, 1000);
  const debouncedTitle = useDebounce(title, 1000);

  useEffect(() => {
    if (noteId && (debouncedContent !== note?.content || debouncedTitle !== note?.title)) {
      handleAutoSave();
    }
  }, [debouncedContent, debouncedTitle]);

  const handleAutoSave = useCallback(() => {
    if (!noteId) return;
    update.mutate({
      id: noteId,
      data: {
        title: debouncedTitle,
        content: debouncedContent,
        tagNames: selectedTags,
      },
    });
  }, [noteId, debouncedTitle, debouncedContent, selectedTags]);

  const handleManualSave = () => {
    if (noteId) {
      update.mutate(
        {
          id: noteId,
          data: { title, content, tagNames: selectedTags },
        },
        {
          onSuccess: () => message.success('保存成功'),
          onError: () => message.error('保存失败'),
        }
      );
    } else {
      create.mutate(
        {
          title,
          content,
          folderId: selectedFolderId || undefined,
          tagNames: selectedTags,
          contentType: 'MARKDOWN',
        },
        {
          onSuccess: () => {
            message.success('创建成功');
            onClose?.();
          },
          onError: () => message.error('创建失败'),
        }
      );
    }
  };

  const handleTagChange = (value: string[]) => {
    setSelectedTags(value);
  };

  // 标签搜索选项
  const tagOptions = allTags?.map((tag: Tag) => ({
    label: tag.name,
    value: tag.name,
  })) || [];

  // Markdown 预览组件
  const MarkdownPreview = () => (
    <div className="markdown-preview">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code({ node, inline, className, children, ...props }: any) {
            const match = /language-(\w+)/.exec(className || '');
            return !inline && match ? (
              <SyntaxHighlighter
                language={match[1]}
                PreTag="div"
                {...props}
              >
                {String(children).replace(/\n$/, '')}
              </SyntaxHighlighter>
            ) : (
              <code className={className} {...props}>
                {children}
              </code>
            );
          },
        }}
      >
        {content || '*无内容*'}
      </ReactMarkdown>
    </div>
  );

  if (isLoading) {
    return <div className="note-editor">加载中...</div>;
  }

  return (
    <div className="note-editor">
      <div className="editor-header">
        <Input
          placeholder="笔记标题"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="title-input"
          variant="borderless"
          size="large"
        />
        <Space>
          <Select
            mode="tags"
            placeholder="添加标签"
            value={selectedTags}
            onChange={handleTagChange}
            options={tagOptions}
            style={{ minWidth: 200 }}
            allowClear
          />
          <Button
            icon={isPreview ? <EditOutlined /> : <EyeOutlined />}
            onClick={() => setIsPreview(!isPreview)}
          >
            {isPreview ? '编辑' : '预览'}
          </Button>
          <Button type="primary" icon={<SaveOutlined />} onClick={handleManualSave}>
            保存
          </Button>
          {onClose && (
            <Button onClick={onClose}>关闭</Button>
          )}
        </Space>
      </div>

      <div className="editor-content">
        {isPreview ? (
          <MarkdownPreview />
        ) : (
          <TextArea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="开始写作...（支持 Markdown 语法）"
            className="content-textarea"
            autoSize={{ minRows: 20 }}
          />
        )}
      </div>
    </div>
  );
};

export default NoteEditor;
