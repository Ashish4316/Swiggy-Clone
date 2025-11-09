import React from "react";
class UserClass extends React.Component {
    constructor (props){
        super(props);
        this.state = {
            count : 0,
        };
        console.log("constructer is Called");
    }
    componentDidMount(){
        console.log("child component mount");
    }
    render(){
        const {name,location} = this.props;
        const {count} = this.state;
        console.log("Render is Called");
        return (  
            <div className = "user-card">
            <h2>Name:  {name}</h2>
            <h2>Count : {count}</h2>
            <button onClick={() => {
                this.setState({
                    count: this.state.count + 1
                });
            }}
            >
            Increase Count</button>
            <h3>Location: {location}</h3>
            <h4>Contact: @akshaymarch7</h4>
            </div>
        );
    }
}
export default UserClass;