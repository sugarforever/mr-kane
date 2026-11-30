import { loadStudyPage } from '$lib/server/math/page';
export const load = ({ url }: { url: URL }) => loadStudyPage(url, false);
