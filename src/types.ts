export interface TreeNode {
  id: string;
  name: string;
  children?: TreeNode[];
  isExpanded?: boolean;
  isLoading?: boolean;
  hasChildren?: boolean;
}

export interface TreeViewProps {
  data: TreeNode[];
  onNodeAdd?: (parentId: string, nodeName: string) => void;
  onNodeDelete?: (nodeId: string) => void;
  onNodeEdit?: (nodeId: string, newName: string) => void;
  onNodeMove?: (draggedId: string, targetId: string, position: 'before' | 'after' | 'inside') => void;
  onNodeExpand?: (nodeId: string) => Promise<TreeNode[]>;
}

export interface DragItem {
  id: string;
  type: string;
}
