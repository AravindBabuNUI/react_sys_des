import { useQuery } from '@apollo/client/react';
import { GET_CHARACTERS } from '../api/queries/getCharacters';

export const RickAndMorty = () =>  {
  const { data, loading, error } = useQuery(GET_CHARACTERS, {
    variables: {
        page: 1
    }
  });

  if (loading) return <p>Loading</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      {data?.characters.results.map((char: any) => (
        <div key={char.id}>{char.name}</div>
      ))}
    </div>
  );
}