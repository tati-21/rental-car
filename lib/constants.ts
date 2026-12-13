import type { CarFilters } from '@/types/car';

export const BASE_URL = 'https://car-rental-api.goit.study';

export const PER_PAGE = 12;

export const PRICE_STEP = 10;

export const EMPTY_FILTERS: CarFilters = {
  brand: '',
  price: '',
  minMileage: '',
  maxMileage: '',
};
