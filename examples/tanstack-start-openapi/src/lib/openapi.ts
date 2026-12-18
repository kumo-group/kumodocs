import { createOpenAPI } from 'kumodocs-openapi/server';

export const openapi = createOpenAPI({
  input: ['./scalar.yaml'],
});
