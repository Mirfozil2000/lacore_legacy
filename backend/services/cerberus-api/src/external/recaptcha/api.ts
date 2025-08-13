import { BASE_CONFIG } from '@config/base';
import { Injectable } from '@nestjs/common';

@Injectable()
export class RecaptchaApi {
  async verifyByToken(token: string): Promise<boolean> {
    try {
      const response = await fetch(
        `https://www.google.com/recaptcha/api/siteverify?secret=${BASE_CONFIG.RECAPTCHA_TOKEN}&response=${token}`,
      );
      const data = await response.json();

      if (data.score > 0.4) {
        return true;
      }

      return false;
    } catch (err) {
      return true;
    }
  }
}
