import { useState } from 'react';

export default function TextInput() {
  const [text, setText] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };

  return (
    <div>
      <label htmlFor="name-input">Name:</label>
      <input
        id="name-input"
        type="text"
        value={text}
        onChange={handleChange}
        placeholder="Enter your name"
      />
      <p>Current value: {text}</p>
    </div>
  );
}
