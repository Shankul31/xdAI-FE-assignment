export const personalInfoValidators = {
  name: {
    required: "Name is required",
    minLength: { value: 2, message: "Name must be at least 2 characters" },
  },
  nationalId: {
    required: "National ID is required",
    minLength: { value: 6, message: "ID must be at least 6 characters" },
  },
  dob: {
    required: "Date of Birth is required",
  },
  email: {
    required: "Email is required",
    pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" },
  },
  phone: {
    required: "Phone is required",
    pattern: { value: /^[0-9]{10}$/, message: "Phone must be 10 digits" },
  },
  gender: {
    required: "Gender is required",
  },
};
