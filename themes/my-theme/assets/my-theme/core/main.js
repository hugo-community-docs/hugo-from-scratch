import { initScrollToTop } from '../components/scroll-to-top/scroll-to-top';
import { initSearch } from '../components/search/search';

// If the feature isn't enabled at build time, this will be tree-shaken away
{{ if site.Params.scrollToTop }}
initScrollToTop();
{{ end }}

{{ if site.Params.search }}
initSearch();
{{ end }}

console.log("Hello world");
