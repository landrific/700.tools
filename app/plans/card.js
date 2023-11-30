
import {Chip} from "@nextui-org/react";
import {Checkbox} from "@nextui-org/react";

const Card = ({ title, content, price, was, isSelected, onCardClick, showSaveBadge }) => {

  const cardStyle = {
    border: isSelected ? '2px solid blue' : '0.4px solid #ccc',
    padding: '10px',
    height:'100px',
    borderRadius: '5px',
    display: 'flex',
    width:'100%',
    alignItems: 'center',
    marginBottom: '10px',
    cursor: 'pointer',
    position: 'relative', // Added for positioning the price
  };

  const checkboxStyle = {
    marginRight: '1px',
  };

  const titleStyle = {
    fontWeight: 'bold',
    marginBottom: '5px', // Add some space between title and price
  };

  const priceStyle = {
    position: 'absolute',
    top: '5px',
    right: '5px',
    marginRight: '10px',
    
  };


  const badgeStyle = {
    marginLeft: '10px',
    backgroundColor: 'green',
    color: 'white',
    padding: '5px',
    borderRadius: '3px',
  };
  const discountLineStyle = {
    textDecoration: 'line-through',
    color: 'gray',
    marginTop: '5px',
  };
  
  return (
    <div style={cardStyle} onClick={onCardClick}>
      
      <Checkbox style={checkboxStyle} isSelected={isSelected} onChange={() => setIsSelected(!isSelected)} radius="full"></Checkbox>
      <div>
        <h3 style={titleStyle}>{title} {showSaveBadge && <Chip color="success">{showSaveBadge}</Chip>} </h3>
        
        <p>{content}</p>
      </div>
      <span style={priceStyle}>{price} <span style={discountLineStyle}>{was}</span></span>
      
    </div>
  );
};

export default Card;
