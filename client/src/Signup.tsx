import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { signupSchema, type SignupFormValues } from "./schemas/auth.schema";
import { clearAuthError, signupUser } from "./store/authSlice";
import { useAppDispatch, useAppSelector } from "./store/hooks";
import { getDashboardPath } from "./utils/roleRedirect";

export default function Signup() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user, status, error } = useAppSelector((state) => state.auth);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const isSubmitting = status === "loading";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
  });

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  useEffect(() => {
    if (status === "authenticated" && user) {
      navigate(getDashboardPath(user.role), { replace: true });
    }
  }, [status, user, navigate]);

  const onSubmit = async (data: SignupFormValues) => {
    setSuccessMessage(null);
    const result = await dispatch(
      signupUser({
        name: data.username,
        email: data.email,
        password: data.password,
      })
    );

    if (signupUser.fulfilled.match(result)) {
      setSuccessMessage("Account created successfully. Redirecting...");
      navigate(getDashboardPath(result.payload.role), { replace: true });
    }
  };

  const inputClass =
    "w-full rounded-lg border border-[#D9D4CB] bg-white px-4 py-2.5 text-sm text-[#1C1B19] placeholder:text-[#9A948A] outline-none transition focus:border-[#1C1B19] focus:ring-2 focus:ring-[#1C1B19]/10";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F5F0] px-6 py-12">
      <div className="w-full max-w-md rounded-2xl border border-[#E6E1D8] bg-white p-8 shadow-sm sm:p-10">
        <Link
          to="/"
          className="text-sm font-semibold uppercase tracking-widest text-[#1C1B19]"
        >
          Shramii
        </Link>
        <h1 className="mt-6 text-2xl font-semibold text-[#1C1B19]">
          Create your account
        </h1>
        <p className="mt-1 text-sm text-[#4A4640]">
          Sign up to get started.
        </p>

        {error && (
          <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
            {error}
          </p>
        )}
        {successMessage && (
          <p className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-700">
            {successMessage}
          </p>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5" noValidate>
          <div>
            <label htmlFor="username" className="mb-1.5 block text-sm font-medium text-[#1C1B19]">
              Username
            </label>
            <input
              id="username"
              type="text"
              placeholder="yourname"
              autoComplete="username"
              className={inputClass}
              {...register("username")}
            />
            {errors.username && (
              <p className="mt-1 text-xs text-red-600">{errors.username.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-[#1C1B19]">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              className={inputClass}
              {...register("email")}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-[#1C1B19]">
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder=""
              autoComplete="new-password"
              className={inputClass}
              {...register("password")}
            />
            {errors.password && (
              <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-[#1C1B19] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#33312D] focus:outline-none focus:ring-2 focus:ring-[#1C1B19]/30 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Creating account..." : "Signup"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#4A4640]">
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-[#1C1B19] underline underline-offset-4">
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}
