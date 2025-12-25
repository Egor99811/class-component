import {Component} from 'react';
import './productsList.css';
import { Link } from 'react-router';

export class ProductsList extends Component {
    constructor(props) {
        super(props);
        this.state = {
            isLoading: true,
            products: [],
            listSize: 12,
            listPagination: 0
        };

        this.controller = new AbortController();
        this.handleNextPage = this.handleNextPage.bind(this);
        this.handlePreviousPage = this.handlePreviousPage.bind(this);
    }

    componentDidMount() {
        fetch(`https://dummyjson.com/products`, {signal: this.controller.signal})
            .then(response => {
                if(!response.ok)
                    throw new Error(response.status);
                return response.json()
            }).then(json => {
                this.setState(state =>({ ...state, products: json.products, isLoading: false}));
            }).catch(error => {
                console.error(error)
            });
    }

    componentWillUnmount() {
        this.controller.abort();
    }

    handleNextPage() {
        this.setState(state => {
            if(state.listPagination === (Math.ceil(state.products.length / state.listSize) - 1))
                return {...state};
            else
                return {...state, listPagination: state.listPagination + 1};
        });
    }

    handlePreviousPage() {
        this.setState(state => ({...state, listPagination: state.listPagination === 0 ? 0 : state.listPagination - 1}));
    }

    render() {
        const {isLoading, products, listSize, listPagination} = this.state;

        return (
            <>
                <h1>productList</h1>
                <button onClick={this.handlePreviousPage}>previous</button>
                <button onClick={this.handleNextPage}>next</button>
                {isLoading ?? <p>Loading...</p>}
                <ul className='product-list'>
                    {
                        products.slice(listSize * listPagination, listSize * listPagination + listSize)
                            .map((product) => {return <li key={product.id} className='product-list__item'>
                                <Link to={`/${product.id}`}>{product.title}</Link>
                            </li>})
                    }
                </ul>
            </>
        );
    }
}