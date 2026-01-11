import { TreeNode } from '../types';

export const findNodeById = (nodes: TreeNode[], id: string): TreeNode | null => {
  for (const node of nodes) {
    if (node.id === id) return node;
    if (node.children) {
      const found = findNodeById(node.children, id);
      if (found) return found;
    }
  }
  return null;
};

export const updateNode = (nodes: TreeNode[], nodeId: string, updates: Partial<TreeNode>): TreeNode[] => {
  return nodes.map(node => {
    if (node.id === nodeId) {
      return { ...node, ...updates };
    }
    if (node.children) {
      return { ...node, children: updateNode(node.children, nodeId, updates) };
    }
    return node;
  });
};

export const addNode = (nodes: TreeNode[], parentId: string, newNode: TreeNode): TreeNode[] => {
  return nodes.map(node => {
    if (node.id === parentId) {
      return {
        ...node,
        children: [...(node.children || []), newNode],
        hasChildren: true,
        isExpanded: true
      };
    }
    if (node.children) {
      return { ...node, children: addNode(node.children, parentId, newNode) };
    }
    return node;
  });
};

export const removeNode = (nodes: TreeNode[], nodeId: string): TreeNode[] => {
  return nodes.filter(node => {
    if (node.id === nodeId) return false;
    if (node.children) {
      node.children = removeNode(node.children, nodeId);
    }
    return true;
  });
};

export const moveNode = (
  nodes: TreeNode[], 
  draggedId: string, 
  targetId: string, 
  position: 'before' | 'after' | 'inside'
): TreeNode[] => {
  const draggedNode = findNodeById(nodes, draggedId);
  if (!draggedNode) return nodes;
  
  const nodesWithoutDragged = removeNode(nodes, draggedId);
  return insertNodeAtPosition(nodesWithoutDragged, draggedNode, targetId, position);
};

const insertNodeAtPosition = (
  nodes: TreeNode[], 
  nodeToInsert: TreeNode, 
  targetId: string, 
  position: 'before' | 'after' | 'inside'
): TreeNode[] => {
  const rootIndex = nodes.findIndex(node => node.id === targetId);
  if (rootIndex !== -1) {
    const newNodes = [...nodes];
    if (position === 'before') {
      newNodes.splice(rootIndex, 0, nodeToInsert);
    } else if (position === 'after') {
      newNodes.splice(rootIndex + 1, 0, nodeToInsert);
    } else {
      newNodes[rootIndex] = {
        ...newNodes[rootIndex],
        children: [...(newNodes[rootIndex].children || []), nodeToInsert],
        hasChildren: true,
        isExpanded: true
      };
    }
    return newNodes;
  }

  return nodes.map(node => {
    if (node.children) {
      const childIndex = node.children.findIndex(child => child.id === targetId);
      if (childIndex !== -1) {
        const newChildren = [...node.children];
        if (position === 'before') {
          newChildren.splice(childIndex, 0, nodeToInsert);
        } else if (position === 'after') {
          newChildren.splice(childIndex + 1, 0, nodeToInsert);
        } else {
          newChildren[childIndex] = {
            ...newChildren[childIndex],
            children: [...(newChildren[childIndex].children || []), nodeToInsert],
            hasChildren: true,
            isExpanded: true
          };
        }
        return { ...node, children: newChildren };
      }
      return { ...node, children: insertNodeAtPosition(node.children, nodeToInsert, targetId, position) };
    }
    return node;
  });
};
