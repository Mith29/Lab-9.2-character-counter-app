// components/TextInput/TextInput.tsx

import type { TextInputProps } from "../types";


function TextInput({
  onTextChange,
  placeholder = "Start typing your content here...",
  initialValue = "",
}: TextInputProps) {
  return (
    <div className="common-align">
      <textarea
        
        placeholder={placeholder}
        defaultValue={initialValue}
        onChange={(e) => onTextChange(e.target.value)}
        rows={6}
      />
    </div>
  );
}
export default TextInput;