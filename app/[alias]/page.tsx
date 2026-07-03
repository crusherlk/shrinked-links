import { redirectToUrl } from "@/lib/actions/link-service";

type AliasProps = {
  params: Promise<{
    alias: string;
  }>;
};

export default async function Alias({ params }: AliasProps) {
  const { alias } = await params;

  await redirectToUrl(alias);
}
