    const heading = React.createElement("h1",
     {id: "headingid", xyz: "abc"}, 
     "Hello world of react");

     const parent = React.createElement("div",{id:"parent"},
        [
            React.createElement("div", {id:"child"},
            [
            React.createElement("h1",{id:"heading"},"I am h1 heading"),
            React.createElement("h2",{id:"heading"},"I am 2 heading")
        ]
        ),
        React.createElement("div", {id:"child2"},
            [
            React.createElement("h1",{id:"heading"},"I am h1 heading"),
            React.createElement("h2",{id:"heading"},"I am 2 heading")
        ]
        )
        ]
     )


    const root = ReactDOM.createRoot(document.getElementById("root"));
        
    root.render(parent);