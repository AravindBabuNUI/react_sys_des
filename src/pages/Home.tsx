import { useState, useMemo } from "react";
import { fetchOptions } from "../api";
import { Autocomplete } from "../components";
import InfiniteScrollView from "../components/scrollView/InfiniteScrollView";


function debounce(fn, delay: number) {
  let timer: number;

  return function (...args: Array<T>) {
    const context = this;
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn.apply(context, args);
    }, delay);
  }
}


export const Home = () => {
      const [inputOptions, setInputOptions] = useState<string[]>([]);
      const [inputValue, setInputValue] = useState<string>("");
    
      const debouncedFetch = useMemo(() => {
        return debounce(async (value: string) => {
          const data = await fetchOptions(value);
          setInputOptions(data);
        }, 300);
      }, []);
    
      const handleInputChange = async (value: string, e: React.ChangeEvent<HTMLInputElement>) => {
        if (value.length !== 0) {
          setInputValue(value);
          console.log("Input event:", e);
          // Fetch options from the API based on the input value`
          debouncedFetch(value);
        }
      }
    
    return (
    <div> 
      <Autocomplete options={inputOptions} onChange={handleInputChange} onSelect={() => { }} value={inputValue} />

      <InfiniteScrollView />
    </div>
    )
}