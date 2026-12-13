import type { Metadata } from 'next';
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import CarsCatalog from '@/components/CarsCatalog/CarsCatalog';
import { fetchCars, fetchFilters, getNextCarsPage } from '@/lib/api';
import { EMPTY_FILTERS } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Catalog',
  description: 'Choose a car to rent: filter by brand, price and mileage',
  openGraph: {
    title: 'Catalog | RentalCar',
    description: 'Choose a car to rent: filter by brand, price and mileage',
    url: '/catalog',
    siteName: 'RentalCar',
    images: [
      {
        url: '/images/open-graph.jpg',
        width: 1200,
        height: 630,
        alt: 'RentalCar',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Catalog | RentalCar',
    description: 'Choose a car to rent: filter by brand, price and mileage',
    images: ['/images/open-graph.jpg'],
  },
};

const CatalogPage = async () => {
  const queryClient = new QueryClient();

  await Promise.all([
    queryClient.prefetchInfiniteQuery({
      queryKey: ['cars', EMPTY_FILTERS],
      queryFn: ({ pageParam }) => fetchCars(EMPTY_FILTERS, pageParam),
      initialPageParam: 1,
      getNextPageParam: getNextCarsPage,
    }),
    queryClient.prefetchQuery({
      queryKey: ['filters'],
      queryFn: fetchFilters,
    }),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <CarsCatalog />
    </HydrationBoundary>
  );
};

export default CatalogPage;
