import React from 'react';
import TreeView from './Components/TreeView.tsx';
import { initialTreeData, fetchChildNodes } from './services/mockDataService.ts';
import { 
  handleNodeAdd, 
  handleNodeDelete, 
  handleNodeEdit, 
  handleNodeMove 
} from './handlers/treeHandlers.ts';

const App: React.FC = () => {
  return (
    <div style={{ padding: '20px', maxWidth: '600px' }}>
      <header>
        <h1>Tree View Component</h1>
        <p>Features: Expand/Collapse, Add/Edit/Delete nodes, Drag & Drop, Lazy Loading</p>
      </header>
      
      <main>
        <TreeView
          data={initialTreeData}
          onNodeExpand={fetchChildNodes}
          onNodeAdd={handleNodeAdd}
          onNodeDelete={handleNodeDelete}
          onNodeEdit={handleNodeEdit}
          onNodeMove={handleNodeMove}
        />
      </main>
    </div>
  );
};

export default App;
