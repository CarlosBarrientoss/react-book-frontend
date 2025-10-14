import { useEffect } from 'react';

const useRedirection = (url, delay) => { 
    useEffect(() => {
        setTimeout(() => {
            navigate(url);
        }, delay);
    });
};
export default useRedirection;