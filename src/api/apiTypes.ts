/**
 * @description Interface que define o formato de uma página de dados da API.
 * @template Data Tipo do dado da página.
 */
export interface PageAPI<Data> {
  data: Data[];
}

export interface PageParams {
  page?: number;
  per_page?: number;
}
