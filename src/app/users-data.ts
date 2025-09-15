import { IUser } from "./user/user.model";

export class UsersData {
    static allUsers: IUser[] = [
        {
            id:'12345',
            firstName: 'firstname',
            lastName: 'lastname',
            email: 'first.last@gmail.com',
            password: 'Password123'
        }
    ]
}