import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { backendUrl } from "../../App";

const VerifyEmail = () => {
  const { token } = useParams();
  const [status, setStatus] = useState("loading"); // loading | success | error
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!token) {
      setStatus("error");
      setMessage("Invalid verification link.");
      return;
    }

    const verify = async () => {
      try {
        const res = await fetch(`${backendUrl}/api/auth/verify/${token}`);
        const data = await res.json();

        if (!res.ok || !data.success) {
          setStatus("error");
          setMessage(
            data.message ||
              "Verification failed. The link may be invalid or expired."
          );
          return;
        }

        // IMPORTANT: Do NOT auto-login here. Backend may return a token, but
        // to avoid unexpected automatic authentication we only show success and
        // let the user explicitly navigate to login.
        setStatus("success");
        setMessage(
          data.message || "Email verified successfully. You may now sign in."
        );
      } catch (err) {
        setStatus("error");
        setMessage(
          err.message || "Something went wrong while verifying your email."
        );
      }
    };

    verify();
  }, [token]);

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md text-center bg-slate-800/50 border border-slate-700 rounded-2xl p-8">
        {status === "loading" && (
          <>
            <h1 className="text-2xl font-semibold text-white mb-4">
              Verifying...
            </h1>
            <p className="text-slate-400">
              Please wait while we validate your verification link.
            </p>
          </>
        )}

        {status === "success" && (
          <>
            <h1 className="text-2xl font-bold text-white mb-4">Verified 🎉</h1>
            <p className="text-slate-300 mb-6">{message}</p>
            <Link
              to="/login"
              className="inline-block bg-gradient-to-r from-purple-500 to-cyan-500 text-white py-2 px-6 rounded-lg font-semibold"
            >
              Go to Login
            </Link>
          </>
        )}

        {status === "error" && (
          <>
            <h1 className="text-2xl font-bold text-white mb-4">
              Verification Failed
            </h1>
            <p className="text-slate-300 mb-6">{message}</p>
            <div className="flex gap-3 justify-center">
              <Link
                to="/register"
                className="inline-block bg-slate-700 text-white py-2 px-4 rounded-lg"
              >
                Register
              </Link>
              <Link
                to="/login"
                className="inline-block bg-purple-600 text-white py-2 px-4 rounded-lg"
              >
                Go to Login
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;
