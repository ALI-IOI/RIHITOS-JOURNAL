/* What visitors see on the Public page. Empty until the owner ticks something there, downloads this file and puts it here.
   Strict JSON between the brackets: tools/build.py reads it too, for feed.xml */
const PUBLISHED={};
const JOURNAL_PUBLIC=o=>{ Object.assign(PUBLISHED,o); };
JOURNAL_PUBLIC({
 "v": 1
});
