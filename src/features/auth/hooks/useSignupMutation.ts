import { useMutation } from "@tanstack/react-query";

import { signup } from "../services/auth";

export const useSignupMutation = () =>
  useMutation({
    mutationFn: signup,
  });
