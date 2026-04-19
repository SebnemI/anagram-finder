# Anagram Finder

Reads a word list from eventyr.txt and prints groups of words that are anagrams of each other.

## RUN
node findAnagrams.js

## Approach 

- Normalize input
- Build canonical key by sorting letters
- Group words by key
- Print groups with more than one word