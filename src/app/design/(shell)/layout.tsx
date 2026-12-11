import DesignShell from '../DesignShell';

export default function DesignRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DesignShell>{children}</DesignShell>;
}