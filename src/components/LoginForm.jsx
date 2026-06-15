import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { getJwtToken, setJwtToken } from '../utils/auth';

export default function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // If already logged in, redirect to home
  const token = getJwtToken();
  if (token !== undefined) {
    return <Navigate to="/" replace />;
  }

  const onSubmitSuccess = (jwtToken) => {
    setJwtToken(jwtToken);
    navigate('/', { replace: true });
  };

  const onSubmitFailure = (msg) => {
    setErrorMsg(msg);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!username || !password) {
      setErrorMsg('Please enter both username and password');
      return;
    }

    setIsLoading(true);
    setErrorMsg('');

    const userDetails = { username, password };
    const url = 'https://apis.ccbp.in/login';
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    };

    try {
      const response = await fetch(url, options);
      const data = await response.json();
      setIsLoading(false);
      if (response.ok === true) {
        onSubmitSuccess(data.jwt_token);
      } else {
        onSubmitFailure(data.error_msg || 'Incorrect username or password');
      }
    } catch (e) {
      setIsLoading(false);
      onSubmitFailure('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center p-4">
      <div className="flex bg-white rounded-md shadow-sm border border-[#DBDBDB] overflow-hidden max-w-4xl w-full">
        {/* Left Side: Landing Image (Desktop Only) */}
        <div className="hidden md:flex md:w-1/2 bg-[#FAFAFA] justify-center items-center p-8 border-r border-[#DBDBDB]">
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-login-img.png"
            alt="website login"
            className="w-full max-w-sm h-auto object-contain"
          />
        </div>

        {/* Right Side: Form */}
        <div className="w-full md:w-1/2 p-8 sm:p-12 flex flex-col justify-center">
          <div className="flex flex-col items-center mb-8">
            <img
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
              alt="website logo"
              className="h-10 w-auto object-contain mb-8"
            />
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="username"
                className="block text-xs font-semibold text-[#262626]/80 tracking-wider uppercase mb-1.5"
              >
                Username
              </label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                className="w-full px-4 py-2.5 bg-[#FAFAFA] border border-[#DBDBDB] rounded-md text-sm text-[#262626] placeholder:text-zinc-400 focus:outline-none focus:border-[#405DE6] focus:bg-white transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-xs font-semibold text-[#262626]/80 tracking-wider uppercase mb-1.5"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-4 py-2.5 bg-[#FAFAFA] border border-[#DBDBDB] rounded-md text-sm text-[#262626] placeholder:text-zinc-400 focus:outline-none focus:border-[#405DE6] focus:bg-white transition-colors"
              />
            </div>

            {errorMsg && (
              <p className="error-msg text-xs font-medium text-red-500 mt-1 font-sans">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 bg-[#405DE6] hover:bg-[#354fbc] active:bg-[#2b419c] text-white font-bold text-sm rounded-md transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Signing In...' : 'Login'}
            </button>
          </form>

          <div className="pt-4 border-t border-[#DBDBDB] mt-6" id="demo-credentials-box">
            <p className="text-xs font-semibold text-[#262626]/80 mb-2 font-sans flex items-center justify-between">
              <span>Demo Credentials:</span>
              <button
                type="button"
                onClick={() => {
                  setUsername('rahul');
                  setPassword('rahul@2021');
                  setErrorMsg('');
                }}
                className="text-xs font-semibold text-[#405DE6] hover:text-[#354fbc] underline cursor-pointer focus:outline-none"
                id="autofill-btn"
              >
                Auto-fill values
              </button>
            </p>
            <div className="bg-[#EFEFEF]/40 border border-[#DBDBDB] rounded-md p-3 text-xs text-zinc-650 font-sans space-y-1.5" id="demo-info">
              <div className="flex justify-between items-center">
                <span>Username:</span>
                <code className="bg-white px-2 py-0.5 rounded border border-[#DBDBDB] text-zinc-850 font-mono font-semibold" id="demo-user-val">rahul</code>
              </div>
              <div className="flex justify-between items-center">
                <span>Password:</span>
                <code className="bg-white px-2 py-0.5 rounded border border-[#DBDBDB] text-zinc-850 font-mono font-semibold" id="demo-pass-val">rahul@2021</code>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
