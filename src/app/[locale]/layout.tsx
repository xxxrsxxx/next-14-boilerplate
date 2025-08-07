import { PropsWithChildren, type ReactNode } from 'react';

interface Props {
  params: {
    locale: string;
  };
  children: ReactNode;
}

function RootLayout(props: PropsWithChildren<Props>) {
  const {
    params: { locale },
    children,
  } = props;
  return (
    <html>
      <head></head>
      <body>{children}</body>
    </html>
  );
}

export default RootLayout;
