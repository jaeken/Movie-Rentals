export class MovieAddUpdate {

    private _title: string;
    private _director: string;
    private _format: string;
    private _genre: string;
    private _releaseYear: number;
    private _rentalPrice: number;
    private _availableUnits: number;
    private _customerId: string;
    private _customerFirstName: string;
    private _customerLastName: string;
    private _customerContact: string;
    private _customerEmail: string;

    constructor(
        title: string,
        director: string,
        format: string,
        genre: string,
        releaseYear: number,
        rentalPrice: number,
        availableUnits: number,
        customerId: string,
        customerFirstName: string,
        customerLastName: string,
        customerContact: string,
        customerEmail: string
    ) {
        this._title = title;
        this._director = director;
        this._format = format;
        this._genre = genre;
        this._releaseYear = releaseYear;
        this._rentalPrice = rentalPrice;
        this._availableUnits = availableUnits;
        this._customerId = customerId;
        this._customerFirstName = customerFirstName;
        this._customerLastName = customerLastName;
        this._customerContact = customerContact;
        this._customerEmail = customerEmail;
    }

}