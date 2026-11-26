import { queryOptions } from '@tanstack/react-query';
import { publicCatalog } from './cms.functions';
export const catalogQuery = queryOptions({queryKey:['public-catalog'],queryFn:()=>publicCatalog(),staleTime:30000});