import { useEffect, useId, useRef, useState } from 'react';
import './LocationInput.css';

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';

// "Portland, Oregon" — falls back to just the city when there is no state.
const cityState = (place) => [place.name, place.admin1].filter(Boolean).join(', ');

// Text input that suggests places from the Open-Meteo Geocoding API.
// The user can pick a suggestion or keep whatever they typed.
function LocationInput({ value, onChange, placeholder = 'Location', required = false }) {
    const [results, setResults] = useState([]);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(-1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    // Skip the search that would run right after picking a suggestion.
    const justPicked = useRef(false);
    const listId = useId();

    useEffect(() => {
        if (justPicked.current) {
            justPicked.current = false;
            return;
        }
        const query = value.trim();
        if (query.length < 2) {
            setResults([]);
            setError('');
            return;
        }

        const controller = new AbortController();
        // Wait until the user stops typing before calling the API.
        const timer = setTimeout(async () => {
            setLoading(true);
            setError('');
            try {
                const params = new URLSearchParams({ name: query, count: '8', language: 'en', format: 'json' });
                const res = await fetch(`${GEOCODING_URL}?${params}`, { signal: controller.signal });
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const data = await res.json();
                setResults(data.results ?? []);
                setActive(-1);
                setOpen(true);
            } catch (err) {
                if (err.name === 'AbortError') return;
                setResults([]);
                setError("Couldn't load suggestions. You can still type a location.");
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        }, 300);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [value]);

    const pick = (place) => {
        justPicked.current = true;
        onChange(cityState(place));
        setResults([]);
        setOpen(false);
        setActive(-1);
    };

    const handleKeyDown = (event) => {
        if (!open || results.length === 0) return;
        if (event.key === 'ArrowDown') {
            event.preventDefault();
            setActive((i) => (i + 1) % results.length);
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            setActive((i) => (i <= 0 ? results.length - 1 : i - 1));
        } else if (event.key === 'Enter' && active >= 0) {
            event.preventDefault(); // don't submit the form
            pick(results[active]);
        } else if (event.key === 'Escape') {
            setOpen(false);
        }
    };

    const showList = open && (results.length > 0 || (!loading && value.trim().length >= 2));

    return (
        <div className='location-input'>
            <input
                type='text'
                role='combobox'
                aria-autocomplete='list'
                aria-expanded={showList}
                aria-controls={listId}
                aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
                autoComplete='off'
                placeholder={placeholder}
                value={value}
                required={required}
                onChange={(event) => {
                    onChange(event.target.value);
                    setOpen(true);
                }}
                onFocus={() => results.length > 0 && setOpen(true)}
                onBlur={() => setOpen(false)}
                onKeyDown={handleKeyDown}
            />
            {loading && <span className='location-input-status'>Searching…</span>}

            {showList && (
                <ul className='location-input-list' id={listId} role='listbox'>
                    {results.length === 0 && (
                        <li className='location-input-empty'>No matches. Your text will be used as typed.</li>
                    )}
                    {results.map((place, i) => (
                        <li
                            key={place.id}
                            id={`${listId}-${i}`}
                            role='option'
                            aria-selected={i === active}
                            className={i === active ? 'active' : undefined}
                            // mousedown fires before the input's blur closes the list
                            onMouseDown={(event) => {
                                event.preventDefault();
                                pick(place);
                            }}
                            onMouseEnter={() => setActive(i)}
                        >
                            <strong>{cityState(place)}</strong>
                            {place.country && <span>{place.country}</span>}
                        </li>
                    ))}
                </ul>
            )}
            {error && <p className='photo-error'>{error}</p>}
        </div>
    );
}

export default LocationInput;
