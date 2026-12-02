import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { clearAuth, fetchCurrentUser } from "./store/authSlice";
import { useAppDispatch } from "./store/hooks";
import { setUnauthorizedHandler } from "./utils/api";

export default function Layout() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    setUnauthorizedHandler(() => {
      dispatch(clearAuth());
      navigate("/login", { replace: true });
    });
  }, [dispatch, navigate]);

  useEffect(() => {
    void dispatch(fetchCurrentUser());
  }, [dispatch]);

  return <Outlet />;
}
