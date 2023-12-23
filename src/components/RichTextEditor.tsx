import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css'; // Import the styles
import { htmlEditButton } from 'quill-html-edit-button';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
}

const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });

const RichTextEditor: React.FC<RichTextEditorProps> = ({ value, onChange }) => {
  const [editorValue, setEditorValue] = useState(value);

  const handleChange = (content: string, delta: any, source: string, editor: any) => {
    setEditorValue(content);
    onChange(content);
  };

  const modules = {
    toolbar: {
      container: [
        [{ header: [1, 2, 3, false] }],
        ['bold', 'italic', 'underline', 'strike', 'blockquote'],
        [{ color: [] }, { background: [] }],
        [{ align: '' }, { align: 'center' }, { align: 'right' }, { align: 'justify' }],
        [{ list: 'ordered' }, { list: 'bullet' }],
        ['link', 'image'],
        ['clean'],
        [{htmlEditButton: {}}],
        
      ],
      htmlEditButton: {}
    },
  };

  return (
    <ReactQuill
      theme="snow"
      style={{backgroundColor:'white', color:'black'}}
      value={editorValue}
      onChange={handleChange}
      modules={modules}
      
    />
  );
};

export default RichTextEditor;
