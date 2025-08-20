const validateUser = (userData) => {
  const errors = [];
  
  // Name validation (20-60 characters)
  if (!userData.name || userData.name.length < 20 || userData.name.length > 60) {
    errors.push('Name must be between 20 and 60 characters');
  }
  
  // Email validation - FIXED REGEX
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!userData.email || !emailRegex.test(userData.email)) {
    errors.push('Please provide a valid email address');
  }
  
  // Password validation - FIXED REGEX
  const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,16}$/;
  if (!userData.password || !passwordRegex.test(userData.password)) {
    errors.push('Password must be 8-16 characters with at least one uppercase letter and one special character');
  }
  
  // Address validation
  if (userData.address && userData.address.length > 400) {
    errors.push('Address must not exceed 400 characters');
  }
  
  return errors;
};

const validateRating = (rating) => {
  const errors = [];
  
  if (!rating || rating < 1 || rating > 5 || !Number.isInteger(Number(rating))) {
    errors.push('Rating must be an integer between 1 and 5');
  }
  
  return errors;
};

const validateStore = (storeData) => {
  const errors = [];

  // Name validation
  if (!storeData.name || storeData.name.trim().length === 0) {
    errors.push('Store name is required');
  }

  if (storeData.name && storeData.name.length > 255) {
    errors.push('Store name must not exceed 255 characters');
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!storeData.email || !emailRegex.test(storeData.email)) {
    errors.push('Please provide a valid email address');
  }

  // Address validation
  if (storeData.address && storeData.address.length > 400) {
    errors.push('Address must not exceed 400 characters');
  }

  return errors;
};

export { validateUser, validateRating, validateStore };
