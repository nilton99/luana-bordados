import { supabase } from '@/integrations/supabase/client';
import { validMediaFile } from './cms-schema';

export async function uploadMedia(file:File,onProgress:(value:number)=>void){
 const {data}=await supabase.auth.getSession();if(!data.session)throw new Error('Entre novamente para enviar arquivos.');
 // Matches the Cloud infrastructure's default per-file ceiling; the bucket remains authoritative.
 if(!validMediaFile(file,2*1024*1024*1024))throw new Error('Formato inválido ou arquivo acima do limite do armazenamento.');
 const path=`${crypto.randomUUID()}/${file.name.replace(/[^a-zA-Z0-9._-]/g,'-')}`;
 const base=import.meta.env.VITE_SUPABASE_URL;
 const url=`${base}/storage/v1/object/bordados-media/${path}`;
 await new Promise<void>((resolve,reject)=>{const xhr=new XMLHttpRequest();xhr.open('POST',url);xhr.setRequestHeader('Authorization',`Bearer ${data.session?.access_token}`);xhr.setRequestHeader('apikey',import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY);xhr.setRequestHeader('Content-Type',file.type);xhr.upload.onprogress=e=>{if(e.lengthComputable)onProgress(Math.round(e.loaded/e.total*100));};xhr.onerror=()=>reject(new Error('Falha de conexão durante o envio.'));xhr.onload=()=>xhr.status>=200&&xhr.status<300?resolve():reject(new Error('O armazenamento recusou o arquivo.'));xhr.send(file);});
 const {error}=await supabase.from('media_library').insert({url,storage_path:path,title:file.name,alt:file.name,kind:file.type.startsWith('video/')?'video':'foto',bytes:file.size,published:false});
 if(error){await supabase.storage.from('bordados-media').remove([path]);throw new Error('Não foi possível registrar a mídia.');}onProgress(100);
}