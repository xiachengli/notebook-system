import { useState, useCallback } from 'react';
import { Tree, Button, Modal, Form, Input, Dropdown, message, Spin } from 'antd';
import {
  PlusOutlined,
  MoreOutlined,
  EditOutlined,
  DeleteOutlined,
} from '@ant-design/icons';
import { useFolders, useFolderMutation } from '../hooks/useNotes';
import { useAppStore } from '../store/useAppStore';
import type { Folder } from '../types';

interface TreeNode {
  key: string;
  title: string;
  isLeaf?: boolean;
  children?: TreeNode[];
  data?: Folder;
}

const FolderTree: React.FC = () => {
  const [form] = Form.useForm();
  const { data: folders, isLoading } = useFolders();
  const { create, update, remove } = useFolderMutation();
  const { selectedFolderId, setSelectedFolderId } = useAppStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFolder, setEditingFolder] = useState<Folder | null>(null);
  const [parentId, setParentId] = useState<number | undefined>();

  const buildTreeData = useCallback((folders: Folder[] | undefined): TreeNode[] => {
    if (!folders) return [];
    return folders.map((folder) => ({
      key: folder.id!.toString(),
      title: folder.name,
      data: folder,
      children: folder.children ? buildTreeData(folder.children) : undefined,
    }));
  }, []);

  const handleCreate = (parentId?: number) => {
    setEditingFolder(null);
    setParentId(parentId);
    form.resetFields();
    setIsModalOpen(true);
  };

  const handleEdit = (folder: Folder) => {
    setEditingFolder(folder);
    setParentId(folder.parentId || undefined);
    form.setFieldsValue({ name: folder.name });
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    Modal.confirm({
      title: '确认删除',
      content: '删除文件夹不会删除其中的笔记，笔记将移动到未分类。是否继续？',
      onOk: () => {
        remove.mutate(id, {
          onSuccess: () => message.success('删除成功'),
          onError: () => message.error('删除失败'),
        });
      },
    });
  };

  const handleSubmit = async () => {
    const values = await form.validateFields();
    if (editingFolder) {
      update.mutate(
        { id: editingFolder.id!, data: { ...values, parentId } },
        {
          onSuccess: () => {
            message.success('更新成功');
            setIsModalOpen(false);
          },
          onError: () => message.error('更新失败'),
        }
      );
    } else {
      create.mutate(
        { ...values, parentId, sortOrder: 0 },
        {
          onSuccess: () => {
            message.success('创建成功');
            setIsModalOpen(false);
          },
          onError: () => message.error('创建失败'),
        }
      );
    }
  };

  const renderTitle = (node: TreeNode) => {
    const folder = node.data;
    if (!folder) return node.title;

    const items = [
      {
        key: 'add',
        icon: <PlusOutlined />,
        label: '新建子文件夹',
        onClick: () => handleCreate(folder.id),
      },
      {
        key: 'edit',
        icon: <EditOutlined />,
        label: '重命名',
        onClick: () => handleEdit(folder),
      },
      {
        key: 'delete',
        icon: <DeleteOutlined />,
        label: '删除',
        danger: true,
        onClick: () => handleDelete(folder.id!),
      },
    ];

    return (
      <div className="folder-tree-node">
        <span className="node-title">{node.title}</span>
        <Dropdown menu={{ items }} trigger={['click']}>
          <Button
            type="text"
            size="small"
            icon={<MoreOutlined />}
            onClick={(e) => e.stopPropagation()}
          />
        </Dropdown>
      </div>
    );
  };

  const treeData = buildTreeData(folders);

  return (
    <div className="folder-tree">
      <div className="folder-tree-header">
        <Button
          type="dashed"
          icon={<PlusOutlined />}
          block
          onClick={() => handleCreate()}
        >
          新建文件夹
        </Button>
      </div>
      {isLoading ? (
        <div style={{ padding: 20, textAlign: 'center' }}><Spin /></div>
      ) : (
      <Tree
        treeData={treeData}
        selectedKeys={selectedFolderId ? [selectedFolderId.toString()] : []}
        onSelect={(keys) => {
          const id = keys[0] ? parseInt(keys[0] as string) : null;
          setSelectedFolderId(id);
        }}
        titleRender={renderTitle}
        blockNode
      />
      )}

      <Modal
        title={editingFolder ? '重命名文件夹' : '新建文件夹'}
        open={isModalOpen}
        onOk={handleSubmit}
        onCancel={() => setIsModalOpen(false)}
        confirmLoading={create.isPending || update.isPending}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="文件夹名称"
            rules={[{ required: true, message: '请输入文件夹名称' }]}
          >
            <Input placeholder="请输入文件夹名称" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default FolderTree;
