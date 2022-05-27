<script>
    import { storeWalletProvider } from '../stores.js'
    
    let my_trades = []
    $:{
        if($storeWalletProvider){
            let json = localStorage.getItem($storeWalletProvider?.address)
            if(json){
                my_trades = JSON.parse(json)
            }
        }
    }  
</script>

<div class="flex flex-grow">
    <div class="flex flex-col w-full">
        <div class="card">
            <div class="card-body text-white">
                <div class="text-2xl">My Trades</div>
                {#if my_trades.length > 0}
                    <div style="overflow-x: auto;">
                        <table class="table-auto">
                            <thead>
                                <tr>
                                    <th>Status</th>
                                    <th>
                                        <div class="flex items-center">From&nbsp;<i class="fa-solid fa-arrow-right"></i>&nbsp;To</div>
                                    </th>
                                    <th>Provider</th>
                                    <th>Send</th>
                                    <th>Expected</th>
                                    <th>Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {#each my_trades as trade}
                                    <tr>
                                        <td>
                                            <a href="{trade.scan + '/tx/' + trade.hash}" class="flex justify-center items-center">
                                                <i class="fa-regular fa-circle-dot" style="color: #C921CD"></i>&nbsp;
                                                Completed&nbsp;
                                                <i class="fa-solid fa-chart-simple" style="color: #C921CD"></i>
                                            </a>
                                        </td>
                                        <td>
                                            <a href="{trade.scan + '/tx/' + trade.hash}" class="flex flex-col">
                                                <div class="flex justify-center items-center">
                                                    <img src="{'/chain-logos/'+trade.from+'.png'}" alt="image" width="18" height="18">&nbsp;
                                                    <span>{trade.from}</span>
                                                </div>
                                                <span class="flex justify-center items-center"><i class="fa-solid fa-arrow-down"></i></span>
                                                <div class="flex justify-center items-center">
                                                    <img src="{'/chain-logos/'+trade.to+'.png'}" alt="image" width="18" height="18">&nbsp;
                                                    <span>{trade.to}</span>
                                                </div>
                                            </a>
                                        </td>
                                        <td>
                                            <a href="{trade.scan + '/tx/' + trade.hash}" class="flex justify-center items-center">
                                                <i class="fa-solid fa-arrow-right-arrow-left" style="color: #C921CD"></i>&nbsp;
                                                Cross - Chain
                                            </a>
                                        </td>
                                        <td>
                                            <a href="{trade.scan + '/tx/' + trade.hash}" class="flex flex-col">
                                                <div class="flex justify-center items-center">{trade.send.amount}</div>
                                                <div class="flex justify-center items-center">
                                                    <img src="{trade.send.image}" alt="image" width="18" height="18">&nbsp;
                                                    <span>{trade.send.token}</span>
                                                </div>
                                            </a>
                                        </td>
                                        <td>
                                            <a href="{trade.scan + '/tx/' + trade.hash}" class="flex flex-col">
                                                <div class="flex justify-center items-center">{trade.expected.amount}</div>
                                                <div class="flex justify-center items-center">
                                                    <img src="{trade.expected.image}" alt="image" width="18" height="18">&nbsp;
                                                    <span>{trade.expected.token}</span>
                                                </div>
                                            </a>
                                        </td>
                                        <td>
                                            <a href="{trade.scan + '/tx/' + trade.hash}" class="flex justify-center">{trade.date}</a>
                                        </td>
                                    </tr>
                                {/each}                                
                            </tbody>
                        </table>
                    </div>
                {:else}
                    <div class="text-center">You have no trades yet.</div>
                {/if}                                
            </div>
        </div>
    </div>
</div>

<style>
    .card {
        background: rgba(8, 8, 8, 0.8);
        margin:0 auto;
        min-width: 1000px;
    }

    table {
        border-collapse: collapse;
        width: 100%;
    }

    table td, table th {
        border: 1px solid rgb(80, 79, 79);
        padding: 8px;
    }

    table th {
        padding-top: 12px;
        padding-bottom: 12px;
        text-align: left;
        background-color: #282929;
    }
</style>