<script>
    export let wallet

    let imageSrc='/wallet-logos/'+wallet.logo
</script>

<div class="flex justify-between items-center wallet-item mt-5">
    <span class="active">{wallet.name}</span>
    <img src="{imageSrc}" alt="icon image" width="24" height="24">
</div>

<style>
    .wallet-item {
        border: 1px solid #C921CD;
        border-radius: 10px;
        padding: 15px;
        cursor: pointer;
    }
</style>