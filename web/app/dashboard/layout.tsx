// Dashboard Layout
// Purpose: Provide consistent layout for dashboard pages
// Effect: Shared sidebar and header for dashboard section
// Decision: Simple layout wrapper for now, can add sidebar later

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

