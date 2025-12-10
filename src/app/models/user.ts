import { Token } from "@angular/compiler";

export interface User {
    id?: number;
    pseudo: string;
    password: string;
    lastName?: string;
    firstName?: string;
    email?: string;
    adressDetails?: string;
    city?: string;
    postalCode?: string;
}
