import { onAuthStateChanged, signOut } from "firebase/auth";

import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { addUser, removeUser } from "../utils/userSlice";
import { LOGO, USER_AVATAR } from "../utils/constants";

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector((store) => store.user);
  const handleSingOut = () => {
    // Sign out the user using Firebase Authentication
    signOut(auth)
      .then(() => {})
      .catch((error) => {
        // An error happened.
      });
  };

  useEffect(() => {
    // Listen for authentication state changes
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const { uid, displayName, email, photoURL } = user;
        // User is signed in, dispatch the user information to the Redux store
        dispatch(
          // Dispatch the user information to the Redux store
          addUser({
            uid: uid,
            displayName,
            email,
            photoURL,
          }),
        );
        // Navigate to the browse page
        navigate("/browse");
      } else {
        // User is signed out, dispatch the removeUser action to clear the user information from the Redux store
        dispatch(removeUser());
        // Navigate to the login page
        navigate("/");
      }
    });
    return () => {
      // Clean up the listener when the component unmounts
      unsubscribe();
    };
  }, []);

  return (
    <div className="absolute px-8 py-2 bg-gradient-to-b from-black z-30 w-full flex justify-between">
      <img className="w-30" src={LOGO} alt="" />
      {/* If the user is authenticated, display the user's avatar and a sign-out
      button */}
      {user && (
        <div className="flex items-center gap-4">
          <img
            className="w-12 h-12 rounded-full object-cover"
            src={USER_AVATAR}
            alt="profile"
          />
          <button className="text-white font-bold" onClick={handleSingOut}>
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
};

export default Header;
