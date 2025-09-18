// Shared JS helpers
async function connectWallet() {
  if (typeof window.ethereum === 'undefined') throw new Error('MetaMask not installed')
  const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
  return accounts[0]
}

function shorten(address){ if(!address) return '' ; return address.slice(0,6) + '...' + address.slice(-4) }

function requireWalletRedirect(){
  const addr = localStorage.getItem('walletAddress')
  if(!addr) location.href = 'index.html'
}

function saveAndRedirect(addr, page='dashboard.html'){
  localStorage.setItem('walletAddress', addr)
  location.href = page
}

function logout(){ localStorage.removeItem('walletAddress'); location.href='index.html' }

// Placeholder to call backend APIs. Replace URL with your server.
async function apiPost(path, body){
  const addr = localStorage.getItem('walletAddress')
  return fetch('https://your-backend.example.com'+path,{
    method:'POST',headers:{'Content-Type':'application/json','X-Wallet-Address':addr},body:JSON.stringify(body)
  }).then(r=>r.json())
}