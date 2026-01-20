import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders navigation with Multi-Step Form title", () => {
  render(<App />);
  const titleElements = screen.getAllByText(/Multi-Step Form/i);
  expect(titleElements.length).toBeGreaterThan(0);
});

test("renders home page content", () => {
  render(<App />);
  const headingElement = screen.getByText(/Welcome to Multi-Step Form/i);
  expect(headingElement).toBeInTheDocument();
});

test("renders Start Registration button", () => {
  render(<App />);
  const buttonElement = screen.getByText(/Start Registration/i);
  expect(buttonElement).toBeInTheDocument();
});

test("renders navigation links", () => {
  render(<App />);
  const homeLink = screen.getByText(/Home/i);
  const formLink = screen.getByText(/Registration Form/i);
  expect(homeLink).toBeInTheDocument();
  expect(formLink).toBeInTheDocument();
});
