import type { LaunchProps } from "@vicinae/api";
import { clearSearchBar, getPreferenceValues, open } from "@vicinae/api";

interface Preferences {
  "wiki-locale": string;
}

export default async function NoView(props: LaunchProps<{ arguments: { query: string } }>) {
  const { query } = props.arguments;
  const prefs = getPreferenceValues<Preferences>();
  await clearSearchBar();
  await open(`https://${prefs["wiki-locale"]}.wikipedia.org/w/index.php?search=${query}`);
}
