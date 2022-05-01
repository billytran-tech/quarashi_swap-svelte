import { get } from 'svelte/store';
import { swapInfo, rubicSDK, isLoading } from '../stores.js'

export const getTrades = async () => {
    let storeSwapInfo = get(swapInfo)
    let storeRubicSDK = get(rubicSDK)
    let storeIsLoading = get(isLoading)

    const blockchain = storeSwapInfo.fromChain.symbol
    let trades = []
    
    storeIsLoading = true
    isLoading.set(storeIsLoading)

    if(storeSwapInfo.fromToken != null && storeSwapInfo.toToken != null && storeSwapInfo.fromAmount>0){
        trades = await storeRubicSDK.instantTrades.calculateTrade(
            {
                blockchain,
                address: storeSwapInfo.fromToken.address
            },
            storeSwapInfo.fromAmount,
            storeSwapInfo.toToken.address
        );

        /*trades.forEach(t => {
            console.log(t.toTokenAmountMin.tokenAmount.toNumber())
        })*/

        let dexes = []
        storeSwapInfo.fromChain.dexes.forEach(dex => {
            let trade = trades.find(t => t.type == dex.type);
            dexes.push({
                name: dex.name,
                type: dex.type,
                trade: trade,
                amount: trade ? trade.to.tokenAmount : 0,
                price: trade ? trade.to.price*trade.to.tokenAmount : 0,
                gasFeeInEth: trade ? trade.gasFeeInfo.gasFeeInEth.toNumber() : 9999,
                gasFeeInUsd: trade ? trade.gasFeeInfo.gasFeeInUsd.toNumber() : 9999,
            })
        })
        
        dexes.sort((a, b) => { return a.gasFeeInEth - b.gasFeeInEth; })
        storeSwapInfo.dexes = dexes
        storeSwapInfo.dex = dexes[0].trade ? dexes[0] : null

        if(storeSwapInfo.dex){
            let isApprove = await storeSwapInfo.dex.trade.needApprove()
            if(isApprove) storeSwapInfo.status = 1
            else storeSwapInfo.status = 2
        }

        storeIsLoading = false
        isLoading.set(storeIsLoading)

        swapInfo.set(storeSwapInfo)        
    }
}