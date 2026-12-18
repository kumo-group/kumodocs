import type { TemplatePlugin } from '@/index';
import { HttpRegistryConnector } from 'fuma-cli/registry/connector';
import { getDefaultConfig } from '@kumodocs/cli/config';
import { type Feature, runFeature } from '@kumodocs/cli/features';
import { loadProject } from '@kumodocs/cli/project';
import { depVersions } from '@/constants';

/** apply a Kumodocs CLI feature to the generated project */
export function feature<O extends object>(feature: Feature<O>, options: O): TemplatePlugin {
  return {
    async afterWrite() {
      const config = await getDefaultConfig(this.dest);
      const project = await loadProject(config, this.dest);

      await runFeature(feature, options, {
        project,
        connector: new HttpRegistryConnector('https://dev.kumose.cc/registry'),
        versions: depVersions,
        io: { log: this.log, installDependencies: false, confirmOverwrite: async () => true },
      });
    },
  };
}
