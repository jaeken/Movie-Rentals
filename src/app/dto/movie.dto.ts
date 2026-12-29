export class Movie {
    private _id: number;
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
        id: number,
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
        this._id = id;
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

    public get id(): number {
        return this._id;
    }

    public set id(value: number) {
        this._id = value;
    }

    public get title(): string {
        return this._title;
    }

    public set title(value: string) {
        this._title = value;
    }

    public get director(): string {
        return this._director;
    }

    public set director(value: string) {
        this._director = value;
    }

    public get format(): string {
        return this._format;
    }

    public set format(value: string) {
        this._format = value;
    }

    public get genre(): string {
        return this._genre;
    }

    public set genre(value: string) {
        this._genre = value;
    }

    public get releaseYear(): number {
        return this._releaseYear;
    }

    public set releaseYear(value: number) {
        this._releaseYear = value;
    }

    public get rentalPrice(): number {
        return this._rentalPrice;
    }

    public set rentalPrice(value: number) {
        this._rentalPrice = value;
    }

    public get availableUnits(): number {
        return this._availableUnits;
    }

    public set availableUnits(value: number) {
        this._availableUnits = value;
    }

    public get customerId(): string {
        return this._customerId;
    }

    public set customerId(value: string) {
        this._customerId = value;
    }

    public get customerFirstName(): string {
        return this._customerFirstName;
    }

    public set customerFirstName(value: string) {
        this._customerFirstName = value;
    }

    public get customerLastName(): string {
        return this._customerLastName;
    }

    public set customerLastName(value: string) {
        this._customerLastName = value;
    }

    public get customerContact(): string {
        return this._customerContact;
    }

    public set customerContact(value: string) {
        this._customerContact = value;
    }

    public get customerEmail(): string {
        return this._customerEmail;
    }

    public set customerEmail(value: string) {
        this._customerEmail = value;
    }
}