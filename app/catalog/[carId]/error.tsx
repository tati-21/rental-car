'use client';

import css from '../error.module.css';

interface CarErrorProps {
  retry: () => void;
}

const CarError = ({ retry }: CarErrorProps) => {
  return (
    <section className={css.section}>
      <h1 className={css.title}>Could not load the car</h1>
      <p className={css.text}>Something went wrong. Please try again.</p>
      <button className={css.button} type="button" onClick={retry}>
        Try again
      </button>
    </section>
  );
};

export default CarError;
