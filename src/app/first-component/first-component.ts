//importing modules im using
import { Component, signal, computed } from '@angular/core';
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

  protected onClick(): void{
    alert("The button was clicked, Event binding works");
    //combining bindings
    this.isDisabled = !this.isDisabled;
  }

  //testing two way binding
  protected username = 'Ahmed';

  //testing signals
  protected count = signal(0);

  protected doubleCount = computed(()=>this.count()*2);

  protected increaseCount(): void{
    this.count.update(value => value+1);
  }

  protected decreaseCount(): void{
    this.count.update(value => value-1);
  }

  protected resetCount(): void{
    this.count.set(0);
  }

}
