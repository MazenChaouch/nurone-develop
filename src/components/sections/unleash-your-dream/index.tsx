// Server Component — no "use client" directive.
// The interactive button is isolated in ./unleash-button.tsx (Client Component).
import { UnleashButton } from "./unleash-button";

export function UnleashYourDreamSection() {
  return (
    <section
      id="unleash-your-dream"
      className="relative w-full bg-black"
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Static shell is SSR'd. Only the button hydrates on the client. */}
      <UnleashButton />
    </section>
  );
}
