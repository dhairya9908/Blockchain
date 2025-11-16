import { ethers } from 'ethers'
import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

export async function getContractInfo() {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/contract/info`)
    return response.data
  } catch (error) {
    console.error('Error fetching contract info:', error)
    throw new Error('Failed to fetch contract information')
  }
}

export function getContractInstance(address, abi, signerOrProvider) {
  return new ethers.Contract(address, abi, signerOrProvider)
}

