import { useState } from "react";

export default function Condition() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      <h2>
      <h2>
  {isLoggedIn ? (
    <span className="text-green-600 font-bold">Welcome Guest!</span>
  ) : (
    "Please Log In"
  )}
</h2>
        
      </h2>

      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>
    </div>
  );
}