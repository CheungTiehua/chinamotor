export interface Supplier {
  cert_id: string;
  legal_name: string;
  cert_status: "active" | "suspended" | "expired";
  industry_zone: string;
  standard_level: string;
  authorized_spec: string;
  last_inspect_date: string;
  rating: number;
  suspension_reason?: string;
}

export interface Expert {
  id: string;
  name: string;
  specialization: string;
  rating: number;
  region: string;
  years_experience: number;
  initials: string;
}

export type VerifyResult =
  | { status: "active"; supplier: Supplier }
  | { status: "suspended" | "expired"; supplier: Supplier }
  | { status: "fraud"; input: string }
  | { status: "idle" };
