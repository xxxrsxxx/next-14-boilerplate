import Heading from '@/components/ui/Heading';

interface Props {
  searchParams: { [key: string]: string };
}

export async function generateMetadata() {
  return {};
}

export default function MoHomePage(props: Props) {
  return (
    <div className="">
      <Heading as="h1">==MO==</Heading>
    </div>
  );
}
