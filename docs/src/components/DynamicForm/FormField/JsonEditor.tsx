import CodeMirror from '@uiw/react-codemirror';
import { json } from '@codemirror/lang-json';

type JsonEditorProps = {
  value: string;
  onChange: (value: string) => void;
  height?: string;
};

export default function JsonEditor({
  value,
  onChange,
  height = '220px',
}: JsonEditorProps) {
  return (
    <CodeMirror
      value={value}
      height={height}
      theme="light"
      extensions={[json()]}
      basicSetup={{
        lineNumbers: true,
        foldGutter: false,
        highlightActiveLine: false,
      }}
      onChange={onChange}
    />
  );
}
