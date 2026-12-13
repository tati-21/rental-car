'use client';

import css from './error.module.css';

interface ErrorProps {
  error: Error;
  retry: () => void;
}

const CatalogError = ({ error, retry }: ErrorProps) => {
  return (
    <section className={css.section}>
      <h1 className={css.title}>Could not load cars</h1>
      <p className={css.text}>{error.message}</p>
      <button className={css.button} type="button" onClick={retry}>
        Try again
      </button>
    </section>
  );
};

export default CatalogError;
