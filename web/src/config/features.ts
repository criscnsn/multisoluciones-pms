export interface FeatureFlags {
  readonly showPrices: boolean;
  readonly enableCart: boolean;
}

export const features: FeatureFlags = {
  showPrices: false,
  enableCart: false,
};
