import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { CreatestudentComponent } from './createstudent/createstudent.component';

@Injectable({
  providedIn: 'root'
})
export class DeactivateGuard  {
  canDeactivate(component:CreatestudentComponent,
    currentRoute: ActivatedRouteSnapshot,
    currentState: RouterStateSnapshot,
    nextState?: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
      if(component.studentForm.valid){
        return confirm("Changes you made may not be saved .");
      }else{
       return confirm("Changes you made may not be saved .")
      }
  }
  
}
