import './WalletConnect.css'

function WalletConnect({ account, contractAddress, onConnect, onDisconnect }) {
  const formatAddress = (address) => {
    if (!address) return ''
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  return (
    <div className="wallet-connect">
      {account ? (
        <div className="wallet-info">
          <div className="wallet-status">
            <span className="status-dot connected"></span>
            <span>Connected: {formatAddress(account)}</span>
          </div>
          {contractAddress && (
            <div className="contract-info">
              <span className="label">Contract:</span>
              <span className="address">{formatAddress(contractAddress)}</span>
            </div>
          )}
          <button onClick={onDisconnect} className="disconnect-btn">
            Disconnect
          </button>
        </div>
      ) : (
        <button onClick={onConnect} className="connect-btn">
          🔗 Connect MetaMask Wallet
        </button>
      )}
    </div>
  )
}

export default WalletConnect

