import Heading from '@/components/ui/Heading';

interface Props {
  searchParams: { [key: string]: string };
}

export async function generateMetadata() {
  return {};
}

export default function PcHomePage(props: Props) {
  return (
    <div className="grid min-h-screen grid-rows-[20px_1fr_20px] items-center justify-items-center gap-16 p-8 pb-20 font-[family-name:var(--font-geist-sans)] sm:p-20">
      <Heading as="h1">==PC==</Heading>
    </div>
  );
}
