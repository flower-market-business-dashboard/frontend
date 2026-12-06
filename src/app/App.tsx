import { RouterProvider, SessionBootstrap } from "./providers";
import "./styles/global.css";

export const App = () => (
  <SessionBootstrap>
    <RouterProvider />
  </SessionBootstrap>
);
