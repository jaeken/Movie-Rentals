import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'stockStatus',
    standalone: true
})
export class StockStatusPipe implements PipeTransform {

    transform(availableUnits: number): string {

        if (availableUnits > 3) {

            return 'In Stock';

        }

        if (availableUnits >= 1) {

            return 'Low Stock';

        }

        return 'Out of Stock';

    }

}