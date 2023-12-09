// components/RichTextEditor.js
import ReactQuill from 'react-quill';


export const RichTextEditor = ({ value, onChange }) => {
  const editorStyle = {
    width: '100%', // You can set a specific width or use 100% by default
    minHeight: '200px', // Adjust the minimum height as needed
    
  };

  return (
    <ReactQuill
      style={editorStyle}
      value={value}
      onChange={onChange}
      modules={{
        toolbar: [
          [{ header: [1, 2, false] }],
          ['bold', 'italic', 'underline', 'strike', 'blockquote'],
          [{ list: 'ordered' }, { list: 'bullet' }],
          ['link'],
          ['clean'],
        ],
      }}
      formats={[
        'header',
        'bold', 'italic', 'underline', 'strike', 'blockquote',
        'list', 'bullet',
        'link', 'image', 'video',
      ]}
    />
  );
};


