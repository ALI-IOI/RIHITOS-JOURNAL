/* The builds that have a page. One file per build, data/builds/<id>.js; TEMPLATE.js is an empty one to copy (or use
   "Download the file" in the owner's view of a build). A build with a program also has <id>.program.js, made by sim/compile.mjs. */
"use strict";
// a new name here also goes into the list in sw.js, so it works offline
const BUILD_FILES=["a1","a2","a3"];
const BUILDS={}, PROGRAMS={};
const JOURNAL_BUILD=b=>{ if(b&&/^[A-Z]{1,2}\d{1,2}$/.test(b.id)) BUILDS[b.id]=b; };
const JOURNAL_PROGRAM=p=>{ PROGRAMS[p.id.toLowerCase()]=p; };
