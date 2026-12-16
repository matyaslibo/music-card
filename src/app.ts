const form = document.querySelector('.card-info') as HTMLFormElement | null;
const button = document.getElementById('button');

const nickname = document.getElementById('nickname');
const artist = document.getElementById('artist');
const song = document.getElementById('song');
const album = document.getElementById('album');
const platform = document.getElementById('platform');
const genre = document.getElementById('genre');
const image = document.getElementById('image') as HTMLImageElement | null;

const nicknameInput = document.getElementById('nickname-input');
const artistInput = document.getElementById('artist-input');
const songInput = document.getElementById('song-input');
const albumInput = document.getElementById('album-input');
const platformInput = document.getElementById('platform-input');
const genreInput = document.getElementById('genre-input');

form?.addEventListener('submit', function buttonClick(event) {
    event.preventDefault();

    // ----------- song -------------
    song!.textContent = (document.getElementById('song-input') as HTMLInputElement).value;
    if (song!.textContent === '') {
        song!.textContent = 'Favorite Song';
    }
   
   // ----------- artist -------------
    artist!.textContent = (document.getElementById('artist-input') as HTMLInputElement).value;
    if(artist!.textContent === '') {
        artist!.textContent = 'Favorite Artist';
    }
    
    // ----------- nickname -------------
    nickname!.textContent = (document.getElementById('nickname-input') as HTMLInputElement).value;
    if(nickname!.textContent === '') {
        nickname!.textContent = 'Your nickname';
    }

    // ----------- album -------------
    album!.textContent = (document.getElementById('album-input') as HTMLInputElement).value;
    if(album!.textContent === '') {
        album!.textContent = 'Favorite Album';
    }

    // ----------- platform -------------
    platform!.textContent = (document.getElementById('platform-input') as HTMLInputElement).value;
    if(platform!.textContent === '') {
        platform!.textContent = 'Your platform';
    }

// ----------- img -------------
    const imageInput = document.getElementById('image-input') as HTMLInputElement | null;
    let currentObjectUrl: string | null = null;
    
    const file = imageInput?.files?.[0];
    if (file && image) {
        if (currentObjectUrl) {
            URL.revokeObjectURL(currentObjectUrl);
        }
        currentObjectUrl = URL.createObjectURL(file);
        image.src = currentObjectUrl;
    }

// ------------- genre --------------
    const checkedGenreInput = document.querySelector<HTMLInputElement>('input[name="genre"]:checked');
    if (checkedGenreInput) {
        genre!.textContent = checkedGenreInput.value;
    }
});