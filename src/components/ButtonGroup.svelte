<script>
    import Loading from "./Loading.svelte";
    import {
        rubicSDK,
        swapInfo,
        storeWalletProvider,
        walletAddress,
        isLoading,
        isApproveSwap,
        alert,
        menu,
        web3Modal,
        web3,
    } from "../stores.js";
    import { configuration } from "../constants/rpc-providers";
    import { NATIVE_TOKEN_ADDRESS } from "../constants/native-token-address";
    import { getTrades, getCrossTrade } from "../common/utils";

    let nIntervId;

    async function handleApprove() {
        $isLoading = true;
        $alert = "Approve in progress";

        if ($menu == "swaps") await $swapInfo.dex.trade.approve();
        else await $swapInfo.crossTrade.approve();

        $alert = "Successful approve";
        $isApproveSwap = false;
        $isLoading = false;
    }

    async function handleSwap() {
        $isLoading = true;
        $alert = "Trade in progress";

        try {
            if ($menu == "swaps") {
                await $swapInfo.dex.trade.swap({ onConfirm, onApprove });
            } else {
                await $swapInfo.crossTrade.swap({ onConfirm, onApprove });
            }
        } catch (err) {
            console.log(err.stack.includes("InsufficientFundsError"));
            if (err.stack.includes("InsufficientFundsError")) {
                $alert = "Insufficient funds error.";
            } else {
                $alert = err;
            }
        }

        $isLoading = false;
    }

    function onApprove(hash) {
        console.log("Approve: " + hash);
        $isLoading = false;
        $alert = "Successful approve";
        $isApproveSwap = false;
    }

    function onConfirm(hash) {
        console.log("Confirm: " + hash);
        $isLoading = false;
        $isApproveSwap = true;
        $swapInfo.hash = hash;

        if ($menu == "multichain") {
            let json = localStorage.getItem($walletAddress);
            let trades = [];
            if (json) {
                trades = JSON.parse(json);
            }
            let today = new Date();
            trades.push({
                from: $swapInfo.fromChain.label,
                to: $swapInfo.toChain.label,
                send: {
                    token: $swapInfo.fromToken.symbol,
                    image: $swapInfo.fromToken.image,
                    amount: $swapInfo.fromAmount,
                },
                expected: {
                    token: $swapInfo.toToken.symbol,
                    image: $swapInfo.toToken.image,
                    amount: $swapInfo.toAmount,
                },
                date:
                    today.getDate() +
                    "." +
                    (today.getMonth() + 1) +
                    "." +
                    today.getFullYear() +
                    " " +
                    today.getHours() +
                    ":" +
                    today.getMinutes(),
                hash: hash,
                scan: $swapInfo.fromChain.scan_url,
                status: "Pending",
            });
            localStorage.setItem($walletAddress, JSON.stringify(trades));
        }

        if (!nIntervId) {
            nIntervId = setInterval(getTransactionReceipt, 2000, hash);
        }
    }

    function getTransactionReceipt(hash) {
        $web3.eth.getTransactionReceipt(hash, function (e, data) {
            if (e !== null) {
                console.log(e);
                $alert = e;
                clearInterval(nIntervId);
                nIntervId = null;

                if ($menu == "multichain") {
                    let json = localStorage.getItem($walletAddress);
                    let trades = [];
                    if (json) {
                        trades = JSON.parse(json);
                    }

                    for (let i = 0; i < trades.length; i++) {
                        if (trades[i].hash == hash) trades[i].status = "Failed";
                    }
                    localStorage.setItem(
                        $walletAddress,
                        JSON.stringify(trades)
                    );
                }
            } else {
                console.log(data);
                if (data) {
                    let status = "Completed";
                    if (data.status == "0x0") {
                        console.log("Trade is failed !");
                        $alert = "Trade is failed !";
                        status = "Failed";
                    } else {
                        console.log("Successful trade !");
                        $alert = "Successful trade !";
                        document.getElementById("modal-trade-success").click();
                        status = "Completed";

                        getBalance(
                            $swapInfo.fromChain,
                            $swapInfo.fromToken,
                            "from"
                        );
                        getBalance($swapInfo.toChain, $swapInfo.toToken, "to");
                        console.log($swapInfo);
                    }
                    clearInterval(nIntervId);
                    nIntervId = null;

                    if ($menu == "multichain") {
                        let json = localStorage.getItem($walletAddress);
                        let trades = [];
                        if (json) {
                            trades = JSON.parse(json);
                        }

                        for (let i = 0; i < trades.length; i++) {
                            if (trades[i].hash == hash)
                                trades[i].status = status;
                        }
                        localStorage.setItem(
                            $walletAddress,
                            JSON.stringify(trades)
                        );
                    }
                }
            }
        });
    }

    async function getBalance(_chain, _token, fromTo) {
        const web3Public = $rubicSDK.web3PublicService.getWeb3Public(
            _chain.symbol
        );

        let bigNum;
        try {
            if (_token.address == NATIVE_TOKEN_ADDRESS) {
                bigNum = await web3Public.getBalance($walletAddress);
            } else {
                bigNum = await web3Public.getBalance(
                    $walletAddress,
                    _token.address
                );
            }

            let balance = bigNum
                .dividedBy(Math.pow(10, _token.decimals))
                .toNumber();

            console.log(balance);

            if (fromTo == "from") {
                $swapInfo.fromToken = {
                    ..._token,
                    balance: Number.isInteger(balance)
                        ? balance
                        : balance.toFixed(4),
                };
            } else {
                $swapInfo.toToken = {
                    ..._token,
                    balance: Number.isInteger(balance)
                        ? balance
                        : balance.toFixed(4),
                };
            }
        } catch (err) {
            if (fromTo == "from") {
                $swapInfo.fromToken = {
                    ..._token,
                    balance: 0,
                };
            } else {
                $swapInfo.toToken = {
                    ..._token,
                    balance: 0,
                };
            }
        }
    }

    async function handleSwitchNetwork() {
        $isLoading = true;
        await window.ethereum.request({
            method: "wallet_switchEthereumChain",
            params: [{ chainId: "0x" + $swapInfo.fromChain.id.toString(16) }],
        });
    }

    window.ethereum
        ? window.ethereum.on("chainChanged", (chainId) => {
              $storeWalletProvider.chainId = chainId;
              updateRubicSDK();
          })
        : {};

    async function updateRubicSDK() {
        const walletProvider = $storeWalletProvider;
        let updateConfiguration = { ...configuration, walletProvider };
        await $rubicSDK.updateConfiguration(updateConfiguration);
        $isLoading = false;
    }

    let provider;

    async function handleConnectWallet() {
        console.log("Opening a dialog", $web3Modal);
        try {
            provider = await $web3Modal.connect();
        } catch (e) {
            console.log("Could not get a wallet connection", e);
            return;
        }

        // Subscribe to accounts change
        provider.on("accountsChanged", (accounts) => {
            fetchAccountData();
        });

        // Subscribe to chainId change
        provider.on("chainChanged", (chainId) => {
            fetchAccountData();
        });

        // Subscribe to networkId change
        provider.on("networkChanged", (networkId) => {
            fetchAccountData();
        });

        await fetchAccountData();
    }

    async function fetchAccountData() {
        // Get a Web3 instance for the wallet
        $web3 = new Web3(provider);

        console.log("Web3 instance is", $web3);

        // Get connected chain id from Ethereum node
        const chainId = await $web3.eth.getChainId();
        // Load chain information over an HTTP API
        const chainData = evmChains.getChain(chainId);
        //document.querySelector("#network-name").textContent = chainData.name;

        // Get list of accounts of the connected wallet
        const accounts = await $web3.eth.getAccounts();

        // MetaMask does not give you all accounts, only the selected account
        console.log("Got accounts", accounts);
        //selectedAccount = accounts[0];

        $storeWalletProvider = {
            //address: '0xea1471b81311faad662094dca6865c57203e9af0',
            address: accounts[0].toLowerCase(),
            chainId,
            core: $web3,
        };

        $walletAddress = accounts[0].toLowerCase();

        if ($swapInfo.fromToken != null) {
            let chain = $swapInfo.fromChain;
            const web3Public = $rubicSDK.web3PublicService.getWeb3Public(
                chain.symbol
            );

            let bigNum;
            if ($swapInfo.fromToken.address == NATIVE_TOKEN_ADDRESS) {
                bigNum = await web3Public.getBalance($walletAddress);
            } else {
                bigNum = await web3Public.getBalance(
                    $walletAddress,
                    $swapInfo.fromToken.address
                );
            }

            let balance = bigNum
                .dividedBy(Math.pow(10, $swapInfo.fromToken.decimals))
                .toNumber();
            $swapInfo.fromToken = {
                ...$swapInfo.fromToken,
                balance: Number.isInteger(balance)
                    ? balance
                    : balance.toFixed(4),
            };
        }

        const walletProvider = $storeWalletProvider;
        let updateConfiguration = { ...configuration, walletProvider };
        await $rubicSDK.updateConfiguration(updateConfiguration);
    }

    async function handleRateUpdate() {
        if ($menu == "swaps") getTrades();
        else getCrossTrade();
    }
