// BorderedDiv.tsx
import React from 'react';

interface BorderedDivProps {
  imageUrl: string;
  title: string;
  slogan: string;
}

const BorderedDiv: React.FC<BorderedDivProps> = ({ imageUrl, title, slogan }) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', flexDirection: 'column' }}>
      <div style={{ border: '2px solid #000', borderRadius: '10px', padding: '10px', marginBottom: '10px' }}>
        <img src={imageUrl} alt="Image" style={{ width: '100px', height: '100px', borderRadius: '50%', marginBottom: '10px' }} />
        <div>
          <h2>{title}</h2>
          <p>{slogan}</p>
        </div>
      </div>
    </div>
  );
};

export default BorderedDiv;
