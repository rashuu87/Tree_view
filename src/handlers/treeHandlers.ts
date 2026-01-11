export const handleNodeAdd = (parentId: string, nodeName: string): void => {
  console.log(`[TreeView] Added node "${nodeName}" to parent "${parentId}"`);
};

export const handleNodeDelete = (nodeId: string): void => {
  console.log(`[TreeView] Deleted node "${nodeId}"`);
};

export const handleNodeEdit = (nodeId: string, newName: string): void => {
  console.log(`[TreeView] Edited node "${nodeId}" to "${newName}"`);
};

export const handleNodeMove = (
  draggedId: string, 
  targetId: string, 
  position: 'before' | 'after' | 'inside'
): void => {
  console.log(`[TreeView] Moved node "${draggedId}" ${position} "${targetId}"`);
};
