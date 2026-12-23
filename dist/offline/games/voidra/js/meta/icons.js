// ===== Bộ biểu tượng SVG của giao diện và kỹ năng (nét vẽ 48x48, ăn theo currentColor) =====
const ICON=(()=>{
const f='fill="currentColor" stroke="none"',o='fill="currentColor" fill-opacity=".22"';
const I={
// ---- kỹ năng ----
shield:`<path d="M24 4L41 11V23C41 34 34 41 24 45C14 41 7 34 7 23V11Z" ${o}/><path d="M24 11L35 15.5V23C35 30 31 35 24 38C17 35 13 30 13 23V15.5Z"/><path d="M24 17V31M17 24H31"/>`,
repair:`<circle cx="24" cy="24" r="18" ${o} stroke-dasharray="20 8"/><path d="M19 12H29V19H36V29H29V36H19V29H12V19H19Z" ${f}/>`,
freeze:`<path d="M24 4V44M7 14L41 34M41 14L7 34M24 12L18 7M24 12L30 7M24 36L18 41M24 36L30 41M14 18L7 20M14 18L12 11M34 30L41 28M34 30L36 37M34 18L41 20M34 18L36 11M14 30L7 28M14 30L12 37"/><circle cx="24" cy="24" r="6" ${o}/>`,
burst:`<path d="M24 3L28 17L40 8L33 21L46 24L33 28L40 40L28 32L24 45L20 32L8 40L15 28L2 24L15 21L8 8L20 17Z" ${o}/><circle cx="24" cy="24" r="5" ${f}/>`,
cannon:`<path d="M18 46L20 28H28L30 46ZM14 30H34" ${o}/><path d="M24 2V26M17 6V20M31 6V20" stroke-width="4"/><circle cx="24" cy="27" r="6" ${f}/>`,
quantum:`<path d="M18 8L30 24L18 40L6 24Z" stroke-dasharray="6 4"/><path d="M30 8L42 24L30 40L18 24Z" ${o}/><circle cx="30" cy="24" r="4" ${f}/>`,
pulse:`<path d="M5 34Q24 14 43 34M10 41Q24 27 38 41M3 25Q24 1 45 25"/><path d="M24 24V44M18 30L24 23L30 30" />`,
midas:`<circle cx="24" cy="24" r="19" ${o}/><circle cx="24" cy="24" r="13"/><path d="M15 29L13 18L20 23L24 15L28 23L35 18L33 29Z" ${f}/>`,
storm:`<path d="M44 4L24 24M34 4L18 20M44 16L30 30" /><circle cx="15" cy="33" r="10" ${o}/><circle cx="13" cy="31" r="2.5" ${f}/><circle cx="19" cy="37" r="2" ${f}/>`,
oracle:`<path d="M3 24Q24 -2 45 24Q24 50 3 24Z" ${o}/><circle cx="24" cy="24" r="9"/><path d="M24 18L26 22L30 24L26 26L24 30L22 26L18 24L22 22Z" ${f}/>`,
hole:`<ellipse cx="24" cy="24" rx="22" ry="8" transform="rotate(-22 24 24)"/><circle cx="24" cy="24" r="10" ${f}/><path d="M10 14Q22 0 37 11M38 34Q26 48 11 37"/>`,
overdrive:`<path d="M24 3L44 14V34L24 45L4 34V14Z" ${o}/><path d="M27 9L14 27H22L20 40L34 21H26Z" ${f}/>`,
rewind:`<path d="M10 14A18 18 0 1 1 6 25M10 14V4M10 14H20"/><path d="M24 14V25L32 30"/>`,
phoenix:`<path d="M24 45Q18 36 24 29Q30 36 24 45ZM24 8L29 18L24 30L19 18Z" ${f}/><path d="M19 20Q8 20 3 6Q6 26 21 29M29 20Q40 20 45 6Q42 26 27 29" ${o}/>`,
supernova:`<circle cx="24" cy="24" r="20" stroke-dasharray="3 5"/><path d="M24 2L28 20L46 24L28 28L24 46L20 28L2 24L20 20Z" ${o}/><circle cx="24" cy="24" r="7" ${f}/>`,
// ---- giao diện ----
hangar:`<path d="M24 4L30 20L44 32V38L29 33L27 42H21L19 33L4 38V32L18 20Z" ${o}/><path d="M24 14V30"/>`,
gacha:`<path d="M24 3L40 14V34L24 45L8 34V14Z" ${o}/><path d="M24 12L28 21L37 24L28 27L24 36L20 27L11 24L20 21Z" ${f}/>`,
skills:`<path d="M28 3L10 27H21L18 45L38 19H26Z" ${o}/>`,
ach:`<path d="M13 6H35V18Q35 30 24 30Q13 30 13 18Z" ${o}/><path d="M13 10H5Q5 22 15 22M35 10H43Q43 22 33 22M24 30V38M15 43H33L31 38H17Z"/>`,
quest:`<path d="M11 6H37V43H11Z" ${o}/><path d="M17 16L20 19L25 13M17 29L20 32L25 26M29 18H32M29 31H32"/>`,
shop:`<path d="M8 15H40L37 43H11Z" ${o}/><path d="M17 20V12Q17 4 24 4Q31 4 31 12V20"/>`,
profile:`<circle cx="24" cy="15" r="9" ${o}/><path d="M7 43Q9 27 24 27Q39 27 41 43Z" ${o}/>`,
gear:`<path d="M20 4H28L29 10L34 13L40 10L44 17L39 21V27L44 31L40 38L34 35L29 38L28 44H20L19 38L14 35L8 38L4 31L9 27V21L4 17L8 10L14 13L19 10Z" ${o}/><circle cx="24" cy="24" r="7"/>`,
play:`<path d="M13 7L41 24L13 41Z" ${f}/>`,
map:`<circle cx="24" cy="24" r="12" ${o}/><ellipse cx="24" cy="24" rx="22" ry="7" transform="rotate(-18 24 24)"/>`,
back:`<path d="M29 9L14 24L29 39"/>`,close:`<path d="M11 11L37 37M37 11L11 37"/>`,
lock:`<path d="M10 22H38V43H10Z" ${o}/><path d="M16 22V14Q16 5 24 5Q32 5 32 14V22M24 30V35"/>`,
check:`<path d="M8 25L19 36L40 13" stroke-width="5"/>`,
up:`<path d="M10 26L24 12L38 26M10 39L24 25L38 39"/>`,
heart:`<path d="M24 42Q3 29 5 16Q9 3 24 14Q39 3 43 16Q45 29 24 42Z" ${o}/>`,
bolt:`<path d="M28 3L10 27H21L18 45L38 19H26Z" ${f}/>`,
star:`<path d="M24 4L30 18L45 19L34 29L37 44L24 36L11 44L14 29L3 19L18 18Z" ${o}/>`,
gift:`<path d="M7 19H41V43H7Z" ${o}/><path d="M4 12H44V19H4ZM24 12V43M24 12Q10 0 14 12M24 12Q38 0 34 12"/>`,
eye:`<path d="M3 24Q24 2 45 24Q24 46 3 24Z"/><circle cx="24" cy="24" r="7" ${f}/>`,
target:`<circle cx="24" cy="24" r="17" ${o}/><circle cx="24" cy="24" r="8"/><path d="M24 2V14M24 34V46M2 24H14M34 24H46"/>`,
book:`<path d="M5 9Q16 5 24 12Q32 5 43 9V39Q32 35 24 42Q16 35 5 39Z" ${o}/><path d="M24 12V42"/>`,
rank:`<path d="M24 4L40 12V28L24 44L8 28V12Z" ${o}/><path d="M15 22L24 14L33 22M15 31L24 23L33 31"/>`,
sound:`<path d="M6 18H14L26 7V41L14 30H6Z" ${o}/><path d="M33 16Q40 24 33 32M38 10Q50 24 38 38"/>`,
mute:`<path d="M6 18H14L26 7V41L14 30H6Z" ${o}/><path d="M32 18L44 30M44 18L32 30"/>`,
};
return(n,cls='')=>`<svg class="ico ${cls}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]||I.star}</svg>`})();
// màu chủ đạo của từng kỹ năng (nút bấm, thẻ, hiệu ứng)
const SKCOL={shield:'#5cffe0',repair:'#6dff9a',freeze:'#9fdcff',burst:'#ffa24a',cannon:'#6fe7ff',quantum:'#c08cff',pulse:'#5aa8ff',midas:'#ffd34d',storm:'#ff7a45',oracle:'#ff8ae6',hole:'#9b6bff',overdrive:'#ffc24b',rewind:'#8fa0ff',phoenix:'#ff6a3a',supernova:'#fff0b8'};
