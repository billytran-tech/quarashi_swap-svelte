<script>
    import { tradeSetting, menu } from "../stores.js";
    import { getTrades, getCrossTrade } from "../common/utils";

    function handleSlippageTolerance() {
        $tradeSetting.auto_slippage_tolerance =
            !$tradeSetting.auto_slippage_tolerance;

        if ($tradeSetting.auto_slippage_tolerance){
            $tradeSetting.slippage_tolerance_swaps = 2;
            $tradeSetting.slippage_tolerance_multichain = 4;
        }            

        calculateTrades()
    }

    function handleSettingChange(e) {
        calculateTrades()
    }

    function calculateTrades() {
        if ($menu == "swaps") getTrades();
        else getCrossTrade();
    }

    let nIntervAutoRefresh;
    function handleAutoRefresh() {
        if (!nIntervAutoRefresh) {
            nIntervAutoRefresh = setInterval(calculateTrades, 10000);
        } else {
            clearInterval(nIntervAutoRefresh);
            nIntervAutoRefresh = null;
        }
    }
</script>

<div class="flex-col">
    {#if $menu == "swaps"}
        <div class="mb-2">Slippage tolerance</div>
        <div class="flex justify-between items-center gap-2 mb-2">
            <span
                class="rounded-full px-3 py-1 slippage-tolerance-auto"
                class:on={$tradeSetting.auto_slippage_tolerance}
                on:click={handleSlippageTolerance}>Auto</span
            >
            <div class="flex items-center w-full gap-1">
                <input
                    type="number"
                    bind:value={$tradeSetting.slippage_tolerance_swaps}
                    on:input={() => {
                        $tradeSetting.auto_slippage_tolerance = false;
                    }}
                    class="trade-setting-input rounded-full w-full"
                /><span>%</span>
            </div>
        </div>
        <div class="mb-2">Transaction deadline</div>
        <div class="flex items-center gap-1 mb-2">
            <input
                type="number"
                bind:value={$tradeSetting.transaction_deadline}
                class="trade-setting-input rounded-full w-16"
            /><span>minutes</span>
        </div>
        <div class="flex justify-between items-center mb-2">
            <span>Disable multihops</span>
            <input
                type="checkbox"
                class="toggle toggle-secondary"
                bind:checked={$tradeSetting.disable_multihops}
                on:change={handleSettingChange}
            />
        </div>
        <div class="flex justify-between items-center mb-2">
            <span>Auto-refresh</span>
            <input
                type="checkbox"
                class="toggle toggle-secondary"
                bind:checked={$tradeSetting.auto_refresh}
                on:change={handleAutoRefresh}
            />
        </div>
    {:else}
        <div class="mb-2">Slippage tolerance</div>
        <div class="flex justify-between items-center gap-2 mb-2">
            <span
                class="rounded-full px-3 py-1 slippage-tolerance-auto"
                class:on={$tradeSetting.auto_slippage_tolerance}
                on:click={handleSlippageTolerance}>Auto</span
            >
            <div class="flex items-center w-full gap-1">
                <input
                    type="number"
                    bind:value={$tradeSetting.slippage_tolerance_multichain}
                    on:input={() => {
                        $tradeSetting.auto_slippage_tolerance = false;
                    }}
                    class="trade-setting-input rounded-full w-full"
                /><span>%</span>
            </div>
        </div>
        <div class="flex justify-between items-center mb-2">
            <span>Auto-refresh</span>
            <input
                type="checkbox"
                class="toggle toggle-secondary"
                bind:checked={$tradeSetting.auto_refresh}
                on:change={handleAutoRefresh}
            />
        </div>
    {/if}
</div>

<style>
    .slippage-tolerance-auto.on {
        background: #c921cd;
        border: none;
    }
    .slippage-tolerance-auto {
        background: none;
        border: 1px solid white;
        cursor: pointer;
    }
    .trade-setting-input {
        background: #344050;
        border: 1px solid #c921cd;
        padding: 0.2rem 0.4rem;
        text-align: right;
    }
</style>
