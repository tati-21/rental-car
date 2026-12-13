'use client';

import type { FormEvent } from 'react';
import clsx from 'clsx';
import Dropdown from '@/components/Dropdown/Dropdown';
import type { CarFilters } from '@/types/car';
import css from './Filters.module.css';

interface FiltersProps {
  filters: CarFilters;
  brands: string[];
  prices: string[];
  onChange: (filters: CarFilters) => void;
  onSearch: () => void;
  onClear: () => void;
}

const Filters = ({
  filters,
  brands,
  prices,
  onChange,
  onSearch,
  onClear,
}: FiltersProps) => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch();
  };

  const update = (field: keyof CarFilters, value: string) =>
    onChange({ ...filters, [field]: value });

  const hasFilters = Object.values(filters).some(value => value !== '');

  return (
    <form className={css.form} onSubmit={handleSubmit}>
      <Dropdown
        className={css.brand}
        label="Car brand"
        placeholder="Choose a brand"
        options={brands}
        value={filters.brand}
        displayValue={filters.brand}
        onChange={value => update('brand', value)}
      />
      <Dropdown
        className={css.price}
        label="Price/ 1 hour"
        placeholder="Choose a price"
        options={prices}
        value={filters.price}
        displayValue={`To $${filters.price}`}
        onChange={value => update('price', value)}
      />
      <fieldset className={css.mileage}>
        <legend className={css.label}>Car mileage / km</legend>
        <div className={css.inputs}>
          <input
            className={css.input}
            type="number"
            min="0"
            placeholder="From"
            aria-label="Mileage from"
            value={filters.minMileage}
            onChange={event => update('minMileage', event.target.value)}
          />
          <input
            className={css.input}
            type="number"
            min={filters.minMileage || '0'}
            placeholder="To"
            aria-label="Mileage to"
            value={filters.maxMileage}
            onChange={event => update('maxMileage', event.target.value)}
          />
        </div>
      </fieldset>
      <div className={css.actions}>
        <button className={css.search} type="submit">
          Search
        </button>
        <button
          className={clsx(css.clear, !hasFilters && css.hidden)}
          type="button"
          onClick={onClear}
        >
          Clear filters
        </button>
      </div>
    </form>
  );
};

export default Filters;
