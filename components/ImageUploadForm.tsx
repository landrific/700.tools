"use client";

// components/ImageUploadForm.tsx

import React, { useState } from 'react';
import axios from 'axios';

const ImageUploadForm: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
    }
  };

  const handleUploadImage = async () => {
    if (selectedImage) {
      try {
        const formData = new FormData();
        formData.append('file', selectedImage);

        const response = await axios.post(
          'https://pub-9d15eb6303d24a09ba2db526cd7b5edd.r2.dev',
          formData,
          {
            headers: {
              'X-Auth-Email': 'digi.vcc@gmail.com',
              'X-Auth-Key': 'b5dcf33abbfc2eab86ab4fe736997b1111ecc',
              'Content-Type': 'multipart/form-data',
            },
          }
        );

        if (response.data.success) {
          // Image uploaded successfully, get the URL and display it.
          setUploadedImageUrl(response.data.url);
        } else {
          // Handle any errors from Cloudflare.
          console.error('Image upload failed');
        }
      } catch (error) {
        // Handle network or other errors.
        console.error('Image upload error:', error);
      }
    }
  };

  return (
    <div>
      <input type="file" accept="image/*" onChange={handleImageChange} />
      <button onClick={handleUploadImage}>Upload Image</button>
      {uploadedImageUrl && (
        <div>
          <p>Image uploaded successfully. Here is the link:</p>
          <a href={uploadedImageUrl} target="_blank" rel="noopener noreferrer">
            {uploadedImageUrl}
          </a>
          <img src={uploadedImageUrl} alt="Uploaded" />
        </div>
      )}
    </div>
  );
};

export default ImageUploadForm;
