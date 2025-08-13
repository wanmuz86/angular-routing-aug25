import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

// Functional declaration
// class : CanactivateGuard (old way using class)
// New way : CanActivateFn

export const authGuard: CanActivateFn = (route, state) => {

  // Dependency Injection using inject() -> Normally to inject in function
  const router = inject(Router);

  // this will come from IAM or 
  // localstorage (if we store) - JWTtoken 
  const isUserLoggedIn = false;
  
  if (isUserLoggedIn){
    return true; // allow user to go to the page
  }
  return router.parseUrl('/'); // redirect user (called from non-component used parseUrl)
};
