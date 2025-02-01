import { useRef, useState } from "react";

import PlusIcon from "../../../assets/icons/plus.svg?react";
import MinusIcon from "../../../assets/icons/minus.svg?react";
import styles from "./QuantitySelector.module.scss";

const MIN = 1;
const MAX = 99999;

const QuantitySelector = ({ value, setValue }) => {
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef();

  const onIncrease = () => {
    setValue((prevQty) => (prevQty < MAX ? prevQty + 1 : prevQty));
  };

  const onDecrease = () => {
    setValue((prevQty) => (prevQty > MIN ? prevQty - 1 : prevQty));
  };

  const handleInputChange = (event) => {
    const number = parseInt(event.target.value);
    if (!isNaN(number) && number >= MIN && number <= MAX) setValue(number);
  };

  const handleFocus = () => {
    inputRef.current.value = value;
    setIsFocused(true);
  };

  const handleBlur = () => {
    inputRef.current.value = "";
    setIsFocused(false);
  };

  return (
    <div className={styles.inputContainer}>
      <button className={styles.inputBtnLeft} onClick={onDecrease}>
        <MinusIcon />
        <span className="sr-only">Уменьшить</span>
      </button>
      <input
        size={5}
        ref={inputRef}
        type="number"
        min={MIN}
        max={MAX}
        onChange={handleInputChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
      />
      {!isFocused && (
        <p
          className={styles.quantityText}
          onClick={() => inputRef.current.focus()}
        >
          {value} шт
        </p>
      )}
      <button className={styles.inputBtnRight} onClick={onIncrease}>
        <PlusIcon />
        <span className="sr-only">Увеличить</span>
      </button>
    </div>
  );
};

export default QuantitySelector;
