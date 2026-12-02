import { describe, expect, test } from "bun:test";
import { WEBSITE_PLAN, BUSINESS_TYPES, WEBSITE_STATUSES, websiteApplicationSchema, websiteCancellationBalance } from "./website-plan.ts";

describe("Website Plan", () => {
  test("application has no down payment", () => expect(WEBSITE_PLAN.downPayment).toBe(0));
  test("10 payments of 79 total 790", () => {
    expect(WEBSITE_PLAN.monthlyPayment).toBe(79);
    expect(WEBSITE_PLAN.payments).toBe(10);
    expect(WEBSITE_PLAN.total).toBe(790);
    expect(WEBSITE_PLAN.monthlyPayment * WEBSITE_PLAN.payments).toBe(790);
  });
  test("optional Care Plan is 39 monthly", () => expect(WEBSITE_PLAN.careMonthlyPayment).toBe(39));
  test("new domain costs 60", () => expect(WEBSITE_PLAN.newDomainPrice).toBe(60));
  test("first draft deadline is 24 hours", () => expect(WEBSITE_PLAN.draftHours).toBe(24));
  test("plan includes five pages", () => expect(WEBSITE_PLAN.pages).toBe(5));
  test("plan includes two monthly edits", () => expect(WEBSITE_PLAN.monthlyEdits).toBe(2));
  test("monthly application spots are 20", () => expect(WEBSITE_PLAN.monthlySpots).toBe(20));
  test("keeping site after three payments costs remaining 553", () => expect(websiteCancellationBalance(3, true)).toBe(553));
  test("letting site go offline leaves nothing further owed", () => expect(websiteCancellationBalance(3, false)).toBe(0));
  test("after 10 payments nothing remains", () => expect(websiteCancellationBalance(10, true)).toBe(0));
  test("before launch no payment required when cancelling", () => expect(websiteCancellationBalance(0, false)).toBe(0));
  test("seven fields and only approved dropdown values are accepted", () => {
    expect(BUSINESS_TYPES).toEqual(["Cleaning", "Landscaping", "Roofing", "Handyman", "Salon/Beauty", "Other"]);
    expect(WEBSITE_STATUSES).toEqual(["Yes", "No", "Only a Facebook page"]);
    const input = {fullName: "Jane Example", email: "jane@example.com", phone: "972-555-0100", businessName: "Example Cleaning", businessType: "Cleaning", city: "Dallas", websiteStatus: "Only a Facebook page"};
    expect(websiteApplicationSchema.safeParse(input).success).toBe(true);
    expect(websiteApplicationSchema.safeParse({...input, city: ""}).success).toBe(false);
    expect(websiteApplicationSchema.safeParse({...input, businessType: "Invalid"}).success).toBe(false);
    expect(websiteApplicationSchema.safeParse({...input, phone: ""}).success).toBe(false);
  });
});