<script>
    import { selectChain, swapInfo, menu, tokens } from "../stores.js";
    import SelectToken from "./SelectToken.svelte";
    import {
        getTrades,
        getCrossTrade,
        debounce,
        getTokens,
    } from "../common/utils";
    import { PAGE_SIZE } from "../constants/constant";

    async function handleSelectToken() {
        $selectChain.fromTo = "from";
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
        $selectChain.chain = $swapInfo.fromChain;
    }

    function handleChange(e) {
        $swapInfo.fromAmount = Number(e.target.value);

        if ($menu == "swaps") getTrades();
        else getCrossTrade();
    }

    function handleMax() {
        $swapInfo.fromAmount = $swapInfo.fromToken.balance;
        document.getElementById("from_amount").value =
            $swapInfo.fromToken.balance.toFixed(5);

        if ($menu == "swaps") getTrades();
        else getCrossTrade();
    }

    const debouncedUserInput = debounce(handleChange);

    $: {
        if ($swapInfo.fromToken == null) {
            $swapInfo.fromPrice = 0;
        } else {
            $swapInfo.fromPrice =
                $swapInfo.fromAmount * $swapInfo.fromToken.usdPrice;
        }
    }
</script>

<div class="flex justify-between flex-wrap">
    <div class="flex flex-col">
        {#if $swapInfo.fromToken == null}
            <label
                for="modal-tokenlist"
                on:click={handleSelectToken}
                class="btn-secondary rounded-full px-4 py-2">Select Token</label
            >
        {:else}
            <SelectToken token={$swapInfo.fromToken} fromTo="from" />
        {/if}
        {#if $swapInfo.fromToken != null && $swapInfo.fromToken.balance > 0}
            <div class="text-gray-200">
                You have <span>{$swapInfo.fromToken.balance.toFixed(5)}</span
                >&nbsp;&nbsp;<span
                    style="color: #C921CD; cursor: pointer;"
                    on:click={handleMax}>MAX</span
                >
            </div>
        {:else}
            <div />
        {/if}
    </div>
    <div class="flex flex-col">
        <input
            type="number"
            id="from_amount"
            placeholder="Enter an amount"
            on:input={debouncedUserInput}
            class="bg-transparent text-2xl text-gray-200 border-0 outline-0 token-in-out"
        />
        {#if isNaN($swapInfo.fromPrice) || $swapInfo.fromPrice == 0}
            <div />
        {:else}
            <div class="text-gray-200 token-in-out" id="token_in_price">
                ${$swapInfo.fromPrice.toFixed(2)}
            </div>
        {/if}
    </div>
</div>
