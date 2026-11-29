import type { LaunchProps } from "@vicinae/api";
import { clearSearchBar, open } from "@vicinae/api";

export default async function NoView(props: LaunchProps<{ arguments: { query: string } }>) {
  const { query } = props.arguments;
  await clearSearchBar();
  await open(`https://youtube.com/results?search_query=${query}`);
}
