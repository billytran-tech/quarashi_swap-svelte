<script>
    import TokensListModal from "./TokensListModal.svelte";
    import TradeSuccessModal from "./TradeSuccessModal.svelte";
    import SelectChain from "./SelectChain.svelte";
    import TokenFrom from "./TokenFrom.svelte";
    import TokenTo from "./TokenTo.svelte";
    import DexList from "./DexList.svelte";
    import CrossChain from "./CrossChain.svelte";
    import ButtonGroup from "./ButtonGroup.svelte";
    import TradeSetting from "./TradeSetting.svelte";
    import {
        swapInfo,
        menu,
        tokens,
        storeWalletProvider,
        walletAddress,
        isLoading,
        rubicSDK,
    } from "../stores.js";
    import { getTokens, getTokenPrice } from "../common/utils";
    import { PAGE_SIZE } from "../constants/constant";
    import { CROSS_CHAIN_TRADE_TYPE } from "../constants/trade-type";

    async function switchFromTo() {
        let chain = $swapInfo.fromChain;
        let token = $swapInfo.fromToken;
        $swapInfo.fromChain = $swapInfo.toChain;
        $swapInfo.fromToken = $swapInfo.toToken;
        $swapInfo.fromAmount = 0;
        $swapInfo.fromPrice = 0;
        $swapInfo.toChain = chain;
        $swapInfo.toToken = token;
        $swapInfo.toAmount = 0;
        $swapInfo.toPrice = 0;
        $swapInfo.dexes = [];
        $swapInfo.dex = null;
        $swapInfo.crossTrade = null;
        $swapInfo.status = 0;

        $tokens.page = 0;
        $tokens.isEnd = false;
        let result = await getTokens(
            $swapInfo.fromChain.network,
            $tokens.page + 1,
            PAGE_SIZE
        );
        $tokens.tokens = [...[], ...result.results];
        $tokens.page = $tokens.page + 1;
        $tokens.isEnd = result.next == null ? true : false;
    }

    let isTransactionDetails = false;

    setInterval(getTokenPrices, 10000);
    async function getTokenPrices() {
        if (
            $swapInfo.fromToken &&
            $swapInfo.toToken &&
            $storeWalletProvider &&
            $swapInfo.fromAmount > 0
        ) {
            let fromTokenPrice = await getTokenPrice(
                $swapInfo.fromChain,
                $swapInfo.fromToken
            );
            let toTokenPrice = await getTokenPrice(
                $swapInfo.toChain,
                $swapInfo.toToken
            );

            if (
                $swapInfo.fromToken.usdPrice != fromTokenPrice ||
                $swapInfo.toToken.usdPrice != toTokenPrice
            ) {
                $swapInfo.fromToken.usdPrice = fromTokenPrice;
                $swapInfo.toToken.usdPrice = toTokenPrice;

                if (!$isLoading) $swapInfo.status = 5;
            }
        }
    }
</script>

