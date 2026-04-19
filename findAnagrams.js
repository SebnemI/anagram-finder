const fs = require('fs');
const fileText = fs.readFileSync('eventyr.txt','utf8');
const lines = fileText.split('\n');

const normalizedWords = lines
    .map(line => line.trim().toLowerCase())
    .filter(line => line.length > 0);

function buildAnagramKey(word) {
    const anagramKey = word.split('').sort().join('');
    return anagramKey;
}

function buildAnagramGroups(words) {
    const groups = new Map();

    words.forEach(word => {
        const anagramKey = buildAnagramKey(word);
        if (!groups[anagramKey]) {
            groups[anagramKey] = [];
        }
        groups[anagramKey].push(word);
    });

    return Object.values(groups).filter(group => group.length > 1);
}

function printAnagramGroups(words) {

    if (words.length === 0) {
        console.log('Word list is empty.');
        return;     
    }

    const anagramGroups = buildAnagramGroups(words);

    if (anagramGroups.length === 0) {
        console.log('No anagrams found.');
        return;
    }

    const formattedOutput = anagramGroups.map(group =>group.join(' ')).join('\n');

    console.log(formattedOutput);
}

printAnagramGroups(normalizedWords);


