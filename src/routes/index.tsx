import { createBrowserRouter } from "react-router-dom";
import UsernamePage from "../pages/UsernamePage";
import PasswordPage from "../pages/PasswordPage";

export const router = createBrowserRouter([
  {
    children: [
      { path: "/", element: <UsernamePage /> },
      { path: "/password", element: <PasswordPage /> },
    ],
  },
]);
