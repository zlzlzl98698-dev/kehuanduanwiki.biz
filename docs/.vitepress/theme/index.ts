import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import Layout from './Layout.vue';
import './custom.css';

import AnswerSummary from './components/AnswerSummary.vue';
import AffiliateDisclosure from './components/AffiliateDisclosure.vue';
import ClientCard from './components/ClientCard.vue';
import ClientDirectory from './components/ClientDirectory.vue';
import PlatformSelector from './components/PlatformSelector.vue';
import DownloadCard from './components/DownloadCard.vue';
import VersionHistory from './components/VersionHistory.vue';
import SoftwareInfoTable from './components/SoftwareInfoTable.vue';
import ClientComparison from './components/ClientComparison.vue';
import CompatibilityMatrix from './components/CompatibilityMatrix.vue';
import ProtocolMatrix from './components/ProtocolMatrix.vue';
import BrandCard from './components/BrandCard.vue';
import BrandFilter from './components/BrandFilter.vue';
import PlanTable from './components/PlanTable.vue';
import SpeedChart from './components/SpeedChart.vue';
import ServiceMatrix from './components/ServiceMatrix.vue';
import RelatedClients from './components/RelatedClients.vue';
import RelatedBrands from './components/RelatedBrands.vue';
import RelatedDocs from './components/RelatedDocs.vue';
import ToolsSuite from './components/ToolsSuite.vue';
import HomeWiki from './components/HomeWiki.vue';
import BrandSliceTable from './components/BrandSliceTable.vue';

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('AnswerSummary', AnswerSummary);
    app.component('AffiliateDisclosure', AffiliateDisclosure);
    app.component('ClientCard', ClientCard);
    app.component('ClientDirectory', ClientDirectory);
    app.component('PlatformSelector', PlatformSelector);
    app.component('DownloadCard', DownloadCard);
    app.component('VersionHistory', VersionHistory);
    app.component('SoftwareInfoTable', SoftwareInfoTable);
    app.component('ClientComparison', ClientComparison);
    app.component('CompatibilityMatrix', CompatibilityMatrix);
    app.component('ProtocolMatrix', ProtocolMatrix);
    app.component('BrandCard', BrandCard);
    app.component('BrandFilter', BrandFilter);
    app.component('PlanTable', PlanTable);
    app.component('SpeedChart', SpeedChart);
    app.component('ServiceMatrix', ServiceMatrix);
    app.component('RelatedClients', RelatedClients);
    app.component('RelatedBrands', RelatedBrands);
    app.component('RelatedDocs', RelatedDocs);
    app.component('ToolsSuite', ToolsSuite);
    app.component('HomeWiki', HomeWiki);
    app.component('BrandSliceTable', BrandSliceTable);
  }
} satisfies Theme;
