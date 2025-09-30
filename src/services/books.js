import { httpGet /*, httpPost */ } from "./http";
import { getToken } from "./auth";


export const fetchBooks = () => httpGet("/books", getToken());

// להמשך):
// export const createBook = (book) => httpPost("/books", book, getToken());
