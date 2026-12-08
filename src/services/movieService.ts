import axios, { type AxiosResponse } from 'axios'
import type { Movie } from '../types/movie'

interface TMDBSearchResponse {
  page: number
  results: Movie[]
  total_pages: number
  total_results: number
}

export async function fetchMovies(query: string): Promise<Movie[]> {
  const token = import.meta.env.VITE_TMDB_TOKEN

  const response: AxiosResponse<TMDBSearchResponse> = await axios.get(
    'https://api.themoviedb.org/3/search/movie',
    {
      params: {
        query,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  )

  return response.data.results
}