import "@/shared/styles";
import { RouterProvider, SessionBootstrap } from "./providers";

export const App = () => (
  <SessionBootstrap>
    <RouterProvider />
  </SessionBootstrap>
);
