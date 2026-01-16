import Forgetpassword from "./component/Forgetpassword";
import Login from "./component/Login";
import Auth from "./pages/Auth";

const authroute = [
  { path: "/login", element: <Auth /> },
  { path: "forgot-passowrd", element: <Forgetpassword /> },
];

export default authroute;
