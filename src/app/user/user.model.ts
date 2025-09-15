export interface IUserCredentials {
    email: string;
    password: string;
}
export interface IUser extends IUserCredentials {
    id: string;
    firstName: string;
    lastName: string;
}
export interface ICustomer extends IUser {
  dateOfBirth: Date | null,
  favoritesRanking: number | null,
  phone: IPhone,
  address: IAddress,
  notes?: string,
}

export interface IPhone {
  phoneNumber: string,
  phoneType: string,
}

export interface IAddress {
  streetAddress: string,
  city: string,
  state: string,
  postalCode: string,
  addressType: string,
}

export const phoneTypeValues = [
  { value: 'Mobile', title: 'Mobile' }, 
  { value: 'Work', title: 'Work' }, 
  { value: 'other', title: 'Home' }
]

export const addressTypeValues = [
  { value: 'Home', title: 'Home' }, 
  { value: 'Work', title: 'Work' }, 
  { value: 'other', title: 'Home' }
]