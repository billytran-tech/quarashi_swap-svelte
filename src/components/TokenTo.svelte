<script>
    import { selectChain, swapInfo, menu, tokens } from "../stores.js";
    import SelectToken from "./SelectToken.svelte";
    import { getTokens } from "../common/utils";
    import { PAGE_SIZE } from "../constants/constant";

    async function handleSelectToken() {
        $selectChain.fromTo = "to";
        $tokens.page = 0;
        $tokens.isEnd = false;
        let result = await getTokens(
            $swapInfo.toChain.network,
            $tokens.page + 1,
            PAGE_SIZE
        );
        $tokens.tokens = [...[], ...result.results];
        $tokens.page = $tokens.page + 1;
        $tokens.isEnd = result.next == null ? true : false;
        $selectChain.chain = $swapInfo.toChain;
    }
</script>

<div class="flex justify-between flex-wrap">
    <div class="flex flex-col">
        {#if $swapInfo.toToken == null}
            <label
                for="modal-tokenlist"
                on:click={handleSelectToken}
                class="btn-secondary rounded-full px-4 py-2">Select Token</label
            >
        {:else}
            <SelectToken token={$swapInfo.toToken} fromTo="to" />
        {/if}
        {#if $menu == "swaps"}
            {#if $swapInfo.dex}
                <div class="text-gray-200">
                    Trade Via <span>{$swapInfo.dex.name}</span>
                </div>
            {:else}
                <div />
            {/if}
        {:else}
            <div />
        {/if}
    </div>
    <div class="flex flex-col">
        {#if $swapInfo.crossTrade || $swapInfo.dex}
            <input
                type="number"
                placeholder=""
                id="to_amount"
                value={$swapInfo.toAmount > 0
                    ? $swapInfo.toAmount.toFixed(5)
                    : ""}
                class="bg-transparent text-2xl text-gray-300 border-0 outline-0 token-in-out"
                disabled
            />
            {#if $swapInfo.toPrice > 0}
                <div class="text-gray-200 token-in-out">
                    ${$swapInfo.toPrice.toFixed(2)}
                </div>
            {:else}
                <div />
            {/if}
        {:else}
            {#if $swapInfo.hasOwnProperty("error")}
                <input
                    type="text"
                    placeholder=""
                    id="to_amount"
                    value="Trading is not available"
                    class="bg-transparent text-gray-300 border-0 outline-0 token-in-out"
                    disabled
                />
            {:else}
                <div />
            {/if}
        {/if}
    </div>
</div>
