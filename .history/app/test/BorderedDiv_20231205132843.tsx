// BorderedDiv.tsx
import React from 'react';

interface BorderedDivProps {
  imageUrl: string;
  title: string;
  slogan: string;
}

const BorderedDiv: React.FC<BorderedDivProps> = ({ imageUrl, title, slogan }) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', width:'48%' }}>
      <div style={{ border: '2px solid #000', borderRadius: '10px', padding: '10px', marginRight: '10px' }}>
        <img src={imageUrl} alt="Image" style={{ width: '100px', height: '100px', borderRadius: '50%', marginRight: '10px' }} />
      </div>
      <div>
        <h2>{title}</h2>
        <p>{slogan}</p>
      </div>
    </div>
  );
};

export default BorderedDiv;
