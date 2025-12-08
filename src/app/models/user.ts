import { Token } from "@angular/compiler";

export interface User {
    pseudo: string;
    password: string;
    token?: Token;
}
