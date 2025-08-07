import { StoreProvider } from '@/store';
import { PropsWithChildren } from 'react';

export default function Template(props: PropsWithChildren) {
  return <StoreProvider>{props.children}</StoreProvider>;
}
