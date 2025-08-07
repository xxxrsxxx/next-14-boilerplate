export const DeviceType = {
  MOBILE: 'mobile',
  PC: 'pc',
} as const;

export type DeviceType = (typeof DeviceType)[keyof typeof DeviceType];