<div class="flex flex-col w-full">
    <div class="card">
        <div class="card-body">
            <div class="flex justify-between items-center">
                <span class="text-white">Select tokens:</span>
                <div class="dropdown dropdown-end">
                    <label tabindex="0" class="trade-setting-icon"
                        ><img
                            src="/icon_slippage_tolerance.png"
                            alt="icon image"
                            width="24"
                            height="24"
                        /></label
                    >
                    <div tabindex="0" class="dropdown-content p-3 shadow bg-gray-800 text-white rounded-box w-80">
                        <TradeSetting />
                    </div>
                </div>
            </div>

            <div
                class="flex justify-between mt-5 px-5 py-3 net-section rounded-xl"
            >
                <div class="flex items-center">
                    <SelectChain chain={$swapInfo.fromChain} />
                </div>
                <div class="flex justify-center">
                    <div
                        class="rounded-full p-2"
                        style="background: rgba(11, 11, 18, 0.8); width: 2.2rem"
                    >
                        <img
                            src="/net_exchange.png"
                            alt="icon image"
                            width="24"
                            height="24"
                        />
                    </div>
                </div>
                <div class="flex items-center flex-row-reverse">
                    <SelectChain chain={$swapInfo.toChain} />
                </div>
            </div>

            <div class="mt-10">
                <TokenFrom />

                <div class="flex items-center my-5">
                    <div class="custom-divider" />
                    <div
                        class="rounded-full p-2"
                        style="background: rgba(255, 255, 255, 0.1);"
                    >
                        <a href="#" on:click={switchFromTo}
                            ><img
                                src="/coin_exchange.png"
                                alt="icon image"
                            /></a
                        >
                    </div>
                    <div class="custom-divider" />
                </div>

                <TokenTo />
            </div>

            {#if $menu == "swaps"}
                {#if $swapInfo.dex && $swapInfo.dexes.length > 0}
                    <div class="mt-10">
                        <DexList />
                    </div>
                {/if}
            {:else if $swapInfo.crossTrade}
                <div class="mt-10">
                    <CrossChain />
                </div>
            {/if}

            <ButtonGroup />
        </div>
    </div>

    {#if $menu == "swaps"}
        {#if $swapInfo.dex && $swapInfo.dexes.length > 0}
            {#if isTransactionDetails}
                <div class="card" style="margin-top: 20px;">
                    <div class="card-body">
                        <div
                            class="text-center"
                            style="color: #C921CD; cursor: pointer"
                            on:click={() => (isTransactionDetails = false)}
                        >
                            <i class="fa-solid fa-angle-up" />&nbsp;&nbsp;
                            Transaction details
                        </div>
                        <div
                            class="my-3"
                            style="border-top: 1px solid #383636;"
                        />
                        <div class="flex justify-between">
                            <span class="text-white">Minimum received</span>
                            <span class="text-white"
                                >{$swapInfo.dex.trade.toTokenAmountMin.tokenAmount.toFixed(
                                    5
                                )}
                                {$swapInfo.toToken.symbol}</span
                            >
                        </div>
                        <div class="flex justify-between">
                            <span class="text-white">Price impact</span>
                            <span class="text-white"
                                >{$swapInfo.dex.trade.from.calculatePriceImpactPercent(
                                    $swapInfo.dex.trade.to
                                ) < 0.01
                                    ? "<0.01"
                                    : $swapInfo.dex.trade.from.calculatePriceImpactPercent(
                                          $swapInfo.dex.trade.to
                                      )}%</span
                            >
                        </div>
                        <div class="flex justify-between">
                            <span class="text-white">Slippage</span>
                            <span class="text-white"
                                >{$swapInfo.dex.trade.slippageTolerance *
                                    100}%</span
                            >
                        </div>
                        <div class="flex justify-between">
                            <span class="text-white">Rate</span>
                            <span class="text-white"
                                >1 {$swapInfo.fromToken.symbol} = {(
                                    $swapInfo.fromToken.usdPrice /
                                    $swapInfo.toToken.usdPrice
                                ).toFixed(5)}
                                {$swapInfo.toToken.symbol}</span
                            >
                        </div>
                        {#if $swapInfo.dex.trade.path}
                            <div
                                class="my-3"
                                style="border-top: 1px solid #383636;"
                            />
                            <div class="flex justify-between">
                                <span class="text-white">Route</span>
                                <div>
                                    {#each $swapInfo.dex.trade.path as p, i}
                                        <span class="text-white"
                                            >{p.symbol}
                                            {#if i != $swapInfo.dex.trade.path.length - 1}
                                                <i
                                                    class="fa-solid fa-angle-right"
                                                    style="color: #C921CD;"
                                                />
                                            {/if}
                                        </span>
                                    {/each}
                                </div>
                            </div>
                        {/if}
                    </div>
                </div>
            {:else}
                <div
                    class="text-center mt-5"
                    style="color: #C921CD; cursor: pointer"
                    on:click={() => (isTransactionDetails = true)}
                >
                    <i class="fa-solid fa-angle-down" />&nbsp;&nbsp; Transaction
                    details
                </div>
            {/if}
        {/if}
    {:else if $swapInfo.crossTrade}
        {#if isTransactionDetails}
            <div class="card" style="margin-top: 20px;">
                <div class="card-body">
                    <div
                        class="text-center"
                        style="color: #C921CD; cursor: pointer"
                        on:click={() => (isTransactionDetails = false)}
                    >
                        <i class="fa-solid fa-angle-up" />&nbsp;&nbsp;
                        Transaction details
                    </div>
                    <div class="my-3" style="border-top: 1px solid #383636;" />
                    <div class="flex justify-between">
                        <span class="text-white">Network fee</span>
                        {#if $swapInfo.crossTrade.type == CROSS_CHAIN_TRADE_TYPE.CELER || $swapInfo.crossTrade.type == CROSS_CHAIN_TRADE_TYPE.RUBIC}
                            <span class="text-white"
                                >{$swapInfo.crossTrade.cryptoFeeToken._weiAmount
                                    .dividedBy(
                                        Math.pow(
                                            10,
                                            $swapInfo.crossTrade.cryptoFeeToken
                                                .decimals
                                        )
                                    )
                                    .toNumber()
                                    .toFixed(5)}
                                {$swapInfo.crossTrade.cryptoFeeToken
                                    .symbol}</span
                            >
                        {:else if $swapInfo.crossTrade.type == CROSS_CHAIN_TRADE_TYPE.SYMBIOSIS}
                            <span class="text-white"
                                >{$swapInfo.crossTrade.networkFee
                                    .toNumber()
                                    .toFixed(5)}
                                {$swapInfo.crossTrade.networkFeeSymbol}</span
                            >
                        {/if}
                    </div>
                    <div class="flex justify-between">
                        <span class="text-white">Protocol fee</span>
                        {#if $swapInfo.crossTrade.type == CROSS_CHAIN_TRADE_TYPE.CELER || $swapInfo.crossTrade.type == CROSS_CHAIN_TRADE_TYPE.RUBIC}
                            <span class="text-white"
                                >0.3% ≈ {$swapInfo.crossTrade.transitFeeToken._weiAmount
                                    .dividedBy(
                                        Math.pow(
                                            10,
                                            $swapInfo.crossTrade.transitFeeToken
                                                .decimals
                                        )
                                    )
                                    .toNumber()
                                    .toFixed(5)} USDC</span
                            >
                        {:else if $swapInfo.crossTrade.type == CROSS_CHAIN_TRADE_TYPE.SYMBIOSIS}
                            <span class="text-white"
                                >{$swapInfo.crossTrade.feePercent}% ≈ {$swapInfo.crossTrade.fee
                                    .toNumber()
                                    .toFixed(5)}
                                {$swapInfo.crossTrade.feeSymbol}</span
                            >
                        {/if}
                    </div>
                    <div class="my-3" style="border-top: 1px solid #383636;" />
                    {#if $swapInfo.crossTrade.type == CROSS_CHAIN_TRADE_TYPE.CELER || $swapInfo.crossTrade.type == CROSS_CHAIN_TRADE_TYPE.RUBIC}
                        <div class="flex justify-between">
                            <span class="text-white"
                                >Price impact in source network</span
                            >
                            <span class="text-white"
                                >{$swapInfo.crossTrade.priceImpactData
                                    .priceImpactFrom < 0.01 ||
                                $swapInfo.crossTrade.priceImpactData
                                    .priceImpactFrom == null
                                    ? "<0.01"
                                    : $swapInfo.crossTrade.priceImpactData
                                          .priceImpactFrom}%</span
                            >
                        </div>
                        <div class="flex justify-between">
                            <span class="text-white"
                                >Price impact in target network</span
                            >
                            <span class="text-white"
                                >{$swapInfo.crossTrade.priceImpactData
                                    .priceImpactTo < 0.01 ||
                                $swapInfo.crossTrade.priceImpactData
                                    .priceImpactTo == null
                                    ? "<0.01"
                                    : $swapInfo.crossTrade.priceImpactData
                                          .priceImpactTo}%</span
                            >
                        </div>
                    {:else if $swapInfo.crossTrade.type == CROSS_CHAIN_TRADE_TYPE.SYMBIOSIS}
                        <div class="flex justify-between">
                            <span class="text-white">Price impact</span>
                            <span class="text-white"
                                >{$swapInfo.crossTrade.priceImpact}%</span
                            >
                        </div>
                    {/if}
                    <div class="flex justify-between">
                        <span class="text-white">Minimum received</span>
                        <span class="text-white"
                            >{$swapInfo.crossTrade.toTokenAmountMin.toFixed(5)}
                            {$swapInfo.toToken.symbol}</span
                        >
                    </div>
                    <div class="my-3" style="border-top: 1px solid #383636;" />
                    <div class="flex justify-between">
                        <span class="text-white"
                            >You will receive {$swapInfo.toChain.symbol} tokens at
                            this address</span
                        >
                        <span class="text-white"
                            >{$walletAddress.substring(0, 5) +
                                "..." +
                                $walletAddress.substring(
                                    $walletAddress.length - 3
                                )}
                            <a
                                href={$swapInfo.toChain.scan_url +
                                    "/address/" +
                                    $walletAddress}
                                target="_blank"
                                style="color: #C921CD;"
                                ><i class="fa-solid fa-chart-simple" /></a
                            ></span
                        >
                    </div>
                </div>
            </div>
        {:else}
            <div
                class="text-center mt-5"
                style="color: #C921CD; cursor: pointer"
                on:click={() => (isTransactionDetails = true)}
            >
                <i class="fa-solid fa-angle-down" />&nbsp;&nbsp; Transaction
                details
            </div>
        {/if}
    {/if}

    <TokensListModal />
    <TradeSuccessModal />
</div>

<style>
    .card {
        background: rgba(8, 8, 8, 0.8);
        margin: 0 auto;
        max-width: 600px;
        width: 100%;
    }

    .net-section {
        background: rgba(255, 255, 255, 0.1);
    }

    .custom-divider {
        border-top: 1px dashed #bbb;
        margin: 0;
        width: 100%;
        height: 0;
    }

    input[type="number"]::-webkit-inner-spin-button,
    input[type="number"]::-webkit-outer-spin-button {
        -webkit-appearance: none;
        margin: 0;
    }

    .trade-setting-icon {
        cursor: pointer;
    }
</style>
