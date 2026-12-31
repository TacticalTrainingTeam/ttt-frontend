import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { MedienComponent } from './medien.component';
import { MedienService } from '../../../core/services/medien.service';

describe('MedienComponent', () => {
    let component: MedienComponent;
    let fixture: ComponentFixture<MedienComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [MedienComponent],
            providers: [provideRouter([]), MedienService, provideHttpClient(), provideHttpClientTesting()],
        }).compileComponents();

        fixture = TestBed.createComponent(MedienComponent);
        component = fixture.componentInstance;

        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should have correct page title', () => {
        expect(component.pageTitle).toBe('Medien');
    });

    it('should have live streams as observable', () => {
        expect(component.liveStreams$).toBeDefined();
    });
});
