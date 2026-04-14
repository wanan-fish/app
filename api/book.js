import { request } from '../utils/request.js';

export function getBookList(params) {
  return request({
    url: '/api/book/list',
    method: 'GET',
    data: params
  });
}

export function getBookDetail(id) {
  return request({
    url: `/api/book/${id}`,
    method: 'GET'
  });
}
