export interface PersonalInfo {
  name: string;
  nationalId: string;
  dob: string;
  gender: string;
  address: string;
  city: string;
  state: string;
  country: string;
  phone: string;
  email: string;
}

export interface FamilyFinancial {
  maritalStatus: string;
  dependents: number;
  employmentStatus: string;
  monthlyIncome: number;
  housingStatus: string;
}

export interface Situation {
  currentSituation: string;
  employmentCircumstances: string;
  reasonForApplying: string;
}

export interface Submit {
  loading: boolean;
  error: string | null;
  success: boolean;
}

export interface FormState {
  personalInfo: PersonalInfo;
  familyFinancial: FamilyFinancial;
  situation: Situation;
  submit: Submit;
}
