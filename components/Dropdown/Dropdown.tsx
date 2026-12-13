'use client';

import { useEffect, useId, useRef, useState } from 'react';
import clsx from 'clsx';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';
import css from './Dropdown.module.css';

interface DropdownProps {
  label: string;
  placeholder: string;
  options: string[];
  value: string;
  displayValue: string;
  onChange: (value: string) => void;
  className?: string;
}

const Dropdown = ({
  label,
  placeholder,
  options,
  value,
  displayValue,
  onChange,
  className,
}: DropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const labelId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const handleClick = (event: MouseEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (option: string) => {
    onChange(option);
    setIsOpen(false);
  };

  return (
    <div className={clsx(css.wrapper, className)} ref={wrapperRef}>
      <span className={css.label} id={labelId}>
        {label}
      </span>
      <button
        className={css.trigger}
        type="button"
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-labelledby={labelId}
        aria-describedby={`${labelId}-value`}
        onClick={() => setIsOpen(prev => !prev)}
      >
        <span id={`${labelId}-value`}>
          {value ? displayValue : placeholder}
        </span>
        {isOpen ? <FiChevronUp size={20} /> : <FiChevronDown size={20} />}
      </button>
      <ul className={clsx(css.list, isOpen && css.open)}>
        {options.map(option => (
          <li key={option}>
            <button
              className={clsx(css.option, option === value && css.selected)}
              type="button"
              onClick={() => handleSelect(option)}
            >
              {option}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dropdown;
