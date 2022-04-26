import { writable } from 'svelte/store'
import { chains } from './chains';

export const menu = writable('swaps')
export const rubicSDK = writable(null)
export const storeWalletProvider = writable(null)
export const storeChains = writable(chains)

export const selectChain = writable(
    {
        fromTo: 'from',
        chain: 'Ethereum'
    }
)

export const swapInfo = writable(
    {
        fromChain: 'Ethereum',
        fromToken: '',
        toChain: 'Ethereum',
        toToken: '',
    }
)