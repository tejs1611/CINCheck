export function About() {
  return (
    <section
      id="about"
      className="mt-6 rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-xs"
    >
      <h2 className="text-lg font-bold text-[#102A43]">About CINCheck</h2>
      <p className="mt-2 text-sm text-slate-600">
        CINCheck is a zero-storage, format-only validator built for Indian
        chartered accountants, company secretaries, legal teams, and founders.
        All browser validations run locally on your device, and the stateless{" "}
        <span className="font-mono">POST /api/validate</span> endpoint reuses
        the exact same TypeScript parser without storing any data.
      </p>
    </section>
  );
}
