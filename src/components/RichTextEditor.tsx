// components/RichTextEditor.tsx
import ReactQuill, { Quill } from 'react-quill';
import 'react-quill/dist/quill.snow.css'; // Import the styles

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

// Extend the Quill toolbar to add a custom button if needed
const CustomButton = () => (
  <button>
    Custom Button
  </button>
);

Quill.register('modules/customButton', CustomButton);

const RichTextEditor: React.FC = () => {
  return (
    <ReactQuill
      theme="snow"
      modules={{ ...modules, customButton: {} }}
      formats={formats}
      placeholder="Write something..."
    />
  );
};

export default RichTextEditor;
