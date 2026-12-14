import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import {
  feedbackType,
  gameLevelType,
  lessonType,
  questionType,
  roadmapNodeType,
  siteSettingsType,
} from "./sanity/schemas";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";

export default defineConfig({
  name: "lecode",
  title: "LeCode CMS",
  basePath: "/studio",
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Konten LeCode")
          .items([
            S.listItem().title("Materi").schemaType("lesson").child(S.documentTypeList("lesson").title("Materi")),
            S.listItem()
              .title("Bank Soal")
              .schemaType("question")
              .child(S.documentTypeList("question").title("Bank Soal")),
            S.listItem().title("Game").schemaType("gameLevel").child(S.documentTypeList("gameLevel")),
            S.listItem()
              .title("Roadmap")
              .schemaType("roadmapNode")
              .child(S.documentTypeList("roadmapNode").title("Tahap Roadmap")),
            S.divider(),
            S.listItem()
              .title("Laporan & Saran")
              .schemaType("feedback")
              .child(S.documentTypeList("feedback").title("Laporan & Saran")),
            S.listItem()
              .title("Pengaturan Situs")
              .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
          ]),
    }),
    visionTool({ defaultApiVersion: "2025-01-01" }),
  ],
  schema: {
    types: [
      lessonType,
      questionType,
      gameLevelType,
      roadmapNodeType,
      feedbackType,
      siteSettingsType,
    ],
  },
});
