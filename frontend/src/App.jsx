import { useState, useEffect } from 'react'
import { ethers } from 'ethers'
import './App.css'
import WalletConnect from './components/WalletConnect'
import TaskList from './components/TaskList'
import TaskForm from './components/TaskForm'
import { getContractInfo, getContractInstance } from './utils/contract'

function App() {
  const [account, setAccount] = useState(null)
  const [provider, setProvider] = useState(null)
  const [contract, setContract] = useState(null)
  const [contractAddress, setContractAddress] = useState(null)
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Load contract info from backend
  useEffect(() => {
    loadContractInfo()
  }, [])

  // Load tasks when contract is ready
  useEffect(() => {
    if (contract && account) {
      loadTasks()
    }
  }, [contract, account])

  const loadContractInfo = async () => {
    try {
      const info = await getContractInfo()
      setContractAddress(info.address)
    } catch (err) {
      console.error('Failed to load contract info:', err)
      setError('Failed to connect to backend. Make sure the backend server is running.')
    }
  }

  const connectWallet = async () => {
    try {
      if (typeof window.ethereum !== 'undefined') {
        const provider = new ethers.BrowserProvider(window.ethereum)
        const accounts = await provider.send('eth_requestAccounts', [])
        const signer = await provider.getSigner()
        
        setProvider(provider)
        setAccount(accounts[0])
        
        // Get contract instance with signer
        const contractInfo = await getContractInfo()
        const contractInstance = getContractInstance(contractInfo.address, contractInfo.abi, signer)
        setContract(contractInstance)
        
        setError(null)
      } else {
        setError('MetaMask is not installed. Please install MetaMask to use this app.')
      }
    } catch (err) {
      console.error('Failed to connect wallet:', err)
      setError('Failed to connect wallet. Please make sure MetaMask is unlocked.')
    }
  }

  const disconnectWallet = () => {
    setAccount(null)
    setProvider(null)
    setContract(null)
    setTasks([])
  }

  const loadTasks = async () => {
    if (!contract || !account) return
    
    try {
      setLoading(true)
      const taskArray = await contract.getMyTasks()
      
      // Convert BigNumber to regular numbers and format tasks
      const formattedTasks = taskArray.map((task, index) => ({
        id: Number(task.id),
        content: task.content,
        completed: task.completed,
        createdAt: Number(task.createdAt),
        updatedAt: Number(task.updatedAt),
      }))
      
      setTasks(formattedTasks)
      setError(null)
    } catch (err) {
      console.error('Failed to load tasks:', err)
      setError('Failed to load tasks from blockchain.')
    } finally {
      setLoading(false)
    }
  }

  const createTask = async (content) => {
    if (!contract) return
    
    try {
      setLoading(true)
      const tx = await contract.createTask(content)
      await tx.wait()
      await loadTasks()
      setError(null)
    } catch (err) {
      console.error('Failed to create task:', err)
      setError('Failed to create task. Make sure you have enough gas and the transaction is approved.')
    } finally {
      setLoading(false)
    }
  }

  const updateTask = async (taskId, content) => {
    if (!contract) return
    
    try {
      setLoading(true)
      const tx = await contract.updateTask(taskId, content)
      await tx.wait()
      await loadTasks()
      setError(null)
    } catch (err) {
      console.error('Failed to update task:', err)
      setError('Failed to update task. Make sure you have enough gas and the transaction is approved.')
    } finally {
      setLoading(false)
    }
  }

  const toggleTask = async (taskId) => {
    if (!contract) return
    
    try {
      setLoading(true)
      const tx = await contract.toggleTask(taskId)
      await tx.wait()
      await loadTasks()
      setError(null)
    } catch (err) {
      console.error('Failed to toggle task:', err)
      setError('Failed to toggle task. Make sure you have enough gas and the transaction is approved.')
    } finally {
      setLoading(false)
    }
  }

  const deleteTask = async (taskId) => {
    if (!contract) return
    
    try {
      setLoading(true)
      const tx = await contract.deleteTask(taskId)
      await tx.wait()
      await loadTasks()
      setError(null)
    } catch (err) {
      console.error('Failed to delete task:', err)
      setError('Failed to delete task. Make sure you have enough gas and the transaction is approved.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>📋 Blockchain Todo List</h1>
        <p className="subtitle">Decentralized • Immutable • Secure</p>
      </header>

      <WalletConnect
        account={account}
        contractAddress={contractAddress}
        onConnect={connectWallet}
        onDisconnect={disconnectWallet}
      />

      {error && (
        <div className="error-message">
          <p>{error}</p>
          <button onClick={() => setError(null)}>Dismiss</button>
        </div>
      )}

      {account && contractAddress ? (
        <div className="app-content">
          <TaskForm onSubmit={createTask} loading={loading} />
          <TaskList
            tasks={tasks}
            loading={loading}
            onUpdate={updateTask}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onRefresh={loadTasks}
          />
        </div>
      ) : account && !contractAddress ? (
        <div className="info-message">
          <p>⚠️ Contract not deployed. Please deploy the smart contract first.</p>
        </div>
      ) : (
        <div className="info-message">
          <p>👆 Connect your MetaMask wallet to get started</p>
        </div>
      )}
    </div>
  )
}

export default App

