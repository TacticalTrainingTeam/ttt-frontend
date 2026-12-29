import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AufstellungLoadingStateComponent } from './aufstellung-loading-state.component';

describe('AufstellungLoadingStateComponent', () => {
    let component: AufstellungLoadingStateComponent;
    let fixture: ComponentFixture<AufstellungLoadingStateComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [AufstellungLoadingStateComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(AufstellungLoadingStateComponent);
        component = fixture.componentInstance;
        fixture.componentRef.setInput('isLoading', false);
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should emit retry when the button of the error state is clicked', () => {
        const retried = vi.fn();
        component.retry.subscribe(retried);
        fixture.componentRef.setInput('loadingError', 'Fehler beim Laden');
        fixture.detectChanges();

        fixture.nativeElement.querySelector('button').click();

        expect(retried).toHaveBeenCalledTimes(1);
    });
});
