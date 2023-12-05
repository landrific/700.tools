// BorderedDiv.tsx
import React from 'react';
import styles from './CardLayout.module.css';


interface BorderedDivProps {
  imageUrl: string;
  title: string;
  slogan: string;
}

const BorderedDiv: React.FC<BorderedDivProps> = ({ imageUrl, title, slogan }) => {
  return (
    <div className="bordered-div">
      <div className="content-container">
        <img src={imageUrl} alt="Image" className="image" />
        <div className="text-content">
          <h2>{title}</h2>
          <p>{slogan}</p>
        </div>
      </div>
    </div>
  );
};

export default BorderedDiv;
