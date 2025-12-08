export const capitalizeFirstAlphabetOfSentence = (sentence: (string|any)) => {
  if(typeof sentence !== 'string')return
  if (!sentence) return sentence;
  return sentence.charAt(0).toUpperCase() + sentence.slice(1);
};