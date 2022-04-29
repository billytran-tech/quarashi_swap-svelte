<script>
    import { swapInfo } from '../stores.js'

    export let dex

    let active = true
    $: active = dex.type == $swapInfo.dex.type ? true : false
</script>

<div class="rounded-xl text-gray-300 p-5 relative {active == true ? 'dex-active' : 'dex'}" on:click="{ () => $swapInfo.dex = dex }">
    <div class="absolute shadow-lg rounded p-1" style="top: -10px; left: 30px; background: {active == true ? '#C921CD' : '#000000'};">Via {dex.name}</div>
    <div class="flex flex-col">
        <div class="text-2xl mt-2">0.000025648</div>
        <div>Est.gas fee ≈ $18.14</div>
    </div>
</div>