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
                chain: 'ethereum',
                symbol: 'ETH',
                address: NATIVE_TOKEN_ADDRESS,
                decimals: 18
            },
            { 
                id: 2,
                name: 'Rubic',
                chain: 'ethereum',
                symbol: 'RBC',
                address: '0xa4eed63db85311e22df4473f87ccfc3dadcfa3e3',
                decimals: 18
            },
            { 
                id: 3,
                name: 'Tether USD',
                chain: 'ethereum',
                symbol: 'USDT',
                address: '0xdac17f958d2ee523a2206206994597c13d831ec7',
                decimals: 6
            },
        ],
        dexes: [
            {
                id: 1,
                name: 'Uniswap V2',
                type: TRADE_TYPE.UNISWAP_V2,
                icon: 'uniswap-2.svg'
            },
            {
                id: 2,
                name: 'Uniswap V3',
                type: TRADE_TYPE.UNI_SWAP_V3_ETHEREUM,
                icon: 'uniswap-3.svg'
            },
            {
                id: 3,
                name: 'Sushiswap',
                type: TRADE_TYPE.SUSHI_SWAP_ETHEREUM,
                icon: 'sushiswap.svg'
            },
            {
                id: 4,
                name: '1inch',
                type: TRADE_TYPE.ONE_INCH_ETHEREUM,
                icon: 'oneinch.svg'
            },
            {
                id: 5,
                name: '0x',
                type: TRADE_TYPE.ZRX_ETHEREUM,
                icon: 'zrx.svg'
            }
        ]
    },
    { 
        id: 56, 
        name: 'Binance',
        symbol: 'BSC',
        tokens: [
            { 
                id: 1,
                name: 'Binance Coin',
                chain: 'binance-smart-chain',
                symbol: 'BNB',
                address: NATIVE_TOKEN_ADDRESS,
                decimals: 18
            },
            { 
                id: 2,
                name: 'Ethereum',
                chain: 'binance-smart-chain',
                symbol: 'ETH',
                address: '0x2170ed0880ac9a755fd29b2688956bd959f933f8',
                decimals: 18
            },
            { 
                id: 3,
                name: 'Rubic',
                chain: 'binance-smart-chain',
                symbol: 'BRBC',
                address: '0x55d398326f99059ff775485246999027b3197955',
                decimals: 18
            }            
        ],
        dexes: [
            {
                id: 1,
                name: 'Pancake Swap',
                type: TRADE_TYPE.PANCAKE_SWAP,
                icon: 'pancakeswap.svg'
            },
            {
                id: 2,
                name: 'Sushiswap',
                type: TRADE_TYPE.SUSHI_SWAP_BSC,
                icon: 'sushiswap.svg'
            },
            {
                id: 3,
                name: '1inch',
                type: TRADE_TYPE.ONE_INCH_BSC,
                icon: 'oneinch.svg'
            }
        ]
    },
    { 
        id: 137, 
        name: 'Polygon',
        symbol: 'POLYGON',
        tokens: [
            { 
                id: 1,
                name: 'Matic Network',
                chain: 'polygon',
                symbol: 'MATIC',
                address: NATIVE_TOKEN_ADDRESS,
                decimals: 18
            },
            { 
                id: 2,
                name: 'Rubic (PoS)',
                chain: 'polygon',
                symbol: 'RBC',
                address: '0xc3cffdaf8f3fdf07da6d5e3a89b8723d5e385ff8',
                decimals: 18
            },
            { 
                id: 3,
                name: 'Algebra',
                chain: 'polygon',
                symbol: 'ALGB',
                address: '0x0169ec1f8f639b32eec6d923e24c2a2ff45b9dd6',
                decimals: 18
            }
        ],
        dexes: [
            {
                id: 1,
                name: 'Quick Swap',
                type: TRADE_TYPE.QUICK_SWAP,
                icon: 'quickswap.svg'
            },
            {
                id: 2,
                name: 'Sushiswap',
                type: TRADE_TYPE.SUSHI_SWAP_POLYGON,
                icon: 'sushiswap.svg'
            },
            {
                id: 3,
                name: '1inch',
                type: TRADE_TYPE.ONE_INCH_POLYGON,
                icon: 'oneinch.svg'
            },
            {
                id: 4,
                name: 'Uniswap V3',
                type: TRADE_TYPE.UNI_SWAP_V3_POLYGON,
                icon: 'uniswap-3.svg'
            },
            {
                id: 5,
                name: 'Algebra',
                type: TRADE_TYPE.ALGEBRA,
                icon: 'algebra.svg'
            }
        ]
    },
    /*{ 
        id: 4, 
        name: 'Near',
        tokens: [] 
    },*/
    { 
        id: 1313161554, 
        name: 'Aurora',
        symbol: 'AURORA',
        tokens: [
            { 
                id: 1,
                name: 'aETH',
                chain: 'aurora',
                symbol: 'aETH',
                address: NATIVE_TOKEN_ADDRESS,
                decimals: 18
            },
            { 
                id: 2,
                name: 'aurora',
                chain: 'aurora',
                symbol: 'AURORA',
                address: '0x8bec47865ade3b172a928df8f990bc7f2a3b9f79',
                decimals: 18
            },
            { 
                id: 3,
                name: 'tetherus',
                chain: 'aurora',
                symbol: 'USDT',
                address: '0x4988a896b1227218e4a686fde5eabdcabd91571f',
                decimals: 6
            }
        ],
        dexes: [
            {
                id: 1,
                name: 'Wanna Swap',
                type: TRADE_TYPE.WANNA_SWAP,
                icon: 'wannaswap.svg'
            },
            {
                id: 2,
                name: 'Trisolaris',
                type: TRADE_TYPE.TRISOLARIS,
                icon: 'trisolaris.svg'
            }
        ]
    },
    { 
        id: 43114,
        name: 'Avalanche',
        symbol: 'AVALANCHE',
        tokens: [
            { 
                id: 1,
                name: 'AVAX',
                chain: 'avalanche',
                symbol: 'AVAX',
                address: NATIVE_TOKEN_ADDRESS,
                decimals: 18
            },
            { 
                id: 2,
                name: 'WAVAX',
                chain: 'avalanche',
                symbol: 'WAVAX',
                address: '0xb31f66aa3c1e785363f0875a1b74e27b85fd66c7',
                decimals: 18
            },
            { 
                id: 3,
                name: 'Wrapped ETH',
                chain: 'avalanche',
                symbol: 'WETH.e',
                address: '0x49d5c2bdffac6ce2bfdb6640f4f80f226bc10bab',
                decimals: 18
            }
        ],
        dexes: [
            {
                id: 1,
                name: 'Joe',
                type: TRADE_TYPE.JOE,
                icon: 'joe.svg'
            },
            {
                id: 2,
                name: 'Pangolin',
                type: TRADE_TYPE.PANGOLIN,
                icon: 'pangolin.svg'
            },
            {
                id: 3,
                name: 'Sushiswap',
                type: TRADE_TYPE.SUSHI_SWAP_AVALANCHE,
                icon: 'sushiswap.svg'
            }
        ]
    },
    { 
        id: 250,
        name: 'Fantom',
        symbol: 'FANTOM',
        tokens: [
            { 
                id: 1,
                name: 'Fantom',
                chain: 'fantom',
                symbol: 'FTM',
                address: NATIVE_TOKEN_ADDRESS,
                decimals: 18
            },
            { 
                id: 2,
                name: 'Wrapped Fantom',
                chain: 'fantom',
                symbol: 'WFTM',
                address: '0x21be370d5312f44cb42ce377bc9b8a0cef1a4c83',
                decimals: 18
            },
            { 
                id: 3,
                name: 'SpiritSwap Token',
                chain: 'fantom',
                symbol: 'SPIRIT',
                address: '0x5cc61a78f164885776aa610fb0fe1257df78e59b',
                decimals: 18
            }
        ],
        dexes: [
            {
                id: 1,
                name: 'Spirit Swap',
                type: TRADE_TYPE.SPIRIT_SWAP,
                icon: 'spiritswap.svg'
            },
            {
                id: 2,
                name: 'Spooky Swap',
                type: TRADE_TYPE.SPOOKY_SWAP,
                icon: 'spookyswap.svg'
            },
            {
                id: 3,
                name: 'Sushiswap',
                type: TRADE_TYPE.SUSHI_SWAP_FANTOM,
                icon: 'sushiswap.svg'
            }
        ]
    },
    { 
        id: 1285,
        name: 'Moonriver',
        symbol: 'MOONRIVER',
        tokens: [
            { 
                id: 1,
                name: 'MOVR',
                chain: 'moonriver',
                symbol: 'MOVR',
                address: NATIVE_TOKEN_ADDRESS,
                decimals: 18
            },
            { 
                id: 2,
                name: 'USD Coin',
                chain: 'moonriver',
                symbol: 'USDC',
                address: '0xe3f5a90f9cb311505cd691a46596599aa1a0ad7d',
                decimals: 6
            },
            { 
                id: 3,
                name: 'Binance-Peg BUSD Token',
                chain: 'moonriver',
                symbol: 'BUSD',
                address: '0x5d9ab5522c64e1f6ef5e3627eccc093f56167818',
                decimals: 18
            }
        ],
        dexes: [
            {
                id: 1,
                name: 'Solarbeam',
                type: TRADE_TYPE.SOLAR_BEAM,
                icon: 'solarbeam.svg'
            },
            {
                id: 2,
                name: 'Sushiswap',
                type: TRADE_TYPE.SUSHI_SWAP_MOONRIVER,
                icon: 'sushiswap.svg'
            }
        ]
    },
    { 
        id: 1666600000,
        name: 'Harmony',
        symbol: 'HARMONY',
        tokens: [
            { 
                id: 1,
                name: 'ONE',
                chain: 'harmony',
                symbol: 'ONE',
                address: NATIVE_TOKEN_ADDRESS,
                decimals: 18
            },
            { 
                id: 2,
                name: 'USD Coin',
                chain: 'harmony',
                symbol: '1USDC',
                address: '0x985458e523db3d53125813ed68c274899e9dfab4',
                decimals: 6
            },
            { 
                id: 3,
                name: 'ETH',
                chain: 'harmony',
                symbol: '1ETH',
                address: '0x6983d1e6def3690c4d616b13597a09e6193ea013',
                decimals: 18
            }
        ],
        dexes: [
            {
                id: 1,
                name: 'Sushiswap',
                type: TRADE_TYPE.SUSHI_SWAP_HARMONY,
                icon: 'sushiswap.svg'
            },
            {
                id: 2,
                name: 'Viper Swap',
                type: TRADE_TYPE.VIPER_SWAP,
                icon: 'viperswap.svg'
            }
        ]
    },
    /*{ 
        id: 10,
        name: 'Solana',
        tokens: []
    },*/
    { 
        id: 42161,
        name: 'Arbitrum',
        symbol: 'ARBITRUM',
        tokens: [
            { 
                id: 1,
                name: 'AETH',
                chain: 'arbitrum',
                symbol: 'AETH',
                address: NATIVE_TOKEN_ADDRESS,
                decimals: 18
            },
            { 
                id: 2,
                name: 'USD Coin Arb1',
                chain: 'arbitrum',
                symbol: 'USDC',
                address: '0xff970a61a04b1ca14834a43f5de4533ebddb5cc8',
                decimals: 6
            },
            { 
                id: 3,
                name: 'Tether USD',
                chain: 'arbitrum',
                symbol: 'USDT',
                address: '0xfd086bc7cd5c481dcc9c85ebe478a1c0b69fcbb9',
                decimals: 6
            }
        ],
        dexes: [
            {
                id: 1,
                name: 'Uniswap V3',
                type: TRADE_TYPE.UNI_SWAP_V3_ARBITRUM,
                icon: 'uniswap-3.svg'
            },
            {
                id: 2,
                name: 'Sushiswap',
                type: TRADE_TYPE.SUSHI_SWAP_ARBITRUM,
                icon: 'sushiswap.svg'
            },
            {
                id: 3,
                name: '1inch',
                type: TRADE_TYPE.ONE_INCH_ARBITRUM,
                icon: 'oneinch.svg'
            }
        ]
    },
]