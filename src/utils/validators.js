export function validateRequired(value, label) {
  if (!value || !String(value).trim()) {
    return `${label} is required.`;
  }
  return '';
}

export function validateEmail(email) {
  const required = validateRequired(email, 'Email');
  if (required) return required;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return 'Please enter a valid email address.';
  }
  return '';
}

export function validatePhone(phone) {
  const required = validateRequired(phone, 'Phone number');
  if (required) return required;
  if (!/^[+\d\s-]{8,16}$/.test(phone.trim())) {
    return 'Please enter a valid phone number.';
  }
  return '';
}

export function validateProfile(draft) {
  const errors = {
    fullName: validateRequired(draft.fullName, 'Full Name'),
    email: validateEmail(draft.email),
    district: validateRequired(draft.district, 'District'),
    phone: validatePhone(draft.phone),
  };
  const hasErrors = Object.values(errors).some(Boolean);
  return { errors, hasErrors };
}
