export function Footer() {
  return (
    <footer className="border-t border-[#E2E8F0] bg-white">
      <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-slate-600 sm:px-6">
        <p>
          This checks format only. It does not confirm that a company or LLP is
          registered with the MCA, or its current status. Listing status and
          type are as written in the CIN.
        </p>
        <p className="mt-2 text-xs text-slate-500">
          CINCheck &bull; Client-side validation &bull; No data stored
        </p>
      </div>
    </footer>
  );
}
