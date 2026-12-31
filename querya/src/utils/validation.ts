const ALLOWED_FILE_TYPES = ['application/pdf', 'image/png', 'image/jpeg'];
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export function sanitizeInput(value: string): string {
  return value.replace(/[<>]/g, '').trim();
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  return /^[+\d\s()-]{7,20}$/.test(phone.trim());
}

export function validateFileUpload(file: File): string | null {
  if (!ALLOWED_FILE_TYPES.includes(file.type)) {
    return `"${file.name}" is not a supported file type. Allowed: PDF, PNG, JPG.`;
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return `"${file.name}" exceeds the 5 MB file size limit.`;
  }
  return null;
}
