'use client';

import { useMutation } from '@tanstack/react-query';
import clsx from 'clsx';
import { ErrorMessage, Field, Form, Formik, type FormikHelpers } from 'formik';
import toast from 'react-hot-toast';
import { BsExclamationCircle } from 'react-icons/bs';
import * as Yup from 'yup';
import Loader from '@/components/Loader/Loader';
import { createBooking } from '@/lib/api';
import type { BookingRequest } from '@/types/car';
import css from './BookingForm.module.css';

interface BookingFormProps {
  carId: string;
}

const initialValues: BookingRequest = {
  name: '',
  email: '',
  comment: '',
};

const bookingSchema = Yup.object().shape({
  name: Yup.string().trim().required('Please enter your name.'),
  email: Yup.string()
    .trim()
    .email('Please enter your email.')
    .required('Please enter your email.'),
  comment: Yup.string().trim().required('Comment is required'),
});

const BookingForm = ({ carId }: BookingFormProps) => {
  const { mutate, isPending } = useMutation({
    mutationFn: (booking: BookingRequest) => createBooking(carId, booking),
  });

  const handleSubmit = (
    values: BookingRequest,
    actions: FormikHelpers<BookingRequest>
  ) => {
    mutate(bookingSchema.cast(values), {
      onSuccess: ({ message }) => {
        toast.success(message);
        actions.resetForm();
      },
      onError: () => {
        toast.error('Could not send your request. Please try again.');
      },
    });
  };

  return (
    <div className={css.wrapper}>
      <h2 className={css.title}>Book your car now</h2>
      <p className={css.text}>
        Stay connected! We are always ready to help you.
      </p>

      <Formik
        initialValues={initialValues}
        validationSchema={bookingSchema}
        onSubmit={handleSubmit}
      >
        {({ errors, touched }) => {
          const isNameInvalid = Boolean(errors.name && touched.name);
          const isEmailInvalid = Boolean(errors.email && touched.email);
          const isCommentInvalid = Boolean(errors.comment && touched.comment);

          return (
            <Form className={css.form} noValidate>
              <div className={css.field}>
                <label
                  className={isNameInvalid ? css.label : 'visually-hidden'}
                  htmlFor="name"
                >
                  Name*
                </label>
                <Field
                  className={clsx(css.input, isNameInvalid && css.invalid)}
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Name*"
                  autoComplete="name"
                  aria-invalid={isNameInvalid}
                  aria-describedby="name-error"
                />
                {isNameInvalid && (
                  <BsExclamationCircle
                    className={css.errorIcon}
                    aria-hidden="true"
                  />
                )}
                <ErrorMessage
                  className={css.error}
                  id="name-error"
                  name="name"
                  component="p"
                />
              </div>

              <div className={css.field}>
                <label
                  className={isEmailInvalid ? css.label : 'visually-hidden'}
                  htmlFor="email"
                >
                  Email*
                </label>
                <Field
                  className={clsx(css.input, isEmailInvalid && css.invalid)}
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Email*"
                  autoComplete="email"
                  aria-invalid={isEmailInvalid}
                  aria-describedby="email-error"
                />
                {isEmailInvalid && (
                  <BsExclamationCircle
                    className={css.errorIcon}
                    aria-hidden="true"
                  />
                )}
                <ErrorMessage
                  className={css.error}
                  id="email-error"
                  name="email"
                  component="p"
                />
              </div>

              <div className={css.field}>
                <label className="visually-hidden" htmlFor="comment">
                  Comment
                </label>
                <Field
                  className={clsx(
                    css.input,
                    css.textarea,
                    isCommentInvalid && css.invalid
                  )}
                  as="textarea"
                  id="comment"
                  name="comment"
                  placeholder="Comment"
                  aria-invalid={isCommentInvalid}
                  aria-describedby="comment-error"
                />
                {isCommentInvalid && (
                  <BsExclamationCircle
                    className={clsx(css.errorIcon, css.textareaIcon)}
                    aria-hidden="true"
                  />
                )}
                <ErrorMessage
                  className={css.error}
                  id="comment-error"
                  name="comment"
                  component="p"
                />
              </div>

              <button className={css.button} type="submit" disabled={isPending}>
                Send
              </button>
            </Form>
          );
        }}
      </Formik>

      {isPending && (
        <Loader
          title="Sending your request..."
          text="Please wait while we process your booking"
        />
      )}
    </div>
  );
};

export default BookingForm;
