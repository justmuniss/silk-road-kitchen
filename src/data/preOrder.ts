import { MENU_ITEMS } from './menu';

export type PreOrderLine = {
  menuItemId: string;
  quantity: number;
};

export const PRE_ORDER_WINDOW_MS = 2 * 60 * 60 * 1000;

export function getPreOrderDeadlineStatus(
  bookingDateTime: string,
  now = Date.now(),
): 'open' | 'passed' {
  const bookingTime = new Date(bookingDateTime).getTime();
  return bookingTime - now >= PRE_ORDER_WINDOW_MS ? 'open' : 'passed';
}

export function getPreOrderTotal(items: PreOrderLine[]): number {
  return items.reduce((total, line) => {
    const menuItem = MENU_ITEMS.find((item) => item.id === line.menuItemId);
    return total + (menuItem?.priceUZS ?? 0) * line.quantity;
  }, 0);
}
