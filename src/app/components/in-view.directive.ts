import { Directive, ElementRef, EventEmitter, OnDestroy, OnInit, Output } from '@angular/core';

@Directive({
  selector: '[inView]',
  standalone: true
})
export class InViewDirective implements OnInit, OnDestroy {
  @Output() inViewChange = new EventEmitter<boolean>();
  private observer?: IntersectionObserver;

  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    this.observer = new IntersectionObserver(
      entries => entries.forEach(e => this.inViewChange.emit(e.isIntersecting)),
      { root: null, threshold: 0.2 }
    );
    this.observer.observe(this.el.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
