import AdSlot from "./AdSlot";

export default function ToolPageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex max-w-7xl gap-6 px-4 py-10">
      {/* Left sidebar ad - hidden on mobile/tablet, visible on large screens */}
      <aside className="hidden shrink-0 lg:block">
        <div className="sticky top-6">
          <AdSlot variant="sidebar" />
        </div>
      </aside>

      {/* Main content */}
      <div className="min-w-0 flex-1">{children}</div>

      {/* Right sidebar ad - hidden on mobile/tablet, visible on large screens */}
      <aside className="hidden shrink-0 lg:block">
        <div className="sticky top-6">
          <AdSlot variant="sidebar" />
        </div>
      </aside>
    </div>
  );
}
