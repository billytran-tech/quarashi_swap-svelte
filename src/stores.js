import { writable } from 'svelte/store'
import { chains } from './constants/chains';

export const menu = writable('swaps')
export const rubicSDK = writable(null)
export const storeWalletProvider = writable(null)

export const selectChain = writable(
    {
        fromTo: 'from',
        chain: chains[0]
    }
)

export const swapInfo = writable(
    {
        fromChain: chains[0],
        fromToken: null,
        fromAmount: 0,
        fromPrice: 0,
        toChain: chains[0],
        toToken: null,
        toAmount: 0,
        toPrice: 0,
        dex: chains[0].dexes[0]
    }
)