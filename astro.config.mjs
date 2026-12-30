// @ts-check
import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import starlight from "@astrojs/starlight";
import tailwindcss from "@tailwindcss/vite";
import {
  defListHastHandlers,
  remarkDefinitionList,
} from "remark-definition-list";
import starlightScrollToTop from "starlight-scroll-to-top";
import { remarkHeadingId } from "remark-custom-heading-id";

// https://astro.build/config
export default defineConfig({
  // Keep the zero-specificity scoped styles Starlight used before 0.43
  scopedStyleStrategy: "where",
  // Astro 7 defaults to "jsx", which drops the space between inline elements
  compressHTML: true,
  integrations: [
    starlight({
      title: "DORA",
      logo: {
        src: "./src/assets/dora-logo.svg",
      },
      customCss: ["./src/styles/global.css"],
      social: [{
        icon: "github",
        label: "GitHub",
        href: "https://github.com/pepyaka/dora",
      }, {
        icon: "email",
        label: "E-Mail",
        href: "mailto:info@digital-operational-resilience.org",
      }],
      tableOfContents: {
        maxHeadingLevel: 4,
      },
      sidebar: [
        {
          label: "Lifecycle",
          link: "lifecycle",
        },
        {
          label: "Regulations",
          items: [
            {
              label: "Overview",
              link: "regulations/overview",
            },
            {
              label: "Digital Operational Resilience Act",
              badge: "Regulation (EU) 2022/2554",
              collapsed: true,
              items: [
                { autogenerate: { directory: "regulations/Digital Operational Resilience Act" } },
              ],
            },
            {
              label: "DORA Directive",
              badge: "Directive (EU) 2022/2556",
              collapsed: true,
              items: [
                { autogenerate: { directory: "regulations/DORA Directive" } },
              ],
            },
            {
              label: "ICT Risk Framework RTS",
              badge: "Commission Delegated Regulation (EU) 2024/1774",
              collapsed: true,
              items: [
                { autogenerate: { directory: "regulations/ICT Risk Framework RTS" } },
              ],
            },
            {
              label: "ICT Incident Reporting RTS",
              badge: "Commission Delegated Regulation (EU) 2025/301",
              collapsed: true,
              items: [
                { autogenerate: { directory: "regulations/ICT Incident Reporting RTS" } },
              ],
            },
            {
              label: "ICT Incidents Classification",
              badge: "Commission Delegated Regulation (EU) 2024/1772",
              collapsed: true,
              items: [
                { autogenerate: { directory: "regulations/ICT Incidents Classification" } },
              ],
            },
            {
              label: "ICT Incident Reporting Templates ITS",
              badge: "Commission Implementing Regulation (EU) 2025/302",
              collapsed: true,
              items: [
                { autogenerate: { directory: "regulations/ICT Incident Reporting Templates ITS" } },
              ],
            },
            {
              label: "Threat-Led Penetration Testing RTS",
              badge: "Commission Delegated Regulation (EU) 2025/1190",
              collapsed: true,
              items: [
                { autogenerate: { directory: "regulations/Threat-Led Penetration Testing RTS" } },
              ],
            },
            {
              label: "ICT Third-Party Policy RTS",
              badge: "Commission Delegated Regulation (EU) 2024/1773",
              collapsed: true,
              items: [
                { autogenerate: { directory: "regulations/ICT Third-Party Policy RTS" } },
              ],
            },
            {
              label: "ICT Subcontracting RTS",
              badge: "Commission Delegated Regulation (EU) 2025/532",
              collapsed: true,
              items: [
                { autogenerate: { directory: "regulations/ICT Subcontracting RTS" } },
              ],
            },
            {
              label: "Register of Information ITS",
              badge: "Commission Implementing Regulation (EU) 2024/2956",
              collapsed: true,
              items: [
                { autogenerate: { directory: "regulations/Register of Information ITS" } },
              ],
            },
            {
              label: "Critical Provider Designation",
              badge: "Commission Delegated Regulation (EU) 2024/1502",
              collapsed: true,
              items: [
                { autogenerate: { directory: "regulations/Critical Provider Designation" } },
              ],
            },
            {
              label: "Oversight Conduct RTS",
              badge: "Commission Delegated Regulation (EU) 2025/295",
              collapsed: true,
              items: [
                { autogenerate: { directory: "regulations/Oversight Conduct RTS" } },
              ],
            },
            {
              label: "Joint Examination Teams RTS",
              badge: "Commission Delegated Regulation (EU) 2025/420",
              collapsed: true,
              items: [
                { autogenerate: { directory: "regulations/Joint Examination Teams RTS" } },
              ],
            },
          ],
        },
        {
          label: "Templates",
          items: [
            { autogenerate: { directory: "templates", collapsed: true } },
          ],
        },
        {
          label: "Contributing",
          link: "contributing",
        },
      ],
      pagination: false,
      editLink: {
        baseUrl: "https://github.com/pepyaka/dora/edit/main/",
      },
      lastUpdated: true,
      components: {
        Sidebar: "./src/components/Sidebar.astro",
        TableOfContents: "./src/components/TableOfContents.astro",
        MobileTableOfContents: "./src/components/MobileTableOfContents.astro",
        MarkdownContent: "./src/components/MarkdownContent.astro",
      },
      plugins: [starlightScrollToTop()],
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    processor: unified({
      remarkPlugins: [remarkDefinitionList, remarkHeadingId],
      remarkRehype: {
        handlers: defListHastHandlers,
        footnoteLabelTagName: "div", // TODO: Replace tag with height
      },
    }),
  },
});
