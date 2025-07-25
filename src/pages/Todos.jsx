import React from "react";




function TodosToken() {
    chrome.runtime.sendMessage({ type: "getToken" }, (response) => {
        const token = response.token
        if (token) {
            console.log("Token received:", token);
            return <div className="token">Token: {token}</div>;
        } else {
            console.error("No token found");
            return <div className="error">No token found. Please log in to TickTick.</div>;
        }
    })
}





const Todos = () => {
    return (
        <div className="App-Wrapper">
            <div className="background"></div>
            <React.Suspense>
                <TodosToken />
            </React.Suspense>
        </div>
    );
};

export default Todos;