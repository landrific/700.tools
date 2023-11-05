"use client";

import { useState } from 'react';
import RichTextEditor from '@/components/RichTextEditor';

import Image from "next/image"

import { AspectRatio } from "@/components/ui/aspect-ratio"


const Home: React.FC = () => {
  const [editorValue, setEditorValue] = useState<string>('');

  return (
    <div>
      


      <h1>Next.js Rich Text Editor</h1>
      <RichTextEditor value={editorValue} onChange={setEditorValue} />
    </div>
  );
};

export default Home;
