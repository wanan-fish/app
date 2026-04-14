import { request } from '../utils/request.js';

export function borrowBook(bookId) {
  return request({
    url: `/api/borrow`,
    method: 'POST',
    data: { bookId }
  });
}

export function returnBook(borrowId) {
  return request({
    url: `/api/borrow/${borrowId}/return`,
    method: 'POST'
  });
}

export function getBorrowList(params) {
  return request({
    url: `/api/borrow/list`,
    method: 'GET',
    data: params
  });
}
