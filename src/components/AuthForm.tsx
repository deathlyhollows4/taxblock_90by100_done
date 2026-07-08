"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import Link from "next/link";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const isLogin = mode === "login";
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedReturnUrl = searchParams.get("returnUrl") || "/dashboard";
  const returnUrl = requestedReturnUrl.startsWith("/") && !requestedReturnUrl.startsWith("//") ? requestedReturnUrl : "/dashboard";
  const alternateHref = `${isLogin ? "/register" : "/login"}?returnUrl=${encodeURIComponent(returnUrl)}`;
  const [error, setError] = useState("");

  function validateAndContinue(form: HTMLFormElement) {
    const formData = new FormData(form);
    const firstName = String(formData.get("firstName") ?? "").trim();
    const lastName = String(formData.get("lastName") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const mobile = String(formData.get("mobile") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    if (!form.checkValidity()) {
      setError("Please complete all required fields with valid details.");
      form.reportValidity();
      return;
    }

    if (!isLogin && (!firstName || !lastName)) {
      setError("Please enter your first and last name.");
      return;
    }

    if (isLogin && (!email || password.length < 6)) {
      setError("Please enter a valid email and a password with at least 6 characters.");
      return;
    }

    if (!isLogin && (!email || !mobile)) {
      setError("Please enter your email address and mobile number.");
      return;
    }

    setError("");
    router.push(returnUrl);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    validateAndContinue(event.currentTarget);
  }

  return (
    <form
      className="surface-card-strong reveal reveal-pop mx-auto w-full max-w-md rounded-3xl p-6 shadow-card backdrop-blur-xl"
      method="post"
      noValidate={false}
      onSubmit={handleSubmit}
    >
      <div className="mb-6 flex justify-end text-sm text-muted">
        {isLogin ? "New to Taxblock?" : "Already have an account?"}{" "}
        <Link className="ml-2 font-semibold text-cyan" href={alternateHref}>
          {isLogin ? "Sign Up" : "Sign In"}
        </Link>
      </div>
      <h2 className="text-2xl font-semibold text-primary">{isLogin ? "Welcome back" : "Create your account"}</h2>
      <p className="helper-copy mt-2 text-sm leading-6">Manage your taxes with ease</p>
      {isLogin ? (
        <div className="mt-6 grid grid-cols-2 rounded-full border border-line bg-ink p-1 text-center text-sm">
          <span className="rounded-full bg-brand px-3 py-2 font-semibold text-white">Password</span>
          <span className="px-3 py-2 text-muted">OTP</span>
        </div>
      ) : null}
      {!isLogin ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="block text-sm text-secondary">
            First Name
            <input
              autoComplete="given-name"
              className="field-control mt-2 px-4 py-2.5"
              name="firstName"
              placeholder="John"
              required
            />
          </label>
          <label className="block text-sm text-secondary">
            Last Name
            <input
              autoComplete="family-name"
              className="field-control mt-2 px-4 py-2.5"
              name="lastName"
              placeholder="Doe"
              required
            />
          </label>
        </div>
      ) : null}
      <label className="mt-5 block text-sm text-secondary">
        {isLogin ? "Email or Mobile Number" : "Email Address"}
        <input
          autoComplete="email"
          className="field-control mt-2 px-4 py-2.5"
          name="email"
          placeholder={isLogin ? "Enter your email or mobile" : "john@example.com"}
          required
          type={isLogin ? "text" : "email"}
        />
      </label>
      {isLogin ? (
        <label className="mt-4 block text-sm text-secondary">
          Password
          <input
            autoComplete="current-password"
            className="field-control mt-2 px-4 py-2.5"
            minLength={6}
            name="password"
            placeholder="Enter your password"
            required
            type="password"
          />
        </label>
      ) : (
        <>
          <label className="mt-4 block text-sm text-secondary">
            Mobile Number
            <div className="phone-field-row mt-2">
              <select
                aria-label="Country code"
                className="field-control px-3 py-2.5"
                defaultValue="+91"
                name="countryCode"
              >
                <option value="+91">IN +91</option>
                <option value="+1">US +1</option>
                <option value="+44">GB +44</option>
                <option value="+971">AE +971</option>
              </select>
              <input
                autoComplete="tel"
                className="field-control px-4 py-2.5"
                name="mobile"
                placeholder="9812345678"
                required
                type="tel"
              />
            </div>
          </label>
          <label className="checkbox-row mt-5 text-xs leading-5">
            <input
              className="mt-1 h-4 w-4 shrink-0 rounded border-line bg-ink accent-blue"
              name="consent"
              required
              type="checkbox"
            />
            <span>
              I agree to the <Link className="text-cyan" href="/terms">Terms of Service</Link> and{" "}
              <Link className="text-cyan" href="/privacy">Privacy Policy</Link>.
            </span>
          </label>
        </>
      )}
      {isLogin ? (
        <div className="mt-3 text-right">
          <span className="text-sm text-cyan">Forgot password?</span>
        </div>
      ) : null}
      {error ? <p className="warning-copy mt-4 rounded-xl p-3 text-sm leading-6">{error}</p> : null}
      <p className="warning-copy mt-6 rounded-xl p-3 text-center text-xs leading-5">
        Preview only: no account is created, no credentials are authenticated, no payment is charged, and no data is saved.
      </p>
      <button
        className="focus-ring mt-4 inline-flex w-full items-center justify-center rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue/20 transition-all duration-300 hover:scale-[1.03] hover:shadow-glow active:scale-[0.98]"
        type="submit"
      >
        {isLogin ? "Continue" : "Sign Up"}
      </button>
    </form>
  );
}
