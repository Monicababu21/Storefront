const USD_TO_INR_RATE = 92.75; // 1 USD ≈ ₹92.75 (Dec 7, 2026)

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

export function convertUsdToInr(usdPrice) {
  return Number(usdPrice) * USD_TO_INR_RATE;
}

export function formatInrFromUsd(usdPrice) {
  return inrFormatter.format(convertUsdToInr(usdPrice));
}

export function formatInr(inrAmount) {
  return inrFormatter.format(Number(inrAmount));
}