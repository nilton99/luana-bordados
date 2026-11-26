import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import type { Database, Json } from '@/integrations/supabase/types';
import { z } from 'zod';
import { productSchema, contentSchema, mediaSchema } from './cms-schema';
import type { Produto } from '@/data/site';

export const publicCatalog = createServerFn({ method: 'GET' }).handler(async () => {
  const key = process.env['SUPABASE_PUBLISHABLE_KEY']; const url = process.env['SUPABASE_URL'];
  if (!key || !url) throw new Error('Conteúdos indisponíveis.');
  const client = createClient<Database>(url, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: (input, init) => { const h = new Headers(init?.headers); if (h.get('Authorization') === `Bearer ${key}`) h.delete('Authorization'); h.set('apikey',key); return fetch(input,{...init,headers:h}); } } });
  const [products, contents, media] = await Promise.all([client.from('catalog_products').select('id,payload').order('position'),client.from('site_content').select('*').order('position'),client.from('media_library').select('*').order('position')]);
  if (products.error || contents.error || media.error) throw new Error('Não foi possível carregar os conteúdos.');
  const files = await Promise.all((media.data ?? []).map(async item => {
    if (!item.storage_path) return item;
    const signed = await client.storage.from('bordados-media').createSignedUrl(item.storage_path,3600);
    return {...item,url:signed.data?.signedUrl ?? '', thumbnail:item.kind === 'foto' ? signed.data?.signedUrl ?? '' : item.thumbnail};
  }));
  return { products: (products.data ?? []).map(row => row.payload as unknown as Produto), contents: contents.data ?? [], media: files.filter(item => item.url) };
});

export const adminData = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).handler(async ({context}) => {
  const role = await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});
  if (!role.data) throw new Error('Acesso restrito à administração.');
  const [products,contents,media] = await Promise.all([context.supabase.from('catalog_products').select('*').order('position'),context.supabase.from('site_content').select('*').order('position'),context.supabase.from('media_library').select('*').order('position')]);
  if (products.error || contents.error || media.error) throw new Error('Não foi possível carregar o painel.');
  const files = await Promise.all((media.data ?? []).map(async item => { if (!item.storage_path) return item; const signed = await context.supabase.storage.from('bordados-media').createSignedUrl(item.storage_path,3600); return {...item,url:signed.data?.signedUrl ?? item.url}; }));
  return {products: products.data ?? [], contents: contents.data ?? [], media:files};
});

export const saveProduct = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(input => productSchema.parse(input)).handler(async ({data,context}) => {
  const role = await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'}); if (!role.data) throw new Error('Acesso não autorizado.');
  const old = await context.supabase.from('catalog_products').select('payload').eq('id',data.id).maybeSingle();
  const payload = {...(old.data?.payload as object ?? {}), id:data.id,nome:data.name,categoria:data.category,descricao:data.description,enquadramento:'contain'};
  const result = await context.supabase.from('catalog_products').upsert({id:data.id,name:data.name,category:data.category,published:data.published,payload:payload as Json,updated_at:new Date().toISOString()});
  if(result.error) throw new Error('Não foi possível salvar o produto.'); return true;
});
export const saveContent = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(input => contentSchema.parse(input)).handler(async ({data,context}) => {
  const result = await context.supabase.from('site_content').update({...data,updated_at:new Date().toISOString()}).eq('id',data.id).select('id');
  if(result.error || !result.data?.length) throw new Error('Não foi possível salvar o conteúdo.'); return true;
});
export const saveMedia = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(input => mediaSchema.parse(input)).handler(async ({data,context}) => {
  const result = await context.supabase.from('media_library').update(data).eq('id',data.id).select('id');
  if(result.error || !result.data?.length) throw new Error('Não foi possível salvar a mídia.'); return true;
});
export const attachMedia = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(input => z.object({productId:z.string(),mediaId:z.string().uuid(),cover:z.boolean()}).parse(input)).handler(async ({data,context}) => {
  const role = await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});if(!role.data) throw new Error('Acesso não autorizado.');
  const [p,m] = await Promise.all([context.supabase.from('catalog_products').select('payload').eq('id',data.productId).single(),context.supabase.from('media_library').select('*').eq('id',data.mediaId).single()]);
  if(!p.data || !m.data) throw new Error('Produto ou mídia não encontrado.');
  const product = p.data.payload as unknown as Produto; const item=m.data;
  // Persistent storage uses the stable authenticated object URL; public adapter signs it when rendering.
  const fotos=product.fotos ?? (product.imagem ? [{src:product.imagem,alt:product.nome}] : []);
  const payload = item.kind==='foto' ? {...product,fotos:[...fotos.filter(f=>f.src!==item.url),{src:item.url,alt:item.alt,miniatura:item.thumbnail ?? item.url}],...(data.cover?{imagem:item.url,miniatura:item.thumbnail ?? item.url}:{})} : {...product,videos:[...(product.videos ?? []).filter(v=>v.src!==item.url),{id:item.id,tipo:'video',src:item.url,alt:item.alt,miniatura:item.thumbnail ?? ''}]};
  const result=await context.supabase.from('catalog_products').update({payload:payload as unknown as Json}).eq('id',data.productId);if(result.error) throw new Error('Não foi possível vincular a mídia.');return true;
});