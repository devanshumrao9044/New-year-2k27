import {asset} from './assets'
export const name='Shreya'
const userProvidedPhotos=[13,14,15,16]
const remainingPhotos=Array.from({length:12},(_,i)=>i+1)
export const photos=[...userProvidedPhotos,...remainingPhotos].map(i=>asset(`photos/${i}.jpg`))
export const letter={title:`My Dearest ${name} ♡`,lines:['As we step into 2027, I just want you to know…','You make my world brighter, my days happier and my heart fuller. Thank you for being you.','Here’s to more dreams, more memories, and a lifetime together…',`Happy New Year, ${name}! I love you ♡`],sign:'— Always yours, Devansh'}
export const wish='May this year bring us more love, more happiness and endless memories together…'
export const envelopeNote={title:'For you, Shreya ♡',text:'Before the memories, a little note: may 2027 begin with your smile and bring you every happiness you wish for.'}
