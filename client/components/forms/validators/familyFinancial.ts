export const familyFinancialValidators = {
  maritalStatus: { required: "Marital status is required" },
  dependents: {
    required: "Number of dependents is required",
    min: { value: 0, message: "Dependents cannot be negative" },
  },
  employmentStatus: { required: "Employment status is required" },
  monthlyIncome: {
    required: "Monthly income is required",
    min: { value: 0, message: "Income must be non-negative" },
  },
  housingStatus: { required: "Housing status is required" },
};