</script>

<div class="my-10 relative">
    {#if !$walletAddress}
        <label
            for="modal-connect-wallet1"
            class="btn-secondary absolute w-full rounded-full px-6 py-3 text-center"
            on:click={handleConnectWallet}>Connect Wallet</label
        >
    {:else if $storeWalletProvider.chainId != $swapInfo.fromChain.id}
        <div
            class="{$isLoading
                ? 'btn-status'
                : 'btn-secondary'} w-full rounded-full px-6 py-3 text-center relative"
            on:click={$isLoading ? {} : handleSwitchNetwork}
        >
            <Loading />Switch to {$swapInfo.fromChain.symbol} network
        </div>
    {:else if $swapInfo.fromAmount == 0}
        <div
            class="btn-status w-full rounded-full px-6 py-3 text-center"
            style="color: #C921CD"
        >
            Enter an amount
        </div>
    {:else if $swapInfo.status == 0}
        <div
            class="btn-status w-full rounded-full px-6 py-3 text-center relative"
        >
            <Loading />Swap
        </div>
    {:else if $swapInfo.status == 1}
        <div class="grid grid-cols-2 gap-5">
            <div
                class="{$isLoading
                    ? 'btn-status'
                    : $isApproveSwap
                    ? 'btn-secondary'
                    : 'btn-status'} w-full rounded-full px-6 py-3 text-center relative"
                on:click={$isLoading ? {} : handleApprove}
            >
                {#if $isApproveSwap}
                    <Loading />
                {/if}
                Approve
            </div>
            <div
                class="{$isLoading
                    ? 'btn-status'
                    : !$isApproveSwap
                    ? 'btn-secondary'
                    : 'btn-status'} w-full rounded-full px-6 py-3 text-center relative"
                on:click={$isLoading ? {} : handleSwap}
            >
                {#if !$isApproveSwap}
                    <Loading />
                {/if}
                Swap
            </div>
        </div>
    {:else if $swapInfo.status == 2}
        <div
            class="{$isLoading
                ? 'btn-status'
                : 'btn-secondary'} w-full rounded-full px-6 py-3 text-center relative"
            on:click={$isLoading ? {} : handleSwap}
        >
            <Loading />Swap
        </div>
    {:else if $swapInfo.status == 3}
        <div
            class="btn-status w-full rounded-full px-6 py-3 text-center"
            style="color: #C921CD"
        >
            {#if $swapInfo.minMaxAmountsErrors.minAmountError > 0}
                <Loading />Minimum amount is ≈ {$swapInfo.minMaxAmountsErrors
                    .minAmountError}
                {$swapInfo.fromToken.symbol}
            {:else}
                <Loading />Maximum amount is ≈ {$swapInfo.minMaxAmountsErrors
                    .maxAmountError}
                {$swapInfo.fromToken.symbol}
            {/if}
        </div>
    {:else if $swapInfo.status == 4}
        <div
            class="btn-status w-full rounded-full px-6 py-3 text-center"
            style="color: #C921CD"
        >
            <Loading />Insufficient balance
        </div>
    {:else if $swapInfo.status == 5}
        <div
            class="{$isLoading
                ? 'btn-status'
                : 'btn-secondary'} w-full rounded-full px-6 py-3 text-center relative"
            on:click={$isLoading ? {} : handleRateUpdate}
        >
            <Loading />Rate is updated, tap to get the latest rates
        </div>
    {:else if $swapInfo.status == 6}
        <div
            class="btn-status w-full rounded-full px-6 py-3 text-center"
            style="color: #C921CD"
        >
            <Loading />{$swapInfo.error.message}
        </div>
    {/if}
</div>

<style>
    .btn-custom {
        color: white;
        background-color: #262526;
        border: none;
    }

    .btn-custom:hover {
        background-color: #c921cd;
    }

    .btn-status {
        color: #949394;
        background-color: #262526;
        border: none;
    }
</style>
