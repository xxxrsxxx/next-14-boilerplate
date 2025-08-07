import { type Config, mergeConfigs } from 'tailwind-merge';





// @see https://github.com/dcastil/tailwind-merge/blob/main/docs/configuration.md#class-groups
export function withCustomDesign(config: Config<'typo', ''>) {
  return mergeConfigs(config, {
    extend: {
      classGroups: {
        typo: [],
      },
      conflictingClassGroups: {},
    },
  });
}
