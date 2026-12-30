import { defineTheme } from "@lanzark/nimbus-ui";

// The app's brand, and the only place it lives: the colors of the organization's brand manual
// (`get_company_branding`). Without colors the app is ink and white. See the "theme" section of
// node_modules/@lanzark/nimbus-ui/README.md.
export const theme = defineTheme({
  // primary: "#1F5F99",
  // secondary: "#E2BE0A",
  colorScheme: "system", // "light" when the brand has no dark mode
  tokens: {}, // what a brand manual of its own asks for: radius, font-heading…
});
