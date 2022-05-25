<script>
    import { selectChain, swapInfo, menu } from '../stores.js'
    import SelectToken from './SelectToken.svelte'
    import { getTrades, getCrossTrade, debounce } from '../common/utils';

    function handleSelectToken(){
        $selectChain.fromTo='from'
        $selectChain.chain=$swapInfo.fromChain
    }

    function handleChange(e){
        $swapInfo.fromAmount = Number(e.target.value)
        
        if($menu == 'swaps') getTrades()
        else getCrossTrade()
    }

    function handleMax(){
        $swapInfo.fromAmount = $swapInfo.fromToken.balance
        document.getElementById("from_amount").value = $swapInfo.fromToken.balance
    }

    const debouncedUserInput = debounce(handleChange)

    $: {
        if($swapInfo.fromToken == null){
            $swapInfo.fromPrice = 0
        }else{
            /*if($swapInfo.fromToken.hasOwnProperty('price')){
                $swapInfo.fromPrice = $swapInfo.fromAmount * $swapInfo.fromToken.price
            }else{
                $swapInfo.fromPrice = 0
            }*/
            $swapInfo.fromPrice = $swapInfo.fromAmount * $swapInfo.fromToken.usdPrice
        }        
    }
    
</script>

<div class="flex justify-between items-center">
    {#if $swapInfo.fromToken == null}
    <label for="modal-tokenlist" on:click="{handleSelectToken}" class="btn-secondary rounded-full px-4 py-2">Select Token</label>
    {:else}
    <SelectToken token={$swapInfo.fromToken} fromTo="from"/>
    {/if}
    <input type="number" id="from_amount" placeholder="Enter an amount" on:input={debouncedUserInput} class="bg-transparent text-right text-2xl text-gray-200 border-0 outline-0">
</div>
<div class="flex justify-between items-center p-2">
    {#if $swapInfo.fromToken != null && $swapInfo.fromToken.balance>0}
    <div class="text-gray-200">You have <span>{$swapInfo.fromToken.balance}</span>&nbsp;&nbsp;<span style="color: #C921CD; cursor: pointer;" on:click={handleMax}>MAX</span></div>
    {:else}
    <div></div>
    {/if}
    {#if isNaN($swapInfo.fromPrice) || $swapInfo.fromPrice == 0}
    <div></div>
    {:else}
    <div class="text-gray-200">${$swapInfo.fromPrice.toFixed(2)}</div>
    {/if}    
</div>