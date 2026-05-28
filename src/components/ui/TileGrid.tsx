import type { ReactNode } from 'react';

type TileGridProps = {
  children: ReactNode;
  columns?: 'two' | 'three' | 'four';
};

const columnsMap = {
  two: 'lg:grid-cols-2',
  three: 'lg:grid-cols-3',
  four: 'lg:grid-cols-4',
};

export function TileGrid({ children, columns = 'three' }: TileGridProps) {
  return <div className={`grid gap-4 sm:grid-cols-2 ${columnsMap[columns]}`}>{children}</div>;
}
