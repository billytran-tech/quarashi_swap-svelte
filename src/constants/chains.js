import { NATIVE_TOKEN_ADDRESS } from './native-token-address';
import { TRADE_TYPE } from './trade-type'

export const chains = [
    { 
        id: 1,
        name: 'Ethereum',
        symbol: 'ETH',
        tokens: [
            { 
                id: 1,
                name: 'Ethereum',
                symbol: 'ETH',
                address: NATIVE_TOKEN_ADDRESS,
                decimals: 18
            },
            { 
                id: 2,
                name: 'Rubic',
                symbol: 'RBC',
                address: '0xA4EED63db85311E22dF4473f87CcfC3DaDCFA3E3',
                decimals: 18
            },
            { 
                id: 3,
                name: 'Tether USD',
                symbol: 'USDT',
                address: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
                decimals: 6
            },
        ],
        dexes: [
            {
                id: 1,
                name: 'Uniswap V2',
                type: TRADE_TYPE.UNISWAP_V2
            },
            {
                id: 2,
                name: 'Uniswap V3',
                type: TRADE_TYPE.UNI_SWAP_V3_ETHEREUM
            },
            {
                id: 3,
                name: 'Sushiswap',
                type: TRADE_TYPE.SUSHI_SWAP_ETHEREUM
            },
            {
                id: 4,
                name: '1inch',
                type: TRADE_TYPE.ONE_INCH_ETHEREUM
            },
            {
                id: 5,
                name: '0x',
                type: TRADE_TYPE.ZRX_ETHEREUM
            }
        ]
    },
    { 
        id: 2, 
        name: 'Binance',
        symbol: 'BSC',
        tokens: [
            { 
                id: 1,
                name: 'Binance Coin',
                symbol: 'BNB',
                address: NATIVE_TOKEN_ADDRESS,
                decimals: 18
            },
            { 
                id: 2,
                name: 'Ethereum',
                symbol: 'ETH',
                address: '0x2170Ed0880ac9A755fd29B2688956BD959F933F8',
                decimals: 18
            },
            { 
                id: 3,
                name: 'Rubic',
                symbol: 'BRBC',
                address: '0x8E3BCC334657560253B83f08331d85267316e08a',
                decimals: 18
            }            
        ],
        dexes: [
            {
                id: 1,
                name: 'Pancake Swap',
                type: TRADE_TYPE.PANCAKE_SWAP
            },
            {
                id: 2,
                name: 'Sushiswap',
                type: TRADE_TYPE.SUSHI_SWAP_BSC
            },
            {
                id: 3,
                name: '1inch',
                type: TRADE_TYPE.ONE_INCH_BSC
            }
        ]
    },
    { 
        id: 3, 
        name: 'Polygon',
        tokens: []
    },
    { 
        id: 4, 
        name: 'Near',
        tokens: [] 
    },
    { 
        id: 5, 
        name: 'Aurora',
        tokens: []
    },
    { 
        id: 6,
        name: 'Avalanche',
        tokens: []
    },
    { 
        id: 7,
        name: 'Fantom',
        tokens: []
    },
    { 
        id: 8,
        name: 'Moonriver',
        tokens: []
    },
    { 
        id: 9,
        name: 'Harmony',
        tokens: []
    },
    { 
        id: 10,
        name: 'Solana',
        tokens: []
    },
    { 
        id: 11,
        name: 'Arbitrum',
        tokens: []
    },
]