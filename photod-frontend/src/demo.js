// @flow

import { buildClientSchema } from 'graphql';
import { addMockFunctionsToSchema } from 'graphql-tools';
import { mockNetworkInterfaceWithSchema } from 'apollo-test-utils';

import { default as schemaDefinition } from 'graphql/schema.json';

const schema = buildClientSchema(schemaDefinition.data);

addMockFunctionsToSchema({
    schema,
    mocks: {
        DateTime: () => {
            return new Date().toISOString();
        },
    },
});

export default mockNetworkInterfaceWithSchema({ schema });
