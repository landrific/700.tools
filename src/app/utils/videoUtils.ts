// utils/videoUtils.ts

import { Whammy } from 'whammy';
import { VideoEncoder } from 'canvas2video';

export function createMP4Video(dataURLs: string[]): Blob {
  const frames = dataURLs.map((dataURL) => {
    const img = new Image();
    img.src = dataURL;
    return img;
  });

  const encoder = new VideoEncoder(30); // 30 frames per second
  frames.forEach((frame) => encoder.add(frame));

  return encoder.compile();
}
