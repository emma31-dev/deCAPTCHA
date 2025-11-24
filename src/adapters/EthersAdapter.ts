import { DeCAPTCHAError, DeCAPTCHAErrorCode } from '../types';

export class EthersAdapter {
  constructor(private signer: any) {
    if (!signer) {
      throw new DeCAPTCHAError(
        'Signer is required for EthersAdapter',
        DeCAPTCHAErrorCode.SIGNER_UNAVAILABLE
      );
    }
  }

  async getAddress(): Promise<string> {
    try {
      return await this.signer.getAddress();
    } catch (error) {
      throw new DeCAPTCHAError(
        'Failed to get address from signer',
        DeCAPTCHAErrorCode.WEB3_NOT_CONNECTED,
        error
      );
    }
  }

  async signMessage(message: string): Promise<string> {
    try {
      return await this.signer.signMessage(message);
    } catch (error) {
      throw new DeCAPTCHAError(
        'Failed to sign message',
        DeCAPTCHAErrorCode.SIGNER_UNAVAILABLE,
        error
      );
    }
  }

  async interceptTransaction(
    tx: any,
    verifyCallback: () => Promise<boolean>
  ): Promise<any> {
    const isVerified = await verifyCallback();
    
    if (!isVerified) {
      throw new DeCAPTCHAError(
        'CAPTCHA verification required before transaction',
        DeCAPTCHAErrorCode.VERIFICATION_FAILED
      );
    }

    try {
      return await this.signer.sendTransaction(tx);
    } catch (error) {
      throw new DeCAPTCHAError(
        'Transaction failed',
        DeCAPTCHAErrorCode.WEB3_NOT_CONNECTED,
        error
      );
    }
  }

  withCaptchaProtection(contractMethod: Function, verifyCallback: () => Promise<boolean>) {
    return async (...args: any[]) => {
      const isVerified = await verifyCallback();
      
      if (!isVerified) {
        throw new DeCAPTCHAError(
          'CAPTCHA verification required',
          DeCAPTCHAErrorCode.VERIFICATION_FAILED
        );
      }

      return contractMethod(...args);
    };
  }
}
