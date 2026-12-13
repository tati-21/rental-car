'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import CarCard from '@/components/CarCard/CarCard';
import Filters from '@/components/Filters/Filters';
import Loader from '@/components/Loader/Loader';
import { fetchCars, fetchFilters, getNextCarsPage } from '@/lib/api';
import { EMPTY_FILTERS, PER_PAGE, PRICE_STEP } from '@/lib/constants';
import type { CarFilters } from '@/types/car';
import css from './CarsCatalog.module.css';

const CarsCatalog = () => {
  const [draftFilters, setDraftFilters] = useState<CarFilters>(EMPTY_FILTERS);
  const [appliedFilters, setAppliedFilters] =
    useState<CarFilters>(EMPTY_FILTERS);

  const { data: filtersData } = useQuery({
    queryKey: ['filters'],
    queryFn: fetchFilters,
  });

  const {
    data,
    isPending,
    isError,
    error,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useInfiniteQuery({
    queryKey: ['cars', appliedFilters],
    queryFn: ({ pageParam }) => fetchCars(appliedFilters, pageParam),
    initialPageParam: 1,
    getNextPageParam: getNextCarsPage,
  });

  const cars = data?.pages.flatMap(page => page.cars) ?? [];
  const brands = filtersData?.brands ?? [];
  const prices: string[] = [];
  if (filtersData) {
    const { min, max } = filtersData.price;
    for (let price = min; price <= max; price += PRICE_STEP) {
      prices.push(String(price));
    }
  }

  const handleClear = () => {
    setDraftFilters(EMPTY_FILTERS);
    setAppliedFilters(EMPTY_FILTERS);
  };

  return (
    <section className={css.section}>
      <div className={css.container}>
        <h1 className="visually-hidden">Car catalog</h1>
        <Filters
          filters={draftFilters}
          brands={brands}
          prices={prices}
          onChange={setDraftFilters}
          onSearch={() => setAppliedFilters(draftFilters)}
          onClear={handleClear}
        />

        {isError && <p className={css.error}>{error.message}</p>}

        {!isPending && !isError && cars.length === 0 && (
          <div className={css.empty}>
            <Image
              src="/images/no-cars@2x.png"
              alt="Magnifying glass over a car outline"
              width={414}
              height={388}
            />
            <h2 className={css.emptyTitle}>No cars found</h2>
            <p className={css.emptyText}>
              We couldn&apos;t find any cars that match your current filters.
              Try changing your search criteria or reset the filters.
            </p>
            <button
              className={css.outlineButton}
              type="button"
              onClick={handleClear}
            >
              Reset filters
            </button>
          </div>
        )}

        {cars.length > 0 && (
          <ul className={css.grid}>
            {cars.map((car, index) => (
              <CarCard
                key={car.id}
                car={car}
                isAboveFold={index < 4}
                isLoadedMore={index >= PER_PAGE}
              />
            ))}
          </ul>
        )}

        {hasNextPage && (
          <button
            className={css.outlineButton}
            type="button"
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
          >
            Load more
          </button>
        )}
      </div>
      {(isPending || isFetchingNextPage) && <Loader />}
    </section>
  );
};

export default CarsCatalog;
