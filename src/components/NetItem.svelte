<script>
    export let net

    let imageSrc='/coin-logos/'+net.name+'.png'
</script>

<div class="net-item px-2 py-3 rounded-lg" style="background: rgba(11, 11, 18, 0.5);">
    <div class="flex justify-center">
        <div class="p-2 rounded-full" style="background: rgba(255, 255, 255, 0.2);">
            <img src="{imageSrc}" alt="image" width="22" height="22">
        </div>
    </div>
    <div class="text-white text-xs font-light text-center">{net.name}</div>
</div>