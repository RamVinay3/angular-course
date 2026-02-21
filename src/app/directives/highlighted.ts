import { Directive, HostBinding, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[highlighted]',
  exportAs:'hl'
})
export class Highlighted {

  constructor() { 

    console.log("highlighted is called.");
  }

  @Input('highlight') highlighted: boolean | undefined;
  @Input('disabled') disabled: boolean | undefined;

  //setting dom property of dom element using host binding
  @HostBinding("class.highlighted")
  get applyHighlight(){
    return this.highlighted;
  }

  //setting attribute of dom element using host binding.
  @HostBinding("attr.disabled")
  get applyDisable(){
    return this.disabled;
  }

  //listens to a event and update the elements.
  @HostListener('mouseover',['$event'])
  mouseOver(event:MouseEvent){
    console.log(event);
    this.highlighted=true;
  }

  @HostListener('mouseleave')
  mouseLeave(){
    this.highlighted=false;
  }

  toggle(){
    this.highlighted=!this.highlighted;
  }

}
 