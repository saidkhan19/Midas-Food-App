import { useSelector } from "react-redux";

const QuantityChip = ({ className }) => {
  const quantity = useSelector((state) => state.cart.items.length);

  return (
    <>{quantity > 0 && <span className={className}>{quantity} шт</span>}</>
  );
};

export default QuantityChip;
