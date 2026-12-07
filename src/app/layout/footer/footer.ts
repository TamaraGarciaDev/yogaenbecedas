import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ENLACES } from '../enlaces';

@Component({
  imports: [RouterLink],
  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer {
  protected readonly anio = new Date().getFullYear();
  protected readonly enlaces = ENLACES;
}
