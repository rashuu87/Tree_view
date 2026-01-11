import React, { useState, useRef } from 'react';
import { TreeNode, DragItem } from '../types';

interface TreeNodeProps {
  node: TreeNode;
  onExpand: (nodeId: string) => void;
  onAdd?: (parentId: string, nodeName: string) => void;
  onDelete?: (nodeId: string) => void;
  onEdit?: (nodeId: string, newName: string) => void;
  onMove?: (draggedId: string, targetId: string, position: 'before' | 'after' | 'inside') => void;
  level?: number;
}

const TreeNodeComponent: React.FC<TreeNodeProps> = ({
  node,
  onExpand,
  onAdd,
  onDelete,
  onEdit,
  onMove,
  level = 0
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(node.name);
  const [showAddInput, setShowAddInput] = useState(false);
  const [newNodeName, setNewNodeName] = useState('');
  const [dragOver, setDragOver] = useState<'before' | 'after' | 'inside' | null>(null);
  const nodeRef = useRef<HTMLDivElement>(null);

  const handleEdit = () => {
    if (onEdit && editValue.trim()) {
      onEdit(node.id, editValue.trim());
    }
    setIsEditing(false);
  };

  const handleAdd = () => {
    if (onAdd && newNodeName.trim()) {
      onAdd(node.id, newNodeName.trim());
      setNewNodeName('');
      setShowAddInput(false);
    }
  };

  const handleDelete = () => {
    if (window.confirm(`Delete "${node.name}" and all its children?`)) {
      onDelete?.(node.id);
    }
  };

  // Drag and Drop handlers
  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('text/plain', node.id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    
    if (!nodeRef.current) return;
    
    const rect = nodeRef.current.getBoundingClientRect();
    const y = e.clientY - rect.top;
    const height = rect.height;
    
    if (y < height * 0.25) {
      setDragOver('before');
    } else if (y > height * 0.75) {
      setDragOver('after');
    } else {
      setDragOver('inside');
    }
  };

  const handleDragLeave = () => {
    setDragOver(null);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const draggedId = e.dataTransfer.getData('text/plain');
    
    if (draggedId !== node.id && onMove && dragOver) {
      onMove(draggedId, node.id, dragOver);
    }
    
    setDragOver(null);
  };

  return (
    <div className="tree-node" style={{ marginLeft: `${level * 20}px` }}>
      <div 
        ref={nodeRef}
        className={`node-content ${dragOver ? `drag-${dragOver}` : ''}`}
        draggable
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <span 
          className="expand-icon"
          onClick={() => onExpand(node.id)}
        >
          {node.isLoading ? '⟳' : node.hasChildren ? (node.isExpanded ? '▼' : '▶') : '•'}
        </span>
        
        {isEditing ? (
          <input
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleEdit}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleEdit();
              if (e.key === 'Escape') setIsEditing(false);
            }}
            autoFocus
          />
        ) : (
          <span 
            className="node-name"
            onDoubleClick={() => setIsEditing(true)}
          >
            {node.name}
          </span>
        )}
        
        <div className="node-actions">
          <button onClick={() => setShowAddInput(true)} title="Add child">+</button>
          <button onClick={handleDelete} title="Delete">×</button>
        </div>
      </div>

      {showAddInput && (
        <div className="add-node-input" style={{ marginLeft: '20px' }}>
          <input
            value={newNodeName}
            onChange={(e) => setNewNodeName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAdd();
              if (e.key === 'Escape') setShowAddInput(false);
            }}
            placeholder="Node name"
            autoFocus
          />
          <button onClick={handleAdd}>Add</button>
          <button onClick={() => setShowAddInput(false)}>Cancel</button>
        </div>
      )}

      {node.isExpanded && node.children && (
        <div className="node-children">
          {node.children.map(child => (
            <TreeNodeComponent
              key={child.id}
              node={child}
              onExpand={onExpand}
              onAdd={onAdd}
              onDelete={onDelete}
              onEdit={onEdit}
              onMove={onMove}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TreeNodeComponent;
