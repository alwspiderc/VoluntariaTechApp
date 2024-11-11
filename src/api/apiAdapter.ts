import {Page} from '@types';

import {PageAPI} from './apiTypes';

function toPageModel<ApiType, ModelType>(
  page: PageAPI<ApiType>,
  adapterToModel: (api: ApiType) => ModelType,
): Page<ModelType> {
  return {
    data: page.data.map(adapterToModel),
  };
}

export const apiAdapter = {
  toPageModel,
};
