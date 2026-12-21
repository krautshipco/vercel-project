import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http'
import { catchError, Observable, throwError } from 'rxjs';
import { Server } from 'src/app/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor() { }
  private http = inject(HttpClient);
  private apiUrl = `${Server}/api/users`;

  registerUser(data: UserPayload): Observable<UserResponse> {
    return this.http.post<UserResponse>(this.apiUrl, data).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'Something went wrong. Please try again.';

        if (error.status === 0) {
          errorMessage = 'Cannot reach server.';
        } else if (error.error?.message) {
          errorMessage = error.error.message;
        }

        return throwError(() => new Error(errorMessage));
      })
    );
  }
}

export interface UserPayload {
  name: string;
  email: string;
  phone: string;
}

export interface UserResponse {
  message: string;
  user: UserPayload & { _id: string; createdAt: string };
}
