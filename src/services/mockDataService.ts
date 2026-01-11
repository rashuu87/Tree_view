import { TreeNode } from '../types';

export const initialTreeData: TreeNode[] = [
  {
    id: '1',
    name: 'Documents',
    hasChildren: true,
    children: [
      { id: '1-1', name: 'Resume.pdf' },
      { id: '1-2', name: 'Projects', hasChildren: true }
    ]
  },
  {
    id: '2',
    name: 'Images',
    hasChildren: true
  },
  {
    id: '3',
    name: 'Videos',
    hasChildren: true
  }
];

const lazyLoadMap: Record<string, TreeNode[]> = {
  '2': [
    { id: '2-1', name: 'vacation.jpg' },
    { id: '2-2', name: 'profile.png' }
  ],
  '3': [
    { id: '3-1', name: 'tutorial.mp4' },
    { id: '3-2', name: 'presentation.mov' }
  ],
  '1-2': [
    { id: '1-2-1', name: 'TreeView Component' },
    { id: '1-2-2', name: 'Kanban Board' }
  ]
};

export const fetchChildNodes = async (nodeId: string): Promise<TreeNode[]> => {
  await new Promise(resolve => setTimeout(resolve, 800));
  
  return lazyLoadMap[nodeId] || [
    { id: `${nodeId}-1`, name: 'Dynamic Child 1' },
    { id: `${nodeId}-2`, name: 'Dynamic Child 2' }
  ];
};
