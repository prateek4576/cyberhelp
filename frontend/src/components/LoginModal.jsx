
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function LoginModal({ isOpen, onClose, onSuccess }) {
  const { signInWithGoogle } = useAuth();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  async function handleGoogleLogin() {
    try {
      setLoading(true);
      setError("");

      await signInWithGoogle();

      onSuccess();
    } catch (err) {
      if (err.code === "auth/popup-closed-by-user") {
        setError("Sign-in was cancelled. Please try again.");
      } else if (err.code === "auth/unauthorized-domain") {
        setError("This website domain is not authorized in Firebase.");
      } else {
        setError(err.message || "Google sign-in failed.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="auth-modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="auth-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
      >
        <button
          className="auth-modal-close"
          type="button"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>

        <div className="auth-modal-icon">C</div>

        <p className="auth-modal-label">WELCOME TO CYBERHELP</p>

        <h2 id="auth-modal-title">Sign in to continue</h2>

        <p className="auth-modal-description">
          Sign in with your Google account to start preparing
          your cybercrime complaint.
        </p>

        <button
          className="google-signin-button"
          type="button"
          onClick={handleGoogleLogin}
          disabled={loading}
        >
          <span className="google-letter">G</span>
          {loading ? "Signing in..." : "Continue with Google"}
        </button>

        {error && (
          <p className="auth-modal-error">{error}</p>
        )}

        <p className="auth-modal-note">
          Your Google account is used only for authentication.
        </p>
      </div>
    </div>
  );
}

export default LoginModal;
