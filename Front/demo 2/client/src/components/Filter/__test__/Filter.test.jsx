import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import Filter from "../Filter";

test('should update filter when "favoured" option is selected', async () => {
  const setFilters = vi.fn();
  const filters = { favoured: "any", gender: "any" };
  render(<Filter filters={filters} setFilters={setFilters} />);

  const favouriteSelect = screen.getByLabelText(/favourite/i);
  await userEvent.selectOptions(favouriteSelect, "favoured");

  expect(setFilters).toHaveBeenCalledWith({
    ...filters,
    favoured: "favoured",
  });
});

test('should update filter when "not favoured" option is selected', async () => {
  const setFilters = vi.fn();
  const filters = { favoured: "any", gender: "any" };
  render(<Filter filters={filters} setFilters={setFilters} />);

  const favouriteSelect = screen.getByLabelText(/favourite/i);
  await userEvent.selectOptions(favouriteSelect, "not favoured");

  expect(setFilters).toHaveBeenCalledWith({
    ...filters,
    favoured: "not favoured",
  });
});
