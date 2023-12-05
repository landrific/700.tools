// HorizontalProductCard.tsx

import React from 'react';
import styles from './HorizontalProductCard.module.css'; // Import your CSS module

interface HorizontalProductCardProps {
  imageUrl: string;
  productName: string;
  price: number;
}

const HorizontalProductCard: React.FC<HorizontalProductCardProps> = ({
  imageUrl,
  productName,
  price,
}) => {
  return (
    <div className={styles.horizontalProductCard}>
      <img src={imageUrl} alt={productName} className={styles.productImage} />
      <div className={styles.productDetails}>
        <h3 className={styles.productName}>{productName}</h3>
        <p className={styles.productPrice}>${price.toFixed(2)}</p>
      </div>
    </div>
  );
};

export default HorizontalProductCard;
