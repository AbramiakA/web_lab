import axios from 'axios';

const client = axios.create({
  baseURL: 'http://localhost:3001',
});

export const fetchGems = async (params) => {
  const response = await client.get('/gems', { params });
  return response.data;
};

export const fetchGemById = async (id) => {
  const response = await client.get(`/gems/${id}`);
  return response.data;
};