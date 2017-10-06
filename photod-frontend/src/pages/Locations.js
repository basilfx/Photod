// @flow

// import autobind from 'autobind-decorator';

import React from 'react';

import Main from 'components/Main';

import Header from 'components/Header';
import SidebarLeft from 'components/SidebarLeft';
import Menu from 'components/Menu';
import Map from 'components/LazyMap';

/**
 * Type declaration for Props.
 */
type Props = {
    // children?: React.Element<*>,
};

/**
 * The component.
 */
export default class Locations extends React.Component<Props> {
    /**
     * @inheritdoc
     */
    props: Props;

    /**
     * @inheritdoc
     */
    static defaultProps = {

    };

    /**
     * @inheritdoc
     */
    render() {
        const trail = [
            {
                label: 'Locations',
            },
        ];

        return (
            <Main
                header={<Header trail={trail} />}
                sidebarLeft={
                    <SidebarLeft
                        menu={<Menu selectedKey='locations' />}
                    />
                }
            >
                <Map />
            </Main>
        );
    }
}
