# Basic Wallet

A simple Ethereum wallet smart contract, built with Solidity and Truffle and tested on a local Ganache blockchain.

## Features
- Deposit ETH into your own wallet balance
- Withdraw any amount up to your balance
- Check your balance at any time

## Contract functions
| Function | Type | Description |
|---|---|---|
| `deposit()` | State-changing, payable | Adds the sent ETH to your balance |
| `withdraw(amount)` | State-changing | Sends ETH back; amount is in wei |
| `getBalance()` | View | Returns your balance in wei |

## Security
- Each account can only withdraw its own funds.
- The balance is updated before ETH is sent, which protects against re-entrancy attacks.

## Built with
Solidity 0.8.19, Truffle, Ganache, Web3.js

## Getting started
1. Install Node.js, Truffle (`npm install -g truffle`) and Ganache.
2. Start Ganache on port 7545.
3. Run the commands:
```
truffle compile
truffle migrate --reset
truffle test
truffle console
```

## Screenshots
### Compile
![Compile](screenshots/1-compile.png)
### Deployment
![Deploy](screenshots/2-migrate.png)
### Tests
![Tests](screenshots/3-test.png)
### Deposit and withdraw
![Console](screenshots/4-console.png)
### Transactions in Ganache
![Ganache](screenshots/5-ganache-transactions.png)