// @flow

import autobind from 'autobind-decorator';

import React from 'react';

import { Link } from 'react-router-dom';

import List from 'ui/List';
import ListItem from 'ui/ListItem';
import Icon from 'ui/Icon';
import Navbar from 'ui/Navbar';

import { graphql, gql } from 'react-apollo';

import { getUrl } from 'urls';

import LRU from 'lru-cache';

import throttle from 'lodash/throttle';

/**
 * Type declaration for Props.
 */
type Props = {
    search: (string) => Promise<any>,
};

/**
 * Type declaration for State.
 */
type State = {
    results: ?Array<SearchResultType>,
    value: string,
}

/**
 * The component.
 */
class Search extends React.Component<Props, State> {
    /**
     * @inheritdoc
     */
    props: Props;

    /**
     * @inheritdoc
     */
    state: State;

    /**
     * Reference to the query input element.
     *
     * @type {?HTMLInputElement}
     */
    input: ?HTMLInputElement;

    /**
     * Reference to the close button.
     *
     * @type {?HTMLAnchorElement}
     */
    close: ?HTMLAnchorElement;

    /**
     * Cache of last queried search results, to speed up UX.
     *
     * @type {LRU<string, SearchResultType>}
     */
    cache: LRU<string, SearchResultType>;

    /**
     * The search mutation.
     *
     * @param {string} query Search query.
     * @return {Promise<any>} Results.
     */
    search: (query: string) => Promise<any>;

    /**
     * @inheritdoc
     */
    constructor(props) {
        super(props);

        this.state = {
            results: null,
            value: '',
        };

        this.cache = new LRU({
            max: 25,
        });

        this.search = throttle(this.props.search, 200);
    }

    /**
     * @inheritdoc
     */
    componentDidMount() {
        this.input && this.input.addEventListener('keyup', this.handleKeyUp);
        this.input && this.input.addEventListener('keydown', this.handleKeyDown);
    }

    /**
     * @inheritdoc
     */
    componentWillUnmount() {
        document.body && document.body.classList.remove('tm-noscroll');

        this.input && this.input.removeEventListener('keyup', this.handleKeyUp);
        this.input && this.input.removeEventListener('keydown', this.handleKeyDown);
    }

    /**
     * Handle the key down event.
     *
     * When the box has focus and no input, close the search bar when escape
     * is pressed.
     *
     * @param {KeyboardEvent} event The keyboard event.
     * @returns {void}
     */
    @autobind handleKeyDown(event: KeyboardEvent): void {
        const value = this.input ? this.input.value.trim() : '';

        if (event.keyCode === 27) {
            if (!value) {
                this.close && this.close.click();
            }
        }
    }

    /**
     * Handle the key up event.
     *
     * @param {KeyboardEvent} event The keyboard event.
     * @returns {Promise<void>} Promise that yields the result.
     */
    @autobind async handleKeyUp(event: KeyboardEvent): Promise<void> {
        const value = this.input ? this.input.value.trim() : '';

        if (value) {
            let results;

            // Check if the result is in the cache.
            if (this.cache.has(value)) {
                results = this.cache.get(value);
            }
            else {
                try {
                    const response = await this.search(value);

                    if (!response.data || !response.data.search) {
                        return;
                    }

                    results = response.data.search.results;
                }
                catch (error) {
                    return;
                }
            }

            // Put it back in the queue (this makes it most recently used).
            this.cache.set(value, results);

            // Update state.
            this.setState({
                results,
                value,
            });
        }
        else {
            this.setState({
                results: null,
                value,
            });
        }
    }

    /**
     * @inheritdoc
     */
    render() {
        return (
            <Navbar positon='left' className='nav-overlay uk-flex-1' hidden>
                <div className='uk-navbar-item uk-width-expand'>
                    <div className='uk-search uk-search-navbar uk-width-1-1'>
                        <input ref={(element) => { this.input = element; }} className='uk-search-input' type='search' placeholder='Search...' autoFocus />
                    </div>
                </div>

                <a ref={(element) => { this.close = element; }} className='uk-navbar-toggle' data-uk-toggle='target: .nav-overlay; animation: uk-animation-fade' href='#'>
                    <Icon icon='close' size={1} />
                </a>

                {this.state.results && <div style={{
                    position: 'fixed',
                    width: '100vw',
                    height: '100vh',
                    backgroundColor: '#ffffff',
                    top: '81px',
                    zIndex: '2000',
                    overflow: 'scroll',
                }}>
                    {this.state.results.length > 0 && <List>
                        {this.state.results.map((result, index) => (
                            <ListItem key={index} className='uk-flex'>
                                <div className='uk-text-lead uk-text-muted uk-flex-inline uk-flex-center uk-flex-middle' style={{ width: '48px' }}>
                                    {index + 1}.
                                </div>
                                <div>
                                    <div className='uk-text-lead'>
                                        <Link to={`${getUrl(result.result)}`}>{result.text}</Link>
                                    </div>
                                    <div className='uk-text-meta'>
                                        {result.description ? `${result.model || ''} — ${result.description}` : result.model}
                                    </div>
                                </div>
                            </ListItem>
                        ))}
                    </List>}
                    {this.state.results.length === 0 && <List>
                        <ListItem key={0} className='uk-flex'>
                            <div className='uk-text-lead uk-padding-small'>
                                No results for {this.state.value}.
                            </div>
                        </ListItem>
                    </List>}
                </div>}
            </Navbar>
        );
    }
}

const Mutation = gql`
    mutation Search($query: String!) {
        search(query: $query) {
            results {
                score
                text
                description
                model
                result {
                    ...on AlbumType {
                        id
                    }
                    ...on DirectoryType {
                        id
                    }
                    ...on MediaFileType {
                        id
                    }
                    ...on PersonType {
                        id
                    }
                    ...on TagType {
                        id
                        label
                    }
                }
            }
        }
    }
`;

export default graphql(Mutation, {
    props: ({ mutate }) => ({
        search: (query) => mutate({ variables: { query } }),
    }),
})(Search);
