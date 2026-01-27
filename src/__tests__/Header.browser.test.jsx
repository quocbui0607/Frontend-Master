import { expect, test } from "vitest";
import Header from "../Header";
import {
  RouterProvider,
  createRouter,
  createRootRoute,
} from "@tanstack/react-router";
import { CartContext } from "../context";
import { render } from "vitest-browser-react";

test("correctly renders a header with a zero cart count", async () => {
  const rootRoute = createRootRoute({
    component: () => (
      <CartContext.Provider value={[[]]}>
        <Header />
      </CartContext.Provider>
    ),
  });

  const router = createRouter({ routeTree: rootRoute });
  const { container } = await render(
    <RouterProvider router={router}></RouterProvider>,
  );

  const itemsInCart = container.getElementsByClassName("nav-cart-number")[0];

  expect(itemsInCart).toBeInTheDocument();
  expect(itemsInCart).toHaveTextContent("0");
});

test("correctly renders a header with a three cart count", async () => {
  const rootRoute = createRootRoute({
    component: () => (
      <CartContext.Provider
        value={[[{ pizza: 1 }, { pizza: 2 }, { pizza: 3 }]]}
      >
        <Header />
      </CartContext.Provider>
    ),
  });

  const router = createRouter({ routeTree: rootRoute });
  const { container } = await render(
    <RouterProvider router={router}></RouterProvider>,
  );

  const itemsInCart = container.getElementsByClassName("nav-cart-number")[0];

  expect(itemsInCart).toBeInTheDocument();
  expect(itemsInCart).toHaveTextContent("3");
});
