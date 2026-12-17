import { useState } from "react";
import { Link } from "react-router-dom";
import AuthCard from "../components/auth/AuthCard";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import { validateForgotPassword } from "../utils/Validators";

// The form is kept in the same page file, while validation stays in utils.
function ForgotPasswordForm({ email, error, onEmailChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <Input
        id="email"
        name="email"
        type="email"
        label="Email address"
        placeholder="you@example.com"
        autoComplete="email"
        value={email}
        onChange={onEmailChange}
        error={error}
      />
      <Button type="submit" className="w-full">
        Reset password
      </Button>
    </form>
  );
}

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleEmailChange(event) {
    setEmail(event.target.value);
    if (error) setError("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationError = validateForgotPassword({ email }).email ?? "";
    setError(validationError);

    if (validationError) return;

    // Frontend-only demonstration: no password-reset email is sent.
    setSubmitted(true);
  }

  function handleTryAnotherEmail() {
    setSubmitted(false);
    setEmail("");
    setError("");
  }

  return (
    <AuthCard
      title="Forgot password?"
      subtitle="Enter the email address linked to your SmartCal account. This page currently demonstrates the reset-request screen only."
      footer={
        <>
          Remembered your password?{" "}
          <Link to="/login" className="font-semibold text-brand-700">
            Back to login
          </Link>
        </>
      }
    >
      {submitted ? (
        <div className="flex flex-col gap-4">
          <Alert type="success">
            Your email address passed validation. No reset email has been sent
            because email delivery is not connected yet.
          </Alert>
          <p className="text-sm text-slate-600">
            Email entered: <strong>{email.trim()}</strong>
          </p>
          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={handleTryAnotherEmail}
          >
            Try another email
          </Button>
        </div>
      ) : (
        <ForgotPasswordForm
          email={email}
          error={error}
          onEmailChange={handleEmailChange}
          onSubmit={handleSubmit}
        />
      )}
    </AuthCard>
  );
}
