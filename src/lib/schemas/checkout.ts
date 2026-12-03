import { z } from "zod";

export const checkoutSchema = z.object({
  fullName: z.string().trim().min(2, "full name must be at least 2 chars"),
  email: z.email("please enter a valid email"),
  address: z.string().trim().min(10, "addres must be at least 10 chars"),
});

export type CheckoutValues = z.infer<typeof checkoutSchema>;
