/**
 * Formats a user's name to "First name L." format (with a period!)
 */
export const formatUserName = (userData) => {
  if (!userData) return 'Unknown';
  
  const { firstName, lastName, userName, displayName } = userData;
  
  // 1. If we have firstName, use the "full first name, last initial + period" format
  if (firstName) {
    if (lastName && lastName.trim()) {
      const lastInitial = lastName.trim().charAt(0).toUpperCase();
      return `${firstName} ${lastInitial}.`; // 🔥 ADDED PERIOD HERE
    } else {
      return firstName;
    }
  }
  
  // 2. Fallback: If we have a userName like "Kaolas Kaolas", split it
  if (userName) {
    const parts = userName.trim().split(' ');
    if (parts.length > 1) {
      return `${parts[0]} ${parts[1].charAt(0).toUpperCase()}.`; // 🔥 ADDED SPLIT & PERIOD
    }
    return userName;
  }

  // 3. Fallback to displayName
  if (displayName) {
    return displayName;
  }
  
  return 'Unknown';
};

/**
 * Formats a user's full name (for admin/backoffice use)
 */
export const formatFullName = (userData) => {
  if (!userData) return 'Unknown';
  
  const { firstName, lastName, displayName } = userData;
  
  if (firstName && lastName) {
    return `${firstName} ${lastName}`.trim();
  } else if (firstName) {
    return firstName;
  } else if (displayName) {
    return displayName;
  }
  
  return 'Unknown';
};