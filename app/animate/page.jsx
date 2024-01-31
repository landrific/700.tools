"use client"


// components/IncrementingNumber.js
import { useState, useRef } from 'react';

const IncrementingNumber = () => {
  const [count, setCount] = useState(0);
  const inputRef = useRef(null);

  const handleIncrement = () => {
    const inputValue = parseInt(inputRef.current.value, 10) || 1;
    setCount(count + inputValue);
  };

  const handleDownload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 300;
    canvas.height = 200;

    const ctx = canvas.getContext('2d');
    ctx.font = '30px Arial';
    ctx.fillText(`Count: ${count}`, 50, 100);

    const videoStream = canvas.captureStream();
    const mediaRecorder = new MediaRecorder(videoStream, { mimeType: 'video/webm' });
    const chunks = [];

    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        chunks.push(event.data);
      }
    };

    mediaRecorder.onstop = () => {
      const blob = new Blob(chunks, { type: 'video/mp4' });
      const url = URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = url;
      a.download = 'incrementing_number.mp4';
      a.click();
      URL.revokeObjectURL(url);
    };

    mediaRecorder.start();

    setTimeout(() => {
      mediaRecorder.stop();
    }, 5000); // Record for 5 seconds (adjust as needed)
  };

  return (
    <div className="flex flex-col items-center mt-8">
      <input
        type="number"
        ref={inputRef}
        className="p-2 mb-4 border"
        placeholder="Enter increment value"
      />
      <div className="mb-4 text-4xl">{count}</div>
      <button onClick={handleIncrement} className="p-2 mb-4 text-white bg-blue-500">
        Increment
      </button>
      <button onClick={handleDownload} className="p-2 text-white bg-green-500">
        Download as MP4
      </button>
    </div>
  );
};

export default IncrementingNumber;
