import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ContactRequest } from '../models/contact.model';

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly http = inject(HttpClient);

  private readonly apiUrl = 'https://YOUR-API/api/contact';

  send(request: ContactRequest): Observable<unknown> {
    return this.http.post(this.apiUrl, request);
  }
}