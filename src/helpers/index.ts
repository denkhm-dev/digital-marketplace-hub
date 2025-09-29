export const formatCurrency = (
  amount: number,
  minimumFractionDigits: number = 0,
  maximumFractionDigits: number = 0
) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: minimumFractionDigits,
    maximumFractionDigits: maximumFractionDigits,
  }).format(amount);
};
