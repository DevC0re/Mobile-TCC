export interface HospitalDetails {
  hours: readonly {
    service: string;
    schedule: string;
    source: string;
  }[];
  vaccines?: readonly {
    service: string;
    vaccines?: readonly string[];
    schedule?: string;
    source: string;
  }[];
}
