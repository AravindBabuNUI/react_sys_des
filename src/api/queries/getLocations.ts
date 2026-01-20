import {gql} from '@apollo/client';

interface Location {
    id: string;
    name: string;
    description: string;
    photo: string;
}

export interface LocationsResponse {
    locations: Location[];
}

export const GET_LOCATIONS_QUERY = gql`
query GetLocations {
    locations {
        # id
        # name
        # description
        # photo
    }
}`;