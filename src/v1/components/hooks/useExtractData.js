import { useMemo } from "react";

const useExtractData = (data) => {
    const { polices = [], codes = [] } = data || {};
    const {nomassure,prenomassure} = data?.user.Assure || {}

    return useMemo(() => {
        const policiesOptions = [...new Set(polices.map(a => a.NUMEPOLI))]
            .map(num => ({ value: num, label: num }));

        const intermediariesOptions = [...new Set(polices.map(a => a.CODEINTE))]
            .map(num => ({ value: num, label: num }));

        const assuresOptions = [...new Set(codes)]
            .map(num => ({ value: num, label: `${num} ${prenomassure} ${nomassure}` }));

        return {
            policies: policiesOptions,
            intermediaries: intermediariesOptions,
            assures: assuresOptions
        };
    }, [polices, codes,nomassure,prenomassure]); // Dépendances simplifiées
}

export default useExtractData;