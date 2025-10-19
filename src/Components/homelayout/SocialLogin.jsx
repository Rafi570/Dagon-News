import React, { useContext } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { AuthContext } from "../../provider/AuthProvider";

const SocialLogin = () => {
  const { signInWithGoogle, signInWithGithub, user } = useContext(AuthContext);

  if (user) return null; 

  const handleGoogleLogin = () => {
    signInWithGoogle()
      .then((result) => {
        // console.log("Google User:", result.user);
      })
      .catch((error) => {
        // console.error("Google login error:", error);
      });
  };

  const handleGithubLogin = () => {
    signInWithGithub()
      .then((result) => {
        console.log("GitHub User:", result.user);
      })
      .catch((error) => {
        console.error("GitHub login error:", error);
      });
  };

  return (
    <div>
      <h2 className="font-bold mb-5">Login With</h2>
      <div className="space-y-3">
        <button
          onClick={handleGoogleLogin}
          className="btn btn-secondary btn-outline w-full"
        >
          <FcGoogle size={24} /> Login with Google
        </button>
        <button
          onClick={handleGithubLogin}
          className="btn btn-outline btn-primary w-full"
        >
          <FaGithub size={24} /> Login with Github
        </button>
      </div>
    </div>
  );
};

export default SocialLogin;
