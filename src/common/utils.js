import { get } from 'svelte/store';
import { swapInfo, rubicSDK, isLoading, isTokenLoading, alert, tradeSetting } from '../stores.js'
import { NATIVE_TOKEN_ADDRESS } from '../constants/native-token-address';
import { TRADE_TYPE } from '../constants/trade-type'

export const getTrades = async () => {
    let storeSwapInfo = get(swapInfo)
    let storeRubicSDK = get(rubicSDK)
    let storeIsLoading = get(isLoading)
    let storeTradeSetting = get(tradeSetting)

    const blockchain = storeSwapInfo.fromChain.symbol
    let trades = []
    const options = {
        disabledProviders: [TRADE_TYPE.ZRX_ETHEREUM],
        disableMultihops: storeTradeSetting.disable_multihops,
        slippageTolerance: storeTradeSetting.slippage_tolerance_swaps/100,
        deadlineMinutes: storeTradeSetting.transaction_deadline
    }

    if (storeSwapInfo.fromToken != null && storeSwapInfo.toToken != null && storeSwapInfo.fromAmount > 0) {
        storeIsLoading = true
        storeSwapInfo.dex = null
        isLoading.set(storeIsLoading)

        try {
            trades = await storeRubicSDK.instantTrades.calculateTrade(
                {
                    blockchain,
                    address: storeSwapInfo.fromToken.address
                },
                storeSwapInfo.fromAmount,
                storeSwapInfo.toToken.address,
                options
            );

            let dexes = []
            storeSwapInfo.fromChain.dexes.forEach(dex => {
                let trade = trades.find(t => t.type == dex.type);

                if (trade == undefined || (trade != undefined && trade.error)) {
                    dexes.push({
                        name: dex.name,
                        type: dex.type,
                        trade: null,
                        amount: 0,
                        price: 0,
                        gasFeeInEth: 9999,
                        gasFeeInUsd: 9999,
                    })
                } else {
                    dexes.push({
                        name: dex.name,
                        type: dex.type,
                        trade: trade,
                        amount: trade ? trade.to.tokenAmount.toNumber() : 0,
                        price: trade ? trade.to.price.toNumber() * trade.to.tokenAmount.toNumber() : 0,
                        gasFeeInEth: trade ? (storeSwapInfo.fromChain.symbol == 'ETH' ? trade.gasFeeInfo.gasFeeInEth.toNumber() : 0) : 9999,
                        gasFeeInUsd: trade ? (storeSwapInfo.fromChain.symbol == 'ETH' ? trade.gasFeeInfo.gasFeeInUsd.toNumber() : 0) : 9999,
                    })
                }
            })

            dexes.sort((a, b) => { return a.gasFeeInEth - b.gasFeeInEth; })
            storeSwapInfo.dexes = dexes
            storeSwapInfo.dex = dexes[0].trade ? dexes[0] : null

            console.log(storeSwapInfo.dex)

            if (storeSwapInfo.dex) {
                storeSwapInfo.toAmount = storeSwapInfo.dex.amount
                storeSwapInfo.toPrice = storeSwapInfo.dex.price

                if (storeSwapInfo.fromAmount > storeSwapInfo.fromToken.balance) {
                    storeSwapInfo.status = 4
                } else {
                    let isApprove = await storeSwapInfo.dex.trade.needApprove()
                    if (isApprove) storeSwapInfo.status = 1
                    else storeSwapInfo.status = 2
                }
            }
        } catch (err) {
            console.log(err)
            alert.set(err)
            storeSwapInfo.status = 5
        }

        storeIsLoading = false
        isLoading.set(storeIsLoading)
        swapInfo.set(storeSwapInfo)
    }
}

