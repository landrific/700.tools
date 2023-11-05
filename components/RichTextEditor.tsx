// components/RichTextEditor.tsx

import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({ value, onChange }) => {
  const handleChange = (newValue: string) => {
    onChange(newValue);
  };

  return (
    <div>
      <ReactQuill style={{height: '300px'}} value={value} onChange={handleChange} />
    </div>
  );
};

export default RichTextEditor;
