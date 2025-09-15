import { ICustomer } from "./user/user.model";


export class CustomersData {
    static allCustomers: ICustomer[] = [
        {
            id: '5CehW',
            firstName: 'first1',
            lastName: 'last1',
            dateOfBirth: new Date('1994/05/05'),
            favoritesRanking: 0,
            phone: { phoneNumber: '555-765-4321', phoneType: 'mobile' },
            address: {
                streetAddress: '777 Whimsy Lane',
                city: 'Gleeberg City',
                state: 'Colohoma',
                postalCode: 'A4321',
                addressType: 'home'
            },
            email: "first1.last1@test.com",
            password: "first1.last1",
            notes:''
        },
        {
            id: 'A6rwe',
            firstName: 'first2',
            lastName: 'last2',
            dateOfBirth: new Date('1988/10/05'),
            favoritesRanking: 1,
            phone: { phoneNumber: '555-877-5678', phoneType: 'mobile' },
            address: {
                streetAddress: '543 Lullaby Lane',
                city: 'Sleepytown',
                state: 'Ulaska',
                postalCode: 'F2231',
                addressType: 'other'
            },
            email: "first2.last2@test.com",
            password: "first2.last2",
            notes:''
        },
        {
            id: '3bNGA',
            firstName: 'first3',
            lastName: 'last3',
            dateOfBirth: new Date('1986/11/08'),
            favoritesRanking: 1,
            phone: { phoneNumber: '555-123-4567', phoneType: 'mobile' },
            address: {
                streetAddress: '123 Merriment Avenue',
                city: 'Dorado City',
                state: 'Mezona',
                postalCode: 'Z2345',
                addressType: 'work'
            },
            email: "first3.last3@test.com",
            password: "first3.last3",
            notes:''
        }
    ]
}