export const getCrossTrade = async () => {
    let storeSwapInfo = get(swapInfo)
    let storeRubicSDK = get(rubicSDK)
    let storeIsLoading = get(isLoading)
    let storeTradeSetting = get(tradeSetting)

    const blockchain = storeSwapInfo.fromChain.symbol
    const options = {
        disabledProviders: [TRADE_TYPE.ZRX_ETHEREUM],
        slippageTolerance: storeTradeSetting.slippage_tolerance_multichain/100
    }

    if (storeSwapInfo.fromToken != null && storeSwapInfo.toToken != null && storeSwapInfo.fromAmount > 0) {
        storeIsLoading = true
        storeSwapInfo.crossTrade = null
        isLoading.set(storeIsLoading)

        try {
            let trades = await storeRubicSDK.crossChain.calculateTrade(
                {
                    blockchain,
                    address: storeSwapInfo.fromToken.address
                },
                storeSwapInfo.fromAmount,
                {
                    blockchain: storeSwapInfo.toChain.symbol,
                    address: storeSwapInfo.toToken.address
                },
                options
            );

            console.log(trades)

            if (trades.length > 0) {
                let trade = trades[0]
                if (trade.error) {
                    if (trade.trade) {
                        storeSwapInfo.status = 6
                        storeSwapInfo = {
                            ...storeSwapInfo, error: trade.error
                        }
                    } else {
                        //storeSwapInfo.crossTrade = null
                        storeSwapInfo = {
                            ...storeSwapInfo, error: trade.error, crossTrade: null
                        }
                        storeSwapInfo.status = 0
                    }
                } else {
                    storeSwapInfo.crossTrade = trade.trade
                    storeSwapInfo.toAmount = storeSwapInfo.crossTrade.to.tokenAmount.toNumber()
                    storeSwapInfo.toPrice = storeSwapInfo.crossTrade.to.tokenAmount.toNumber() * storeSwapInfo.crossTrade.to.price.toNumber()

                    if (storeSwapInfo.fromAmount > storeSwapInfo.fromToken.balance) {
                        storeSwapInfo.status = 4
                    } else {
                        let isApprove = await storeSwapInfo.crossTrade.needApprove()
                        if (isApprove) storeSwapInfo.status = 1
                        else storeSwapInfo.status = 2
                    }
                }
            }
        }
        catch (err) {
            console.log(err)
            alert.set(err)
            storeSwapInfo.status = 5
        }

        storeIsLoading = false
        isLoading.set(storeIsLoading)
        swapInfo.set(storeSwapInfo)
    }
}

export const getTokens = async (network, page, pageSize) => {
    let storeIsTokenLoading = get(isTokenLoading)
    storeIsTokenLoading = true
    isTokenLoading.set(storeIsTokenLoading)

    //const endpoint = 'https://thingproxy.freeboard.io/fetch/https://api.rubic.exchange/api/tokens/?network='+network+'&page='+page+'&pageSize='+pageSize
    const endpoint = 'https://swap.quarashi.network/api/tokens/?network=' + network + '&page=' + page + '&pageSize=' + pageSize
    const response = await fetch(endpoint)
    const data = await response.json()
    console.log(data)

    storeIsTokenLoading = get(isTokenLoading)
    storeIsTokenLoading = false
    isTokenLoading.set(storeIsTokenLoading)

    return data
}

export const getTokensByAddress = async (network, address) => {
    let storeIsTokenLoading = get(isTokenLoading)
    storeIsTokenLoading = true
    isTokenLoading.set(storeIsTokenLoading)

    //const endpoint = 'https://thingproxy.freeboard.io/fetch/https://api.rubic.exchange/api/tokens/?network='+network+'&address='+address
    const endpoint = 'https://swap.quarashi.network/api/tokens/?network=' + network + '&address=' + address
    const response = await fetch(endpoint)
    const data = await response.json()
    console.log(data)

    storeIsTokenLoading = get(isTokenLoading)
    storeIsTokenLoading = false
    isTokenLoading.set(storeIsTokenLoading)

    return data
}

export const getTokensByName = async (network, name) => {
    let storeIsTokenLoading = get(isTokenLoading)
    storeIsTokenLoading = true
    isTokenLoading.set(storeIsTokenLoading)

    //const endpoint = 'https://thingproxy.freeboard.io/fetch/https://api.rubic.exchange/api/tokens/?network='+network+'&title='+name
    const endpoint = 'https://swap.quarashi.network/api/tokens/?network=' + network + '&title=' + name
    const response = await fetch(endpoint)
    const data = await response.json()
    console.log(data)

    storeIsTokenLoading = get(isTokenLoading)
    storeIsTokenLoading = false
    isTokenLoading.set(storeIsTokenLoading)

    return data
}

export const getTokenPrice = async (chain, token) => {
    let storeRubicSDK = get(rubicSDK)
    const cryptoPriceApi = storeRubicSDK.cryptoPriceApi;
    let price
    if (token.address == NATIVE_TOKEN_ADDRESS) {
        price = await cryptoPriceApi.getNativeCoinPrice(chain.symbol);
    } else {
        price = await cryptoPriceApi.getErc20TokenPrice({ address: token.address, blockchain: chain.symbol });
    }

    return price.toNumber() == NaN ? 0 : price.toNumber()
}

export const debounce = (func, delay = 350) => {
    let timerId;
    return (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => {
            func.apply(this, args);
        }, delay);
    };
}