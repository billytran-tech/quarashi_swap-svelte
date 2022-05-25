import { NATIVE_TOKEN_ADDRESS } from './native-token-address';
import { TRADE_TYPE } from './trade-type'

export const chains = [
    { 
        id: 1,
        network: 'ethereum',
        label: 'Ethereum',
        symbol: 'ETH',
        scan_url: 'https://etherscan.io',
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
        network: 'binance-smart-chain', 
        label: 'Binance',
        symbol: 'BSC',
        scan_url: 'https://bscscan.com',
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
        network: 'polygon', 
        label: 'Polygon',
        symbol: 'POLYGON',
        scan_url: 'https://polygonscan.com',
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
        network: 'aurora', 
        label: 'Aurora',
        symbol: 'AURORA',
        scan_url: 'https://aurorascan.dev',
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
        network: 'avalanche',
        label: 'Avalanche',
        symbol: 'AVALANCHE',
        scan_url: 'https://avascan.info/blockchain/c',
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
        network: 'fantom',
        label: 'Fantom',
        symbol: 'FANTOM',
        scan_url: 'https://ftmscan.com',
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
        network: 'moonriver',
        label: 'Moonriver',
        symbol: 'MOONRIVER',
        scan_url: 'https://moonriver.moonscan.io',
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
        network: 'harmony',
        label: 'Harmony',
        symbol: 'HARMONY',
        scan_url: 'https://explorer.harmony.one',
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
        network: 'arbitrum',
        label: 'Arbitrum',
        symbol: 'ARBITRUM',
        scan_url: 'https://arbiscan.io',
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