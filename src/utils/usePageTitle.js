import { useEffect } from 'react';
import { cardOwner } from '../data/company';

const BASE = cardOwner.fullName;

export default function usePageTitle(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | ${BASE}` : `${BASE} | Digital Business Card`;
    if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description]);
}
