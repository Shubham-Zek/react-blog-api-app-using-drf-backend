import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';

const Quill = ({ value, onChange }) => {
  const modules = {
    toolbar: [
      [{ 'header': [1, 2, 3, 4, false] }],
      // [{ 'font': [] }],
      
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'color': [] }, { 'background': [] }], 
      [{ 'script': 'sub'}, { 'script': 'super' }],
      
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      [{ 'indent': '-1'}, { 'indent': '+1' }], 
      [{ 'align': [] }],
      
      ['blockquote', 'code-block'],
      
      ['clean']
    ],
  };

  const formats = [
    'header', 'font', 'bold', 'italic', 'underline', 'strike',
    'color', 'background', 'script', 'list', 'indent', 'align',
    'blockquote', 'code-block'
  ];

  return (
    <div className="w-100 quill-text-only">
      <ReactQuill 
        theme="snow" 
        value={value} 
        onChange={onChange} 
        modules={modules}
        formats={formats}
        placeholder="Write your blog content here..."
        style={{ height: '150px', marginBottom: '50px' }}
      />
    </div>
  );
};

export default Quill;