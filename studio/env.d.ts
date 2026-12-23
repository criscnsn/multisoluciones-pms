interface ImportMetaEnv {
  readonly SANITY_STUDIO_PROJECT_ID?: string;
  readonly SANITY_STUDIO_DATASET?: string;
}

interface ImportMeta {
  readonly env?: ImportMetaEnv;
}

declare const process:
  | {
      readonly env: Record<string, string | undefined>;
    }
  | undefined;
