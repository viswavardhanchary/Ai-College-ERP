import axios from 'axios';

export const api_cms = axios.create({ // normal logic
  baseURL: 'http://localhost:3000'
});