const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// Rejects any control characters (\x00-\x1F, \x7F) including \r and \n in single-line inputs
const CONTROL_CHARS_REGEX = /[\x00-\x1F\x7F]/

export function validateContact({ name, email, message }) {
  const nameClean = (name || '').trim()
  const emailClean = (email || '').trim()
  const messageClean = (message || '').trim()

  if (!nameClean || nameClean.length > 100 || CONTROL_CHARS_REGEX.test(nameClean)) {
    return { valid: false, error: 'Please enter a valid name (1-100 characters, no line breaks).' }
  }

  if (!emailClean || emailClean.length > 100 || CONTROL_CHARS_REGEX.test(emailClean) || !EMAIL_REGEX.test(emailClean)) {
    return { valid: false, error: 'Please enter a valid email address.' }
  }

  if (!messageClean || messageClean.length > 2000) {
    return { valid: false, error: 'Please enter a message (1-2000 characters).' }
  }

  return {
    valid: true,
    data: {
      name: nameClean,
      email: emailClean,
      message: messageClean,
    },
  }
}
