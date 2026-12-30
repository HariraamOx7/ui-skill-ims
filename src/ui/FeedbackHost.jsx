import React from 'react';
import { Toaster } from 'react-hot-toast';
import DatePickerHost from './DatePickerHost';

export const hotToastOptions = {
  duration: 4000,
  className: 'ui-hot-toast',
  style: {
    background: '#ffffff', color: '#171717', border: '1px solid #ededed',
    borderRadius: '8px', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    padding: '16px', fontSize: '13px', fontWeight: 500, lineHeight: 1.5,
    width: '356px', maxWidth: 'calc(100vw - 32px)',
  },
  success: { iconTheme: { primary: '#16a34a', secondary: '#ffffff' } },
  error: { iconTheme: { primary: '#b3261e', secondary: '#ffffff' } },
};

// Mount once in the host. Disable the date host if the app already has one.
export function FeedbackHost({ datePicker = true }) {
  return <><Toaster position="top-right" gutter={8} toastOptions={hotToastOptions} containerStyle={{ zIndex: 100000 }} />{datePicker && <DatePickerHost />}</>;
}
