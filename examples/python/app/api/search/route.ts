import { getSource } from '@/lib/source';
import { createFromSource } from 'kumodocs-core/search/server';

export const { GET } = createFromSource(getSource);
