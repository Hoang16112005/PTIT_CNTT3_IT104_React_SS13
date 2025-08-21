import{ Component } from 'react'
type StateType = {
    theme: string;
};

export default class ComponentsApp extends Component<{}, StateType> {
    constructor(props: {}) {
        super(props);
        this.state = {
            theme: "Tối",
        };
    }
    render() {
        return (
            <div style={{
                backgroundColor: this.state.theme === "Tối" ? "black" : "white",
                color: this.state.theme === "Tối" ? "white" : "black",
            }}>
                <h1>Exercise 7</h1>
                <h3>Nền: {this.state.theme}</h3>
                <h3>Ngôn ngữ: Tiếng Việt</h3>
            </div>
        )
    }
}