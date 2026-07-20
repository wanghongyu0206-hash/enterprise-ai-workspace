import { ReactNode } from "react";

interface Props {
  title: string;
  children: ReactNode;
}

export function PageContainer({ title, children }: Props) {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">{title}</h1>

      {children}
    </div>
  );
}