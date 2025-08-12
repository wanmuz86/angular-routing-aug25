import { Component } from '@angular/core';
// Dependency Injection - Import, Inject in Constructor, Implement (call the method)
// To add Service in Component
import { Router } from '@angular/router'; // Service

@Component({
  selector: 'app-page-not-found',
  imports: [],
  templateUrl: './page-not-found.html',
  styleUrl: './page-not-found.css'
})
export class PageNotFound {

  constructor(private router:Router){

  }

  goToHome(){
    // Redirect programmatically, eg after log in redirect to products page
    this.router.navigate(['/'])
  }

}
