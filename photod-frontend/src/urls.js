// @flow

import { fromGlobalId } from 'graphql-relay';

/**
 * Return an URL for a given GraphQL object.
 *
 * @param {any} object GraphQL object
 * @return {string} URL to object within the application.
 */
function getUrl(object: any) {
    if (object.__typename === 'AlbumType') {
        return `/albums/${fromGlobalId(object.id).id}`;
    }
    else if (object.__typename === 'DirectoryType') {
        return `/directories/${fromGlobalId(object.id).id}`;
    }
    else if (object.__typename === 'MediaFileType') {
        return ``;
    }
    else if (object.__typename === 'PersonType') {
        return `/people/${fromGlobalId(object.id).id}`;
    }
    else if (object.__typename === 'TagType') {
        return `/tags/${object.label}`;
    }
    else {
        throw new Error(`Unable to generate URL for '${object.__typename}'.`);
    }
}

export {
    getUrl,
};
