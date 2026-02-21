import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[ngxUnless]',
})
export class NgxUnless {
  visible = false;
  constructor(
    private template: TemplateRef<any>,
    private ViewContainer: ViewContainerRef,
  ) {}

  @Input()
  set ngxUnless(condition: boolean) {
    if (!condition && !this.visible) {
      this.ViewContainer.createEmbeddedView(this.template);
      this.visible = true;
    } else if (condition && this.visible) {
      this.ViewContainer.clear();
      this.visible = false;
    }
  }
}
