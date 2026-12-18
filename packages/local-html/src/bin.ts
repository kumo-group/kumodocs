#!/usr/bin/env node
import { runDevServerCli } from '@kumodocs/local-content/dev/ws/server';
import packageJson from '../package.json';

void runDevServerCli({ name: 'local-html', version: packageJson.version });
