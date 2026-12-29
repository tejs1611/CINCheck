export const STATE_CODES: Record<string, string> = {
  AN: "Andaman and Nicobar Islands",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CH: "Chandigarh",
  CT: "Chhattisgarh",
  DD: "Daman and Diu",
  DL: "Delhi",
  DN: "Dadra and Nagar Haveli",
  GA: "Goa",
  GJ: "Gujarat",
  HP: "Himachal Pradesh",
  HR: "Haryana",
  JH: "Jharkhand",
  JK: "Jammu and Kashmir",
  KA: "Karnataka",
  KL: "Kerala",
  LD: "Lakshadweep",
  LH: "Ladakh",
  MH: "Maharashtra",
  ML: "Meghalaya",
  MN: "Manipur",
  MP: "Madhya Pradesh",
  MZ: "Mizoram",
  NL: "Nagaland",
  OD: "Odisha",
  OR: "Odisha (legacy)",
  PB: "Punjab",
  PY: "Puducherry",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TG: "Telangana",
  TN: "Tamil Nadu",
  TR: "Tripura",
  TS: "Telangana (legacy)",
  UP: "Uttar Pradesh",
  UR: "Uttarakhand (legacy)",
  UT: "Uttarakhand",
  WB: "West Bengal",
};

export interface RegistrarInfo {
  label: string;
  state: string;
  unverifiedOnMca: boolean;
}

export const REGISTRAR_CODES: Record<string, RegistrarInfo> = {
  PN: { label: "Pune", state: "Maharashtra", unverifiedOnMca: true },
  TZ: { label: "Coimbatore", state: "Tamil Nadu", unverifiedOnMca: true },
  DC: { label: "Delhi-II", state: "Delhi", unverifiedOnMca: true },
  MR: { label: "Mumbai-II", state: "Maharashtra", unverifiedOnMca: true },
  ME: { label: "Nagpur", state: "Maharashtra", unverifiedOnMca: true },
  UW: {
    label: "Uttar Pradesh-II (Noida)",
    state: "Uttar Pradesh",
    unverifiedOnMca: true,
  },
  WR: { label: "Kolkata-II", state: "West Bengal", unverifiedOnMca: true },
};

export const COMPANY_TYPES: Record<string, string> = {
  PTC: "Private Limited",
  PLC: "Public Limited",
  OPC: "One Person Company",
  GOI: "Central Government Company",
  SGC: "State Government Company",
  NPL: "Section 8 Not-for-Profit",
  FTC: "Private Subsidiary of a Foreign Company",
  FLC: "Public Subsidiary of a Foreign Company",
  GAP: "Public Limited by Guarantee",
  GAT: "Private Limited by Guarantee",
  ULL: "Public Unlimited Company",
  ULT: "Private Unlimited Company",
};

export const LEGACY_STATE_SUGGESTIONS: Record<string, string> = {
  CG: "CT",
  UK: "UT",
  LA: "LH",
};
