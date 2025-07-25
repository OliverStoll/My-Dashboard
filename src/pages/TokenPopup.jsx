import { useEffect, useState } from 'react'

export default function Popup() {
    const [token, setToken] = useState(null)

    useEffect(() => {
        chrome.runtime.sendMessage({ type: "getToken" }, (res) => {
            console.log("Token response:", res)
            setToken(res?.token)
        })
    }, [])

    if (!token) return <div>Loading...</div>
    return <div>Token: {token}</div>
}