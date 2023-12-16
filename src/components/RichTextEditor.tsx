import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
}

// Define the modules and formats you want to use with Quill
const modules = {
  toolbar: [
    [{ header: [1, 2, false] }],
    ['bold', 'italic', 'underline', 'strike', 'blockquote'],
    [{ list: 'ordered' }, { list: 'bullet' }],
    ['link', 'image'],
    ['clean'],
  ],
  clipboard: {
    matchVisual: false,
  },
};

const formats = [
  'header',
  'bold', 'italic', 'underline', 'strike', 'blockquote',
  'list', 'bullet',
  'link', 'image',
];

const QuillNoSSRWrapper = dynamic(() => import('react-quill'), {
  ssr: false,
});

const RichTextEditor: React.FC<RichTextEditorProps> = ({ value, onChange }) => {
  return (
    <QuillNoSSRWrapper
      theme="snow"
      modules={{ ...modules, customButton: {} }}
      style={{ backgroundColor: 'white', color: 'black' }}
      value={value}
      onChange={(content, delta, source, editor) => {
        onChange(content);
      }}
    />
  );
};

export default RichTextEditor;
