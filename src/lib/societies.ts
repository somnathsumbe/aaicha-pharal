// Society-based delivery coverage is intentionally disabled.
// Customers can enter any complete delivery address at checkout.
export const societies: never[] = [];
export function isDeliveryAvailable(_address: string): boolean {
  return Boolean(_address.trim());
}
