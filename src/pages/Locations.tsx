import { useQuery } from '@apollo/client/react'
import { GET_LOCATIONS_QUERY, type LocationsResponse } from '../api/queries/getLocations';

export const Locations = () => {
    const { data, loading, error, refetch, fetchMore } = useQuery<LocationsResponse>(
        GET_LOCATIONS_QUERY,
        {
            fetchPolicy: 'cache-and-network',
        }
    );

    const nextPage = () => {
        fetchMore({
            variables: {}
        })
    }

    console.log(data?.locations);
    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error.message}</div>;
    return (
        <div>
            <button onClick={() => refetch()}>Refetch Locations</button>
            <h2>Locations</h2>
            {data?.locations.map(({ id, name, photo, description }) => (
                <div key={id} style={{ border: '1px solid #ccc', padding: '10px' }}>
                    <img width="100%" height="250" alt="location-reference" src={`${photo}`} />
                    <br />
                    <b>{name}</b>
                    <br />
                    <b>About this location:</b>
                    <p>{description}</p>
                </div>
            ))}
        </div>
    )
}