import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function customerIdValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
        const value: string = control.value;

        if (!value) {
            return null;
        }

        const regex = /^[0-9]+[A-Za-z]$/;

        if (!regex.test(value)) {
            return { invalidCustomerId: true };
        }

        return null;
    };
}
