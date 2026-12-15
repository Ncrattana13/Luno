import '../../App.css'
import CatCard from './CatCard/CatCard'
import LuNo from '../../img/Luno.JPG'
import { useState, useEffect} from 'react';
import { addCat, handleFav, resizeImage } from './BragBoard.helpers';
import { Camera } from 'lucide-react';
import LocationInput from './LocationInput/LocationInput';

// Cats saved before locations included the state ("Portland" → "Portland, Oregon").
const CITY_STATES = {
    'portland': 'Portland, Oregon',
    'beaverton': 'Beaverton, Oregon',
    'hillsboro': 'Hillsboro, Oregon',
    'salem': 'Salem, Oregon',
    'gresham': 'Gresham, Oregon',
    'tigard': 'Tigard, Oregon',
    'lake oswego': 'Lake Oswego, Oregon',
    'vancouver': 'Vancouver, Washington',
    'wilsonville': 'Wilsonville, Oregon',
};

const addStateToLocations = (cats) =>
    cats.map((cat) => {
        const withState = CITY_STATES[cat.location?.trim().toLowerCase()];
        return withState ? { ...cat, location: withState } : cat;
    });

function BragBoard(){
    const [cats, setCats] = useState(() => {
        const saved = localStorage.getItem("cats");
        return saved ? addStateToLocations(JSON.parse(saved)) : [
            {
            id: 1,
            name: "Uno",
            age: 3,
            description: "Cute and playful",
            location: "Portland, Oregon",
            fav: false,
            },

            {
            id: 2,
            name: "Luna",
            age: 4,
            description: "Quiet and sweet",
            pic: LuNo,
            location: "Beaverton, Oregon",
            fav: false,
            },

            {
            id: 3,
            name: "Milo",
            age: 2,
            description: "Loves to sleep",
            location: "Hillsboro, Oregon",
            fav: false,
            },

            {
            id: 4,
            name: "Nala",
            age: 5,
            description: "Friendly and curious",
            location: "Salem, Oregon",
            fav: false,
            },

            {
            id: 5,
            name: "Leo",
            age: 1,
            description: "Very energetic",
            location: "Gresham, Oregon",
            fav: false,
            },

            {
            id: 6,
            name: "Coco",
            age: 6,
            description: "Calm and cuddly",
            location: "Tigard, Oregon",
            fav: false,
            },

            {
            id: 7,
            name: "Mochi",
            age: 3,
            description: "Loves treats",
            location: "Lake Oswego, Oregon",
            fav: false,
            },

            {
            id: 8,
            name: "Simba",
            age: 7,
            description: "Gentle and relaxed",
            location: "Vancouver, Washington",
            fav: false,
            },

            {
            id: 9,
            name: "Oreo",
            age: 2,
            description: "Black and white troublemaker",
            location: "Portland, Oregon",
            fav: false,
            },

            {
            id: 10,
            name: "Pepper",
            age: 4,
            description: "Shy but loving",
            location: "Wilsonville, Oregon",
            fav: false,
            },
    ]});  

    const onFav = (id) => handleFav(id, cats, setCats);

    const [showFav, setShowFav] = useState(false);

    const [storageError, setStorageError] = useState('');

    useEffect(() => {
        try {
            localStorage.setItem("cats", JSON.stringify(cats));
            setStorageError('');
        } catch {
            setStorageError("Browser storage is full, so the newest changes won't be kept after a reload. Remove a cat to free space.");
        }
    }, [cats]);

    const [sortLocation, setSortLocation] = useState('');

    const handleLocation = (location) => {
        setSortLocation(location);
    }

    const filteredCats = sortLocation ? cats.filter(
        (cat) => cat.location.trim().toLocaleLowerCase() 
        === sortLocation.trim().toLocaleLowerCase()) : cats;

    const visibleCats = showFav ? filteredCats.filter((cat) => cat.fav) : filteredCats;

    const [showAddModal, setShowAddModal] = useState(false);
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [description, setDescription] = useState('');
    const [location, setLocation] = useState('');
    const [pic, setPic] = useState('');
    const [picError, setPicError] = useState('');
    const [picLoading, setPicLoading] = useState(false);

    const handlePicChange = async (event) => {
        const file = event.target.files[0];
        if (!file) return;
        setPicError('');
        setPicLoading(true);
        try {
            setPic(await resizeImage(file));
        } catch (error) {
            setPic('');
            setPicError(error.message);
        } finally {
            setPicLoading(false);
        }
    };

    const closeAddModal = () => {
        setName('');
        setAge('');
        setDescription('');
        setLocation('');
        setPic('');
        setPicError('');
        setShowAddModal(false);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        addCat(name, Number(age), description, location, pic, cats, setCats);
        closeAddModal();
    };
      
    return (
        <>
            <div className='right-container'>
                <div className='right-container-header'> 
                    <h2 style={{padding: '5px', color:'var(--dark-blue)'}}> 
                        Cat Board 
                    </h2>
                    <button style={{width:'fit-content'}} onClick={() => setShowFav(!showFav)}>
                        {showFav ? 'Show All' : 'Favorites'}
                    </button>

                {storageError && <p className='photo-error'>{storageError}</p>}

                {sortLocation && ( 
                    <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '50px'}}>
                        <p>Showing location: {sortLocation} ({filteredCats.length}) </p>
                        <button style={{height:'fit-content'}} onClick={() => setSortLocation('')} > Show All </button> 
                    </div>
                )}                 

            </div>
                <div className='right-container-bottom' id='brag'>
                  
                    {visibleCats.map((cat) => 
                    <CatCard 
                        key={cat.id} 
                        cat={cat} 
                        handleLocation={handleLocation}   
                        handleFav={onFav}  
                    /> )}

                    {!sortLocation && !showFav && (
                        <span
                        className='add-card-box'
                        title='Click to Add'
                        onClick={() => setShowAddModal(true)}
                        >
                        <Camera size={50}/>
                        </span>
                    )}
                    
                    {showAddModal && (
                        <div className='modal-background' onClick={closeAddModal}>
                            <div className='modal-content' onClick={(event) => event.stopPropagation()}>
                                <form onSubmit={handleSubmit}>
                                    <label className='photo-picker'>
                                        {pic
                                            ? <img src={pic} alt='Preview of the uploaded cat' />
                                            : <span><Camera size={28} aria-hidden='true' />{picLoading ? 'Loading…' : 'Add a photo'}</span>}
                                        <input type='file' accept='image/*' onChange={handlePicChange} />
                                    </label>
                                    {picError && <p className='photo-error'>{picError}</p>}
                                    <input
                                        type='text'
                                        placeholder='Name'
                                        value={name}
                                        onChange={(event) => setName(event.target.value)}
                                        required
                                    />
                                    <input
                                        type='number'
                                        placeholder='Age'
                                        value={age}
                                        onChange={(event) => setAge(event.target.value)}
                                        required
                                    />
                                    <textarea
                                        placeholder='Description'
                                        value={description}
                                        onChange={(event) => setDescription(event.target.value)}
                                    />
                                    <LocationInput
                                        value={location}
                                        onChange={setLocation}
                                        required
                                    />
                                    <button type='submit' disabled={picLoading}>Add cat</button>
                                    <button type='button' onClick={closeAddModal}>Cancel</button>
                                </form>
                            </div>
                        </div>
                    )}
                 
                </div>
            </div>
        </>
    );
}

export default BragBoard