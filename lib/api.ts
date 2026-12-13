import axios from 'axios';
import { BASE_URL, PER_PAGE } from './constants';
import type {
  BookingRequest,
  BookingResponse,
  Car,
  CarFilters,
  CarsResponse,
  FiltersResponse,
} from '@/types/car';

const api = axios.create({
  baseURL: BASE_URL,
});

export const fetchCars = async (
  filters: CarFilters,
  page: number
): Promise<CarsResponse> => {
  const { data } = await api.get<CarsResponse>('/cars', {
    params: {
      brand: filters.brand || undefined,
      price: filters.price || undefined,
      minMileage: filters.minMileage || undefined,
      maxMileage: filters.maxMileage || undefined,
      perPage: PER_PAGE,
      page,
    },
  });
  return data;
};

export const getNextCarsPage = (lastPage: CarsResponse) =>
  lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined;

export const fetchFilters = async (): Promise<FiltersResponse> => {
  const { data } = await api.get<FiltersResponse>('/cars/filters');
  return data;
};

export const fetchCarById = async (id: string): Promise<Car> => {
  const { data } = await api.get<Car>(`/cars/${id}`);
  return data;
};

export const createBooking = async (
  carId: string,
  booking: BookingRequest
): Promise<BookingResponse> => {
  const { data } = await api.post<BookingResponse>(
    `/cars/${carId}/booking-requests`,
    booking
  );
  return data;
};
