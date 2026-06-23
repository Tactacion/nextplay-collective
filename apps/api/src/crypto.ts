import { createCipheriv, createDecipheriv, randomBytes } from 'crypto';
import { env } from './env';

const ALGORITHM = 'aes-256-gcm';
const IV_LENGTH = 16;
const TAG_LENGTH = 16;
const KEY_LENGTH = 32;

// Convert hex string to Buffer
function hexToBuffer(hex: string): Buffer {
  return Buffer.from(hex, 'hex');
}

// Get the encryption key from env
function getKey(): Buffer {
  return hexToBuffer(env.FIELD_ENCRYPTION_KEY);
}

/**
 * Encrypt a plaintext field using AES-256-GCM.
 * Returns a packed string: "iv:tag:ciphertext" all base64-encoded for safe storage.
 */
export function encryptField(plain: string): string {
  const key = getKey();
  const iv = randomBytes(IV_LENGTH);
  const cipher = createCipheriv(ALGORITHM, key, iv);

  let encrypted = cipher.update(plain, 'utf8', 'hex');
  encrypted += cipher.final('hex');

  const tag = cipher.getAuthTag();

  // Pack: "base64(iv):base64(tag):base64(ciphertext)"
  const packed = [
    iv.toString('base64'),
    tag.toString('base64'),
    Buffer.from(encrypted, 'hex').toString('base64'),
  ].join(':');

  return packed;
}

/**
 * Decrypt a packed field encrypted by encryptField().
 * Returns plaintext or null if input is null/invalid.
 */
export function decryptField(packed: string | null): string | null {
  if (!packed) {
    return null;
  }

  try {
    const key = getKey();
    const parts = packed.split(':');

    if (parts.length !== 3) {
      console.warn('Invalid packed ciphertext format (expected 3 parts)');
      return null;
    }

    const iv = Buffer.from(parts[0], 'base64');
    const tag = Buffer.from(parts[1], 'base64');
    const ciphertext = Buffer.from(parts[2], 'base64');

    const decipher = createDecipheriv(ALGORITHM, key, iv);
    decipher.setAuthTag(tag);

    let decrypted = decipher.update(ciphertext, undefined, 'utf8');
    decrypted += decipher.final('utf8');

    return decrypted;
  } catch (error) {
    console.warn('Failed to decrypt field:', error);
    return null;
  }
}
