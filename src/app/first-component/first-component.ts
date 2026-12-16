import { Component, signal } from '@angular/core';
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

  protected count = signal(0);

  increaseCount(): void{
    this.count.update(value => value+1);
  }

  decreaseCount(): void{
    this.count.update(value => value-1);
  }

  resetCount(): void{
    this.count.set(0);
  }

}
