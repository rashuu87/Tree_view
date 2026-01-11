import React, { useState } from 'react';
import { TreeNode, TreeViewProps } from '../types';
import TreeNodeComponent from './TreeNodeComponent.tsx';
import { findNodeById, updateNode, addNode, removeNode, moveNode } from '../utils/treeUtils.ts';
import '../styles/TreeView.css';

const TreeView: React.FC<TreeViewProps> = ({
  data,
  onNodeAdd,
  onNodeDelete,
  onNodeEdit,
  onNodeMove,
  onNodeExpand
}) => {
  const [treeData, setTreeData] = useState<TreeNode[]>(data);

  const handleExpand = async (nodeId: string): Promise<void> => {
    const node = findNodeById(treeData, nodeId);
    if (!node) return;

    if (node.isExpanded) {
      setTreeData(prev => updateNode(prev, nodeId, { isExpanded: false }));
      return;
    }

    if (onNodeExpand && !node.children) {
      setTreeData(prev => updateNode(prev, nodeId, { isLoading: true }));
      try {
        const children = await onNodeExpand(nodeId);
        setTreeData(prev => updateNode(prev, nodeId, { 
          isExpanded: true, 
          isLoading: false, 
          children 
        }));
      } catch (error) {
        setTreeData(prev => updateNode(prev, nodeId, { isLoading: false }));
      }
    } else {
      setTreeData(prev => updateNode(prev, nodeId, { isExpanded: true }));
    }
  };

  const handleAdd = (parentId: string, nodeName: string): void => {
    const newNode: TreeNode = {
      id: `${Date.now()}-${Math.random()}`,
      name: nodeName
    };
    setTreeData(prev => addNode(prev, parentId, newNode));
    onNodeAdd?.(parentId, nodeName);
  };

  const handleDelete = (nodeId: string): void => {
    setTreeData(prev => removeNode(prev, nodeId));
    onNodeDelete?.(nodeId);
  };

  const handleEdit = (nodeId: string, newName: string): void => {
    setTreeData(prev => updateNode(prev, nodeId, { name: newName }));
    onNodeEdit?.(nodeId, newName);
  };

  const handleMove = (draggedId: string, targetId: string, position: 'before' | 'after' | 'inside'): void => {
    setTreeData(prev => moveNode(prev, draggedId, targetId, position));
    onNodeMove?.(draggedId, targetId, position);
  };

  return (
    <div className="tree-view">
      {treeData.map(node => (
        <TreeNodeComponent
          key={node.id}
          node={node}
          onExpand={handleExpand}
          onAdd={handleAdd}
          onDelete={handleDelete}
          onEdit={handleEdit}
          onMove={handleMove}
        />
      ))}
    </div>
  );
};

export default TreeView;
