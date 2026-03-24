import { homeSections } from "@/lib/sections.config";

export default function Home() {
  return (
    <>
      {homeSections
        .filter((s) => s.enabled)
        .map((s) => {
          const Section = s.component;
          return <Section key={s.key} />;
        })}
    </>
  );
}
