
// A constant for the initialization vector length (12 bytes is recommended for AES-GCM)
const IV_LENGTH = 12;
const ALGORITHM = 'AES-GCM';

/**
 * Generates a new AES-GCM cryptographic key.
 * @returns {Promise<CryptoKey>} A promise that resolves with the generated key.
 */
export const generateKey = async (): Promise<CryptoKey> => {
  return window.crypto.subtle.generateKey(
    {
      name: ALGORITHM,
      length: 256, // Key length in bits (256 is strong)
    },
    true, // Key is extractable
    ['encrypt', 'decrypt'] // Key can be used for both encryption and decryption
  );
};

/**
 * Exports a CryptoKey into a Base64 encoded string for storage or transport.
 * @param {CryptoKey} key The key to export.
 * @returns {Promise<string>} A promise that resolves with the Base64 string representation of the key.
 */
export const exportKey = async (key: CryptoKey): Promise<string> => {
  const jwk = await window.crypto.subtle.exportKey('jwk', key);
  return btoa(JSON.stringify(jwk));
};

/**
 * Imports a Base64 encoded key string back into a CryptoKey object.
 * @param {string} keyString The Base64 encoded key string.
 * @returns {Promise<CryptoKey>} A promise that resolves with the imported CryptoKey.
 */
export const importKey = async (keyString: string): Promise<CryptoKey> => {
  try {
    const jwk = JSON.parse(atob(keyString));
    return await window.crypto.subtle.importKey(
      'jwk',
      jwk,
      {
        name: ALGORITHM,
      },
      true, // Key is extractable
      ['encrypt', 'decrypt']
    );
  } catch (e) {
    console.error("Failed to import key:", e);
    throw new Error("Invalid key format.");
  }
};

/**
 * Encrypts a file using AES-GCM.
 * The Initialization Vector (IV) is prepended to the encrypted data.
 * @param {File} file The file to encrypt.
 * @param {string} keyString The Base64 key string.
 * @returns {Promise<ArrayBuffer>} A promise that resolves with the encrypted data as an ArrayBuffer.
 */
export const encryptFile = async (file: File, keyString: string): Promise<ArrayBuffer> => {
  const key = await importKey(keyString);
  const fileBuffer = await file.arrayBuffer();
  
  // Generate a random IV for each encryption
  const iv = window.crypto.getRandomValues(new Uint8Array(IV_LENGTH));
  
  const encryptedData = await window.crypto.subtle.encrypt(
    {
      name: ALGORITHM,
      iv: iv,
    },
    key,
    fileBuffer
  );

  // Prepend the IV to the encrypted data for use during decryption
  const resultBuffer = new Uint8Array(iv.length + encryptedData.byteLength);
  resultBuffer.set(iv, 0);
  resultBuffer.set(new Uint8Array(encryptedData), iv.length);

  return resultBuffer.buffer;
};

/**
 * Decrypts data using AES-GCM.
 * It assumes the IV is prepended to the encrypted file data.
 * @param {File} encryptedFile The encrypted file to decrypt.
 * @param {string} keyString The Base64 key string.
 * @returns {Promise<ArrayBuffer>} A promise that resolves with the decrypted data as an ArrayBuffer.
 */
export const decryptFile = async (encryptedFile: File, keyString:string): Promise<ArrayBuffer> => {
  const key = await importKey(keyString);
  const fileBuffer = await encryptedFile.arrayBuffer();

  if (fileBuffer.byteLength < IV_LENGTH) {
    throw new Error("Encrypted file is too short to be valid.");
  }

  const fileBytes = new Uint8Array(fileBuffer);

  // Extract the IV and the encrypted data
  const iv = fileBytes.slice(0, IV_LENGTH);
  const data = fileBytes.slice(IV_LENGTH);

  // The decrypt function will throw an error if the key is incorrect or the data is tampered with
  return window.crypto.subtle.decrypt(
    {
      name: ALGORITHM,
      iv: iv,
    },
    key,
    data
  );
};
