export function formatCurrency(value) {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    currencyDisplay: "symbol", // Use the ₽ symbol instead of руб.
    minimumFractionDigits: 0, // Remove decimals
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatToGrams(value) {
  return (
    new Intl.NumberFormat("ru-RU", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(value) + " г"
  );
}
