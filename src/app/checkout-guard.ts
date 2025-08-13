import { CanDeactivateFn } from '@angular/router';
import { Cart } from './cart/cart';

// Specify the component calling this guard
// This guard will be called inside Cart
export const checkoutGuard: CanDeactivateFn<Cart> = (component, currentRoute, currentState, nextState) => {
  const confirmation = confirm("You have items in cart, are you sure to continue?")
  return confirmation;
};
