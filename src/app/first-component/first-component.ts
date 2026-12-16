import { Component } from '@angular/core';
//importing FormsModule
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-first-component',
  styleUrl: './first-component.css',
  templateUrl: './first-component.html',
})
export class FirstComponent {
  protected title = 'Testing Interpolation';
  protected isDisabled = false;

  onClick(): void{
    alert("The button was clicked, Event binding works");
    //combining bindings
    this.isDisabled = !this.isDisabled;
  }

  protected username = 'Ahmed';


}
