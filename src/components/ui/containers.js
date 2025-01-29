import { cn } from '@/utils/shadcn';

export const Container = ({ className, children }) => {
  return (
    <div
      className={cn(
        'container w-full px-3 mx-auto md:px-8 lg:px-20',
        className
      )}
    >
      {children}
    </div>
  );
};
