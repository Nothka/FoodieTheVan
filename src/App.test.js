import React from 'react';
import '@testing-library/jest-dom';
import { render, screen, within, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { ORDER_URL } from './restaurant';

beforeEach(() => {
  window.scrollTo = jest.fn();
  window.history.replaceState({}, '', '/');
});

test('labels the public concept and opens home details without sample nutrition', async () => {
  const user = userEvent;
  render(<App />);
  expect(screen.getAllByText('Portfolio concept', { exact: false })[0]).toBeVisible();
  expect(screen.getByRole('link', {name: /view the current menu and order/i})).toHaveAttribute('href', ORDER_URL);
  const dish = screen.getByRole('button', { name: /signature cheeseburger/i });
  dish.focus();
  await user.keyboard('{Enter}');
  const dialog = screen.getByRole('dialog');
  expect(dialog).toHaveTextContent(/sample dish/i);
  expect(dialog).not.toHaveTextContent(/kcal:|allergies:|garlic/i);
  expect(within(dialog).getByRole('link', {name: /wolt/i})).toHaveAttribute('href', ORDER_URL);
  await user.keyboard('{Escape}');
  await waitFor(() => expect(dish).toHaveFocus());
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});

test('opening /menu directly allows filtering and inspecting the pancake', async () => {
  window.history.replaceState({}, '', '/menu');
  const user = userEvent;
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Sample menu' })).toBeVisible();
  await user.click(screen.getByRole('button', { name: /filter: all/i }));
  await user.click(screen.getByRole('button', { name: 'Pancakes' }));
  expect(screen.queryByRole('button', { name: 'Cheeseburger' })).not.toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: /nutella banana biscuit pancake/i }));
  const dialog = screen.getByRole('dialog');
  expect(dialog).not.toHaveTextContent(/allergies:|random price|cheeseburger/i);
  await user.click(within(dialog).getByRole('button', { name: 'Close' }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});

test('the contact page directs visitors to the restaurant instead of a fake form', () => {
  window.history.replaceState({}, '', '/contact');
  render(<App />);
  expect(screen.getByRole('link', {name: /find foodie the van on wolt/i})).toHaveAttribute('href', ORDER_URL);
  expect(screen.queryByRole('button', {name: /send message|subscribe/i})).not.toBeInTheDocument();
});
