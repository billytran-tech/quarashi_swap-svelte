import { NATIVE_TOKEN_ADDRESS } from './native-token-address';
import { TRADE_TYPE } from './trade-type'

export const chains = [
    { 
        id: 1,
        network: 'ethereum',
        label: 'Ethereum',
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
            { 
                id: 4,
                name: 'Uniswap',
                chain: 'ethereum',
                symbol: 'UNI',
                address: '0x1f9840a85d5af5bf1d1762f925bdaddc4201f984',
                decimals: 18
            },
            { 
                id: 5,
                name: 'ChainLink Token',
                chain: 'ethereum',
                symbol: 'LINK',
                address: '0x514910771af9ca656af840dff83e8264ecf986ca',
                decimals: 18
            },
            { 
                id: 6,
                name: 'USD Coin',
                chain: 'ethereum',
                symbol: 'USDC',
                address: '0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48',
                decimals: 6
            },
            { 
                id: 7,
                name: 'Wrapped BTC',
                chain: 'ethereum',
                symbol: 'WBTC',
                address: '0x2260fac5e5542a773aa44fbcfedf7c193bc2c599',
                decimals: 8
            },
            { 
                id: 8,
                name: 'Binance USD',
                chain: 'ethereum',
                symbol: 'BUSD',
                address: '0x4fabb145d64652a948d72533023f6e7a623c7c53',
                decimals: 18
            },
            { 
                id: 9,
                name: 'Compound USD COin',
                chain: 'ethereum',
                symbol: 'cUSDC',
                address: '0x39aa39c021dfbae8fac545936693ac917d5e7563',
                decimals: 8
            },
            { 
                id: 10,
                name: 'OKB',
                chain: 'ethereum',
                symbol: 'OKB',
                address: '0x75231f58b43240c9718dd58b4967c5114342a86c',
                decimals: 18
            },
            { 
                id: 11,
                name: 'Aave Token',
                chain: 'ethereum',
                symbol: 'AAVE',
                address: '0x7fc66500c84a76ad7e9c93437bfc5ac33e2ddae9',
                decimals: 18
            },
            { 
                id: 12,
                name: 'Compound Ether',
                chain: 'ethereum',
                symbol: 'cETH',
                address: '0x4ddc2d193948926d02f9b1fe9e1daa0718270ed5',
                decimals: 8
            },
            { 
                id: 13,
                name: 'Binance Wrapped BTC',
                chain: 'ethereum',
                symbol: 'BBTC',
                address: '0x9be89d2a4cd102d8fecc6bf9da793be995c22541',
                decimals: 8
            },
            { 
                id: 14,
                name: 'Binance Wrapped BCH',
                chain: 'ethereum',
                symbol: 'BBCH',
                address: '0x85c4edc43724e954e5849caaab61a26a9cb65f1b',
                decimals: 8
            },
            { 
                id: 15,
                name: 'Binance Wrapped FIL',
                chain: 'ethereum',
                symbol: 'BFIL',
                address: '0x8e16bf47065fe843a82f4399baf5abac4e0822b7',
                decimals: 18
            },
            { 
                id: 16,
                name: 'The Force Token',
                chain: 'ethereum',
                symbol: 'FOR',
                address: '0x1fcdce58959f536621d76f5b7ffb955baa5a672f',
                decimals: 18
            },
            { 
                id: 17,
                name: 'BandToken',
                chain: 'ethereum',
                symbol: 'BAND',
                address: '0xba11d00c5f74255f56a5e366f4f77f5a186d7f55',
                decimals: 18
            },
            { 
                id: 18,
                name: 'Wrapped Wish',
                chain: 'ethereum',
                symbol: 'WWish',
                address: '0xd123575d94a7ad9bff3ad037ae9d4d52f41a7518',
                decimals: 8
            },
            { 
                id: 19,
                name: 'Hokkaidu lnu',
                chain: 'ethereum',
                symbol: 'HOKK',
                address: '0xc40af1e4fecfa05ce6bab79dcd8b373d2e436c4e',
                decimals: 18
            },
            { 
                id: 20,
                name: 'Dogelon',
                chain: 'ethereum',
                symbol: 'ELON',
                address: '0x761d38e5ddf6ccf6cf7c55759d5210750b5d60f3',
                decimals: 18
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
        network: 'binance-smart-chain', 
        label: 'Binance',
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
                address: '0x8e3bcc334657560253b83f08331d85267316e08a',
                decimals: 18
            },
            { 
                id: 4,
                name: 'Binance-Peg BUSD-T',
                chain: 'binance-smart-chain',
                symbol: 'BUSD-T',
                address: '0x55d398326f99059ff775485246999027b3197955',
                decimals: 18
            },
            { 
                id: 5,
                name: 'ChainLink Token',
                chain: 'binance-smart-chain',
                symbol: 'LINK',
                address: '0xf8a0bf9cf54bb92f17374d9e9a321e6a111a51bd',
                decimals: 18
            },
            { 
                id: 6,
                name: 'USD Coin',
                chain: 'binance-smart-chain',
                symbol: 'USDC',
                address: '0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d',
                decimals: 18
            },
            { 
                id: 7,
                name: 'DogeBonk.com',
                chain: 'binance-smart-chain',
                symbol: 'DOBO',
                address: '0xae2df9f730c54400934c06a17462c41c08a06ed8',
                decimals: 9
            },
            { 
                id: 8,
                name: 'BTCB Token',
                chain: 'binance-smart-chain',
                symbol: 'BTCB',
                address: '0x7130d2a12b9bcbfae4f2634d864a1ee1ce3ead9c',
                decimals: 18
            },
            { 
                id: 9,
                name: 'Dai Token',
                chain: 'binance-smart-chain',
                symbol: 'DAI',
                address: '0x1af3f329e8be154074d8769d1ffa4ee058b1dbc3',
                decimals: 18
            },
            { 
                id: 10,
                name: 'PancakeSwap Token',
                chain: 'binance-smart-chain',
                symbol: 'Cake',
                address: '0x0e09fabb73bd3ade0a17ecc321fd13a19e81ce82',
                decimals: 18
            },
            { 
                id: 11,
                name: 'Venus',
                chain: 'binance-smart-chain',
                symbol: 'XVS',
                address: '0xcf6bb5389c92bdda8a3747ddb454cb7a64626c63',
                decimals: 18
            },
            { 
                id: 12,
                name: 'Royal Protocol',
                chain: 'binance-smart-chain',
                symbol: 'ROY',
                address: '0xdce27d41b4ff72b55a876c621f5a5fef8537c99d',
                decimals: 18
            },
            { 
                id: 13,
                name: 'UltraSafe',
                chain: 'binance-smart-chain',
                symbol: 'ULTRA',
                address: '0x0b3f42481c228f70756dbfa0309d3ddc2a5e0f6a',
                decimals: 9
            },
            { 
                id: 14,
                name: 'KmonCoin',
                chain: 'binance-smart-chain',
                symbol: 'KMON',
                address: '0xc732b6586a93b6b7cf5fed3470808bc74998224d',
                decimals: 18
            },
            { 
                id: 15,
                name: 'Wrapped BNB',
                chain: 'binance-smart-chain',
                symbol: 'WBNB',
                address: '0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c',
                decimals: 18
            },
            { 
                id: 16,
                name: 'French connection finance',
                chain: 'binance-smart-chain',
                symbol: 'FCF',
                address: '0x4673f018cc6d401aad0402bdbf2abcbf43dd69f3',
                decimals: 18
            },
            { 
                id: 17,
                name: 'Investdex',
                chain: 'binance-smart-chain',
                symbol: 'INVEST',
                address: '0x853a8ab1c365ea54719eb13a54d6b22f1fbe7feb',
                decimals: 18
            },
            /*{ 
                id: 18,
                name: 'PulsarToken',
                chain: 'binance-smart-chain',
                symbol: '$Pulsar',
                address: '',
                decimals: 0
            },*/
            { 
                id: 19,
                name: 'FlokiBonk',
                chain: 'binance-smart-chain',
                symbol: 'FLOBO',
                address: '0x9d3e14b607b2f569cfafe29af71e811d7e575cfe',
                decimals: 9
            },
            { 
                id: 20,
                name: 'Decentra-Lotto',
                chain: 'binance-smart-chain',
                symbol: 'DELO',
                address: '0xc91b4aa7e5c247cb506e112e7fedf6af7077b90a',
                decimals: 9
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
        network: 'polygon', 
        label: 'Polygon',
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
            },
            { 
                id: 4,
                name: 'Wrapped Ether',
                chain: 'polygon',
                symbol: 'WETH',
                address: '0x7ceb23fd6bc0add59e62ac25578270cff1b9f619',
                decimals: 18
            },
            { 
                id: 5,
                name: 'USD Coin(PoS)',
                chain: 'polygon',
                symbol: 'USDC',
                address: '0x2791bca1f2de4661ed88a30c99a7a9449aa84174',
                decimals: 6
            },
            { 
                id: 6,
                name: '(PoS) Tether USD',
                chain: 'polygon',
                symbol: 'USDT',
                address: '0xc2132d05d31c914a87c6611c10748aeb04b58e8f',
                decimals: 6
            },
            { 
                id: 7,
                name: 'Quickswap',
                chain: 'polygon',
                symbol: 'QUICK',
                address: '0x831753dd7087cac61ab5644b308642cc1c33dc13',
                decimals: 18
            },
            { 
                id: 8,
                name: '(PoS) Wrapped BTC',
                chain: 'polygon',
                symbol: 'WBTC',
                address: '0x1bfd67037b42cf73acf2047067bd4f2c47d9bfd6',
                decimals: 8
            },
            { 
                id: 9,
                name: '(PoS) Dai Stablecoin',
                chain: 'polygon',
                symbol: 'DAI',
                address: '0x8f3cf7ad23cd3cadbd9735aff958023239c6a063',
                decimals: 18
            },
            { 
                id: 10,
                name: 'DeFi11',
                chain: 'polygon',
                symbol: 'D11',
                address: '0xc58158c14d4757ef36ce25e493758f2fceedec5d',
                decimals: 18
            },
            { 
                id: 11,
                name: 'Wrapped Matic',
                chain: 'polygon',
                symbol: 'WMATIC',
                address: '0x0d500b1d8e8ef31e21c99d1db9a6444d3adf1270',
                decimals: 18
            },
            /*{ 
                id: 12,
                name: 'Opacity (PoS)',
                chain: 'polygon',
                symbol: 'OPCT',
                address: '',
                decimals: 0
            },*/
            { 
                id: 13,
                name: 'ONE',
                chain: 'polygon',
                symbol: 'ONE',
                address: '0x6b7a87899490ece95443e979ca9485cbe7e71522',
                decimals: 18
            },
            { 
                id: 14,
                name: 'Iris',
                chain: 'polygon',
                symbol: 'IRIS',
                address: '0xdab35042e63e93cc8556c9bae482e5415b5ac4b1',
                decimals: 18
            },
            /*{ 
                id: 15,
                name: 'Phoenix Token (PoS)',
                chain: 'polygon',
                symbol: 'PHX',
                address: '',
                decimals: 0
            },*/
            { 
                id: 16,
                name: 'Mimir Token',
                chain: 'polygon',
                symbol: 'MIMIR',
                address: '0xd1790c5435b9fb7c9444c749cefe53d40d751eac',
                decimals: 18
            },
            { 
                id: 17,
                name: 'Digible',
                chain: 'polygon',
                symbol: 'DIGI',
                address: '0x4d8181f051e617642e233be09cea71cc3308ffd4',
                decimals: 18
            },
            { 
                id: 18,
                name: 'CremePieSwap',
                chain: 'polygon',
                symbol: 'CPIE',
                address: '0xfad70fd116559914240fab82b0078c4e82a6a1b8',
                decimals: 18
            },
            { 
                id: 19,
                name: 'Moonwolf.io',
                chain: 'polygon',
                symbol: 'WOLF',
                address: '0x8f18dc399594b451eda8c5da02d0563c0b2d0f16',
                decimals: 9
            },
            { 
                id: 20,
                name: 'Fish',
                chain: 'polygon',
                symbol: 'FISH',
                address: '0x3a3df212b7aa91aa0402b9035b098891d276572b',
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
        network: 'aurora', 
        label: 'Aurora',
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
            },
            { 
                id: 4,
                name: 'wrapped near fungible token',
                chain: 'aurora',
                symbol: 'wNEAR',
                address: '0xc42c30ac6cc15fac9bd938618bcaa1a1fae8501d',
                decimals: 18
            },
            { 
                id: 5,
                name: 'usd coin',
                chain: 'aurora',
                symbol: 'USDC',
                address: '0xb12bfca5a55806aaf64e99521918a4bf0fc40802',
                decimals: 6
            },
            { 
                id: 6,
                name: 'dai stablecoin',
                chain: 'aurora',
                symbol: 'DAI',
                address: '0xe3520349f477a5f6eb06107066048508498a291b',
                decimals: 18
            },
            { 
                id: 7,
                name: 'wrapped btc',
                chain: 'aurora',
                symbol: 'WBTC',
                address: '0xf4eb217ba2454613b15dbdea6e5f22276410e89e',
                decimals: 8
            },
            { 
                id: 8,
                name: 'allbridge',
                chain: 'aurora',
                symbol: 'ABR',
                address: '0x2bae00c8bc1868a5f7a216e881bae9e662630111',
                decimals: 8
            },
            { 
                id: 9,
                name: 'ust terra',
                chain: 'aurora',
                symbol: 'atUST',
                address: '0x5ce9f0b6afb36135b5ddbf11705ceb65e634a9dc',
                decimals: 18
            },
            { 
                id: 10,
                name: 'empyrean',
                chain: 'aurora',
                symbol: 'EMPYR',
                address: '0xe9f226a228eb58d408fdb94c3ed5a18af6968fe1',
                decimals: 9
            },
            { 
                id: 11,
                name: 'flux token',
                chain: 'aurora',
                symbol: 'FLX',
                address: '0xea62791aa682d455614eaa2a12ba3d9a2fd197af',
                decimals: 18
            },
            /*{ 
                id: 12,
                name: 'hakuna matata',
                chain: 'aurora',
                symbol: 'HAK',
                address: '',
                decimals: 0
            },*/
            { 
                id: 13,
                name: 'luna terra',
                chain: 'aurora',
                symbol: 'atLUNA',
                address: '0xc4bdd27c33ec7daa6fcfd8532ddb524bf4038096',
                decimals: 18
            },
            /*{ 
                id: 14,
                name: 'Bastion',
                chain: 'aurora',
                symbol: 'BSTN',
                address: '',
                decimals: 0
            },*/
            { 
                id: 15,
                name: 'jumbo exchange',
                chain: 'aurora',
                symbol: 'JUMBO',
                address: '0x6454e4a4891c6b78a5a85304d34558dda5f3d6d8',
                decimals: 18
            },
            { 
                id: 16,
                name: 'smartpad token',
                chain: 'aurora',
                symbol: 'PAD',
                address: '0x0fad0ed848a7a16526e8a7574e418b015dbf41b5',
                decimals: 18
            },
            { 
                id: 17,
                name: 'trisolaris',
                chain: 'aurora',
                symbol: 'TRI',
                address: '0xfa94348467f64d5a457f75f8bc40495d33c65abb',
                decimals: 18
            },
            /*{ 
                id: 18,
                name: 'WannaSwap',
                chain: 'aurora',
                symbol: 'WANNA',
                address: '',
                decimals: 0
            },*/
            { 
                id: 19,
                name: 'chronicle',
                chain: 'aurora',
                symbol: 'XNL',
                address: '0x7ca1c28663b76cfde424a9494555b94846205585',
                decimals: 18
            },
            { 
                id: 20,
                name: 'aave token',
                chain: 'aurora',
                symbol: 'AAVE',
                address: '0x4e834cdcc911605227eedddb89fad336ab9dc00a',
                decimals: 18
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
        network: 'avalanche',
        label: 'Avalanche',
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
            },
            { 
                id: 4,
                name: 'Tether USD',
                chain: 'avalanche',
                symbol: 'USDT.e',
                address: '0xc7198437980c041c805a1edcba50c1ce5db95118',
                decimals: 6
            },
            { 
                id: 5,
                name: 'Joe Token',
                chain: 'avalanche',
                symbol: 'JOE',
                address: '0x6e84a6216ea6dacc71ee8e6b0a5b7322eebc0fdd',
                decimals: 18
            },
            { 
                id: 6,
                name: 'USD Coin',
                chain: 'avalanche',
                symbol: 'USDC.e',
                address: '0xa7d7079b0fead91f3e65f86e8915cb59c1a4c664',
                decimals: 6
            },
            { 
                id: 7,
                name: 'TSD',
                chain: 'avalanche',
                symbol: 'TSD',
                address: '0x4fbf0429599460d327bd5f55625e30e4fc066095',
                decimals: 18
            },
            { 
                id: 8,
                name: 'Dai Stablecoin',
                chain: 'avalanche',
                symbol: 'DAI.e',
                address: '0xd586e7f844cea2f87f50152665bcbc2c279d8d70',
                decimals: 18
            },
            { 
                id: 9,
                name: 'Avalaunch',
                chain: 'avalanche',
                symbol: 'XAVA',
                address: '0xd1c3f94de7e5b45fa4edbba472491a9f4b166fc4',
                decimals: 18
            },
            { 
                id: 10,
                name: 'Pangolin',
                chain: 'avalanche',
                symbol: 'PNG',
                address: '0x60781c2586d68229fde47564546784ab3faca982',
                decimals: 18
            },
            { 
                id: 11,
                name: 'Yield Yak',
                chain: 'avalanche',
                symbol: 'YAK',
                address: '0x59414b3089ce2af0010e7523dea7e2b35d776ec7',
                decimals: 18
            },
            { 
                id: 12,
                name: 'ChainLink Token',
                chain: 'avalanche',
                symbol: 'LINK.e',
                address: '0x5947bb275c521040051d82396192181b413227a3',
                decimals: 18
            },
            { 
                id: 13,
                name: 'Teddy Cash Token',
                chain: 'avalanche',
                symbol: 'TEDDY',
                address: '0x094bd7b2d99711a1486fb94d4395801c6d0fddcc',
                decimals: 18
            },
            { 
                id: 14,
                name: 'Penguin Finance',
                chain: 'avalanche',
                symbol: 'PEFI',
                address: '0xe896cdeaac9615145c0ca09c8cd5c25bced6384c',
                decimals: 18
            },
            { 
                id: 15,
                name: 'AllianceBlock Token',
                chain: 'avalanche',
                symbol: 'WALBT',
                address: '0x9e037de681cafa6e661e6108ed9c2bd1aa567ecd',
                decimals: 18
            },
            { 
                id: 16,
                name: 'Wrapped BTC',
                chain: 'avalanche',
                symbol: 'WBTC.e',
                address: '0x50b7545627a5162f82a992c33b87adc75187b218',
                decimals: 8
            },
            { 
                id: 17,
                name: 'Snowball',
                chain: 'avalanche',
                symbol: 'SNOB',
                address: '0xc38f41a296a4493ff429f1238e030924a1542e50',
                decimals: 18
            },
            { 
                id: 18,
                name: 'OrcaDAO',
                chain: 'avalanche',
                symbol: 'ORCA',
                address: '0x8b1d98a91f853218ddbb066f20b8c63e782e2430',
                decimals: 18
            },
            { 
                id: 19,
                name: 'Weble Ecosystem Token',
                chain: 'avalanche',
                symbol: 'WET',
                address: '0xb1466d4cf0dcfc0bcddcf3500f473cdacb88b56d',
                decimals: 18
            },
            { 
                id: 20,
                name: 'DeFi Yield Protocol',
                chain: 'avalanche',
                symbol: 'DYP',
                address: '0x961c8c0b1aad0c0b10a51fef6a867e3091bcef17',
                decimals: 18
            },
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
        network: 'fantom',
        label: 'Fantom',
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
            },
            { 
                id: 4,
                name: 'SpookyToken',
                chain: 'fantom',
                symbol: 'BOO',
                address: '0x841fad6eae12c286d1fd18d1d525dffa75c7effe',
                decimals: 18
            },
            { 
                id: 5,
                name: 'Ethereum',
                chain: 'fantom',
                symbol: 'ETH',
                address: '0x74b23882a30290451a17c44f4f05243b6b58c76d',
                decimals: 18
            },
            { 
                id: 6,
                name: 'USD Coin',
                chain: 'fantom',
                symbol: 'USDC',
                address: '0x04068da6c83afcfa0e13ba15a6696662335d5b75',
                decimals: 6
            },
            { 
                id: 7,
                name: 'Frax',
                chain: 'fantom',
                symbol: 'FRAX',
                address: '0xdc301622e621166bd8e82f2ca0a26c13ad0be355',
                decimals: 18
            },
            { 
                id: 8,
                name: 'Bitcoin',
                chain: 'fantom',
                symbol: 'BTC',
                address: '0x321162cd933e2be498cd2267a90534a804051b11',
                decimals: 8
            },
            { 
                id: 9,
                name: 'TOMB',
                chain: 'fantom',
                symbol: 'TOMB',
                address: '0x6c021ae822bea943b2e66552bde1d2696a53fbb7',
                decimals: 18
            },
            { 
                id: 10,
                name: 'Scream',
                chain: 'fantom',
                symbol: 'SCREAM',
                address: '0xe0654c8e6fd4d733349ac7e09f6f23da256bf475',
                decimals: 18
            },
            { 
                id: 11,
                name: 'Frapped USDT',
                chain: 'fantom',
                symbol: 'fUSDT',
                address: '0x049d68029688eabf473097a2fc38ef61633a3c7a',
                decimals: 6
            },
            { 
                id: 12,
                name: 'IceToken',
                chain: 'fantom',
                symbol: 'ICE',
                address: '0xf16e81dce15b08f326220742020379b855b87df9',
                decimals: 18
            },
            { 
                id: 13,
                name: 'Binance',
                chain: 'fantom',
                symbol: 'BNB',
                address: '0xd67de0e0a0fd7b15dc8348bb9be742f3c5850454',
                decimals: 18
            },
            { 
                id: 14,
                name: 'Tarot',
                chain: 'fantom',
                symbol: 'TAROT',
                address: '0xc5e2b037d30a390e62180970b3aa4e91868764cd',
                decimals: 18
            },
            { 
                id: 15,
                name: 'Geist.Finance Protocol Token',
                chain: 'fantom',
                symbol: 'GEIST',
                address: '0xd8321aa83fb0a4ecd6348d4577431310a6e0814d',
                decimals: 18
            },
            { 
                id: 16,
                name: 'Dai Stablecoin',
                chain: 'fantom',
                symbol: 'DAI',
                address: '0x8d11ec38a3eb5e956b052f67da8bdc9bef8abf3e',
                decimals: 18
            },
            { 
                id: 17,
                name: 'TSHARE',
                chain: 'fantom',
                symbol: 'TSHARE',
                address: '0x4cdf39285d7ca8eb3f090fda0c069ba5f4145b37',
                decimals: 18
            },
            { 
                id: 18,
                name: 'ChainLink',
                chain: 'fantom',
                symbol: 'LINK',
                address: '0xb3654dc3d10ea7645f8319668e8f54d2574fbdc8',
                decimals: 18
            },
            { 
                id: 19,
                name: 'yeam.finance',
                chain: 'fantom',
                symbol: 'YFI',
                address: '0x29b0da86e484e1c0029b56e817912d778ac0ec69',
                decimals: 18
            },
            { 
                id: 20,
                name: 'Sushi',
                chain: 'fantom',
                symbol: 'SUSHI',
                address: '0xae75a438b2e0cb8bb01ec1e1e376de11d44477cc',
                decimals: 18
            },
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
        network: 'moonriver',
        label: 'Moonriver',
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
                name: 'Wrapped MOVR',
                chain: 'moonriver',
                symbol: 'WMOVR',
                address: '0x98878b06940ae243284ca214f92bb71a2b032b8a',
                decimals: 18
            },
            { 
                id: 3,
                name: 'USD Coin',
                chain: 'moonriver',
                symbol: 'USDC',
                address: '0xe3f5a90f9cb311505cd691a46596599aa1a0ad7d',
                decimals: 6
            },
            { 
                id: 4,
                name: 'Binance-Peg BUSD Token',
                chain: 'moonriver',
                symbol: 'BUSD',
                address: '0x5d9ab5522c64e1f6ef5e3627eccc093f56167818',
                decimals: 18
            },
            { 
                id: 5,
                name: 'SolarBeam Token',
                chain: 'moonriver',
                symbol: 'SOLAR',
                address: '0x6bd193ee6d2104f14f94e2ca6efefae561a4334b',
                decimals: 18
            },
            { 
                id: 6,
                name: 'Dai Stablecoin',
                chain: 'moonriver',
                symbol: 'DAI',
                address: '0x80a16016cc4a2e6a2caca8a4a498b1699ff0f844',
                decimals: 18
            },
            { 
                id: 7,
                name: 'Tether USD',
                chain: 'moonriver',
                symbol: 'USDT',
                address: '0xb44a9b6905af7c801311e8f4e76932ee959c663c',
                decimals: 6
            },
            { 
                id: 8,
                name: 'Binance',
                chain: 'moonriver',
                symbol: 'BNB',
                address: '0x2bf9b864cdc97b08b6d79ad4663e71b8ab65c45c',
                decimals: 18
            },
            { 
                id: 9,
                name: 'Ethereum',
                chain: 'moonriver',
                symbol: 'ETH',
                address: '0x639a647fbe20b6c8ac19e48e2de44ea792c62c5c',
                decimals: 18
            },
            { 
                id: 10,
                name: 'Wrapped BTC',
                chain: 'moonriver',
                symbol: 'WBTC',
                address: '0x6ab6d61428fde76768d7b45d8bfeec19c6ef91a8',
                decimals: 8
            },
            { 
                id: 11,
                name: 'MAI',
                chain: 'moonriver',
                symbol: 'miMatic',
                address: '0x7f5a79576620c046a293f54ffcdbd8f2468174f1',
                decimals: 18
            },
            /*{ 
                id: 12,
                name: 'Magic Internet Money',
                chain: 'moonriver',
                symbol: 'MIM',
                address: '',
                decimals: 0
            },*/
            { 
                id: 13,
                name: 'Avalanche Token',
                chain: 'moonriver',
                symbol: 'AVAX',
                address: '0x14a0243c333a5b238143068dc3a7323ba4c30ecb',
                decimals: 18
            },
            { 
                id: 14,
                name: 'Matic Token',
                chain: 'moonriver',
                symbol: 'MATIC',
                address: '0x682f81e57eaa716504090c3ecba8595fb54561d8',
                decimals: 18
            },
            /*{ 
                id: 15,
                name: 'Fantom Token',
                chain: 'moonriver',
                symbol: 'FTM',
                address: '',
                decimals: 0
            },*/
            { 
                id: 16,
                name: 'RiverBoat',
                chain: 'moonriver',
                symbol: 'RIB',
                address: '0xbd90a6125a84e5c512129d622a75cdde176ade5e',
                decimals: 18
            },
            { 
                id: 17,
                name: 'Relay Token',
                chain: 'moonriver',
                symbol: 'RELAY',
                address: '0xad7f1844696652dda7959a49063bffccafafefe7',
                decimals: 18
            },
            { 
                id: 18,
                name: 'MOONKAFE',
                chain: 'moonriver',
                symbol: 'KAFE',
                address: '0x52f04c806eb82930f40d410259b7af8e18d3bdc9',
                decimals: 18
            },
            /*{ 
                id: 19,
                name: 'Neku Finance',
                chain: 'moonriver',
                symbol: 'NEKU',
                address: '',
                decimals: 0
            },*/
            { 
                id: 20,
                name: '1Swap Token',
                chain: 'moonriver',
                symbol: '1SWAP',
                address: '0x3516a7588c2e6ffa66c9507ef51853eb85d76e5b',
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
        network: 'harmony',
        label: 'Harmony',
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
                name: 'Wrapped ONE',
                chain: 'harmony',
                symbol: 'WONE',
                address: '0xcf664087a5bb0237a0bad6742852ec6c8d69a27a',
                decimals: 18
            },
            { 
                id: 3,
                name: 'USD Coin',
                chain: 'harmony',
                symbol: '1USDC',
                address: '0x985458e523db3d53125813ed68c274899e9dfab4',
                decimals: 6
            },
            { 
                id: 4,
                name: 'ETH',
                chain: 'harmony',
                symbol: '1ETH',
                address: '0x6983d1e6def3690c4d616b13597a09e6193ea013',
                decimals: 18
            },
            { 
                id: 5,
                name: 'Tether USD',
                chain: 'harmony',
                symbol: '1USDT',
                address: '0x3c2b8be99c50593081eaa2a724f0b8285f5aba8f',
                decimals: 6
            },
            { 
                id: 6,
                name: 'Wrapped BTC',
                chain: 'harmony',
                symbol: '1WBTC',
                address: '0x3095c7557bcb296ccc6e363de01b760ba031f2d9',
                decimals: 8
            },
            { 
                id: 7,
                name: 'Binance USD',
                chain: 'harmony',
                symbol: 'BUSD',
                address: '0xe176ebe47d621b984a73036b9da5d834411ef734',
                decimals: 18
            },
            { 
                id: 8,
                name: 'SushiToken',
                chain: 'harmony',
                symbol: '1SUSHI',
                address: '0xbec775cb42abfa4288de81f387a9b1a3c4bc552a',
                decimals: 18
            },
            { 
                id: 9,
                name: 'BUSD Token',
                chain: 'harmony',
                symbol: 'bscBUSD',
                address: '0x0ab43550a6915f9f67d0c454c2e90385e6497eaa',
                decimals: 18
            },
            { 
                id: 10,
                name: 'Wrapped UST Token',
                chain: 'harmony',
                symbol: 'UST',
                address: '0x224e64ec1bdce3870a6a6c777edd450454068fec',
                decimals: 18
            },
            { 
                id: 11,
                name: 'Dai Stablecoin',
                chain: 'harmony',
                symbol: '1DAI',
                address: '0xef977d2f931c1978db5f6747666fa1eacb0d0339',
                decimals: 18
            },
            { 
                id: 12,
                name: 'Aave Token',
                chain: 'harmony',
                symbol: '1AAVE',
                address: '0xcf323aad9e522b93f11c352caa519ad0e14eb40f',
                decimals: 18
            },
            { 
                id: 13,
                name: 'Frax',
                chain: 'harmony',
                symbol: '1FRAX',
                address: '0xeb6c08ccb4421b6088e581ce04fcfbed15893ac3',
                decimals: 18
            },
            { 
                id: 14,
                name: 'Axie Infinity Shard',
                chain: 'harmony',
                symbol: '1AXS',
                address: '0x14a7b318fed66ffdcc80c1517c172c13852865de',
                decimals: 18
            },
            { 
                id: 15,
                name: 'DaVinci Token',
                chain: 'harmony',
                symbol: 'VINCI',
                address: '0xb8e0497018c991e86311b64efd9d57b06aedbbae',
                decimals: 18
            },
            { 
                id: 16,
                name: 'LMA - Art - Gallery',
                chain: 'harmony',
                symbol: 'LMA',
                address: '0x7d0546dbb1dca8108d99aa389a8e9ce0c40b2370',
                decimals: 18
            },
            { 
                id: 17,
                name: 'Viper',
                chain: 'harmony',
                symbol: 'VIPER',
                address: '0xea589e93ff18b1a1f1e9bac7ef3e86ab62addc79',
                decimals: 18
            },
            { 
                id: 18,
                name: 'ChainLink Token',
                chain: 'harmony',
                symbol: 'LINK',
                address: '0x218532a12a389a4a92fc0c5fb22901d1c19198aa',
                decimals: 18
            },
            { 
                id: 19,
                name: 'Matic Token',
                chain: 'harmony',
                symbol: '1MATIC',
                address: '0x301259f392b551ca8c592c9f676fcd2f9a0a84c5',
                decimals: 18
            },
            { 
                id: 20,
                name: 'TokenJenny',
                chain: 'harmony',
                symbol: 'JENN',
                address: '0x2f459dd7cbcc9d8323621f6fb430cd0555411e7b',
                decimals: 18
            },
            { 
                id: 21,
                name: 'Immortl',
                chain: 'harmony',
                symbol: 'IMRTL',
                address: '0x550d9923693998a6fe20801abe3f1a78e0d75089',
                decimals: 18
            },
            { 
                id: 22,
                name: 'HarmonApe',
                chain: 'harmony',
                symbol: 'APE',
                address: '0xd3a50c0dce15c12fe64941ffd2b864e887c9b9e1',
                decimals: 9
            },
            { 
                id: 23,
                name: 'Harmony Play',
                chain: 'harmony',
                symbol: 'HPLAY',
                address: '0x66cf8375fd083e7d103d69378e9af20f1b46dc59',
                decimals: 18
            },
            { 
                id: 24,
                name: 'Curve DAO Token',
                chain: 'harmony',
                symbol: '1CRV',
                address: '0x352cd428efd6f31b5cae636928b7b84149cf369f',
                decimals: 18
            },
            { 
                id: 25,
                name: 'Cougar',
                chain: 'harmony',
                symbol: 'CGS',
                address: '0x6cc35220349c444c39b8e26b359757739aaec952',
                decimals: 18
            },
            { 
                id: 26,
                name: 'Staked WAGMI',
                chain: 'harmony',
                symbol: 'sWAGMI',
                address: '0xf38593388079f7f5130d605e38abf6090d981ec2',
                decimals: 9
            },
            { 
                id: 27,
                name: 'MaggotToken',
                chain: 'harmony',
                symbol: '1MAGGOT',
                address: '0xbfd4f1699b83edba1106b6e224b7ac599a40be1f',
                decimals: 18
            },
            { 
                id: 28,
                name: 'Telcoin',
                chain: 'harmony',
                symbol: '1TEL',
                address: '0x50ae1aba372b836523c982d8ce88e89aa8a92863',
                decimals: 2
            },
            { 
                id: 29,
                name: 'Tether USD Token',
                chain: 'harmony',
                symbol: 'bscUSDT',
                address: '0x9a89d0e1b051640c6704dde4df881f73adfef39a',
                decimals: 18
            },
            { 
                id: 30,
                name: 'MochiSwap Token',
                chain: 'harmony',
                symbol: 'hMOCHI',
                address: '0x0dd740db89b9fda3baadf7396ddad702b6e8d6f5',
                decimals: 18
            },
            { 
                id: 31,
                name: 'Wrapped LUNA Token',
                chain: 'harmony',
                symbol: 'LUNA',
                address: '0x95ce547d730519a90def30d647f37d9e5359b6ae',
                decimals: 18
            },
            { 
                id: 32,
                name: 'MAI',
                chain: 'harmony',
                symbol: 'MAI',
                address: '0x3f56e0c36d275367b8c502090edf38289b3dea0d',
                decimals: 18
            },
            { 
                id: 33,
                name: 'OpenSwapX Token',
                chain: 'harmony',
                symbol: 'OpenX',
                address: '0x01a4b054110d57069c1658afbc46730529a3e326',
                decimals: 18
            },
            { 
                id: 33,
                name: 'OneBUSD',
                chain: 'harmony',
                symbol: '1BUSD',
                address: '0x0e80905676226159cc3ff62b1876c907c91f7395',
                decimals: 18
            },
            { 
                id: 34,
                name: 'Cream',
                chain: 'harmony',
                symbol: '1CREAM',
                address: '0x5c99f47e749d2fb9f6002a2945df5ea3f7162dfe',
                decimals: 18
            },
            { 
                id: 35,
                name: 'OneDAI',
                chain: 'harmony',
                symbol: '1DAI',
                address: '0xc27255d7805fc79e4616d5cd50d6f4464aea75a3',
                decimals: 18
            },
            { 
                id: 36,
                name: 'OneETH',
                chain: 'harmony',
                symbol: '1ETH',
                address: '0x1e120b3b4af96e7f394ecaf84375b1c661830013',
                decimals: 18
            },
            { 
                id: 37,
                name: 'OneChainLink',
                chain: 'harmony',
                symbol: '1LINK',
                address: '0x2c6e26b2fad89bc52d043e78e3d980a08af0ce88',
                decimals: 18
            },
            { 
                id: 38,
                name: 'OneMIM',
                chain: 'harmony',
                symbol: '1MIM',
                address: '0x9f952fc002d16d672f49387a83aeb968a276d6f1',
                decimals: 18
            },
            /*{ 
                id: 39,
                name: 'Opacity',
                chain: 'harmony',
                symbol: '1OPCT',
                address: '',
                decimals: 0
            },*/
            { 
                id: 40,
                name: 'OneUSDC',
                chain: 'harmony',
                symbol: '1USDC',
                address: '0x33b465b61ebb322e6336437b2624f705a34a0df0',
                decimals: 18
            },
            { 
                id: 41,
                name: 'OneUSDT',
                chain: 'harmony',
                symbol: '1USDT',
                address: '0x12f839b098d1446ba9b25c4f6f7ef49cc1846ded',
                decimals: 18
            },
            { 
                id: 42,
                name: 'OneUST',
                chain: 'harmony',
                symbol: '1UST',
                address: '0x12b7146cc70f2f1422b3b11b116f10f1925d256a',
                decimals: 18
            },
            { 
                id: 43,
                name: 'Viper',
                chain: 'harmony',
                symbol: '1VIPER',
                address: '0x7e080699d0f306dbae458b13ea6fa8bfd0efe752',
                decimals: 18
            },
            { 
                id: 44,
                name: 'xSUSHI',
                chain: 'harmony',
                symbol: '1xSUSHI',
                address: '0xa7a22299918828d791240f9ec310c2e066592053',
                decimals: 18
            },
            { 
                id: 45,
                name: 'Cardano Token',
                chain: 'harmony',
                symbol: 'ADA',
                address: '0x3ee2200efb3400fabb9aacf31297cbdd1d435d47',
                decimals: 18
            },
            { 
                id: 46,
                name: 'Alpaca',
                chain: 'harmony',
                symbol: 'ALPACA',
                address: '0x8f0528ce5ef7b51152a59745befdd91d97091d2f',
                decimals: 18
            },
            { 
                id: 47,
                name: 'Ankr',
                chain: 'harmony',
                symbol: 'ANKR',
                address: '0xf307910a4c7bbc79691fd374889b36d8531b08e3',
                decimals: 18
            },
            { 
                id: 48,
                name: 'ANY Bitcoin',
                chain: 'harmony',
                symbol: 'anyBTC',
                address: '0x03732a1b4297ec285999402a9129cfad62a65463',
                decimals: 8
            },
            { 
                id: 49,
                name: 'Bakery Token',
                chain: 'harmony',
                symbol: 'BAKE',
                address: '0xe02df9e3e622debdd69fb838bb799e3f168902c5',
                decimals: 18
            },
            { 
                id: 50,
                name: 'Band Protocol Token',
                chain: 'harmony',
                symbol: 'BAND',
                address: '0xad6caeb32cd2c308980a548bd0bc5aa4306c6c18',
                decimals: 18
            },
            { 
                id: 51,
                name: 'Bitcoin Cash Token',
                chain: 'harmony',
                symbol: 'BCH',
                address: '0x8ff795a6f4d97e7887c79bea79aba5cc76444adf',
                decimals: 18
            },
            { 
                id: 52,
                name: 'beefy.finance',
                chain: 'harmony',
                symbol: 'BIFI',
                address: '0xca3f508b8e4dd382ee878a314789373d80a5190a',
                decimals: 18
            },
            { 
                id: 53,
                name: 'Boomers',
                chain: 'harmony',
                symbol: 'BOOM',
                address: '0x495500b582ab72ad47eb2d301469ce799bddf9e4',
                decimals: 18
            },
            { 
                id: 54,
                name: 'Cosmos Token',
                chain: 'harmony',
                symbol: 'bscATOM',
                address: '0xd6bad903e550822d51073afb79581bf5aae9243f',
                decimals: 18
            },
            { 
                id: 55,
                name: 'PancakeSwap Token',
                chain: 'harmony',
                symbol: 'bscCAKE',
                address: '0x3e9d32580b0bf3ae72afcbebc68710d2fd9a18f0',
                decimals: 18
            },
            { 
                id: 56,
                name: 'COBRA',
                chain: 'harmony',
                symbol: 'bscCOBRA',
                address: '0x3aa9470bdf720d7ff3d3fb78231803431970a329',
                decimals: 18
            },
            { 
                id: 57,
                name: 'Dai Token',
                chain: 'harmony',
                symbol: 'bscDAI',
                address: '0x1d374ed0700a0ad3cd4945d66a5b1e08e5db20a8',
                decimals: 18
            },
            { 
                id: 58,
                name: 'Polkadot Token',
                chain: 'harmony',
                symbol: 'bscDOT',
                address: '0x08cb2917245bbe75c8c9c6dc4a7b3765dae02b31',
                decimals: 18
            },
            { 
                id: 59,
                name: 'Ellipsis',
                chain: 'harmony',
                symbol: 'bscEPS',
                address: '0x4261b6a6e3ca6d186c0fe7d0510e707aaf30a42b',
                decimals: 18
            },
            { 
                id: 60,
                name: 'Ethereum Token',
                chain: 'harmony',
                symbol: 'bscETH',
                address: '0x783ee3e955832a3d52ca4050c4c251731c156020',
                decimals: 18
            },
            { 
                id: 61,
                name: 'Venus',
                chain: 'harmony',
                symbol: 'bscXVS',
                address: '0x04f308c988ec1c5a4e4a99d3d2a5b8f4287260bd',
                decimals: 18
            },
            { 
                id: 62,
                name: 'Zilliqa',
                chain: 'harmony',
                symbol: 'bscZIL',
                address: '0x0341d02c0fd5439576742750e6f2a2c0993a520b',
                decimals: 12
            },
            { 
                id: 63,
                name: 'BTCB Token',
                chain: 'harmony',
                symbol: 'BTCB',
                address: '0x6ce8da28e2f864420840cf74474eff5fd80e65b8',
                decimals: 18
            },
            { 
                id: 64,
                name: 'Bunny Token',
                chain: 'harmony',
                symbol: 'BUNNY',
                address: '0xc9849e6fdb743d08faee3e34dd2d1bc69ea11a51',
                decimals: 18
            },
            { 
                id: 65,
                name: 'BUSD Token',
                chain: 'harmony',
                symbol: 'BUSD',
                address: '0xe9e7cea3dedca5984780bafc599bd69add087d56',
                decimals: 18
            },
            { 
                id: 66,
                name: 'Pancake Token',
                chain: 'harmony',
                symbol: 'CAKE',
                address: '0x0e09fabb73bd3ade0a17ecc321fd13a19e81ce82',
                decimals: 18
            },
            { 
                id: 67,
                name: 'COBRA',
                chain: 'harmony',
                symbol: 'COBRA',
                address: '0x6d88599555beda404f8df2b9484e867e7d03eddf',
                decimals: 18
            },
            { 
                id: 68,
                name: 'Piggybankone',
                chain: 'harmony',
                symbol: 'COINK',
                address: '0x4970417a897cc7ae812b9b8db34bb44833c26739',
                decimals: 18
            },
            { 
                id: 69,
                name: 'Cream',
                chain: 'harmony',
                symbol: 'CREAM',
                address: '0xd4cb328a82bdf5f03eb737f37fa6b370aef3e888',
                decimals: 18
            },
            { 
                id: 70,
                name: 'Credit',
                chain: 'harmony',
                symbol: 'CREDIT',
                address: '0xdfb01a88d1e6099b42c9bae38f8070027143b850',
                decimals: 18
            },
            { 
                id: 71,
                name: 'Dai Token',
                chain: 'harmony',
                symbol: 'DAI',
                address: '0x1af3f329e8be154074d8769d1ffa4ee058b1dbc3',
                decimals: 18
            },
            { 
                id: 72,
                name: 'Polkadot Token',
                chain: 'harmony',
                symbol: 'DOT',
                address: '0x7083609fce4d1d8dc0c979aab8c869ea2c873402',
                decimals: 18
            },
            { 
                id: 73,
                name: 'EOS Token',
                chain: 'harmony',
                symbol: 'EOS',
                address: '0x6b043332090a6be81de1503949cfc8bac2ca1c33',
                decimals: 18
            },
            { 
                id: 74,
                name: 'Ellipsis',
                chain: 'harmony',
                symbol: 'EPS',
                address: '0xa7f552078dcc247c2684336020c03648500c6d9f',
                decimals: 18
            },
            { 
                id: 75,
                name: 'Ethereum Token',
                chain: 'harmony',
                symbol: 'ETH',
                address: '0x2170ed0880ac9a755fd29b2688956bd959f933f8',
                decimals: 18
            },
            { 
                id: 76,
                name: 'Minbes Token',
                chain: 'harmony',
                symbol: 'EUSK',
                address: '0x85a1dd919cd605aa2ead4b01ff1190504bcab609',
                decimals: 18
            },
            { 
                id: 77,
                name: 'Follow ME',
                chain: 'harmony',
                symbol: 'FM',
                address: '0x03943c3ef00d92e130185cebc0bcc435def2cc94',
                decimals: 18
            },
            { 
                id: 78,
                name: 'Fraterium',
                chain: 'harmony',
                symbol: 'FRATE',
                address: '0x5305d2fcfc9981c4518c498194df493968d1d822',
                decimals: 18
            },
            { 
                id: 79,
                name: 'GameToken',
                chain: 'harmony',
                symbol: 'GAME',
                address: '0x491614c6d1a7cc8b0a3ed0bbdecd35a0110c11e6',
                decimals: 18
            },
            { 
                id: 80,
                name: 'Ikura Token',
                chain: 'harmony',
                symbol: 'Ikura',
                address: '0x40d2f81bd135b5282cb2aa18f19cf7098079d012',
                decimals: 9
            },
            { 
                id: 81,
                name: 'Kuro Shiba',
                chain: 'harmony',
                symbol: 'KURO',
                address: '0x3e018675c0ef63eb361b9ef4bfea3a3294c74c7b',
                decimals: 9
            },
            { 
                id: 82,
                name: 'LAZR',
                chain: 'harmony',
                symbol: 'LAZR',
                address: '0xed2a4e1577f7c90d84915250278b685bd6e498b3',
                decimals: 18
            },
            { 
                id: 83,
                name: 'Let\'s Fucking Go Token',
                chain: 'harmony',
                symbol: 'LFGT',
                address: '0x5415b30fc46317ef494fa96d755350437ae15ac9',
                decimals: 18
            },
            { 
                id: 84,
                name: 'ChainLink Token',
                chain: 'harmony',
                symbol: 'LINK',
                address: '0xf8a0bf9cf54bb92f17374d9e9a321e6a111a51bd',
                decimals: 18
            },
            { 
                id: 85,
                name: 'Logecoin',
                chain: 'harmony',
                symbol: 'LOGE',
                address: '0x1c0869a9ee9e866288fd4a62342bfe8941dacf94',
                decimals: 18
            },
            { 
                id: 86,
                name: 'Litecoin Token',
                chain: 'harmony',
                symbol: 'LTC',
                address: '0x4338665cbb7b2485a8855a139b75d5e34ab0db94',
                decimals: 18
            },
            { 
                id: 87,
                name: 'Ontology Token',
                chain: 'harmony',
                symbol: 'ONT',
                address: '0xfd7b3a77848f1c2d67e05e54d78d174a0c850335',
                decimals: 18
            },
            { 
                id: 88,
                name: 'RAVE',
                chain: 'harmony',
                symbol: 'RAVE',
                address: '0xf9f0724ceb8671390bc422003628cb230d513702',
                decimals: 9
            },
            { 
                id: 89,
                name: 'Seahorse',
                chain: 'harmony',
                symbol: 'SEAHORSE',
                address: '0x54b3cc870576b2059f464929ae52196719631eac',
                decimals: 18
            },
            { 
                id: 90,
                name: 'Swipe',
                chain: 'harmony',
                symbol: 'SXP',
                address: '0x47bead2563dcbf3bf2c9407fea4dc236faba485a',
                decimals: 18
            },
            { 
                id: 91,
                name: 'Trust Wallet',
                chain: 'harmony',
                symbol: 'TWT',
                address: '0x4b0f1812e5df2a09796481ff14017e6005508003',
                decimals: 18
            },
            { 
                id: 92,
                name: 'USDC Token',
                chain: 'harmony',
                symbol: 'USDC',
                address: '0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d',
                decimals: 6
            },
            { 
                id: 93,
                name: 'Tether USD',
                chain: 'harmony',
                symbol: 'USDT',
                address: '0x55d398326f99059ff775485246999027b3197955',
                decimals: 6
            },
            { 
                id: 94,
                name: 'Viper',
                chain: 'harmony',
                symbol: 'VIPER',
                address: '0x11f477ae5f42335928fc94601a8a81ec77b27b2b',
                decimals: 18
            },
            { 
                id: 95,
                name: 'Wrapped BNB',
                chain: 'harmony',
                symbol: 'WBNB',
                address: '0xae13d989dac2f0debff460ac112a837c89baa7cd',
                decimals: 18
            },
            { 
                id: 96,
                name: 'Wrapped BTC',
                chain: 'harmony',
                symbol: 'WBTC',
                address: '0x6c4387c4f570aa8cadcaffc5e73ecb3d0f8fc593',
                decimals: 18
            },
            { 
                id: 97,
                name: 'Wrapped ONE',
                chain: 'harmony',
                symbol: 'WONE',
                address: '0x7466d7d0c21fa05f32f5a0fa27e12bdc06348ce2',
                decimals: 18
            },
            { 
                id: 98,
                name: 'Wrapped sWAGMI',
                chain: 'harmony',
                symbol: 'wsWAGMI',
                address: '0xbb948620fa9cd554ef9a331b13edea9b181f9d45',
                decimals: 18
            },
            { 
                id: 99,
                name: 'xCOBRA',
                chain: 'harmony',
                symbol: 'xCOBRA',
                address: '0x45f785581e0787d3c0c62676abc6f17783e021f0',
                decimals: 18
            },
            { 
                id: 100,
                name: 'XRP Token',
                chain: 'harmony',
                symbol: 'XRP',
                address: '0x1d2f0da169ceb9fc7b3144628db156f3f6c60dbe',
                decimals: 18
            },
            { 
                id: 101,
                name: 'Tezos Token',
                chain: 'harmony',
                symbol: 'XTZ',
                address: '0x16939ef78684453bfdfb47825f8a5f714f12623a',
                decimals: 18
            },
            { 
                id: 102,
                name: 'xVIPER',
                chain: 'harmony',
                symbol: 'xVIPER',
                address: '0x98b792bd73e10cf96b9f7b3a34bacdce06349e3b',
                decimals: 18
            },
            { 
                id: 103,
                name: 'Venus',
                chain: 'harmony',
                symbol: 'XVS',
                address: '0xcf6bb5389c92bdda8a3747ddb454cb7a64626c63',
                decimals: 18
            },
            { 
                id: 104,
                name: 'Yang',
                chain: 'harmony',
                symbol: 'YANG',
                address: '0x340042552d19211795dbe55d84fa2e63bc49b890',
                decimals: 18
            },
            { 
                id: 105,
                name: 'Yin',
                chain: 'harmony',
                symbol: 'YIN',
                address: '0xe59aa7f9e91b4cc6c25d3542cecb851e0316138c',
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
        network: 'arbitrum',
        label: 'Arbitrum',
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
            },
            /*{ 
                id: 4,
                name: 'MAGIC',
                chain: 'arbitrum',
                symbol: 'MAGIC',
                address: '',
                decimals: 0
            },*/
            { 
                id: 5,
                name: 'Dai Stablecoin',
                chain: 'arbitrum',
                symbol: 'DAI',
                address: '0xda10009cbd5d07dd0cecc66161fc93d7c9000da1',
                decimals: 18
            },
            { 
                id: 6,
                name: 'SushiToken',
                chain: 'arbitrum',
                symbol: 'SUSHI',
                address: '0xd4d42f0b6def4ce0383636770ef773390d85c61a',
                decimals: 18
            },
            { 
                id: 7,
                name: 'Uniswap',
                chain: 'arbitrum',
                symbol: 'UNI',
                address: '0xfa7f8980b0f1e64a2062791cc3b0871572f1f7f0',
                decimals: 18
            },
            { 
                id: 8,
                name: 'ChainLink Token',
                chain: 'arbitrum',
                symbol: 'LINK',
                address: '0xf97f4df75117a78c1a5a0dbb814af92458539fb4',
                decimals: 18
            },
            /*{ 
                id: 9,
                name: 'beefy.finance',
                chain: 'arbitrum',
                symbol: 'BIFI',
                address: '',
                decimals: 0
            },*/
            { 
                id: 10,
                name: 'GMX',
                chain: 'arbitrum',
                symbol: 'GMX',
                address: '0xfc5a1a6eb076a2c7ad06ed22c90d7e710e35ad0a',
                decimals: 18
            },
            /*{ 
                id: 11,
                name: 'Alchemy',
                chain: 'arbitrum',
                symbol: 'ALCH',
                address: '',
                decimals: 0
            },*/
            { 
                id: 12,
                name: 'Badger',
                chain: 'arbitrum',
                symbol: 'BADGER',
                address: '0xbfa641051ba0a0ad1b0acf549a89536a0d76472e',
                decimals: 18
            },
            { 
                id: 13,
                name: 'Balancer',
                chain: 'arbitrum',
                symbol: 'BAL',
                address: '0x040d1edc9569d4bab2d15287dc5a4f10f56a56b8',
                decimals: 18
            },
            { 
                id: 14,
                name: 'BamBridge Governance Token',
                chain: 'arbitrum',
                symbol: 'BOND',
                address: '0x0d81e50bc677fa67341c44d7eaa9228dee64a4e1',
                decimals: 18
            },
            { 
                id: 15,
                name: 'Cap',
                chain: 'arbitrum',
                symbol: 'CAP',
                address: '0x031d35296154279dc1984dcd93e392b1f946737b',
                decimals: 18
            },
            /*{ 
                id: 16,
                name: 'CelerToken',
                chain: 'arbitrum',
                symbol: 'CELR',
                address: '',
                decimals: 0
            },*/
            { 
                id: 17,
                name: 'Compound',
                chain: 'arbitrum',
                symbol: 'COMP',
                address: '0x354a6da3fcde098f8389cad84b0182725c6c91de',
                decimals: 18
            },
            { 
                id: 18,
                name: 'Cream',
                chain: 'arbitrum',
                symbol: 'CREAM',
                address: '0xf4d48ce3ee1ac3651998971541badbb9a14d7234',
                decimals: 18
            },
            { 
                id: 19,
                name: 'Curve DAO Token',
                chain: 'arbitrum',
                symbol: 'CRV',
                address: '0x11cdb42b0eb46d95f990bedd4695a6e3fa034978',
                decimals: 18
            },
            { 
                id: 20,
                name: 'DEFI Top 5 Tokens Index',
                chain: 'arbitrum',
                symbol: 'DEFI5',
                address: '0xdeba25af35e4097146d7629055e0ec3c71706324',
                decimals: 18
            },
            { 
                id: 21,
                name: 'DEGEN Index',
                chain: 'arbitrum',
                symbol: 'DEGEN',
                address: '0xae6e3540e97b0b9ea8797b157b510e133afb6282',
                decimals: 18
            },
            { 
                id: 22,
                name: 'dHedge DAO Token',
                chain: 'arbitrum',
                symbol: 'DHT',
                address: '0x8038f3c971414fd1fc220ba727f2d4a0fc98cb65',
                decimals: 18
            },
            { 
                id: 23,
                name: 'DODO bird',
                chain: 'arbitrum',
                symbol: 'DODO',
                address: '0x69eb4fa4a2fbd498c257c57ea8b7655a2559a581',
                decimals: 18
            },
            { 
                id: 24,
                name: 'DXdao',
                chain: 'arbitrum',
                symbol: 'DXD',
                address: '0xc3ae0333f0f34aa734d5493276223d95b8f9cb37',
                decimals: 18
            },
            /*{ 
                id: 25,
                name: 'dForce EUR',
                chain: 'arbitrum',
                symbol: 'EUX',
                address: '',
                decimals: 0
            },*/
            { 
                id: 26,
                name: 'Fuse Token',
                chain: 'arbitrum',
                symbol: 'FUSE',
                address: '0xbdef0e9ef12e689f366fe494a7a7d0dad25d9286',
                decimals: 18
            },
            { 
                id: 27,
                name: 'Gnosis Token',
                chain: 'arbitrum',
                symbol: 'GNO',
                address: '0xa0b862f60edef4452f25b4160f177db44deb6cf1',
                decimals: 18
            },
            { 
                id: 28,
                name: 'Graph Token',
                chain: 'arbitrum',
                symbol: 'GRT',
                address: '0x23a941036ae778ac51ab04cea08ed6e2fe103614',
                decimals: 18
            },
            /*{ 
                id: 29,
                name: 'QIAN governance token',
                chain: 'arbitrum',
                symbol: 'KUN',
                address: '',
                decimals: 0
            },*/
            { 
                id: 30,
                name: 'Land',
                chain: 'arbitrum',
                symbol: 'LAND',
                address: '0x3cd1833ce959e087d0ef0cb45ed06bffe60f23ba',
                decimals: 18
            },
            { 
                id: 31,
                name: 'LoopringCoin V2',
                chain: 'arbitrum',
                symbol: 'LRC',
                address: '0x46d0ce7de6247b0a95f67b43b589b4041bae7fbe',
                decimals: 18
            },
            { 
                id: 32,
                name: 'MATH Token',
                chain: 'arbitrum',
                symbol: 'MATH',
                address: '0x99f40b01ba9c469193b360f72740e416b17ac332',
                decimals: 18
            },
            { 
                id: 33,
                name: 'MCDEX Token',
                chain: 'arbitrum',
                symbol: 'MCB',
                address: '0x4e352cf164e64adcbad318c3a1e222e9eba4ce42',
                decimals: 18
            },
            { 
                id: 34,
                name: 'Magic Internet Money',
                chain: 'arbitrum',
                symbol: 'MIM',
                address: '0xfea7a6a0b346362bf88a9e4a88416b77a57d6c2a',
                decimals: 18
            },
            { 
                id: 35,
                name: 'Maker',
                chain: 'arbitrum',
                symbol: 'MKR',
                address: '0x2e9a6df78e42a30712c10a9dc4b1c8656f8f2879',
                decimals: 18
            },
            { 
                id: 36,
                name: 'Meta',
                chain: 'arbitrum',
                symbol: 'MTA',
                address: '0x5298ee77a8f9e226898403ebac33e68a62f770a0',
                decimals: 18
            },
            { 
                id: 37,
                name: 'Indexed',
                chain: 'arbitrum',
                symbol: 'NDX',
                address: '0xb965029343d55189c25a7f3e0c9394dc0f5d41b1',
                decimals: 18
            },
            { 
                id: 38,
                name: 'OVR',
                chain: 'arbitrum',
                symbol: 'OVR',
                address: '0x55704a0e9e2eb59e176c5b69655dbd3dcdcfc0f0',
                decimals: 18
            },
            /*{ 
                id: 39,
                name: 'Plenny',
                chain: 'arbitrum',
                symbol: 'PL2',
                address: '',
                decimals: 0
            },*/
            { 
                id: 40,
                name: 'Premia',
                chain: 'arbitrum',
                symbol: 'PREMIA',
                address: '0x51fc0f6660482ea73330e414efd7808811a57fa2',
                decimals: 18
            },
            { 
                id: 41,
                name: 'Rari Governance Token',
                chain: 'arbitrum',
                symbol: 'RGT',
                address: '0xef888bca6ab6b1d26dbec977c455388ecd794794',
                decimals: 18
            },
            { 
                id: 42,
                name: 'Stake DAO Token',
                chain: 'arbitrum',
                symbol: 'SDT',
                address: '0x7ba4a00d54a07461d9db2aef539e91409943adc9',
                decimals: 18
            },
            { 
                id: 43,
                name: 'Spell Token',
                chain: 'arbitrum',
                symbol: 'SPELL',
                address: '0x3e6648c5a70a150a88bce65f4ad4d506fe15d2af',
                decimals: 18
            },
            { 
                id: 44,
                name: 'Spell Token',
                chain: 'arbitrum',
                symbol: 'SPELL',
                address: '0x739ca6d71365a08f584c8fc4e1029045fa8abc4b',
                decimals: 18
            },
            /*{ 
                id: 45,
                name: 'Swapr',
                chain: 'arbitrum',
                symbol: 'SWPR',
                address: '',
                decimals: 0
            },
            { 
                id: 46,
                name: 'USD Redeem',
                chain: 'arbitrum',
                symbol: 'USDR',
                address: '',
                decimals: 0
            },
            { 
                id: 47,
                name: 'dForce USD',
                chain: 'arbitrum',
                symbol: 'USX',
                address: '',
                decimals: 0
            },*/
            { 
                id: 48,
                name: 'VISOR',
                chain: 'arbitrum',
                symbol: 'VISOR',
                address: '0x995c235521820f2637303ca1970c7c044583df44',
                decimals: 18
            },
            { 
                id: 49,
                name: 'Wrapped BTC',
                chain: 'arbitrum',
                symbol: 'WBTC',
                address: '0x2f2a2543b76a4166549f7aab2e75bef0aefc5b0f',
                decimals: 8
            },
            /*{ 
                id: 50,
                name: 'Wrapped CHI',
                chain: 'arbitrum',
                symbol: 'WCHI',
                address: '',
                decimals: 0
            },*/
            { 
                id: 51,
                name: 'Wrapped Ether',
                chain: 'arbitrum',
                symbol: 'WETH',
                address: '0x82af49447d8a07e3bd95bd0d56f35241523fbab1',
                decimals: 18
            },
            { 
                id: 52,
                name: 'Wootrade Network',
                chain: 'arbitrum',
                symbol: 'WOO',
                address: '0xcafcd85d8ca7ad1e1c6f82f651fa15e33aefd07b',
                decimals: 18
            },
            { 
                id: 53,
                name: 'yearn.finance',
                chain: 'arbitrum',
                symbol: 'YFI',
                address: '0x82e3a8f066a6989666b031d916c43672085b1582',
                decimals: 18
            },
            { 
                id: 54,
                name: 'Zippie',
                chain: 'arbitrum',
                symbol: 'ZIPT',
                address: '0x0f61b24272af65eacf6adfe507028957698e032f',
                decimals: 18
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