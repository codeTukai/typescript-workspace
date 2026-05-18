import { useState, useEffect } from "react";

interface FetchProps<T>{
    data: T | null;
    loading: boolean;
    error: string | null
}

export function fetchData<T>(url:string):FetchProps<T>{
const [state, setState] = useState<FetchProps<T>>({
    data: null,
    loading: true,
    error: null
})

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const response = await fetch(url);
        const data: T = await response.json();

        setState({
          data,
          loading: false,
          error: null,
        });
      } catch (error) {
        setState({
          data: null,
          loading: false,
          error: error instanceof Error ? error.message : "Unknown error",
        });
      }
    };

    fetchApi();
  }, [url]);

return state
}