import { InMemoryDbService } from 'angular-in-memory-web-api';
import  allBooks from './books.json';
import { IBook } from './models/book.model';
import  {UsersData} from './users-data';
import { ICustomer, IUser } from './user/user.model';
import { CustomersData } from './customers-data';

//import { ReviewData } from './reviews/review-data';
//import { Review } from './reviews/review';

// Required class for the In Memory Web API
export class AppData implements InMemoryDbService {

  // Creates the 'in memory' database
  // Can then issue http requests to retrieve this data,
  // just as if the data were located on a backend server
  createDb(): { books: IBook[], users: IUser[], customers:ICustomer[]} {
    const books = allBooks;
    const users = UsersData.allUsers;
    const customers = CustomersData.allCustomers;
    return { books, users, customers };
  }
  /*
    createDb(): { books: IBook[]} {
    const books = allBooks
    return { books };
  }*/
}
