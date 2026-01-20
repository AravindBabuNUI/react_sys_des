import React, { useCallback, useEffect, useRef, useState } from 'react'
import { fetchPosts, type PayloadDataProps } from '../../api';
import { list } from 'postcss';

type ScrollViewProps = {
    data: Record<string, any>[];
    next: () => void;
    hasMore: boolean;
    loader: React.ReactNode;
    endMessage: React.ReactNode;
    length: number;
}

function InfiniteScrollView() {
    const [listData, setListData] = useState<PayloadDataProps[]>([]);
    const [page, setPage] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);

    const observer = useRef<IntersectionObserver | null>(null);
    const abortRef = useRef<AbortController | null>(null);


    const fetchListData = useCallback(async () => {
        if (isLoading || !hasMore) return;

        setIsLoading(true);
        const controller = new AbortController();
        abortRef.current = controller;
        try {
            const data = await fetchPosts({ page: page, limit: 10 });
            setListData(prevPost => [...prevPost, ...data]);
            setPage(prevPage => prevPage + 1);
            if (data.length === 0) {
                setHasMore(false);
            }
        } catch (error) {
            console.error("Error fetching posts:", error);
            setIsLoading(false);
        } finally {
            setIsLoading(false);
        }
    }, [hasMore, isLoading, page]);

    const lastElementRef = useCallback((node: HTMLDivElement) => {

        if (isLoading) return;
        if (observer.current) {
            observer.current.disconnect();
        }

        // set new observer
        observer.current = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && hasMore) {
                fetchListData();
            }
        })

        // start observing the newly added last element
        if (node) {
            observer.current.observe(node);
        }

    }, [hasMore, isLoading, fetchListData])


    useEffect(() => {
        fetchListData();

        return () => {
            if(abortRef.current) {
                abortRef.current.abort();
            }
        }
    }, [])

    return (
        <>
            <div>InfiniteScrollView</div>
            {
                listData.map((item, index) => {
                    if (listData.length-1 === index) {
                        return (

                            <div key={index} ref={lastElementRef}
                                style={{ border: "2px solid red", background: "lightgreen", padding: "4px", margin: "2px" }}>
                                {item.title}
                            </div>
                        )
                    }
                    else {
                        return (

                            <div key={index}
                                style={{ border: "2px solid red", padding: "4px", margin: "2px" }}>
                                {item.title}
                            </div>
                        )
                    }

                }
                )
            }
            {isLoading && <div>Loading...</div>}
            {!hasMore && <div>No more data to load</div>}
        </>
    )
}

export default InfiniteScrollView