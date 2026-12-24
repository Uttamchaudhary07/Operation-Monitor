import {createClient} from '@supabase/supabase-js';
const url=import.meta.env.VITE_SUPABASE_URL;
const key=import.meta.env.VITE_SUPABASE_ANON_KEY;
export const configured=Boolean(url&&key);
export const supabase=configured?createClient(url,key):null;
export type Project={id:string;organization_id:string;name:string;url:string;interval_minutes:number;created_at:string;checks?:Check[]};
export type Check={id:string;project_id:string;checked_at:string;status:'up'|'down';response_ms:number|null;status_code:number|null;error:string|null};
export type Incident={id:string;project_id:string;organization_id:string;started_at:string;resolved_at:string|null;reason:string;projects?:{name:string}};
export const checkState=(p:Project):'up'|'down'|'unknown'=>p.checks?.[0]?.status??'unknown';
