import { writable } from 'svelte/store'
import { chains } from './constants/chains';

export const menu = writable('swaps')
export const rubicSDK = writable(null)
export const storeWalletProvider = writable(null)
export const walletAddress = writable(null)

export const selectChain = writable(
    {
        fromTo: 'from',
        chain: chains[0]
    }
)

export const tokens = writable({
    tokens: [],
    page: 0,
    isEnd: false
})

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
        dexes: [],
        dex: null,
        crossTrade: null,
        status: 0,
        hash: null
    }
)

export const tradeSetting = writable(
    {
        auto_slippage_tolerance: true,
        slippage_tolerance_swaps: 2,
        slippage_tolerance_multichain: 4,
        transaction_deadline: 20,
        disable_multihops: true,
        auto_refresh: false
    }
)

export const isLoading = writable(false)
export const isTokenLoading = writable(false)
export const alert = writable('')
export const isApproveSwap = writable(true)
export const isFavoriteToken = writable(false)

export const web3Modal = writable(null)
export const web3 = writable(null)
