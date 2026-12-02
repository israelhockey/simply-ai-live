import { z } from "zod";

export const WEBSITE_PLAN = {
  downPayment: 0,
  monthlyPayment: 79,
  payments: 10,
  total: 790,
  careMonthlyPayment: 39,
  newDomainPrice: 60,
  draftHours: 24,
  pages: 5,
  monthlyEdits: 2,
  monthlySpots: 20,
} as const;

export const BUSINESS_TYPES = ["Cleaning", "Landscaping", "Roofing", "Handyman", "Salon/Beauty", "Other"] as const;
export const WEBSITE_STATUSES = ["Yes", "No", "Only a Facebook page"] as const;
export const websiteApplicationSchema = z.object({
  fullName: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(1).max(50),
  businessName: z.string().trim().min(1).max(200),
  businessType: z.enum(BUSINESS_TYPES),
  city: z.string().trim().min(1).max(120),
  websiteStatus: z.enum(WEBSITE_STATUSES),
});

export function websiteCancellationBalance(paymentsMade: number, keepWebsite: boolean) {
  if (!Number.isInteger(paymentsMade) || paymentsMade < 0 || paymentsMade > WEBSITE_PLAN.payments) {
    throw new Error("Payments made must be between 0 and 10");
  }
  return keepWebsite ? WEBSITE_PLAN.total - paymentsMade * WEBSITE_PLAN.monthlyPayment : 0;
}