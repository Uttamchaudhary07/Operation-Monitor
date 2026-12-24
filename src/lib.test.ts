import {describe,it,expect} from 'vitest';
import {checkState,type Project} from './lib';
const p={id:'1',organization_id:'2',name:'Example',url:'https://example.com',interval_minutes:5,created_at:''} as Project;
describe('monitoring status',()=>{it('marks unchecked projects unknown',()=>expect(checkState(p)).toBe('unknown'));it('reflects latest check',()=>expect(checkState({...p,checks:[{id:'x',project_id:'1',checked_at:'',status:'up',response_ms:200,status_code:200,error:null}]})).toBe('up'))});
