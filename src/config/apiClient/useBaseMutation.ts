import {useMutation, useQueryClient} from "@tanstack/react-query"

export const useBaseMutation = ({mutationFn, mutationKey, successCallback, errorCalback}) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationKey, 
        mutationFn, 
        onSuccess: () => {
            queryClient.invalidateQueries(mutationKey);
            successCallback?.();
        },
        onError(error, variables, onMutateResult, context) {
            errorCalback?.(error, variables, onMutateResult, context);
        },
    })
}