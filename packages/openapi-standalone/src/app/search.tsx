import type { DefaultSearchDialogProps } from 'kumodocs-ui/components/dialog/search-default';
import {
  SearchDialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogHeader,
  SearchDialogIcon,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogOverlay,
} from 'kumodocs-ui/components/dialog/search';
import { useStaticSearch } from 'kumodocs-core/search/client/orama-static';

/** `api` is the URL of the exported search index */
export default function Search({ api, ...props }: DefaultSearchDialogProps) {
  const search = useStaticSearch({ from: api });

  return (
    <SearchDialog {...search} {...props}>
      <SearchDialogOverlay />
      <SearchDialogContent>
        <SearchDialogHeader>
          <SearchDialogIcon />
          <SearchDialogInput />
          <SearchDialogClose />
        </SearchDialogHeader>
        <SearchDialogList />
      </SearchDialogContent>
    </SearchDialog>
  );
}
