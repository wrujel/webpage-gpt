import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router";

/** Renders `ui` inside a router whose current address is `path`. */
export const renderAt = (ui, path = "/") =>
  render(<MemoryRouter initialEntries={[path].flat()}>{ui}</MemoryRouter>);
