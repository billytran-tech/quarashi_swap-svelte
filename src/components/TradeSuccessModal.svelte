<script>
    import { swapInfo, menu } from '../stores.js'
</script>

<input type="checkbox" id="modal-trade-success" class="modal-toggle">
<div class="modal">
    <div class="modal-box" style="max-width:400px; width:400px">
        <div class="flex justify-center my-10 text-8xl">
            <i class="far fa-circle-check" style="color: #C921CD"></i>
        </div>
        <div class="flex justify-center mt-10">
            {#if $menu == 'swaps'}
                <span class="text-white text-center font-bold text-2xl">
                    The transaction<br>was successfully<br>sent!
                </span>
            {:else}
                <span class="text-white text-center font-bold text-2xl">
                    Successful swap<br>in source network!
                </span>    
            {/if}            
        </div>
        <div class="flex justify-center mt-10">
            {#if $menu == 'swaps'}
                <span class="text-white text-center">
                    See transaction <a href="{$swapInfo.fromChain.scan_url + '/tx/' + $swapInfo.hash}" target="_blank" style="color: #C921CD;">details</a>.
                </span>
            {:else}
                <span class="text-white text-center">
                    See transaction <a href="{$swapInfo.fromChain.scan_url + '/tx/' + $swapInfo.hash}" target="_blank" style="color: #C921CD;">details</a>.
                    It will appears in <a href="/my-trades" target="_blank" style="color: #C921CD;">My trades</a>&nbsp;page soon.
                </span>
            {/if}
        </div>
        <div class="flex justify-center mt-5">
            <label for="modal-trade-success" class="btn-secondary w-full rounded-full px-6 py-2 text-center">OK</label>
        </div>
    </div>
</div>
