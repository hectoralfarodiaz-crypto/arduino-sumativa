import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-led-control',
  imports: [],
  templateUrl: './led-control.html',
  styleUrl: './led-control.css',
})
export class LedControl {

  estadoLed1 = signal(false);
  estadoLed2 = signal(false);
  estadoLed3 = signal(false);
  estadoLed4 = signal(false);

  encenderLed1() {
    this.estadoLed1.set(true);
    fetch("http://10.156.179.50/led1/on"); // Arduino WiFi AP
  }

  apagarLed1() {
    this.estadoLed1.set(false);
    fetch("http://10.156.179.50/led1/off");
  }
  encenderLed2() {
    this.estadoLed2.set(true);
    fetch("http://10.156.179.50/led2/on"); // Arduino WiFi AP
  }

  apagarLed2() {
    this.estadoLed2.set(false);
    fetch("http://10.156.179.50/led2/off");
  }
    encenderLed3() {
    this.estadoLed3.set(true);
    fetch("http://10.156.179.50/led3/on"); // Arduino WiFi AP
  }

  apagarLed3() {
    this.estadoLed3.set(false);
    fetch("http://10.156.179.50/led3/off");
  }
    encenderLed4() {
    this.estadoLed4.set(true);
    fetch("http://10.156.179.50/led4/on"); // Arduino WiFi AP
  }

  apagarLed4() {
    this.estadoLed4.set(false);
    fetch("http://10.156.179.50/led4/off");
  }

}
