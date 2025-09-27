# Ethereum Blockchain Service

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```

## Endpoints

- `GET /balance/:address` - Returns ETH balance for address
- `POST /send` - Sends ETH transaction (body: `{ fromPrivateKey, toAddress, amount }`)
- `GET /network` - Returns chain ID and network name (bonus)
- `GET /token-balance/:address/:tokenAddress` - Returns ERC-20 token balance (bonus)

## Tech Stack

- Node.js
- Express
- ethers.js

## Notes

- Replace placeholder logic in controllers/routes.
- Use Goerli, Sepolia, or any public Ethereum testnet RPC.
- No frontend required.

## API Endpoints

### 1. Get ETH Balance

**GET** `/balance/:address`

**Example Request:**

```
GET http://localhost:3000/balance/0xb0D6694B4815E0B5444044bAE9E726Cf54Ea9f8A
```

![Alt text](./images/get%20balance.png)

### 2. Send ETH

**POST** `/send`

![Alt text](./images/send%20transaction.png)

### 3. Network Info

**GET** `/network`

![Alt text](./images/get%20network.png)

### 4. Token Balance

**GET** `/token-balance/:address/:tokenAddress`

![Alt text](./images/get%20token%20balance.png)
