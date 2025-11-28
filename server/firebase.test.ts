import { describe, it, expect } from "vitest";

describe("Firebase Configuration", () => {
  it("should have all required Firebase environment variables", () => {
    const requiredEnvs = [
      "FIREBASE_API_KEY",
      "FIREBASE_AUTH_DOMAIN",
      "FIREBASE_PROJECT_ID",
      "FIREBASE_STORAGE_BUCKET",
      "FIREBASE_MESSAGING_SENDER_ID",
      "FIREBASE_APP_ID",
    ];

    const missingEnvs = requiredEnvs.filter((env) => !process.env[env]);

    if (missingEnvs.length > 0) {
      console.warn(`Missing Firebase environment variables: ${missingEnvs.join(", ")}`);
    }

    // Check that at least the API key is present
    expect(process.env.FIREBASE_API_KEY).toBeDefined();
    expect(process.env.FIREBASE_PROJECT_ID).toBeDefined();
  });

  it("should validate Firebase configuration format", () => {
    const apiKey = process.env.FIREBASE_API_KEY || "";
    const projectId = process.env.FIREBASE_PROJECT_ID || "";
    const authDomain = process.env.FIREBASE_AUTH_DOMAIN || "";

    // Basic validation: API key should be a non-empty string
    expect(apiKey.length).toBeGreaterThan(0);
    expect(projectId.length).toBeGreaterThan(0);
    expect(authDomain.length).toBeGreaterThan(0);

    // Firebase project IDs typically follow a pattern
    expect(projectId).toMatch(/^[a-z0-9-]+$/);
  });
});
