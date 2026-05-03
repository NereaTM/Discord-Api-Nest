import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as CryptoJS from 'crypto-js';

@Injectable()
export class EncryptionService {
  private readonly key: string;

  constructor(private readonly config: ConfigService) {
    this.key = this.config.get<string>('ENCRYPTION_KEY')!;
  }

  // Cifra el texto antes de guardarlo en BD
  encrypt(text: string): string {
    return CryptoJS.AES.encrypt(text, this.key).toString();
  }

  // Descifra el texto al leerlo de BD
  decrypt(cipherText: string): string {
    const bytes = CryptoJS.AES.decrypt(cipherText, this.key);
    return bytes.toString(CryptoJS.enc.Utf8);
  }
}