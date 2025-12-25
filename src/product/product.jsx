import { Component } from "react";
import { Link, useParams } from "react-router";

export function ProductWithParams(){
    const params = useParams();
    return <Product params={params} />
}

export class Product extends Component {
    constructor(props) {
        super(props);
        this.state = {
            productData: {},
            isLoading: true
        }
        this.controller = new AbortController();
    }

    componentDidMount() {
        const id = this.props.params.id;
        fetch(`https://dummyjson.com/products/${id}`, {signal: this.controller.signal})
            .then(response => {
                if (!response.ok) {
                    throw new Error(response.status);
                }
                return response.json();
            })
            .then(data => {
                this.setState({
                    productData: data,
                    isLoading: false
                });
            })
            .catch(error => {
                console.error(error);
            });
    }

    componentWillUnmount() {
        this.controller.abort();
    }

    render() {
        const {title, description, prise} = this.state.productData;
        if(this.state.isLoading) 
            return <p>Loading...</p>;
        
        return (
            <>
                <h3>{title}</h3>
                <div>
                    <p>{description}</p>
                    <p>price: {prise}</p>
                </div>
                <button>
                    <Link to="/">Home</Link>
                </button>
            </>
        );
    }
}
