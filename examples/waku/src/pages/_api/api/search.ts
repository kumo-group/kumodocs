import { createFromSource } from 'kumodocs-core/search/server';
import { source } from '@/lib/source';

export const { GET } = createFromSource(source);
