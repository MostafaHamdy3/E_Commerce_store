import { useMutation } from "@tanstack/react-query";

import { login } from "@/features/auth/services/auth";

export const useLoginMutation = () =>
  useMutation({
    mutationFn: login,
  });
