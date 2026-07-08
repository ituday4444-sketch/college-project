import React, { useState, useEffect } from "react";
import { googleLogout, useGoogleLogin } from "@react-oauth/google";
import axios from "axios";
import { FcGoogle } from "react-icons/fc";

export default function GoogleAuth() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);

  const login = useGoogleLogin({
    onSuccess: (codeResponse) => setUser(codeResponse),
    onError: () => console.log("Login Failed"),
  });

  useEffect(() => {
    if (user) {
      axios
        .get(
          `https://www.googleapis.com/oauth2/v1/userinfo?access_token=${user.access_token}`,
          {
            headers: {
              Authorization: `Bearer ${user.access_token}`,
              Accept: "application/json",
            },
          }
        )
        .then((res) => setProfile(res.data))
        .catch((err) => console.log(err));
    }
  }, [user]);

  const logOut = () => {
    googleLogout();
    setProfile(null);
    setUser(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-700 flex justify-center items-center p-4">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-8 text-center">

        {!profile ? (
          <>
            <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center text-white text-4xl font-bold mx-auto mb-5">
              G
            </div>

            <h1 className="text-3xl font-bold text-gray-800">
              Welcome Back
            </h1>

            <p className="text-gray-500 mt-2 mb-8">
              Sign in using your Google account
            </p>

            <button
              onClick={() => login()}
              className="w-full flex items-center justify-center gap-3 bg-white border border-gray-300 rounded-xl py-3 text-lg font-semibold shadow hover:shadow-lg hover:scale-105 duration-300"
            >
              <FcGoogle size={28} />
              Sign in with Google
            </button>
          </>
        ) : (
          <>
            <img
              src={profile.picture}
              alt={profile.name}
              className="w-28 h-28 rounded-full mx-auto border-4 border-blue-500 shadow-lg"
            />

            <h2 className="text-2xl font-bold mt-4">
              {profile.name}
            </h2>

            <p className="text-gray-500">{profile.email}</p>

            <p className="mt-3 text-gray-700">
              Google ID
            </p>

            <p className="text-sm text-gray-500 break-all">
              {profile.id}
            </p>

            <button
              onClick={logOut}
              className="mt-8 bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-xl shadow-lg transition"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </div>
  );
}