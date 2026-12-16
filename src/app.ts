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

button?.addEventListener('click', function buttonClick(event) {
    event.preventDefault();
    song!.textContent = (document.getElementById('song-input') as HTMLInputElement).value;
    artist!.textContent = (document.getElementById('artist-input') as HTMLInputElement).value;
    nickname!.textContent = (document.getElementById('nickname-input') as HTMLInputElement).value;
    album!.textContent = (document.getElementById('album-input') as HTMLInputElement).value;
    platform!.textContent = (document.getElementById('platform-input') as HTMLInputElement).value;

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

// -------------input[checked]--------------

    const checkedGenreInput = document.querySelector<HTMLInputElement>('input[name="genre"]:checked');
    if (checkedGenreInput) {
        genre!.textContent = checkedGenreInput.value;
    }
});