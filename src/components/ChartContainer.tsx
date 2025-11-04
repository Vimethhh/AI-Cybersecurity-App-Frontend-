import { lazy, Suspense, memo, ReactNode } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Skeleton } from './ui/skeleton';

// Lazy load charts for better performance
const Charts = lazy(() => import('./Charts'));

interface ChartContainerProps {
  title: string;
  description?: string;
  children: ReactNode;
}

function ChartContainerComponent({ title, description, children }: ChartContainerProps) {
  return (
    <Card className="bg-white">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <Suspense
          fallback={
            <div className="space-y-2">
              <Skeleton className="h-[300px] w-full" />
            </div>
          }
        >
          {children}
        </Suspense>
      </CardContent>
    </Card>
  );
}

export const ChartContainer = memo(ChartContainerComponent);
