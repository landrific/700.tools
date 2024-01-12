"use client"


import React, { useState, useEffect, useRef } from 'react';
import { motion, useAnimation } from 'framer-motion';
import html2canvas from 'html2canvas';
import { createMP4Video } from '../utils/videoUtils'; // createMP4Video is a utility function explained below

interface NumberInputProps {
  initialValue?: number;
}

const NumberInput: React.FC<NumberInputProps> = ({ initialValue = 0 }) => {
  const [value, setValue] = useState(initialValue);
  const controls = useAnimation();
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    controls.start({ value: value });
  }, [value, controls]);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseInt(event.target.value, 10) || 0;
    setValue(newValue);
  };

  const handleDownloadVideo = () => {
    if (containerRef.current) {
      html2canvas(containerRef.current).then((canvas) => {
        const videoBlob = createMP4Video([canvas.toDataURL()]);
        const a = document.createElement('a');
        a.href = URL.createObjectURL(videoBlob);
        a.download = 'count-up-animation.mp4';
        a.click();
      });
    }
  };

  return (
    <div>
      <motion.input
        type="number"
        value={value}
        onChange={handleInputChange}
        style={{ fontSize: '18px', padding: '5px' }}
      />
      <motion.div ref={containerRef} animate={controls} style={{ fontSize: '24px', marginTop: '10px' }}>
        {value}
      </motion.div>
      <button onClick={handleDownloadVideo}>Download Video (MP4)</button>
    </div>
  );
};

export default NumberInput;
