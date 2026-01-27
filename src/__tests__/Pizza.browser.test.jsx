import { expect, test } from "vitest";

import Pizza from "../Pizza";
import { render } from "vitest-browser-react";

test("alt text renders on image", async () => {
  const name = "My Favorite Pizza";
  const src = "https://picsum.photos/200";
  const { getByRole } = await render(
    <Pizza name={name} description="super cool pizza" image={src} />,
  );

  const img = getByRole("img");

  await expect.element(img).toBeInTheDocument();
  await expect.element(img).toHaveAttribute("src", src);
  await expect.element(img).toHaveAttribute("alt", name);
});
