export const addCat = (inputName, inputAge, inputDes, inputLocation, inputPic, cats, setCats) => {
    const cat = {
        id: Date.now(),
        name: inputName,
        age: inputAge,
        description: inputDes,
        location: inputLocation,
        pic: inputPic || undefined,
        fav: false,
    }
    setCats([...cats, cat])
}

export const handleFav = (id, cats, setCats) => {
    setCats(
        cats.map(cat =>
            cat.id === id ? { ...cat, fav: !cat.fav } : cat
        )
    );
}

// Shrink an uploaded image and return it as a JPEG data URL.
// Cats are saved in localStorage (~5 MB total), so full-size photos won't fit.
export const resizeImage = (file, maxSize = 600, quality = 0.8) =>
    new Promise((resolve, reject) => {
        if (!file.type.startsWith('image/')) {
            reject(new Error('Please choose an image file.'));
            return;
        }
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
            const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
            const canvas = document.createElement('canvas');
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
            URL.revokeObjectURL(url);
            resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.onerror = () => {
            URL.revokeObjectURL(url);
            reject(new Error("Couldn't read that image. Try a JPG or PNG."));
        };
        img.src = url;
    });
