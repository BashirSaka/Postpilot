import { useLocation } from "react-router-dom";
import { Login } from "../Components";

export default function LoginPage() {
  const { pathname } = useLocation();

  const isSignUp = pathname === "/signup";

  return <Login key={pathname} initialIsSignUp={isSignUp} />;
}
