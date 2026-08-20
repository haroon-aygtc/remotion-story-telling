import {Config} from '@remotion/cli/config';

// See https://www.remotion.dev/docs/config for all options.
Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
Config.setEntryPoint('src/index.ts');
