export function calculateDeliveryFee(input: { baseFee: number; distanceKm: number; distanceFeeKm: number; weightKg: number }) {
  const distance = input.distanceKm * input.distanceFeeKm;
  const surcharge = input.weightKg > 1000 ? 45 : input.weightKg > 500 ? 20 : 0;
  return Number((input.baseFee + distance + surcharge).toFixed(2));
}
