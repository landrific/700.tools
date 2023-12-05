// ToolItem.tsx
import React from 'react';

interface ToolItemProps {
  id: number;
  toolName: string;
  createdAt: Date;
  isPromoted: boolean;
}

const ToolItem: React.FC<ToolItemProps> = ({ id, toolName, createdAt, isPromoted }) => (
  <li>
    <strong>ID:</strong> {id}, <strong>Tool Name:</strong> {toolName}, <strong>Created At:</strong> {createdAt.toString()},
    <strong>Is Promoted:</strong> {isPromoted ? 'Yes' : 'No'}
  </li>
);

export default ToolItem;
