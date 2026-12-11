import { useMutation } from "@tanstack/react-query";

import { signup } from "@/features/auth/services/auth";

export const useSignupMutation = () =>
  useMutation({
    mutationFn: signup,
  });
