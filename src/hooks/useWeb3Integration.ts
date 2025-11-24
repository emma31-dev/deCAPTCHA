import { useState, useEffect } from 'react';
import { Web3State } from '../types';

export function useWeb3Integration(signer?: any) {
  const [web3State, setWeb3State] = useState<Web3State>({
    signer: null,
    address: null,
    isConnected: false,
    siweSession: null,
    didCredential: null,
  });

  useEffect(() => {
    if (signer) {
      const updateWeb3State = async () => {
        try {
          let address: string | null = null;
          
          if (signer.getAddress) {
            address = await signer.getAddress();
          } else if (signer.address) {
            address = signer.address;
          }

          setWeb3State({
            signer,
            address,
            isConnected: !!address,
            siweSession: null,
            didCredential: null,
          });
        } catch (error) {
          console.error('Failed to get Web3 address:', error);
          setWeb3State({
            signer,
            address: null,
            isConnected: false,
            siweSession: null,
            didCredential: null,
          });
        }
      };

      updateWeb3State();
    } else {
      setWeb3State({
        signer: null,
        address: null,
        isConnected: false,
        siweSession: null,
        didCredential: null,
      });
    }
  }, [signer]);

  return web3State;
}
