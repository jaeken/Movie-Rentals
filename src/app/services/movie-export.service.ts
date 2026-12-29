import { Injectable } from '@angular/core';
import { Movie } from '../dto/movie.dto';

@Injectable({
    providedIn: 'root'
})
export class MovieExportService {

    private headings: string[] = [
        'ID', 'Title', 'Director', 'Format', 'Genre', 'Year',
        'Price (EUR)', 'Units', 'Customer ID', 'First name',
        'Last name', 'Contact', 'Email'
    ];

    private getRow(movie: Movie): (string | number)[] {
        return [
            movie.id,
            movie.title,
            movie.director,
            movie.format,
            movie.genre,
            movie.releaseYear,
            movie.rentalPrice,
            movie.availableUnits,
            movie.customerId || '',
            movie.customerFirstName || '',
            movie.customerLastName || '',
            movie.customerContact || '',
            movie.customerEmail || ''
        ];
    }

    private getGenreColour(genre: string): string {
        switch (genre) {
            case 'Action':          return 'FADBD8';
            case 'Animation':       return 'E8DAEF';
            case 'Comedy':          return 'FCF3CF';
            case 'Documentary':     return 'D6EAF8';
            case 'Drama':           return 'D5F5E3';
            case 'Family':          return 'FDEBD0';
            case 'Science Fiction': return 'D6DBF5';
            default:                return 'EEEEEE';
        }
    }

    async exportExcel(movies: Movie[]): Promise<void> {
        const ExcelJS = (await import('exceljs')).default;
        const workbook = new ExcelJS.Workbook();
        const sheet = workbook.addWorksheet('Rentals');

        const widths = [8, 34, 24, 16, 20, 10, 15, 10, 18, 18, 18, 18, 36];

        widths.forEach((width, index) => {
            sheet.getColumn(index + 1).width = width;
        });

        const header = sheet.addRow(this.headings);
        header.height = 22;
        header.font = { bold: true, color: { argb: 'FFFFFFFF' } };
        header.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FF21364B' }
        };

        sheet.views = [{ state: 'frozen', ySplit: 1 }];
        sheet.autoFilter = 'A1:M1';
        sheet.getColumn(7).numFmt = '0.00';

        for (const movie of movies) {
            const row = sheet.addRow(this.getRow(movie));
            const colour = this.getGenreColour(movie.genre);

            row.eachCell({ includeEmpty: true }, cell => {
                cell.fill = {
                    type: 'pattern',
                    pattern: 'solid',
                    fgColor: { argb: 'FF' + colour }
                };
                cell.alignment = { vertical: 'middle', wrapText: true };
            });
        }

        const buffer = await workbook.xlsx.writeBuffer();
        const blob = new Blob([new Uint8Array(buffer)], {
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'Movie-Rentals.xlsx';
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    async exportPdf(movies: Movie[]): Promise<void> {
        const { jsPDF } = await import('jspdf');
        const { autoTable } = await import('jspdf-autotable');

        const pdf = new jsPDF({ orientation: 'landscape', format: 'a3' });
        pdf.setFontSize(16);
        pdf.text('Movie Rentals', 12, 15);

        const rows = movies.map(movie => {
            const row = this.getRow(movie);
            row[6] = movie.rentalPrice.toFixed(2);
            return row;
        });

        autoTable(pdf, {
            startY: 21,
            margin: 12,
            head: [this.headings],
            body: rows,
            theme: 'grid',
            styles: {
                fontSize: 9,
                cellPadding: 2,
                overflow: 'linebreak',
                textColor: [30, 40, 50]
            },
            headStyles: {
                fillColor: [33, 54, 75],
                textColor: [255, 255, 255]
            },
            didParseCell: data => {
                if (data.section === 'body') {
                    const movie = movies[data.row.index];
                    data.cell.styles.fillColor = '#' + this.getGenreColour(movie.genre);
                }
            }
        });

        pdf.save('Movie-Rentals.pdf');
    }
}
