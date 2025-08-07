import { PolymorphicComponentProps, PolymorphicRef } from '@/type/polymorphic';
import { type ElementType, forwardRef } from 'react';

import { cn } from '@/lib/utils';

type HeadingElementType = Extract<
  ElementType,
  'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
>;

export type HeadingProps<E extends HeadingElementType = 'h1'> =
  PolymorphicComponentProps<E, {}>;

const Heading = forwardRef(function Heading<
  E extends HeadingElementType = 'h1',
>(props: HeadingProps<E>, ref?: PolymorphicRef<E>) {
  const { as, className, ...headingProps } = props;

  const Component = as ?? 'h1';

  return (
    <Component ref={ref} className={cn('', className)} {...headingProps} />
  );
});

export default Heading;
