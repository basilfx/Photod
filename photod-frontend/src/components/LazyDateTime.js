import React from 'react';

import Loadable from 'react-loadable';

/**
 * Loadable version of the DateTime component, for bundle splitting.
 *
 * @type React.Component<*, *, *>
 */
export default Loadable({
    loader: () => import('./DateTime'),
    loading: () => <span>...</span>, // eslint-disable-line react/display-name
});
