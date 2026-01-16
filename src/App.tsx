import { useEffect } from "react";
import { useAppDispatch } from "./app/hook";
import Approuter from "./router/Approuter";
import { loginSuccess } from "./modules/auth/authslice";

export default function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");
    if (token && user) {
      dispatch(loginSuccess({ token, user: JSON.parse(user) }));
    }
  }, [dispatch]);

  return <Approuter />;
}
