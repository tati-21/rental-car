import css from './Loader.module.css';

interface LoaderProps {
  title?: string;
  text?: string;
}

const Loader = ({
  title = 'Loading cars...',
  text = 'Please wait while we fetch the best cars for you',
}: LoaderProps) => {
  return (
    <div className={css.backdrop}>
      <div className={css.modal} role="status" aria-live="polite">
        <span className={css.spinner} aria-hidden="true" />
        <p className={css.title}>{title}</p>
        <p className={css.text}>{text}</p>
      </div>
    </div>
  );
};

export default Loader;
