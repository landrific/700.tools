"use client"

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css'; // Import the styles

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
}

const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });


const RichTextEditor: React.FC<RichTextEditorProps> = ({ value, onChange }) => {
  return (
    <ReactQuill
      theme="snow"
      style={{backgroundColor:'white', color:'black'}}
      value={value}
      onChange={(content, delta, source, editor) => {
        onChange(content);
      }}
    />
  );
};

export default RichTextEditor;
