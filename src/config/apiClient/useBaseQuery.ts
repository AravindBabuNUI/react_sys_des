import {useQuery} from "@tanstack/react-query";

export const useBaseQuery = ({queryFn, queryKey}) => {
    return useQuery({
        queryKey,
        queryFn,
    });
}