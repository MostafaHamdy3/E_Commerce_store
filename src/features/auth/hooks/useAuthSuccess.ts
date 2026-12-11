import { useCallback } from "react";
import { useDispatch } from "react-redux";

import { type AuthResponse } from "@/features/auth/services/auth";
import { setAccessToken, setUserId } from "@/shared/utils/storage";
import { loginSuccess } from "@/features/auth/store/authSlice";

export const useAuthSuccess = () => {
  const dispatch = useDispatch();

  const handleAuthSuccess = useCallback(
    (response: AuthResponse) => {
      setAccessToken(response.accessToken);
      setUserId(response.user.uid);
      dispatch(loginSuccess(response.user));
    },
    [dispatch],
  );

  return { handleAuthSuccess };
};
