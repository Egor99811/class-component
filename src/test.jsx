import React from 'react';

export class DataFetcher extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            data: null,
            loading: true,
            error: null,
        };
    }

    componentDidMount() {
        fetch('https://jsonplaceholder.typicode.com/posts') // Replace with valid API URL
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(data => {
                this.setState({ data, loading: false });
            })
            .catch(error => {
                console.error('There was a problem with the fetch operation:', error);
                this.setState({ loading: false, error: error.message });
            });
    }

    render() {
        const { data, loading, error } = this.state;
        return (
            <div>
                {loading && <p>Loading...</p>}
                {error && <p>Error: {error}</p>}
                {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
            </div>
        );
    }
}
