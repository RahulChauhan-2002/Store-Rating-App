export const validateUser = (userData) => {
  const errors = {};

  // Name validation (20-60 characters)
  if (!userData.name) {
    errors.name = 'Name is required';
  } else if (userData.name.length < 20 || userData.name.length > 60) {
    errors.name = 'Name must be between 20 and 60 characters';
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!userData.email) {
    errors.email = 'Email is required';
  } else if (!emailRegex.test(userData.email)) {
    errors.email = 'Please provide a valid email address';
  }

  // Password validation (8-16 chars, 1 uppercase, 1 special char)
  const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,16}$/;
  if (!userData.password) {
    errors.password = 'Password is required';
  } else if (!passwordRegex.test(userData.password)) {
    errors.password = 'Password must be 8-16 characters with at least one uppercase letter and one special character';
  }

  // Address validation (max 400 chars)
  if (userData.address && userData.address.length > 400) {
    errors.address = 'Address must not exceed 400 characters';
  }

  return errors;
};

export const validateRating = (rating) => {
  if (!rating || rating < 1 || rating > 5) {
    return 'Rating must be between 1 and 5';
  }
  return null;
};

export const validateStore = (storeData) => {
  const errors = {};

  if (!storeData.name || storeData.name.trim().length === 0) {
    errors.name = 'Store name is required';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!storeData.email || !emailRegex.test(storeData.email)) {
    errors.email = 'Please provide a valid email address';
  }

  if (storeData.address && storeData.address.length > 400) {
    errors.address = 'Address must not exceed 400 characters';
  }

  return errors;
};
