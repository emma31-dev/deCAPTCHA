import { DeCAPTCHAError, DeCAPTCHAErrorCode } from '../types';

export function createWagmiAdapter(wagmiHooks: {
  useSigner?: () => any;
  useAccount?: () => any;
  useSignMessage?: () => any;
}) {
  return {
    useWagmiCaptcha: (verifyCallback: () => Promise<boolean>) => {
      const signer = wagmiHooks.useSigner?.();
      const account = wagmiHooks.useAccount?.();
      const signMessage = wagmiHooks.useSignMessage?.();

      const protectedSignMessage = async (message: string) => {
        const isVerified = await verifyCallback();
        
        if (!isVerified) {
          throw new DeCAPTCHAError(
            'CAPTCHA verification required',
            DeCAPTCHAErrorCode.VERIFICATION_FAILED
          );
        }

        if (!signMessage) {
          throw new DeCAPTCHAError(
            'Sign message hook not available',
            DeCAPTCHAErrorCode.SIGNER_UNAVAILABLE
          );
        }

        return signMessage.signMessage({ message });
      };

      const protectedTransaction = async (tx: any) => {
        const isVerified = await verifyCallback();
        
        if (!isVerified) {
          throw new DeCAPTCHAError(
            'CAPTCHA verification required before transaction',
            DeCAPTCHAErrorCode.VERIFICATION_FAILED
          );
        }

        if (!signer?.data) {
          throw new DeCAPTCHAError(
            'Signer not available',
            DeCAPTCHAErrorCode.SIGNER_UNAVAILABLE
          );
        }

        return signer.data.sendTransaction(tx);
      };

      return {
        signer: signer?.data,
        address: account?.address,
        isConnected: !!account?.address,
        signMessage: protectedSignMessage,
        sendTransaction: protectedTransaction,
      };
    },
  };
}

export function withCaptchaProtection(
  contractMethod: Function,
  verifyCallback: () => Promise<boolean>
) {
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
