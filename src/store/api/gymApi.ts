import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Configure your Laravel backend URL here
const BACKEND_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface Membership {
  id: number;
  name: string;
  price: number;
  duration: string;
}

export const gymApi = createApi({
  reducerPath: 'gymApi',
  baseQuery: fetchBaseQuery({
    baseUrl: BACKEND_URL,
    // Add auth token if needed
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('authToken');
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Products', 'Users', 'Memberships'],
  endpoints: (builder) => ({
    // Products endpoints
    getProducts: builder.query<Product[], void>({
      query: () => '/products',
      providesTags: ['Products'],
    }),
    getProductById: builder.query<Product, number>({
      query: (id) => `/products/${id}`,
      providesTags: ['Products'],
    }),
    createProduct: builder.mutation<Product, Partial<Product>>({
      query: (body) => ({
        url: '/products',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Products'],
    }),
    updateProduct: builder.mutation<Product, { id: number; data: Partial<Product> }>({
      query: ({ id, data }) => ({
        url: `/products/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Products'],
    }),
    deleteProduct: builder.mutation<void, number>({
      query: (id) => ({
        url: `/products/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Products'],
    }),

    // Users endpoints
    getUsers: builder.query<User[], void>({
      query: () => '/users',
      providesTags: ['Users'],
    }),
    getUserById: builder.query<User, number>({
      query: (id) => `/users/${id}`,
      providesTags: ['Users'],
    }),

    // Memberships endpoints
    getMemberships: builder.query<Membership[], void>({
      query: () => '/memberships',
      providesTags: ['Memberships'],
    }),
    createMembership: builder.mutation<Membership, Partial<Membership>>({
      query: (body) => ({
        url: '/memberships',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Memberships'],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useGetUsersQuery,
  useGetUserByIdQuery,
  useGetMembershipsQuery,
  useCreateMembershipMutation,
} = gymApi;
