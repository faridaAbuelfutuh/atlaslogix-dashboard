export interface AuditLogEntry {
  timestamp: string;
  field: string;
  before: string;
  entity: string;
  entity_id: string;
  after:string;
  changed_by: string;

 
  
}