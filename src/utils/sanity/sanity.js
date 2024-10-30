import { createClient } from 'next-sanity'

export const client = createClient({
  projectId: 'i4r4303t',
  dataset: 'production', // or your dataset name
  apiVersion: '2024-03-19', // use current date
  useCdn: true
})