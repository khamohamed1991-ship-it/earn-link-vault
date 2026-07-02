import { useState, useEffect, useCallback } from 'react';

export interface Link {
  id: string;
  originalUrl: string;
  clicks: number;
}

const generateId = () => Math.random().toString(36).substring(2, 8);

const useLocalStorageLinks = (): [Link[], React.Dispatch<React.SetStateAction<Link[]>>] => {
    const [links, setLinks] = useState<Link[]>(() => {
        if (typeof window === 'undefined') return [];
        try {
            const item = window.localStorage.getItem('shortenedLinks');
            return item ? JSON.parse(item) : [];
        } catch (error) {
            console.error("Failed to parse links from localStorage", error);
            return [];
        }
    });

    useEffect(() => {
        if (typeof window !== 'undefined') {
            window.localStorage.setItem('shortenedLinks', JSON.stringify(links));
        }
    }, [links]);

    return [links, setLinks];
}

export const useLinks = () => {
  const [links, setLinks] = useLocalStorageLinks();

  const addLink = (originalUrl: string) => {
    const newLink: Link = {
      id: generateId(),
      originalUrl,
      clicks: 0,
    };
    setLinks(prevLinks => [newLink, ...prevLinks]);
  };

  const deleteLink = (id: string) => {
    setLinks(prevLinks => prevLinks.filter(link => link.id !== id));
  };

  const incrementClick = useCallback((id: string) => {
    setLinks(prevLinks =>
      prevLinks.map(link =>
        link.id === id ? { ...link, clicks: link.clicks + 1 } : link
      )
    );
  }, [setLinks]);

  const getLink = useCallback((id: string): Link | undefined => {
    return links.find(link => link.id === id);
  }, [links]);
  
  return { links, addLink, deleteLink, incrementClick, getLink };
};
