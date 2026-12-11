
  /* 同一主体不同写法（中/英/韩）归并：键=去括号小写，值=统一显示名 */
  const ALIAS={
    'njz':'NewJeans','리센느':'RESCENE','아일릿':'ILLIT','키키':'KiiiKiii','뉴진스':'NewJeans','검정치마':'The Black Skirts',
    '팀':'Tim','코르티스':'CORTIS','에이티즈':'ATEEZ','아이브':'IVE','악뮤':'AKMU','화사':'HWASA','한로로':'HANRORO',
    '방탄소년단':'BTS','투모로우바이투게더':'TOMORROW X TOGETHER','최예나':'YENA','태연':'TAEYEON','베스티':'BESTie',
    '백예린':'Yerin Baek','데이먼스 이어':'Damons Year','데이먼스 이어 damons year':'Damons Year','잔나비':'JANNABI',
    '폴킴':'Paul Kim','성시경':'Sung Si Kyung','임영웅':'Lim Young Woong','이무진':'LEE MU JIN','정국':'Jung Kook',
    '너드커넥션':'Nerd Connection','백 넘버':'back number','데이식스':'DAY6','멜로망스':'MeloMance','다비치':'Davichi',
    '먼데이 키즈':'Monday Kiz','우디':'Woody','카더가든':'Car, the Garden','이창섭':'LEECHANGSUB','강다니엘':'KANG DANIEL',
    '마크툽':'Maktub','오반':'OVAN','에일리':'Ailee','헤이즈':'Heize','로이킴':'Roy Kim','정승환':'Jung Seung Hwan',
    '씨야':'SeeYa','아이오아이':'I.O.I','아이유':'IU','허각':'Huh Gak','김나영':'NAYOUNG','이찬혁':'Lee Chanhyuk',
    '소연':'SOYEON','로제':'ROSÉ','제니':'JENNIE','리도어':'Redoor','릴러말즈':'Leellamarz','양홍원':'Yang Hong Won',
    '한요한':'Han Yo Han','경서예지':'Kyung Seo Ye Ji','최유리':'Choi Yu Ree','최정철':'Choi Jung Chul','박재정':'Park Jae Jung',
    '임재현':'Lim Jae Hyun','김형중':'Kim Hyung Joong','빈첸':'VINXEN','황가람':'Hwang Ga Ram','키마':'KIMA','아샤트리':'ASHATREE',
    '조째즈':'JO JAZZ','튜이드':'Tueday','이예은':'Lee Ye Eun','임현정':'Lim Hyun Jung','서도아':'Seo Do A','범진':'Beom Jin',
    'epik high':'EPIK HIGH','에픽하이':'EPIK HIGH','버즈':'BUZZ','buzz':'BUZZ','나윤권':'Na Yoon Kwon','더 넛츠':'The Nuts','the nuts':'The Nuts','크러쉬':'Crush','이클립스':'ECLIPSE','eclipse':'ECLIPSE','튜이드':'TUIDE','tuide':'TUIDE','tueday':'TUIDE','michael buble':'Michael Bublé','adela':'ADÉLA','huntr/x':'HUNTR/X','kpop demon hunters cast':'HUNTR/X','aespa':'aespa','머무르':'Meomureu','볼빨간사춘기':'Bolbbalgan4','순순희':'Sunsunhee','조선힙합':'Joseon Hiphop','알리':'ALI'
  };
  const _dia=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').normalize('NFC');
  const _aliasKey=a=>_dia(String(a||'').toLowerCase()).replace(/\(.*?\)/g,'').replace(/\s+/g,' ').trim();
  const ALIASREV=(()=>{const m=new Map();Object.keys(ALIAS).forEach(k=>{m.set(ALIAS[k].toLowerCase(),ALIAS[k]);m.set(_dia(ALIAS[k].toLowerCase()),ALIAS[k]);});return m;})();
  const canonArtist=a=>{let s=String(a||'').replace(/\s*\([^)]*\)\s*/g,' ').replace(/\s+/g,' ').trim();
    if(ALIAS[_aliasKey(a)]) return ALIAS[_aliasKey(a)];
    Object.keys(ALIAS).forEach(k=>{ if(s.indexOf(k)>=0) s=s.split(k).join(ALIAS[k]); });
    return s.replace(/\s+,/g,',').trim();};
const S = {"date": "2026-12-09", "built": "2026-12-11 12:41", "matrix": [{"name": "머무르", "ranks": {"melon": 1, "genie": 1, "bugs": 1, "flo": 1, "vibe": 1, "spotify_kr": 1, "apple_kr": 5}, "titles": {"melon": "꿈꾸던 어른이 되었나요?", "genie": "꿈꾸던 어른이 되었나요?", "bugs": "꿈꾸던 어른이 되었나요?", "flo": "꿈꾸던 어른이 되었나요?", "vibe": "꿈꾸던 어른이 되었나요?", "spotify_kr": "The Adult I Dreamed Of", "apple_kr": "꿈꾸던 어른이 되었나요?"}, "avg": 1.6, "n": 7}, {"name": "베스티", "ranks": {"melon": 2, "genie": 2, "bugs": 2, "flo": 3, "vibe": 2, "apple_kr": 4}, "titles": {"melon": "연애의 조건 (Love Options)", "genie": "연애의 조건 (Love Options)", "bugs": "연애의 조건 (Love Options)", "flo": "연애의 조건", "vibe": "연애의 조건 (Love Options)", "apple_kr": "Love Options"}, "avg": 16.6, "n": 6}, {"name": "아일릿(ILLIT)", "ranks": {"melon": 4, "genie": 3, "bugs": 3, "flo": 5, "vibe": 3, "apple_kr": 1}, "titles": {"melon": "체포하겠어", "genie": "체포하겠어", "bugs": "체포하겠어", "flo": "체포하겠어", "vibe": "체포하겠어", "apple_kr": "체포하겠어"}, "avg": 17.1, "n": 6}, {"name": "RESCENE (리센느)", "ranks": {"melon": 3, "genie": 30, "bugs": 5, "flo": 12, "vibe": 6, "spotify_kr": 5}, "titles": {"melon": "With", "genie": "With", "bugs": "With", "flo": "With", "vibe": "With", "spotify_kr": "With"}, "avg": 23.1, "n": 6}, {"name": "최유리", "ranks": {"melon": 10, "genie": 7, "bugs": 7, "flo": 18, "vibe": 7, "apple_kr": 31}, "titles": {"melon": "생각을 멈추다 보면", "genie": "생각을 멈추다 보면", "bugs": "생각을 멈추다 보면", "flo": "생각을 멈추다 보면", "vibe": "생각을 멈추다 보면", "apple_kr": "생각을 멈추다 보면"}, "avg": 25.9, "n": 6}, {"name": "ATEEZ(에이티즈)", "ranks": {"melon": 17, "genie": 34, "bugs": 10, "flo": 17, "vibe": 9, "spotify_kr": 19}, "titles": {"melon": "BAD", "genie": "BAD", "bugs": "BAD", "flo": "BAD", "vibe": "BAD", "spotify_kr": "BAD"}, "avg": 29.6, "n": 6}, {"name": "CORTIS (코르티스)", "ranks": {"melon": 16, "genie": 36, "bugs": 22, "flo": 20, "vibe": 12, "spotify_kr": 7}, "titles": {"melon": "REDRED", "genie": "REDRED", "bugs": "REDRED", "flo": "REDRED", "vibe": "REDRED", "spotify_kr": "REDRED"}, "avg": 30.6, "n": 6}, {"name": "IVE (아이브)", "ranks": {"melon": 18, "genie": 38, "bugs": 15, "flo": 26, "vibe": 13, "spotify_kr": 24}, "titles": {"melon": "Looks Can Kill", "genie": "Looks Can Kill", "bugs": "Looks Can Kill", "flo": "Looks Can Kill", "vibe": "Looks Can Kill", "spotify_kr": "Looks Can Kill"}, "avg": 33.6, "n": 6}, {"name": "WOODZ", "ranks": {"melon": 8, "genie": 35, "bugs": 21, "flo": 24, "vibe": 15, "spotify_kr": 34}, "titles": {"melon": "Drowning", "genie": "Drowning", "bugs": "Drowning", "flo": "Drowning", "vibe": "Drowning", "spotify_kr": "Drowning"}, "avg": 34.0, "n": 6}, {"name": "BIGBANG (빅뱅)", "ranks": {"melon": 9, "genie": 45, "bugs": 14, "flo": 47, "vibe": 19, "spotify_kr": 12}, "titles": {"melon": "기립 (GiiiRIP)", "genie": "기립 (GiiiRIP)", "bugs": "기립 (GiiiRIP)", "flo": "기립 (GiiiRIP)", "vibe": "기립 (GiiiRIP)", "spotify_kr": "GiiiRIP"}, "avg": 35.3, "n": 6}, {"name": "Crush", "ranks": {"melon": 21, "bugs": 13, "flo": 54, "vibe": 37, "spotify_kr": 30, "apple_kr": 16}, "titles": {"melon": "삐그덕 (Feat. 아이유)", "bugs": "삐그덕 (Feat. 아이유)", "flo": "삐그덕 (Feat. 아이유)", "vibe": "삐그덕 (Feat. 아이유)", "spotify_kr": "seesaw (Feat. IU) (w/ IU)", "apple_kr": "삐그덕 (feat. 아이유)"}, "avg": 38.9, "n": 6}, {"name": "소연 (SOYEON)", "ranks": {"melon": 12, "genie": 32, "bugs": 11, "flo": 16, "vibe": 5}, "titles": {"melon": "퇴사할게여 (Narr. 기안84)", "genie": "퇴사할게여 (Narr. 기안84)", "bugs": "퇴사할게여 (Narr. 기안84)", "flo": "퇴사할게여 (Narr. 기안84)", "vibe": "퇴사할게여 (Narr. 기안84)"}, "avg": 39.7, "n": 5}, {"name": "태연 (TAEYEON)", "ranks": {"melon": 20, "genie": 40, "bugs": 18, "flo": 41, "vibe": 14, "apple_kr": 65}, "titles": {"melon": "만찬가", "genie": "만찬가", "bugs": "만찬가", "flo": "만찬가", "vibe": "만찬가", "apple_kr": "Unspecial"}, "avg": 42.7, "n": 6}, {"name": "아이오아이 (I.O.I)", "ranks": {"melon": 15, "genie": 37, "bugs": 16, "flo": 21, "vibe": 10}, "titles": {"melon": "갑자기", "genie": "갑자기", "bugs": "갑자기", "flo": "갑자기", "vibe": "갑자기"}, "avg": 43.0, "n": 5}, {"name": "한로로", "ranks": {"melon": 28, "genie": 39, "bugs": 28, "flo": 52, "vibe": 23, "apple_kr": 32}, "titles": {"melon": "사랑하게 될 거야", "genie": "사랑하게 될 거야", "bugs": "0+0", "flo": "사랑하게 될 거야", "vibe": "사랑하게 될 거야", "apple_kr": "사랑하게 될 거야"}, "avg": 43.3, "n": 6}, {"name": "aespa", "ranks": {"melon": 48, "bugs": 30, "flo": 57, "vibe": 46, "spotify_kr": 26, "apple_kr": 7}, "titles": {"melon": "LEMONADE", "bugs": "LEMONADE", "flo": "LEMONADE", "vibe": "LEMONADE", "spotify_kr": "LEMONADE", "apple_kr": "KISS N TELL"}, "avg": 45.0, "n": 6}, {"name": "AKMU (악뮤)", "ranks": {"melon": 23, "genie": 48, "bugs": 38, "flo": 50, "vibe": 18, "spotify_kr": 39}, "titles": {"melon": "어떻게 이별까지 사랑하겠어, 널 사랑하는 거지", "genie": "소문의 낙원", "bugs": "기쁨, 슬픔, 아름다운 마음", "flo": "어떻게 이별까지 사랑하겠어, 널 사랑하는 거지", "vibe": "기쁨, 슬픔, 아름다운 마음", "spotify_kr": "How can I love the heartbreak, you're the one I love"}, "avg": 45.3, "n": 6}, {"name": "Hearts2Hearts (하츠투하츠)", "ranks": {"melon": 43, "bugs": 45, "flo": 67, "vibe": 40, "spotify_kr": 17, "apple_kr": 10}, "titles": {"melon": "RUDE!", "bugs": "RUDE!", "flo": "RUDE!", "vibe": "RUDE!", "spotify_kr": "RUDE!", "apple_kr": "RUDE!"}, "avg": 46.1, "n": 6}, {"name": "진영 (GOT7)", "ranks": {"melon": 22, "genie": 46, "bugs": 9, "flo": 25, "apple_kr": 20}, "titles": {"melon": "외사랑 (feat. 최유리)", "genie": "외사랑 (feat. 최유리)", "bugs": "외사랑 (feat. 최유리)", "flo": "외사랑 (feat. 최유리)", "apple_kr": "외사랑 (feat. 최유리)"}, "avg": 46.3, "n": 5}, {"name": "화사 (HWASA)", "ranks": {"melon": 26, "genie": 47, "bugs": 20, "flo": 44, "vibe": 21}, "titles": {"melon": "Good Goodbye", "genie": "Good Goodbye", "bugs": "Good Goodbye", "flo": "Good Goodbye", "vibe": "Good Goodbye"}, "avg": 51.4, "n": 5}, {"name": "NMIXX", "ranks": {"melon": 46, "bugs": 25, "flo": 49, "vibe": 54, "spotify_kr": 60, "apple_kr": 33}, "titles": {"melon": "Heavy Serenade", "bugs": "Heavy Serenade", "flo": "Heavy Serenade", "vibe": "Heavy Serenade", "spotify_kr": "Heavy Serenade", "apple_kr": "Heavy Serenade"}, "avg": 52.6, "n": 6}, {"name": "Mariah Carey(머라이어 캐리)", "ranks": {"bugs": 24, "flo": 76, "vibe": 28, "spotify_kr": 29, "apple_kr": 21}, "titles": {"bugs": "All I Want for Christmas Is You", "flo": "All I Want for Christmas Is You", "vibe": "All I Want for Christmas Is You", "spotify_kr": "All I Want for Christmas Is You", "apple_kr": "All I Want for Christmas Is You"}, "avg": 54.3, "n": 5}, {"name": "YENA (최예나)", "ranks": {"melon": 47, "bugs": 32, "flo": 55, "vibe": 27, "spotify_kr": 42}, "titles": {"melon": "캐치 캐치", "bugs": "사쿠란보", "flo": "캐치 캐치", "vibe": "캐치 캐치", "spotify_kr": "Sakuranbo"}, "avg": 57.9, "n": 5}, {"name": "A2O & A2O LITE", "ranks": {"genie": 5, "bugs": 4, "apple_kr": 2}, "titles": {"genie": "NEON", "bugs": "NEON", "apple_kr": "NEON"}, "avg": 59.3, "n": 3}, {"name": "A2O", "ranks": {"melon": 5, "vibe": 4, "spotify_kr": 4}, "titles": {"melon": "NEON", "vibe": "NEON", "spotify_kr": "NEON (w/ A2O LITE)"}, "avg": 59.6, "n": 3}, {"name": "로이킴", "ranks": {"melon": 32, "genie": 41, "bugs": 68, "flo": 42, "vibe": 35}, "titles": {"melon": "내게 사랑이 뭐냐고 물어본다면", "genie": "내게 사랑이 뭐냐고 물어본다면", "bugs": "내게 사랑이 뭐냐고 물어본다면", "flo": "내게 사랑이 뭐냐고 물어본다면", "vibe": "내게 사랑이 뭐냐고 물어본다면"}, "avg": 60.0, "n": 5}, {"name": "PLAVE", "ranks": {"melon": 34, "genie": 6, "flo": 2, "spotify_kr": 75}, "titles": {"melon": "이 밤을 빌려 말해요", "genie": "Star Trace", "flo": "이 밤을 빌려 말해요", "spotify_kr": "Lowkey (w/ RIIZE)"}, "avg": 60.0, "n": 4}, {"name": "김나영", "ranks": {"melon": 44, "genie": 50, "bugs": 67, "flo": 46, "vibe": 20}, "titles": {"melon": "봄 내음보다 너를", "genie": "봄 내음보다 너를", "bugs": "봄 내음보다 너를", "flo": "봄 내음보다 너를", "vibe": "봄 내음보다 너를"}, "avg": 61.3, "n": 5}, {"name": "코드 쿤스트 (CODE KUNST) & 정국", "ranks": {"genie": 43, "bugs": 6, "apple_kr": 3}, "titles": {"genie": "Love is Blind (Feat. Jung Kook of BTS)", "bugs": "Love is Blind (Feat. Jung Kook of BTS)", "apple_kr": "Love is Blind"}, "avg": 65.1, "n": 3}, {"name": "임영웅", "ranks": {"melon": 31, "genie": 4, "flo": 19}, "titles": {"melon": "사랑은 늘 도망가", "genie": "사랑은 늘 도망가", "flo": "사랑은 늘 도망가"}, "avg": 65.4, "n": 3}, {"name": "성시경", "ranks": {"melon": 25, "flo": 72, "vibe": 30, "apple_kr": 36}, "titles": {"melon": "너의 모든 순간", "flo": "너의 모든 순간", "vibe": "너의 모든 순간", "apple_kr": "거리에서"}, "avg": 66.6, "n": 4}, {"name": "도경수(D.O.)", "ranks": {"melon": 49, "bugs": 34, "flo": 45, "vibe": 42}, "titles": {"melon": "Popcorn", "bugs": "Popcorn", "flo": "Popcorn", "vibe": "Popcorn"}, "avg": 67.6, "n": 4}, {"name": "ALLDAY PROJECT", "ranks": {"melon": 96, "bugs": 35, "flo": 81, "vibe": 43, "spotify_kr": 56, "apple_kr": 70}, "titles": {"melon": "CRASH", "bugs": "CRASH", "flo": "CRASH", "vibe": "CRASH", "spotify_kr": "CRASH", "apple_kr": "CRASH"}, "avg": 68.9, "n": 6}, {"name": "KiiiKiii (키키)", "ranks": {"melon": 80, "bugs": 33, "flo": 85, "vibe": 48, "spotify_kr": 35}, "titles": {"melon": "404 (New Era)", "bugs": "404 (New Era)", "flo": "404 (New Era)", "vibe": "Pop Off Pop Off", "spotify_kr": "404 (New Era)"}, "avg": 69.0, "n": 5}, {"name": "이무진", "ranks": {"melon": 66, "bugs": 55, "flo": 74, "vibe": 56, "apple_kr": 34}, "titles": {"melon": "눈이 오잖아(Feat.헤이즈)", "bugs": "에피소드", "flo": "눈이 오잖아(Feat.헤이즈)", "vibe": "청춘만화", "apple_kr": "눈이 오잖아(feat. 헤이즈)"}, "avg": 69.6, "n": 5}, {"name": "EXO", "ranks": {"melon": 41, "bugs": 52, "flo": 79, "spotify_kr": 72, "apple_kr": 44}, "titles": {"melon": "첫 눈", "bugs": "첫 눈", "flo": "첫 눈", "spotify_kr": "The First Snow", "apple_kr": "첫 눈"}, "avg": 70.0, "n": 5}, {"name": "너드커넥션 (Nerd Connection)", "ranks": {"melon": 55, "bugs": 44, "flo": 58, "vibe": 36}, "titles": {"melon": "그대만 있다면 (여름날 우리 X 너드커넥션 (Nerd Connection))", "bugs": "그대만 있다면 (여름날 우리 X 너드커넥션 (Nerd Connection))", "flo": "그대만 있다면 (여름날 우리 X 너드커넥션 (Nerd Connection))", "vibe": "그대만 있다면 (여름날 우리 X 너드커넥션 (Nerd Connection))"}, "avg": 70.9, "n": 4}, {"name": "조선힙합", "ranks": {"genie": 31, "flo": 70, "vibe": 11}, "titles": {"genie": "마음의 숲", "flo": "마음의 숲", "vibe": "너의 차선"}, "avg": 73.7, "n": 3}, {"name": "다비치", "ranks": {"melon": 52, "bugs": 77, "flo": 68, "vibe": 29}, "titles": {"melon": "타임캡슐", "bugs": "타임캡슐", "flo": "타임캡슐", "vibe": "타임캡슐"}, "avg": 75.6, "n": 4}, {"name": "Ariana Grande(아리아나 그란데)", "ranks": {"bugs": 64, "flo": 65, "vibe": 93, "spotify_kr": 48, "apple_kr": 57}, "titles": {"bugs": "Santa Tell Me", "flo": "Santa Tell Me", "vibe": "Santa Tell Me", "spotify_kr": "Santa Tell Me", "apple_kr": "Santa Tell Me"}, "avg": 75.6, "n": 5}], "tabs": [{"id": "melon", "name": "Melon", "sub": "TOP100 日榜", "color": "#00cd3c", "rows": [{"rank": 1, "title": "꿈꾸던 어른이 되었나요?", "artist": "머무르", "streams": null, "index": null, "d": 0}, {"rank": 2, "title": "연애의 조건 (Love Options)", "artist": "베스티", "streams": null, "index": null, "d": 0}, {"rank": 3, "title": "With", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 0}, {"rank": 4, "title": "체포하겠어", "artist": "아일릿(ILLIT)", "streams": null, "index": null, "d": 0}, {"rank": 5, "title": "NEON", "artist": "A2O", "streams": null, "index": null, "d": 0}, {"rank": 6, "title": "LOVE ATTACK", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 0}, {"rank": 7, "title": "백화요란 (Inside Out)", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 0}, {"rank": 8, "title": "Drowning", "artist": "WOODZ", "streams": null, "index": null, "d": 1}, {"rank": 9, "title": "기립 (GiiiRIP)", "artist": "BIGBANG (빅뱅)", "streams": null, "index": null, "d": -1}, {"rank": 10, "title": "생각을 멈추다 보면", "artist": "최유리", "streams": null, "index": null, "d": 1}, {"rank": 11, "title": "Deja Vu", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": -1}, {"rank": 12, "title": "퇴사할게여 (Narr. 기안84)", "artist": "소연 (SOYEON)", "streams": null, "index": null, "d": 0}, {"rank": 13, "title": "Pretty Girl", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 0}, {"rank": 14, "title": "Love is Blind (Feat. Jung Kook of BTS)", "artist": "코드 쿤스트 (CODE KUNST)", "streams": null, "index": null, "d": 0}, {"rank": 15, "title": "갑자기", "artist": "아이오아이 (I.O.I)", "streams": null, "index": null, "d": 0}, {"rank": 16, "title": "REDRED", "artist": "CORTIS (코르티스)", "streams": null, "index": null, "d": 0}, {"rank": 17, "title": "BAD", "artist": "ATEEZ(에이티즈)", "streams": null, "index": null, "d": 1}, {"rank": 18, "title": "Looks Can Kill", "artist": "IVE (아이브)", "streams": null, "index": null, "d": -1}, {"rank": 19, "title": "Runaway", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 11}, {"rank": 20, "title": "만찬가", "artist": "태연 (TAEYEON)", "streams": null, "index": null, "d": 0}, {"rank": 21, "title": "삐그덕 (Feat. 아이유)", "artist": "Crush", "streams": null, "index": null, "d": -2}, {"rank": 22, "title": "외사랑 (feat. 최유리)", "artist": "진영 (GOT7)", "streams": null, "index": null, "d": -1}, {"rank": 23, "title": "어떻게 이별까지 사랑하겠어, 널 사랑하는 거지", "artist": "AKMU (악뮤)", "streams": null, "index": null, "d": -1}, {"rank": 24, "title": "Pinball", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": -1}, {"rank": 25, "title": "너의 모든 순간", "artist": "성시경", "streams": null, "index": null, "d": 0}, {"rank": 26, "title": "Good Goodbye", "artist": "화사 (HWASA)", "streams": null, "index": null, "d": 0}, {"rank": 27, "title": "ZOOM", "artist": "하데스(HADES)", "streams": null, "index": null, "d": null}, {"rank": 28, "title": "사랑하게 될 거야", "artist": "한로로", "streams": null, "index": null, "d": 1}, {"rank": 29, "title": "It′s Me", "artist": "아일릿(ILLIT)", "streams": null, "index": null, "d": -1}, {"rank": 30, "title": "Finest Thing", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": -3}, {"rank": 31, "title": "사랑은 늘 도망가", "artist": "임영웅", "streams": null, "index": null, "d": -7}, {"rank": 32, "title": "내게 사랑이 뭐냐고 물어본다면", "artist": "로이킴", "streams": null, "index": null, "d": 1}, {"rank": 33, "title": "MEME", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": -1}, {"rank": 34, "title": "이 밤을 빌려 말해요", "artist": "PLAVE", "streams": null, "index": null, "d": -3}, {"rank": 35, "title": "0+0", "artist": "한로로", "streams": null, "index": null, "d": 1}, {"rank": 36, "title": "HOME SWEET HOME (feat. 태양, 대성)", "artist": "G-DRAGON", "streams": null, "index": null, "d": -2}, {"rank": 37, "title": "기쁨, 슬픔, 아름다운 마음", "artist": "AKMU (악뮤)", "streams": null, "index": null, "d": 0}, {"rank": 38, "title": "REBELS", "artist": "이세계아이돌 (ISEGYE IDOL)", "streams": null, "index": null, "d": -3}, {"rank": 39, "title": "ABC", "artist": "하데스(HADES)", "streams": null, "index": null, "d": null}, {"rank": 40, "title": "Dragon", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": -2}, {"rank": 41, "title": "첫 눈", "artist": "EXO", "streams": null, "index": null, "d": 4}, {"rank": 42, "title": "BiiiG", "artist": "BIGBANG (빅뱅)", "streams": null, "index": null, "d": -3}, {"rank": 43, "title": "RUDE!", "artist": "Hearts2Hearts (하츠투하츠)", "streams": null, "index": null, "d": -3}, {"rank": 44, "title": "봄 내음보다 너를", "artist": "김나영", "streams": null, "index": null, "d": -3}, {"rank": 45, "title": "어제보다 슬픈 오늘", "artist": "우디 (Woody)", "streams": null, "index": null, "d": -2}, {"rank": 46, "title": "Heavy Serenade", "artist": "NMIXX", "streams": null, "index": null, "d": 2}, {"rank": 47, "title": "캐치 캐치", "artist": "YENA (최예나)", "streams": null, "index": null, "d": 3}, {"rank": 48, "title": "LEMONADE", "artist": "aespa", "streams": null, "index": null, "d": -2}, {"rank": 49, "title": "Popcorn", "artist": "도경수(D.O.)", "streams": null, "index": null, "d": -2}, {"rank": 50, "title": "Seven (feat. Latto) - Clean Ver.", "artist": "정국", "streams": null, "index": null, "d": -1}, {"rank": 51, "title": "봄날", "artist": "방탄소년단", "streams": null, "index": null, "d": 2}, {"rank": 52, "title": "타임캡슐", "artist": "다비치", "streams": null, "index": null, "d": 0}, {"rank": 53, "title": "우리들의 블루스", "artist": "임영웅", "streams": null, "index": null, "d": -11}, {"rank": 54, "title": "또또", "artist": "임영웅", "streams": null, "index": null, "d": -10}, {"rank": 55, "title": "그대만 있다면 (여름날 우리 X 너드커넥션 (Nerd Connection))", "artist": "너드커넥션 (Nerd Connection)", "streams": null, "index": null, "d": 0}, {"rank": 56, "title": "Star Trace", "artist": "PLAVE", "streams": null, "index": null, "d": -5}, {"rank": 57, "title": "두번째 지구", "artist": "하데스(HADES)", "streams": null, "index": null, "d": null}, {"rank": 58, "title": "천상연", "artist": "이창섭", "streams": null, "index": null, "d": -1}, {"rank": 59, "title": "Blue Valentine", "artist": "NMIXX", "streams": null, "index": null, "d": -1}, {"rank": 60, "title": "MEGA PIECE HARMONY", "artist": "하데스(HADES)", "streams": null, "index": null, "d": null}, {"rank": 61, "title": "SWIM", "artist": "방탄소년단", "streams": null, "index": null, "d": -5}, {"rank": 62, "title": "모든 날, 모든 순간 (Every day, Every Moment)", "artist": "폴킴", "streams": null, "index": null, "d": -2}, {"rank": 63, "title": "순간을 영원처럼", "artist": "임영웅", "streams": null, "index": null, "d": -9}, {"rank": 64, "title": "Angel Bite", "artist": "투모로우바이투게더", "streams": null, "index": null, "d": -5}, {"rank": 65, "title": "Dynamite", "artist": "방탄소년단", "streams": null, "index": null, "d": -4}, {"rank": 66, "title": "눈이 오잖아(Feat.헤이즈)", "artist": "이무진", "streams": null, "index": null, "d": -3}, {"rank": 67, "title": "소나기", "artist": "이클립스 (ECLIPSE)", "streams": null, "index": null, "d": -5}, {"rank": 68, "title": "ABC (inst.)", "artist": "하데스(HADES)", "streams": null, "index": null, "d": null}, {"rank": 69, "title": "ZOOM (inst.)", "artist": "하데스(HADES)", "streams": null, "index": null, "d": null}, {"rank": 70, "title": "모르시나요(PROD.로코베리)", "artist": "조째즈", "streams": null, "index": null, "d": -6}, {"rank": 71, "title": "주저하는 연인들을 위해", "artist": "잔나비", "streams": null, "index": null, "d": -6}, {"rank": 72, "title": "노스탈지아", "artist": "BIG Naughty (서동현)", "streams": null, "index": null, "d": -6}, {"rank": 73, "title": "어린 나 (Little Me)", "artist": "키마", "streams": null, "index": null, "d": null}, {"rank": 74, "title": "toxic till the end", "artist": "로제 (ROSÉ)", "streams": null, "index": null, "d": -7}, {"rank": 75, "title": "그대 작은 나의 세상이 되어", "artist": "카더가든", "streams": null, "index": null, "d": -2}, {"rank": 76, "title": "헤어지자 말해요", "artist": "박재정", "streams": null, "index": null, "d": -4}, {"rank": 77, "title": "청춘만화", "artist": "이무진", "streams": null, "index": null, "d": -6}, {"rank": 78, "title": "소문의 낙원", "artist": "AKMU (악뮤)", "streams": null, "index": null, "d": -10}, {"rank": 79, "title": "멸종위기사랑", "artist": "이찬혁", "streams": null, "index": null, "d": -10}, {"rank": 80, "title": "404 (New Era)", "artist": "KiiiKiii (키키)", "streams": null, "index": null, "d": -6}, {"rank": 81, "title": "한 페이지가 될 수 있게", "artist": "DAY6 (데이식스)", "streams": null, "index": null, "d": -2}, {"rank": 82, "title": "부디 행복해질 것", "artist": "임영웅", "streams": null, "index": null, "d": -12}, {"rank": 83, "title": "너에게 닿기를", "artist": "10CM", "streams": null, "index": null, "d": -3}, {"rank": 84, "title": "BANG BANG", "artist": "IVE (아이브)", "streams": null, "index": null, "d": -6}, {"rank": 85, "title": "Whiplash", "artist": "aespa", "streams": null, "index": null, "d": -9}, {"rank": 86, "title": "청혼하지 않을 이유를 못 찾았어", "artist": "이무진", "streams": null, "index": null, "d": -5}, {"rank": 87, "title": "Love wins all", "artist": "아이유", "streams": null, "index": null, "d": -12}, {"rank": 88, "title": "나는 반딧불", "artist": "황가람", "streams": null, "index": null, "d": -6}, {"rank": 89, "title": "사랑인가 봐", "artist": "멜로망스", "streams": null, "index": null, "d": -4}, {"rank": 90, "title": "첫 만남은 계획대로 되지 않아", "artist": "TWS (투어스)", "streams": null, "index": null, "d": -7}, {"rank": 91, "title": "예뻤어", "artist": "DAY6 (데이식스)", "streams": null, "index": null, "d": -7}, {"rank": 92, "title": "Lowkey", "artist": "PLAVE", "streams": null, "index": null, "d": -15}, {"rank": 93, "title": "HAPPY", "artist": "DAY6 (데이식스)", "streams": null, "index": null, "d": -3}, {"rank": 94, "title": "입춘", "artist": "한로로", "streams": null, "index": null, "d": -8}, {"rank": 95, "title": "다정히 내 이름을 부르면", "artist": "경서예지", "streams": null, "index": null, "d": -6}, {"rank": 96, "title": "CRASH", "artist": "ALLDAY PROJECT", "streams": null, "index": null, "d": -8}, {"rank": 97, "title": "Lemon Tang", "artist": "Hearts2Hearts (하츠투하츠)", "streams": null, "index": null, "d": -6}, {"rank": 98, "title": "Dear my crazy soulmate", "artist": "아이유", "streams": null, "index": null, "d": -11}, {"rank": 99, "title": "뛰어(JUMP)", "artist": "BLACKPINK", "streams": null, "index": null, "d": -5}, {"rank": 100, "title": "오늘만 I LOVE YOU", "artist": "BOYNEXTDOOR", "streams": null, "index": null, "d": -8}]}, {"id": "genie", "name": "Genie", "sub": "TOP200 实时", "color": "#2d6cff", "rows": [{"rank": 1, "title": "꿈꾸던 어른이 되었나요?", "artist": "머무르", "streams": null, "index": null, "d": 0}, {"rank": 2, "title": "연애의 조건 (Love Options)", "artist": "베스티", "streams": null, "index": null, "d": 0}, {"rank": 3, "title": "체포하겠어", "artist": "아일릿(ILLIT)", "streams": null, "index": null, "d": 0}, {"rank": 4, "title": "사랑은 늘 도망가", "artist": "임영웅", "streams": null, "index": null, "d": 0}, {"rank": 5, "title": "NEON", "artist": "A2O & A2O LITE", "streams": null, "index": null, "d": 1}, {"rank": 6, "title": "Star Trace", "artist": "PLAVE", "streams": null, "index": null, "d": 24}, {"rank": 7, "title": "생각을 멈추다 보면", "artist": "최유리", "streams": null, "index": null, "d": 4}, {"rank": 8, "title": "푸른 하늘에 단비", "artist": "PLAVE", "streams": null, "index": null, "d": -1}, {"rank": 9, "title": "우리들의 블루스", "artist": "임영웅", "streams": null, "index": null, "d": 0}, {"rank": 10, "title": "Lowkey", "artist": "PLAVE & RIIZE", "streams": null, "index": null, "d": 0}, {"rank": 11, "title": "또또", "artist": "임영웅", "streams": null, "index": null, "d": -3}, {"rank": 12, "title": "이 밤을 빌려 말해요", "artist": "PLAVE", "streams": null, "index": null, "d": 0}, {"rank": 13, "title": "The Answer Is Yes", "artist": "PLAVE", "streams": null, "index": null, "d": 0}, {"rank": 14, "title": "Rewind", "artist": "PLAVE", "streams": null, "index": null, "d": 4}, {"rank": 15, "title": "꾼", "artist": "PLAVE", "streams": null, "index": null, "d": 0}, {"rank": 16, "title": "부디 행복해질 것", "artist": "임영웅", "streams": null, "index": null, "d": -2}, {"rank": 17, "title": "순간을 영원처럼", "artist": "임영웅", "streams": null, "index": null, "d": -1}, {"rank": 18, "title": "모래 알갱이 RE", "artist": "임영웅", "streams": null, "index": null, "d": 1}, {"rank": 19, "title": "A Bientot RE", "artist": "임영웅", "streams": null, "index": null, "d": 6}, {"rank": 20, "title": "살아온 우리에게", "artist": "임영웅", "streams": null, "index": null, "d": 0}, {"rank": 21, "title": "사랑은 늘 도망가 RE", "artist": "임영웅", "streams": null, "index": null, "d": 1}, {"rank": 22, "title": "모이세", "artist": "임영웅", "streams": null, "index": null, "d": -1}, {"rank": 23, "title": "Baila", "artist": "임영웅", "streams": null, "index": null, "d": -6}, {"rank": 24, "title": "미워요 RE", "artist": "임영웅", "streams": null, "index": null, "d": 0}, {"rank": 25, "title": "New York", "artist": "임영웅", "streams": null, "index": null, "d": -2}, {"rank": 26, "title": "그댈 위한 멜로디", "artist": "임영웅", "streams": null, "index": null, "d": 0}, {"rank": 27, "title": "Star Trace (Afro Remix by IMLAY)", "artist": "PLAVE", "streams": null, "index": null, "d": 3}, {"rank": 28, "title": "Star Trace (Future House Remix by jeonghyeon)", "artist": "PLAVE", "streams": null, "index": null, "d": 2}, {"rank": 29, "title": "나는야 HERO", "artist": "임영웅", "streams": null, "index": null, "d": -2}, {"rank": 30, "title": "With", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": -2}, {"rank": 31, "title": "마음의 숲", "artist": "조선힙합", "streams": null, "index": null, "d": 0}, {"rank": 32, "title": "퇴사할게여 (Narr. 기안84)", "artist": "소연 (SOYEON)", "streams": null, "index": null, "d": 0}, {"rank": 33, "title": "LOVE ATTACK", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 0}, {"rank": 34, "title": "BAD", "artist": "ATEEZ (에이티즈)", "streams": null, "index": null, "d": 0}, {"rank": 35, "title": "Drowning", "artist": "WOODZ", "streams": null, "index": null, "d": 0}, {"rank": 36, "title": "REDRED", "artist": "CORTIS (코르티스)", "streams": null, "index": null, "d": 1}, {"rank": 37, "title": "갑자기", "artist": "아이오아이 (I.O.I)", "streams": null, "index": null, "d": -1}, {"rank": 38, "title": "Looks Can Kill", "artist": "IVE (아이브)", "streams": null, "index": null, "d": 2}, {"rank": 39, "title": "사랑하게 될 거야", "artist": "한로로", "streams": null, "index": null, "d": -1}, {"rank": 40, "title": "만찬가", "artist": "태연 (TAEYEON)", "streams": null, "index": null, "d": -1}, {"rank": 41, "title": "내게 사랑이 뭐냐고 물어본다면", "artist": "로이킴", "streams": null, "index": null, "d": 3}, {"rank": 42, "title": "It's Me", "artist": "아일릿(ILLIT)", "streams": null, "index": null, "d": 1}, {"rank": 43, "title": "Love is Blind (Feat. Jung Kook of BTS)", "artist": "코드 쿤스트 (CODE KUNST) & 정국", "streams": null, "index": null, "d": null}, {"rank": 44, "title": "Deja Vu", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": -3}, {"rank": 45, "title": "기립 (GiiiRIP)", "artist": "BIGBANG (빅뱅)", "streams": null, "index": null, "d": -3}, {"rank": 46, "title": "외사랑 (feat. 최유리)", "artist": "진영 (GOT7)", "streams": null, "index": null, "d": 0}, {"rank": 47, "title": "Good Goodbye", "artist": "화사 (HWASA)", "streams": null, "index": null, "d": -2}, {"rank": 48, "title": "소문의 낙원", "artist": "AKMU (악뮤)", "streams": null, "index": null, "d": 2}, {"rank": 49, "title": "백화요란 (Inside Out)", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": -2}, {"rank": 50, "title": "봄 내음보다 너를", "artist": "김나영", "streams": null, "index": null, "d": null}]}, {"id": "bugs", "name": "Bugs", "sub": "实时榜", "color": "#ff5a1f", "rows": [{"rank": 1, "title": "꿈꾸던 어른이 되었나요?", "artist": "머무르", "streams": null, "index": null, "d": 0}, {"rank": 2, "title": "연애의 조건 (Love Options)", "artist": "베스티(BESTie)", "streams": null, "index": null, "d": 0}, {"rank": 3, "title": "체포하겠어", "artist": "아일릿(ILLIT)", "streams": null, "index": null, "d": 0}, {"rank": 4, "title": "NEON", "artist": "A2O, A2O LITE", "streams": null, "index": null, "d": 0}, {"rank": 5, "title": "With", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 0}, {"rank": 6, "title": "Love is Blind (Feat. Jung Kook of BTS)", "artist": "코드 쿤스트, 정국", "streams": null, "index": null, "d": 1}, {"rank": 7, "title": "생각을 멈추다 보면", "artist": "최유리", "streams": null, "index": null, "d": 1}, {"rank": 8, "title": "백화요란 (Inside Out)", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 4}, {"rank": 9, "title": "외사랑 (feat. 최유리)", "artist": "진영 (GOT7)", "streams": null, "index": null, "d": 2}, {"rank": 10, "title": "BAD", "artist": "ATEEZ(에이티즈)", "streams": null, "index": null, "d": 0}, {"rank": 11, "title": "퇴사할게여 (Narr. 기안84)", "artist": "소연 (SOYEON)", "streams": null, "index": null, "d": 5}, {"rank": 12, "title": "LOVE ATTACK", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": -3}, {"rank": 13, "title": "삐그덕 (Feat. 아이유)", "artist": "Crush", "streams": null, "index": null, "d": 0}, {"rank": 14, "title": "기립 (GiiiRIP)", "artist": "BIGBANG (빅뱅)", "streams": null, "index": null, "d": -8}, {"rank": 15, "title": "Looks Can Kill", "artist": "IVE (아이브)", "streams": null, "index": null, "d": -1}, {"rank": 16, "title": "갑자기", "artist": "아이오아이(I.O.I)", "streams": null, "index": null, "d": 9}, {"rank": 17, "title": "미장센", "artist": "에픽하이 (EPIK HIGH), 다비치", "streams": null, "index": null, "d": -2}, {"rank": 18, "title": "만찬가", "artist": "태연 (TAEYEON)", "streams": null, "index": null, "d": 2}, {"rank": 19, "title": "It′s Me", "artist": "아일릿(ILLIT)", "streams": null, "index": null, "d": 13}, {"rank": 20, "title": "Good Goodbye", "artist": "화사 (HWASA)", "streams": null, "index": null, "d": -3}, {"rank": 21, "title": "Drowning", "artist": "WOODZ", "streams": null, "index": null, "d": 1}, {"rank": 22, "title": "REDRED", "artist": "CORTIS (코르티스)", "streams": null, "index": null, "d": -3}, {"rank": 23, "title": "Drip", "artist": "ATEEZ(에이티즈)", "streams": null, "index": null, "d": -5}, {"rank": 24, "title": "All I Want for Christmas Is You", "artist": "Mariah Carey(머라이어 캐리)", "streams": null, "index": null, "d": 4}, {"rank": 25, "title": "Heavy Serenade", "artist": "NMIXX", "streams": null, "index": null, "d": 16}, {"rank": 26, "title": "Prankstar (Feat. DPR IAN)", "artist": "코드 쿤스트, DPR IAN", "streams": null, "index": null, "d": 25}, {"rank": 27, "title": "Unspecial", "artist": "태연 (TAEYEON)", "streams": null, "index": null, "d": -3}, {"rank": 28, "title": "0+0", "artist": "한로로", "streams": null, "index": null, "d": 29}, {"rank": 29, "title": "주저하는 연인들을 위해", "artist": "잔나비", "streams": null, "index": null, "d": 39}, {"rank": 30, "title": "LEMONADE", "artist": "aespa", "streams": null, "index": null, "d": -7}, {"rank": 31, "title": "사랑하게 될 거야", "artist": "한로로", "streams": null, "index": null, "d": -4}, {"rank": 32, "title": "사쿠란보", "artist": "YENA (최예나)", "streams": null, "index": null, "d": -11}, {"rank": 33, "title": "404 (New Era)", "artist": "KiiiKiii (키키)", "streams": null, "index": null, "d": 3}, {"rank": 34, "title": "Popcorn", "artist": "도경수(D.O.)", "streams": null, "index": null, "d": 16}, {"rank": 35, "title": "CRASH", "artist": "ALLDAY PROJECT", "streams": null, "index": null, "d": 12}, {"rank": 36, "title": "입춘", "artist": "한로로", "streams": null, "index": null, "d": 34}, {"rank": 37, "title": "Pretty Girl", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": -8}, {"rank": 38, "title": "기쁨, 슬픔, 아름다운 마음", "artist": "AKMU(악뮤)", "streams": null, "index": null, "d": 25}, {"rank": 39, "title": "toxic till the end", "artist": "로제(ROSÉ)", "streams": null, "index": null, "d": 20}, {"rank": 40, "title": "Deja Vu", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": -7}, {"rank": 41, "title": "Supernova", "artist": "aespa", "streams": null, "index": null, "d": 1}, {"rank": 42, "title": "Golden", "artist": "HUNTR/X, EJAE, AUDREY NUNA, REI AMI, KPop Demon Hunters Cast", "streams": null, "index": null, "d": 37}, {"rank": 43, "title": "소문의 낙원", "artist": "AKMU(악뮤)", "streams": null, "index": null, "d": 9}, {"rank": 44, "title": "그대만 있다면 (여름날 우리 X 너드커넥션 (Nerd Connection))", "artist": "너드커넥션(Nerd Connection)", "streams": null, "index": null, "d": 2}, {"rank": 45, "title": "RUDE!", "artist": "Hearts2Hearts (하츠투하츠)", "streams": null, "index": null, "d": 19}, {"rank": 46, "title": "Whiplash", "artist": "aespa", "streams": null, "index": null, "d": 37}, {"rank": 47, "title": "Die With A Smile", "artist": "Lady Gaga(레이디 가가), Bruno Mars(브루노 마스)", "streams": null, "index": null, "d": 52}, {"rank": 48, "title": "한 페이지가 될 수 있게", "artist": "DAY6 (데이식스)", "streams": null, "index": null, "d": 47}, {"rank": 49, "title": "모든 날, 모든 순간 (Every day, Every Moment)", "artist": "폴킴(Paul Kim)", "streams": null, "index": null, "d": -9}, {"rank": 50, "title": "Skibidi", "artist": "소녀시대-효리수 (Girls' Generation-HRS)", "streams": null, "index": null, "d": 47}, {"rank": 51, "title": "Runaway", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 3}, {"rank": 52, "title": "첫 눈", "artist": "EXO", "streams": null, "index": null, "d": -22}, {"rank": 53, "title": "BiiiG", "artist": "BIGBANG (빅뱅)", "streams": null, "index": null, "d": 47}, {"rank": 54, "title": "BANG BANG", "artist": "IVE (아이브)", "streams": null, "index": null, "d": -10}, {"rank": 55, "title": "에피소드", "artist": "이무진", "streams": null, "index": null, "d": null}, {"rank": 56, "title": "사랑은 봄비처럼... 이별은 겨울비처럼", "artist": "임현정", "streams": null, "index": null, "d": 29}, {"rank": 57, "title": "Pop Off Pop Off", "artist": "KiiiKiii (키키)", "streams": null, "index": null, "d": null}, {"rank": 58, "title": "Welcome to the Show", "artist": "DAY6 (데이식스)", "streams": null, "index": null, "d": -19}, {"rank": 59, "title": "캐치 캐치", "artist": "YENA (최예나)", "streams": null, "index": null, "d": 23}, {"rank": 60, "title": "뛰어(JUMP)", "artist": "BLACKPINK", "streams": null, "index": null, "d": 29}, {"rank": 61, "title": "like JENNIE", "artist": "제니 (JENNIE)", "streams": null, "index": null, "d": 5}, {"rank": 62, "title": "천상연", "artist": "이창섭", "streams": null, "index": null, "d": 10}, {"rank": 63, "title": "I AM", "artist": "IVE (아이브)", "streams": null, "index": null, "d": -25}, {"rank": 64, "title": "Santa Tell Me", "artist": "Ariana Grande(아리아나 그란데)", "streams": null, "index": null, "d": -15}, {"rank": 65, "title": "어떻게 이별까지 사랑하겠어, 널 사랑하는 거지", "artist": "AKMU(악뮤)", "streams": null, "index": null, "d": 28}, {"rank": 66, "title": "나는 반딧불", "artist": "황가람", "streams": null, "index": null, "d": -10}, {"rank": 67, "title": "봄 내음보다 너를", "artist": "김나영", "streams": null, "index": null, "d": 0}, {"rank": 68, "title": "내게 사랑이 뭐냐고 물어본다면", "artist": "로이킴", "streams": null, "index": null, "d": -42}, {"rank": 69, "title": "Angel Bite", "artist": "투모로우바이투게더", "streams": null, "index": null, "d": 6}, {"rank": 70, "title": "멸종위기사랑", "artist": "이찬혁", "streams": null, "index": null, "d": -25}, {"rank": 71, "title": "NOT CUTE ANYMORE", "artist": "아일릿(ILLIT)", "streams": null, "index": null, "d": 13}, {"rank": 72, "title": "Blue Valentine", "artist": "NMIXX", "streams": null, "index": null, "d": 6}, {"rank": 73, "title": "너에게 닿기를", "artist": "10CM", "streams": null, "index": null, "d": -18}, {"rank": 74, "title": "사랑인가 봐", "artist": "멜로망스(MeloMance)", "streams": null, "index": null, "d": 17}, {"rank": 75, "title": "Lemon Tang", "artist": "Hearts2Hearts (하츠투하츠)", "streams": null, "index": null, "d": -4}, {"rank": 76, "title": "Guitarist", "artist": "도경수(D.O.)", "streams": null, "index": null, "d": -15}, {"rank": 77, "title": "타임캡슐", "artist": "다비치", "streams": null, "index": null, "d": -12}, {"rank": 78, "title": "모르시나요(PROD.로코베리)", "artist": "조째즈", "streams": null, "index": null, "d": 16}, {"rank": 79, "title": "청춘만화", "artist": "이무진", "streams": null, "index": null, "d": 11}, {"rank": 80, "title": "Hype Boy", "artist": "NewJeans", "streams": null, "index": null, "d": 7}, {"rank": 81, "title": "HAPPY", "artist": "DAY6 (데이식스)", "streams": null, "index": null, "d": -38}, {"rank": 82, "title": "이 별로부터", "artist": "아이유(IU)", "streams": null, "index": null, "d": 6}, {"rank": 83, "title": "APT.", "artist": "로제(ROSÉ), Bruno Mars(브루노 마스)", "streams": null, "index": null, "d": -35}, {"rank": 84, "title": "Pinball", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 2}, {"rank": 85, "title": "HOME SWEET HOME (feat. 태양, 대성)", "artist": "G-DRAGON", "streams": null, "index": null, "d": null}, {"rank": 86, "title": "그대 작은 나의 세상이 되어", "artist": "카더가든", "streams": null, "index": null, "d": -26}, {"rank": 87, "title": "소나기", "artist": "이클립스 (ECLIPSE)", "streams": null, "index": null, "d": -29}, {"rank": 88, "title": "Dear my crazy soulmate", "artist": "아이유(IU)", "streams": null, "index": null, "d": -53}, {"rank": 89, "title": "Less than a Lover", "artist": "제니 (JENNIE)", "streams": null, "index": null, "d": -27}, {"rank": 90, "title": "손님", "artist": "AKMU(악뮤)", "streams": null, "index": null, "d": -16}, {"rank": 91, "title": "Magnetic", "artist": "아일릿(ILLIT)", "streams": null, "index": null, "d": -11}, {"rank": 92, "title": "Eyes (Feat. Crush)", "artist": "코드 쿤스트, Crush", "streams": null, "index": null, "d": -11}, {"rank": 93, "title": "Snowman", "artist": "Sia(시아)", "streams": null, "index": null, "d": -1}, {"rank": 94, "title": "널", "artist": "이소라", "streams": null, "index": null, "d": -57}, {"rank": 95, "title": "Ditto", "artist": "NewJeans", "streams": null, "index": null, "d": -61}, {"rank": 96, "title": "IF U", "artist": "YESUKI", "streams": null, "index": null, "d": null}, {"rank": 97, "title": "달리 표현할 수 없어요", "artist": "로이킴", "streams": null, "index": null, "d": 1}, {"rank": 98, "title": "REBEL HEART", "artist": "IVE (아이브)", "streams": null, "index": null, "d": -29}, {"rank": 99, "title": "첫 만남은 계획대로 되지 않아", "artist": "TWS (투어스)", "streams": null, "index": null, "d": -22}, {"rank": 100, "title": "In My Head", "artist": "태연 (TAEYEON)", "streams": null, "index": null, "d": null}]}, {"id": "flo", "name": "FLO", "sub": "实时榜", "color": "#5b3fd6", "rows": [{"rank": 1, "title": "꿈꾸던 어른이 되었나요?", "artist": "머무르", "streams": null, "index": null, "d": 0}, {"rank": 2, "title": "이 밤을 빌려 말해요", "artist": "PLAVE", "streams": null, "index": null, "d": 0}, {"rank": 3, "title": "연애의 조건", "artist": "베스티 (BESTie)", "streams": null, "index": null, "d": 0}, {"rank": 4, "title": "NEON", "artist": "A2O LITE", "streams": null, "index": null, "d": 0}, {"rank": 5, "title": "체포하겠어", "artist": "아일릿(ILLIT)", "streams": null, "index": null, "d": 0}, {"rank": 6, "title": "Star Trace", "artist": "PLAVE", "streams": null, "index": null, "d": 8}, {"rank": 7, "title": "푸른 하늘에 단비", "artist": "PLAVE", "streams": null, "index": null, "d": 0}, {"rank": 8, "title": "The Answer Is Yes", "artist": "PLAVE", "streams": null, "index": null, "d": 0}, {"rank": 9, "title": "Rewind", "artist": "PLAVE", "streams": null, "index": null, "d": 0}, {"rank": 10, "title": "꾼", "artist": "PLAVE", "streams": null, "index": null, "d": 0}, {"rank": 11, "title": "Lowkey", "artist": "PLAVE", "streams": null, "index": null, "d": 0}, {"rank": 12, "title": "With", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 0}, {"rank": 13, "title": "Star Trace (Future House Remix by jeonghyeon)", "artist": "PLAVE", "streams": null, "index": null, "d": 1}, {"rank": 14, "title": "Star Trace (Afro Remix by IMLAY)", "artist": "PLAVE", "streams": null, "index": null, "d": 0}, {"rank": 15, "title": "LOVE ATTACK", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 0}, {"rank": 16, "title": "퇴사할게여 (Narr. 기안84)", "artist": "소연 (SOYEON)", "streams": null, "index": null, "d": 0}, {"rank": 17, "title": "BAD", "artist": "ATEEZ(에이티즈)", "streams": null, "index": null, "d": 0}, {"rank": 18, "title": "생각을 멈추다 보면", "artist": "최유리", "streams": null, "index": null, "d": 0}, {"rank": 19, "title": "사랑은 늘 도망가", "artist": "임영웅", "streams": null, "index": null, "d": 0}, {"rank": 20, "title": "REDRED", "artist": "CORTIS (코르티스)", "streams": null, "index": null, "d": 0}, {"rank": 21, "title": "갑자기", "artist": "아이오아이 (I.O.I)", "streams": null, "index": null, "d": 0}, {"rank": 22, "title": "우리들의 블루스", "artist": "임영웅", "streams": null, "index": null, "d": 0}, {"rank": 23, "title": "It′s Me", "artist": "아일릿(ILLIT)", "streams": null, "index": null, "d": 0}, {"rank": 24, "title": "Drowning", "artist": "WOODZ", "streams": null, "index": null, "d": 1}, {"rank": 25, "title": "외사랑 (feat. 최유리)", "artist": "진영", "streams": null, "index": null, "d": 4}, {"rank": 26, "title": "Looks Can Kill", "artist": "IVE (아이브)", "streams": null, "index": null, "d": -2}, {"rank": 27, "title": "또또", "artist": "임영웅", "streams": null, "index": null, "d": -1}, {"rank": 28, "title": "순간을 영원처럼", "artist": "임영웅", "streams": null, "index": null, "d": -1}, {"rank": 29, "title": "백화요란 (Inside Out)", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": -1}, {"rank": 30, "title": "부디 행복해질 것", "artist": "임영웅", "streams": null, "index": null, "d": 0}, {"rank": 31, "title": "Baila", "artist": "임영웅", "streams": null, "index": null, "d": 0}, {"rank": 32, "title": "그댈 위한 멜로디", "artist": "임영웅", "streams": null, "index": null, "d": 0}, {"rank": 33, "title": "모래 알갱이 RE", "artist": "임영웅", "streams": null, "index": null, "d": 0}, {"rank": 34, "title": "모이세", "artist": "임영웅", "streams": null, "index": null, "d": 0}, {"rank": 35, "title": "살아온 우리에게", "artist": "임영웅", "streams": null, "index": null, "d": 1}, {"rank": 36, "title": "사랑은 늘 도망가 RE", "artist": "임영웅", "streams": null, "index": null, "d": -1}, {"rank": 37, "title": "A Bientot RE", "artist": "임영웅", "streams": null, "index": null, "d": 1}, {"rank": 38, "title": "Deja Vu", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 3}, {"rank": 39, "title": "New York", "artist": "임영웅", "streams": null, "index": null, "d": -2}, {"rank": 40, "title": "미워요 RE", "artist": "임영웅", "streams": null, "index": null, "d": -1}, {"rank": 41, "title": "만찬가", "artist": "태연 (TAEYEON)", "streams": null, "index": null, "d": 2}, {"rank": 42, "title": "내게 사랑이 뭐냐고 물어본다면", "artist": "로이킴", "streams": null, "index": null, "d": 0}, {"rank": 43, "title": "나는야 HERO", "artist": "임영웅", "streams": null, "index": null, "d": -3}, {"rank": 44, "title": "Good Goodbye", "artist": "화사 (HWASA)", "streams": null, "index": null, "d": 0}, {"rank": 45, "title": "Popcorn", "artist": "도경수(D.O.)", "streams": null, "index": null, "d": 0}, {"rank": 46, "title": "봄 내음보다 너를", "artist": "김나영", "streams": null, "index": null, "d": 1}, {"rank": 47, "title": "기립 (GiiiRIP)", "artist": "BIGBANG (빅뱅)", "streams": null, "index": null, "d": -1}, {"rank": 48, "title": "Pretty Girl", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 0}, {"rank": 49, "title": "Heavy Serenade", "artist": "NMIXX", "streams": null, "index": null, "d": 4}, {"rank": 50, "title": "어떻게 이별까지 사랑하겠어, 널 사랑하는 거지", "artist": "AKMU (악뮤)", "streams": null, "index": null, "d": -1}, {"rank": 51, "title": "Love is Blind (Feat. Jung Kook of BTS)", "artist": "코드 쿤스트 (CODE KUNST)", "streams": null, "index": null, "d": 8}, {"rank": 52, "title": "사랑하게 될 거야", "artist": "한로로", "streams": null, "index": null, "d": -1}, {"rank": 53, "title": "기쁨, 슬픔, 아름다운 마음", "artist": "AKMU (악뮤)", "streams": null, "index": null, "d": -3}, {"rank": 54, "title": "삐그덕 (Feat. 아이유)", "artist": "Crush", "streams": null, "index": null, "d": -2}, {"rank": 55, "title": "캐치 캐치", "artist": "YENA (최예나)", "streams": null, "index": null, "d": -1}, {"rank": 56, "title": "빛이 나는 사람", "artist": "김호중", "streams": null, "index": null, "d": 0}, {"rank": 57, "title": "LEMONADE", "artist": "aespa", "streams": null, "index": null, "d": 7}, {"rank": 58, "title": "그대만 있다면 (여름날 우리 X 너드커넥션 (Nerd Connection))", "artist": "너드커넥션 (Nerd Connection)", "streams": null, "index": null, "d": -3}, {"rank": 59, "title": "쏜살", "artist": "김호중", "streams": null, "index": null, "d": -1}, {"rank": 60, "title": "그대... 떠나도", "artist": "김호중", "streams": null, "index": null, "d": -3}, {"rank": 61, "title": "함께 가 줄래", "artist": "김호중", "streams": null, "index": null, "d": 0}, {"rank": 62, "title": "봄날에", "artist": "김호중", "streams": null, "index": null, "d": 1}, {"rank": 63, "title": "바람이 부는 날엔", "artist": "김호중", "streams": null, "index": null, "d": -1}, {"rank": 64, "title": "별 헤는 밤", "artist": "김호중", "streams": null, "index": null, "d": 1}, {"rank": 65, "title": "Santa Tell Me", "artist": "Ariana Grande", "streams": null, "index": null, "d": 2}, {"rank": 66, "title": "어제보다 슬픈 오늘", "artist": "우디 (Woody)", "streams": null, "index": null, "d": -6}, {"rank": 67, "title": "RUDE!", "artist": "Hearts2Hearts (하츠투하츠)", "streams": null, "index": null, "d": -1}, {"rank": 68, "title": "타임캡슐", "artist": "다비치", "streams": null, "index": null, "d": 0}, {"rank": 69, "title": "Flower", "artist": "오반(OVAN)", "streams": null, "index": null, "d": 1}, {"rank": 70, "title": "마음의 숲", "artist": "조선힙합", "streams": null, "index": null, "d": -1}, {"rank": 71, "title": "소나기", "artist": "이클립스 (ECLIPSE)", "streams": null, "index": null, "d": 3}, {"rank": 72, "title": "너의 모든 순간", "artist": "성시경", "streams": null, "index": null, "d": 1}, {"rank": 73, "title": "천상연", "artist": "이창섭", "streams": null, "index": null, "d": -2}, {"rank": 74, "title": "눈이 오잖아(Feat.헤이즈)", "artist": "이무진", "streams": null, "index": null, "d": 5}, {"rank": 75, "title": "0+0", "artist": "한로로", "streams": null, "index": null, "d": -3}, {"rank": 76, "title": "All I Want for Christmas Is You", "artist": "Mariah Carey", "streams": null, "index": null, "d": 8}, {"rank": 77, "title": "인사", "artist": "범진", "streams": null, "index": null, "d": -1}, {"rank": 78, "title": "Blue Valentine", "artist": "NMIXX", "streams": null, "index": null, "d": -1}, {"rank": 79, "title": "첫 눈", "artist": "EXO", "streams": null, "index": null, "d": 1}, {"rank": 80, "title": "다정히 내 이름을 부르면", "artist": "경서예지", "streams": null, "index": null, "d": -2}, {"rank": 81, "title": "CRASH", "artist": "ALLDAY PROJECT", "streams": null, "index": null, "d": -6}, {"rank": 82, "title": "소문의 낙원", "artist": "AKMU (악뮤)", "streams": null, "index": null, "d": -1}, {"rank": 83, "title": "BANG BANG", "artist": "IVE (아이브)", "streams": null, "index": null, "d": -1}, {"rank": 84, "title": "모르시나요(PROD.로코베리)", "artist": "조째즈", "streams": null, "index": null, "d": 1}, {"rank": 85, "title": "404 (New Era)", "artist": "KiiiKiii (키키)", "streams": null, "index": null, "d": -2}, {"rank": 86, "title": "가까운 듯 먼 그대여", "artist": "카더가든", "streams": null, "index": null, "d": 4}, {"rank": 87, "title": "Drip", "artist": "ATEEZ(에이티즈)", "streams": null, "index": null, "d": 1}, {"rank": 88, "title": "멸종위기사랑", "artist": "이찬혁", "streams": null, "index": null, "d": -2}, {"rank": 89, "title": "Whiplash", "artist": "aespa", "streams": null, "index": null, "d": -2}, {"rank": 90, "title": "Make It To Christmas", "artist": "Alessia Cara", "streams": null, "index": null, "d": 4}, {"rank": 91, "title": "떠나가요, 떠나지마요 : 시대를 초월한 마음", "artist": "순순희(기태)", "streams": null, "index": null, "d": -2}, {"rank": 92, "title": "toxic till the end", "artist": "로제 (ROSÉ)", "streams": null, "index": null, "d": -1}, {"rank": 93, "title": "like JENNIE", "artist": "제니 (JENNIE)", "streams": null, "index": null, "d": 0}, {"rank": 94, "title": "Pop Off Pop Off", "artist": "KiiiKiii (키키)", "streams": null, "index": null, "d": -2}, {"rank": 95, "title": "너에게 닿기를", "artist": "10CM", "streams": null, "index": null, "d": 0}, {"rank": 96, "title": "헤어지자 말해요", "artist": "박재정", "streams": null, "index": null, "d": 0}, {"rank": 97, "title": "Guitarist", "artist": "도경수(D.O.)", "streams": null, "index": null, "d": 0}, {"rank": 98, "title": "뛰어(JUMP)", "artist": "BLACKPINK", "streams": null, "index": null, "d": 0}, {"rank": 99, "title": "나는 반딧불", "artist": "황가람", "streams": null, "index": null, "d": 0}, {"rank": 100, "title": "사쿠란보", "artist": "YENA (최예나)", "streams": null, "index": null, "d": 0}]}, {"id": "vibe", "name": "VIBE", "sub": "实时榜", "color": "#ff2d55", "rows": [{"rank": 1, "title": "꿈꾸던 어른이 되었나요?", "artist": "머무르", "streams": null, "index": null, "d": 0}, {"rank": 2, "title": "연애의 조건 (Love Options)", "artist": "베스티", "streams": null, "index": null, "d": 0}, {"rank": 3, "title": "체포하겠어", "artist": "아일릿(ILLIT)", "streams": null, "index": null, "d": 0}, {"rank": 4, "title": "NEON", "artist": "A2O", "streams": null, "index": null, "d": 0}, {"rank": 5, "title": "퇴사할게여 (Narr. 기안84)", "artist": "소연 (SOYEON)", "streams": null, "index": null, "d": 0}, {"rank": 6, "title": "With", "artist": "RESCENE(리센느)", "streams": null, "index": null, "d": 0}, {"rank": 7, "title": "생각을 멈추다 보면", "artist": "최유리", "streams": null, "index": null, "d": 0}, {"rank": 8, "title": "LOVE ATTACK", "artist": "RESCENE(리센느)", "streams": null, "index": null, "d": 0}, {"rank": 9, "title": "BAD", "artist": "ATEEZ(에이티즈)", "streams": null, "index": null, "d": 0}, {"rank": 10, "title": "갑자기", "artist": "아이오아이 (I.O.I)", "streams": null, "index": null, "d": 0}, {"rank": 11, "title": "너의 차선", "artist": "조선힙합", "streams": null, "index": null, "d": 0}, {"rank": 12, "title": "REDRED", "artist": "CORTIS (코르티스)", "streams": null, "index": null, "d": 0}, {"rank": 13, "title": "Looks Can Kill", "artist": "IVE(아이브)", "streams": null, "index": null, "d": 0}, {"rank": 14, "title": "만찬가", "artist": "태연 (TAEYEON)", "streams": null, "index": null, "d": 0}, {"rank": 15, "title": "Drowning", "artist": "WOODZ", "streams": null, "index": null, "d": 0}, {"rank": 16, "title": "마음의 숲", "artist": "조선힙합", "streams": null, "index": null, "d": 0}, {"rank": 17, "title": "It's Me", "artist": "아일릿(ILLIT)", "streams": null, "index": null, "d": 0}, {"rank": 18, "title": "기쁨, 슬픔, 아름다운 마음", "artist": "AKMU(악뮤)", "streams": null, "index": null, "d": 0}, {"rank": 19, "title": "기립 (GiiiRIP)", "artist": "BIGBANG (빅뱅)", "streams": null, "index": null, "d": 1}, {"rank": 20, "title": "봄 내음보다 너를", "artist": "김나영", "streams": null, "index": null, "d": -1}, {"rank": 21, "title": "Good Goodbye", "artist": "화사(HWASA)", "streams": null, "index": null, "d": 0}, {"rank": 22, "title": "Pretty Girl", "artist": "RESCENE(리센느)", "streams": null, "index": null, "d": 0}, {"rank": 23, "title": "사랑하게 될 거야", "artist": "한로로", "streams": null, "index": null, "d": 0}, {"rank": 24, "title": "백화요란 (Inside Out)", "artist": "RESCENE(리센느)", "streams": null, "index": null, "d": 0}, {"rank": 25, "title": "모르시나요 (PROD. 로코베리)", "artist": "조째즈", "streams": null, "index": null, "d": 0}, {"rank": 26, "title": "어떻게 이별까지 사랑하겠어, 널 사랑하는 거지", "artist": "AKMU(악뮤)", "streams": null, "index": null, "d": 1}, {"rank": 27, "title": "캐치 캐치", "artist": "YENA(최예나)", "streams": null, "index": null, "d": -1}, {"rank": 28, "title": "All I Want for Christmas Is You", "artist": "Mariah Carey", "streams": null, "index": null, "d": 1}, {"rank": 29, "title": "타임캡슐", "artist": "다비치", "streams": null, "index": null, "d": -1}, {"rank": 30, "title": "너의 모든 순간", "artist": "성시경", "streams": null, "index": null, "d": 0}, {"rank": 31, "title": "Deja Vu", "artist": "RESCENE(리센느)", "streams": null, "index": null, "d": 0}, {"rank": 32, "title": "0+0", "artist": "한로로", "streams": null, "index": null, "d": 1}, {"rank": 33, "title": "어제보다 슬픈 오늘", "artist": "우디 (Woody)", "streams": null, "index": null, "d": 2}, {"rank": 34, "title": "소문의 낙원", "artist": "AKMU(악뮤)", "streams": null, "index": null, "d": -2}, {"rank": 35, "title": "내게 사랑이 뭐냐고 물어본다면", "artist": "로이킴", "streams": null, "index": null, "d": -1}, {"rank": 36, "title": "그대만 있다면 (여름날 우리 X 너드커넥션 (Nerd Connection))", "artist": "너드커넥션(Nerd Connection)", "streams": null, "index": null, "d": 1}, {"rank": 37, "title": "삐그덕 (Feat. 아이유)", "artist": "Crush", "streams": null, "index": null, "d": -1}, {"rank": 38, "title": "사쿠란보", "artist": "YENA(최예나)", "streams": null, "index": null, "d": 6}, {"rank": 39, "title": "마음이라는 우물", "artist": "조선힙합", "streams": null, "index": null, "d": 1}, {"rank": 40, "title": "RUDE!", "artist": "Hearts2Hearts (하츠투하츠)", "streams": null, "index": null, "d": -2}, {"rank": 41, "title": "나는 반딧불", "artist": "황가람", "streams": null, "index": null, "d": -2}, {"rank": 42, "title": "Popcorn", "artist": "도경수(D.O.)", "streams": null, "index": null, "d": 0}, {"rank": 43, "title": "CRASH", "artist": "ALLDAY PROJECT", "streams": null, "index": null, "d": -2}, {"rank": 44, "title": "여름아 부탁해", "artist": "볼빨간사춘기", "streams": null, "index": null, "d": -1}, {"rank": 45, "title": "BANG BANG", "artist": "IVE(아이브)", "streams": null, "index": null, "d": 0}, {"rank": 46, "title": "LEMONADE", "artist": "aespa", "streams": null, "index": null, "d": 0}, {"rank": 47, "title": "첫눈처럼 너에게 가겠다", "artist": "에일리(Ailee)", "streams": null, "index": null, "d": 1}, {"rank": 48, "title": "Pop Off Pop Off", "artist": "KiiiKiii (키키)", "streams": null, "index": null, "d": -1}, {"rank": 49, "title": "거리에서", "artist": "성시경", "streams": null, "index": null, "d": 0}, {"rank": 50, "title": "뛰어(JUMP)", "artist": "BLACKPINK", "streams": null, "index": null, "d": 0}, {"rank": 51, "title": "Golden", "artist": "KPop Demon Hunters Cast", "streams": null, "index": null, "d": 0}, {"rank": 52, "title": "주저하는 연인들을 위해", "artist": "잔나비", "streams": null, "index": null, "d": 4}, {"rank": 53, "title": "Skibidi", "artist": "소녀시대-효리수 (Girls' Generation-HRS)", "streams": null, "index": null, "d": -1}, {"rank": 54, "title": "Heavy Serenade", "artist": "NMIXX", "streams": null, "index": null, "d": 5}, {"rank": 55, "title": "헤어지자 말해요", "artist": "박재정", "streams": null, "index": null, "d": 3}, {"rank": 56, "title": "청춘만화", "artist": "이무진", "streams": null, "index": null, "d": -1}, {"rank": 57, "title": "멸종위기사랑", "artist": "이찬혁", "streams": null, "index": null, "d": -4}, {"rank": 58, "title": "Whiplash", "artist": "aespa", "streams": null, "index": null, "d": -1}, {"rank": 59, "title": "BiiiG", "artist": "BIGBANG (빅뱅)", "streams": null, "index": null, "d": -5}, {"rank": 60, "title": "Drip", "artist": "ATEEZ(에이티즈)", "streams": null, "index": null, "d": 1}, {"rank": 61, "title": "비의 랩소디", "artist": "임재현", "streams": null, "index": null, "d": 2}, {"rank": 62, "title": "행복하지 말아요", "artist": "DK(디셈버)", "streams": null, "index": null, "d": -2}, {"rank": 63, "title": "너에게 닿기를", "artist": "10CM", "streams": null, "index": null, "d": -1}, {"rank": 64, "title": "푸른 산호초", "artist": "이수현", "streams": null, "index": null, "d": 0}, {"rank": 65, "title": "그대 작은 나의 세상이 되어", "artist": "카더가든", "streams": null, "index": null, "d": 1}, {"rank": 66, "title": "404 (New Era)", "artist": "KiiiKiii (키키)", "streams": null, "index": null, "d": -1}, {"rank": 67, "title": "나를 사랑하지 말아요", "artist": "허각", "streams": null, "index": null, "d": 1}, {"rank": 68, "title": "한 페이지가 될 수 있게", "artist": "DAY6(데이식스)", "streams": null, "index": null, "d": -1}, {"rank": 69, "title": "에피소드", "artist": "이무진", "streams": null, "index": null, "d": 3}, {"rank": 70, "title": "또 사랑이라니 (Prod. 윤종신)", "artist": "이창섭", "streams": null, "index": null, "d": 1}, {"rank": 71, "title": "슬픈 초대장", "artist": "순순희(지환)", "streams": null, "index": null, "d": 4}, {"rank": 72, "title": "떠나가요, 떠나지마요 : 시대를 초월한 마음", "artist": "순순희(기태)", "streams": null, "index": null, "d": 2}, {"rank": 73, "title": "눈을 감아도(2026)", "artist": "순순희(지환)", "streams": null, "index": null, "d": -3}, {"rank": 74, "title": "Lemon Tang", "artist": "Hearts2Hearts (하츠투하츠)", "streams": null, "index": null, "d": -5}, {"rank": 75, "title": "입춘", "artist": "한로로", "streams": null, "index": null, "d": -2}, {"rank": 76, "title": "그래 늦지 않았어 (2025)", "artist": "아샤트리", "streams": null, "index": null, "d": 0}, {"rank": 77, "title": "눈물이 더 가까운 사람 (2026)", "artist": "먼데이 키즈", "streams": null, "index": null, "d": 0}, {"rank": 78, "title": "HOME SWEET HOME (feat. 태양, 대성)", "artist": "G-DRAGON", "streams": null, "index": null, "d": 0}, {"rank": 79, "title": "Love wins all", "artist": "아이유(IU)", "streams": null, "index": null, "d": 0}, {"rank": 80, "title": "계절의 끝", "artist": "박재정", "streams": null, "index": null, "d": 1}, {"rank": 81, "title": "미치게 그리워서", "artist": "황가람", "streams": null, "index": null, "d": 1}, {"rank": 82, "title": "APT.", "artist": "로제 (ROSÉ)", "streams": null, "index": null, "d": 3}, {"rank": 83, "title": "Stay", "artist": "씨야(SeeYa)", "streams": null, "index": null, "d": -3}, {"rank": 84, "title": "like JENNIE", "artist": "제니 (JENNIE)", "streams": null, "index": null, "d": 2}, {"rank": 85, "title": "HAPPY", "artist": "DAY6(데이식스)", "streams": null, "index": null, "d": -1}, {"rank": 86, "title": "MY LOVE(2025)", "artist": "이예은", "streams": null, "index": null, "d": 5}, {"rank": 87, "title": "toxic till the end", "artist": "로제 (ROSÉ)", "streams": null, "index": null, "d": -4}, {"rank": 88, "title": "Pretender", "artist": "OFFICIAL HIGE DANDISM", "streams": null, "index": null, "d": 2}, {"rank": 89, "title": "Magnetic", "artist": "아일릿(ILLIT)", "streams": null, "index": null, "d": 3}, {"rank": 90, "title": "미장센", "artist": "에픽하이 (EPIK HIGH)", "streams": null, "index": null, "d": -3}, {"rank": 91, "title": "Die With A Smile", "artist": "Lady Gaga", "streams": null, "index": null, "d": 5}, {"rank": 92, "title": "시작의 아이", "artist": "마크툽(Maktub)", "streams": null, "index": null, "d": -4}, {"rank": 93, "title": "Santa Tell Me", "artist": "Ariana Grande", "streams": null, "index": null, "d": 1}, {"rank": 94, "title": "노스탈지아", "artist": "BIG Naughty (서동현)", "streams": null, "index": null, "d": 4}, {"rank": 95, "title": "나의 하루처럼", "artist": "성시경", "streams": null, "index": null, "d": -2}, {"rank": 96, "title": "마치 오늘처럼", "artist": "정승환", "streams": null, "index": null, "d": -1}, {"rank": 97, "title": "REBEL HEART", "artist": "IVE(아이브)", "streams": null, "index": null, "d": 0}, {"rank": 98, "title": "Welcome to the Show", "artist": "DAY6(데이식스)", "streams": null, "index": null, "d": 1}, {"rank": 99, "title": "SUPERSTAR", "artist": "A2O", "streams": null, "index": null, "d": -10}, {"rank": 100, "title": "나는 아픈 건 딱 질색이니까", "artist": "i-dle (아이들)", "streams": null, "index": null, "d": 0}]}, {"id": "spotify_kr", "name": "Spotify KR", "sub": "每日榜", "color": "#1db954", "rows": [{"rank": 1, "title": "The Adult I Dreamed Of", "artist": "머무르", "streams": null, "index": null, "d": 1}, {"rank": 2, "title": "체포하겠어", "artist": "ILLIT", "streams": null, "index": null, "d": -1}, {"rank": 4, "title": "NEON (w/ A2O LITE)", "artist": "A2O", "streams": null, "index": null, "d": -1}, {"rank": 5, "title": "With", "artist": "RESCENE", "streams": null, "index": null, "d": 0}, {"rank": 6, "title": "Love is Blind (Feat. Jung Kook of BTS) (w/ Jung Kook)", "artist": "CODE KUNST", "streams": null, "index": null, "d": 1}, {"rank": 7, "title": "REDRED", "artist": "CORTIS", "streams": null, "index": null, "d": -1}, {"rank": 8, "title": "LOVE ATTACK", "artist": "RESCENE", "streams": null, "index": null, "d": 1}, {"rank": 9, "title": "Inside Out", "artist": "RESCENE", "streams": null, "index": null, "d": 1}, {"rank": 10, "title": "Who", "artist": "Jimin", "streams": null, "index": null, "d": -2}, {"rank": 11, "title": "Forever Has Always Been", "artist": "Redoor", "streams": null, "index": null, "d": 0}, {"rank": 12, "title": "GiiiRIP", "artist": "BIGBANG", "streams": null, "index": null, "d": 2}, {"rank": 13, "title": "If I have you only (My love X Nerd Connection)", "artist": "Nerd Connection", "streams": null, "index": null, "d": -1}, {"rank": 14, "title": "0+0", "artist": "HANRORO", "streams": null, "index": null, "d": -1}, {"rank": 15, "title": "Landing in Love", "artist": "HANRORO", "streams": null, "index": null, "d": 0}, {"rank": 16, "title": "It's Me", "artist": "ILLIT", "streams": null, "index": null, "d": 1}, {"rank": 17, "title": "RUDE!", "artist": "Hearts2Hearts", "streams": null, "index": null, "d": -1}, {"rank": 18, "title": "When I stop thinking", "artist": "Choi Yu Ree", "streams": null, "index": null, "d": 1}, {"rank": 19, "title": "BAD", "artist": "ATEEZ", "streams": null, "index": null, "d": -1}, {"rank": 20, "title": "Let Me Love My Youth", "artist": "HANRORO", "streams": null, "index": null, "d": 0}, {"rank": 21, "title": "Deja Vu", "artist": "RESCENE", "streams": null, "index": null, "d": 0}, {"rank": 22, "title": "‎Good Night Good Dream", "artist": "Nerd Connection", "streams": null, "index": null, "d": 1}, {"rank": 23, "title": "I’m gonna TOESA", "artist": "SOYEON", "streams": null, "index": null, "d": -1}, {"rank": 24, "title": "Looks Can Kill", "artist": "IVE", "streams": null, "index": null, "d": 2}, {"rank": 25, "title": "Seven (w/ Latto)", "artist": "Jung Kook", "streams": null, "index": null, "d": 3}, {"rank": 26, "title": "LEMONADE", "artist": "aespa", "streams": null, "index": null, "d": 3}, {"rank": 27, "title": "Pretty Girl", "artist": "RESCENE", "streams": null, "index": null, "d": -2}, {"rank": 28, "title": "Angel Bite", "artist": "TOMORROW X TOGETHER", "streams": null, "index": null, "d": 3}, {"rank": 29, "title": "All I Want for Christmas Is You", "artist": "Mariah Carey", "streams": null, "index": null, "d": -5}, {"rank": 30, "title": "seesaw (Feat. IU) (w/ IU)", "artist": "Crush", "streams": null, "index": null, "d": 0}, {"rank": 31, "title": "Ling Ling", "artist": "The Black Skirts", "streams": null, "index": null, "d": -4}, {"rank": 33, "title": "A Letter For You", "artist": "Kim Na Young", "streams": null, "index": null, "d": 4}, {"rank": 34, "title": "Drowning", "artist": "WOODZ", "streams": null, "index": null, "d": 2}, {"rank": 35, "title": "404 (New Era)", "artist": "KiiiKiii", "streams": null, "index": null, "d": 3}, {"rank": 36, "title": "for lovers who hesitate", "artist": "JANNABI", "streams": null, "index": null, "d": -3}, {"rank": 37, "title": "yours", "artist": "데이먼스 이어 Damons year", "streams": null, "index": null, "d": -3}, {"rank": 38, "title": "We Are (w/ Loco, GRAY)", "artist": "Woo", "streams": null, "index": null, "d": -6}, {"rank": 39, "title": "How can I love the heartbreak, you're the one I love", "artist": "AKMU", "streams": null, "index": null, "d": 1}, {"rank": 40, "title": "Vancouver", "artist": "BIG Naughty", "streams": null, "index": null, "d": -1}, {"rank": 41, "title": "Every moment of you", "artist": "Sung Si Kyung", "streams": null, "index": null, "d": 0}, {"rank": 42, "title": "Sakuranbo", "artist": "YENA", "streams": null, "index": null, "d": 0}, {"rank": 43, "title": "Suddenly", "artist": "I.O.I", "streams": null, "index": null, "d": 2}, {"rank": 44, "title": "Catch Catch", "artist": "YENA", "streams": null, "index": null, "d": 3}, {"rank": 45, "title": "Sunflower - Spider-Man: Into the Spider-Verse (w/ Swae Lee)", "artist": "Post Malone", "streams": null, "index": null, "d": -2}, {"rank": 46, "title": "Nostalgia", "artist": "BIG Naughty", "streams": null, "index": null, "d": -2}, {"rank": 47, "title": "Pop Off Pop Off", "artist": "KiiiKiii", "streams": null, "index": null, "d": 1}, {"rank": 48, "title": "Santa Tell Me", "artist": "Ariana Grande", "streams": null, "index": null, "d": 1}, {"rank": 49, "title": "Runaway", "artist": "RESCENE", "streams": null, "index": null, "d": 3}, {"rank": 50, "title": "사랑의 바보", "artist": "The NuTs", "streams": null, "index": null, "d": -4}, {"rank": 51, "title": "Snowman", "artist": "Sia", "streams": null, "index": null, "d": -1}, {"rank": 52, "title": "Joy, Sorrow, A Beautiful Heart", "artist": "AKMU", "streams": null, "index": null, "d": 3}, {"rank": 53, "title": "ToTo", "artist": "Lim Young Woong", "streams": null, "index": null, "d": 3}, {"rank": 54, "title": "Last Christmas", "artist": "Wham!", "streams": null, "index": null, "d": -3}, {"rank": 55, "title": "When it snows(Feat.Heize) (w/ Heize)", "artist": "LEE MU JIN", "streams": null, "index": null, "d": -2}, {"rank": 56, "title": "CRASH", "artist": "ALLDAY PROJECT", "streams": null, "index": null, "d": 3}, {"rank": 57, "title": "Michide -On The Road-", "artist": "Sung Si Kyung", "streams": null, "index": null, "d": 0}, {"rank": 58, "title": "On the street (Feat. ASH ISLAND) (w/ ASH ISLAND)", "artist": "Leellamarz", "streams": null, "index": null, "d": -4}, {"rank": 59, "title": "Love Love Love", "artist": "Epik High", "streams": null, "index": null, "d": -1}, {"rank": 60, "title": "Heavy Serenade", "artist": "NMIXX", "streams": null, "index": null, "d": 26}, {"rank": 61, "title": "1:05", "artist": "The Black Skirts", "streams": null, "index": null, "d": -1}, {"rank": 62, "title": "Magnetic", "artist": "ILLIT", "streams": null, "index": null, "d": 3}, {"rank": 64, "title": "IWALY (Remain in Love)", "artist": "izna", "streams": null, "index": null, "d": -2}, {"rank": 66, "title": "Ditto", "artist": "NewJeans", "streams": null, "index": null, "d": 3}, {"rank": 67, "title": "사랑한 만큼", "artist": "Tim", "streams": null, "index": null, "d": -6}, {"rank": 68, "title": "우산 (w/ Younha)", "artist": "Epik High", "streams": null, "index": null, "d": 56}, {"rank": 69, "title": "My whole world", "artist": "Car, the garden", "streams": null, "index": null, "d": -6}, {"rank": 70, "title": "Pinball", "artist": "RESCENE", "streams": null, "index": null, "d": 5}, {"rank": 71, "title": "The Snowman", "artist": "Jung Seung Hwan", "streams": null, "index": null, "d": 2}, {"rank": 72, "title": "The First Snow", "artist": "EXO", "streams": null, "index": null, "d": -6}, {"rank": 73, "title": "I Guess I Loved You", "artist": "Yoon Do Hyun", "streams": null, "index": null, "d": 14}, {"rank": 74, "title": "ヒロイン", "artist": "back number", "streams": null, "index": null, "d": 8}, {"rank": 75, "title": "Lowkey (w/ RIIZE)", "artist": "PLAVE", "streams": null, "index": null, "d": 30}, {"rank": 76, "title": "사랑합니다...", "artist": "Tim", "streams": null, "index": null, "d": -2}, {"rank": 77, "title": "Coming Of Age Story", "artist": "LEE MU JIN", "streams": null, "index": null, "d": -5}, {"rank": 78, "title": "晩餐歌", "artist": "tuki.", "streams": null, "index": null, "d": -14}, {"rank": 79, "title": "Die With A Smile (w/ Bruno Mars)", "artist": "Lady Gaga", "streams": null, "index": null, "d": 11}, {"rank": 80, "title": "벌써 일년", "artist": "Brown Eyes", "streams": null, "index": null, "d": 0}, {"rank": 81, "title": "가시", "artist": "BUZZ", "streams": null, "index": null, "d": -10}, {"rank": 82, "title": "Lemon Tang", "artist": "Hearts2Hearts", "streams": null, "index": null, "d": -3}, {"rank": 83, "title": "And July (w/ DEAN, dj friz)", "artist": "Heize", "streams": null, "index": null, "d": -7}, {"rank": 84, "title": "FOCUS", "artist": "Hearts2Hearts", "streams": null, "index": null, "d": -3}, {"rank": 85, "title": "Guilty", "artist": "Dynamicduo", "streams": null, "index": null, "d": null}, {"rank": 86, "title": "나였으면", "artist": "Na Yoon Kwon", "streams": null, "index": null, "d": 2}, {"rank": 87, "title": "Antifreeze", "artist": "Yerin Baek", "streams": null, "index": null, "d": -10}, {"rank": 88, "title": "STYLE", "artist": "Hearts2Hearts", "streams": null, "index": null, "d": -10}, {"rank": 89, "title": "OHAYO MY NIGHT (w/ PATEKO)", "artist": "D-Hack", "streams": null, "index": null, "d": -21}, {"rank": 90, "title": "Kaylee (Feat. DIMO REX) (w/ DIMO REX)", "artist": "CODE KUNST", "streams": null, "index": null, "d": 35}, {"rank": 91, "title": "Star Trace", "artist": "PLAVE", "streams": null, "index": null, "d": 11}, {"rank": 92, "title": "Paradise of Rumors", "artist": "AKMU", "streams": null, "index": null, "d": -1}, {"rank": 93, "title": "Please Be Happy", "artist": "Lim Young Woong", "streams": null, "index": null, "d": 44}, {"rank": 94, "title": "Johnny (w/ Dynamicduo)", "artist": "Primary", "streams": null, "index": null, "d": -24}, {"rank": 95, "title": "Bansanka", "artist": "TAEYEON", "streams": null, "index": null, "d": 27}, {"rank": 96, "title": "나무", "artist": "Car, the garden", "streams": null, "index": null, "d": 2}, {"rank": 97, "title": "Every day, Every Moment", "artist": "Paul Kim", "streams": null, "index": null, "d": 22}, {"rank": 98, "title": "SIGN", "artist": "izna", "streams": null, "index": null, "d": 38}, {"rank": 99, "title": "하지하지마", "artist": "GOT7", "streams": null, "index": null, "d": 11}, {"rank": 100, "title": "EVERYTHING", "artist": "The Black Skirts", "streams": null, "index": null, "d": -3}, {"rank": 101, "title": "Pretender", "artist": "OFFICIAL HIGE DANDISM", "streams": null, "index": null, "d": -6}, {"rank": 102, "title": "Closely Far Away", "artist": "Car, the garden", "streams": null, "index": null, "d": -9}, {"rank": 103, "title": "Sadder Than Yesterday", "artist": "Woody", "streams": null, "index": null, "d": 9}, {"rank": 104, "title": "SWIM", "artist": "BTS", "streams": null, "index": null, "d": 14}]}, {"id": "apple_kr", "name": "Apple Music KR", "sub": "Top100", "color": "#fa2d48", "rows": [{"rank": 1, "title": "체포하겠어", "artist": "아일릿", "streams": null, "index": null, "d": 0}, {"rank": 2, "title": "NEON", "artist": "A2O & A2O LITE", "streams": null, "index": null, "d": 0}, {"rank": 3, "title": "Love is Blind", "artist": "코드 쿤스트 & 정국", "streams": null, "index": null, "d": 0}, {"rank": 4, "title": "Love Options", "artist": "베스티", "streams": null, "index": null, "d": 0}, {"rank": 5, "title": "꿈꾸던 어른이 되었나요?", "artist": "머무르", "streams": null, "index": null, "d": 0}, {"rank": 6, "title": "With", "artist": "리센느", "streams": null, "index": null, "d": 0}, {"rank": 7, "title": "KISS N TELL", "artist": "aespa", "streams": null, "index": null, "d": 0}, {"rank": 8, "title": "REDRED", "artist": "코르티스", "streams": null, "index": null, "d": 0}, {"rank": 9, "title": "백화요란 (Inside Out)", "artist": "리센느", "streams": null, "index": null, "d": 0}, {"rank": 10, "title": "RUDE!", "artist": "Hearts2Hearts", "streams": null, "index": null, "d": 0}, {"rank": 11, "title": "LOVE ATTACK", "artist": "리센느", "streams": null, "index": null, "d": 1}, {"rank": 12, "title": "Angel Bite", "artist": "투모로우바이투게더", "streams": null, "index": null, "d": -1}, {"rank": 13, "title": "Prankstar", "artist": "코드 쿤스트 & DPR IAN", "streams": null, "index": null, "d": 3}, {"rank": 14, "title": "하지하지마", "artist": "GOT7", "streams": null, "index": null, "d": -1}, {"rank": 15, "title": "It's Me", "artist": "아일릿", "streams": null, "index": null, "d": 0}, {"rank": 16, "title": "삐그덕 (feat. 아이유)", "artist": "Crush", "streams": null, "index": null, "d": -2}, {"rank": 17, "title": "Ling Ling", "artist": "검정치마", "streams": null, "index": null, "d": 1}, {"rank": 18, "title": "사랑한 만큼", "artist": "팀", "streams": null, "index": null, "d": -1}, {"rank": 19, "title": "SUN KISS", "artist": "튜이드", "streams": null, "index": null, "d": 0}, {"rank": 20, "title": "외사랑 (feat. 최유리)", "artist": "진영", "streams": null, "index": null, "d": 1}, {"rank": 21, "title": "All I Want for Christmas Is You", "artist": "Mariah Carey", "streams": null, "index": null, "d": -1}, {"rank": 22, "title": "Lemon Tang", "artist": "Hearts2Hearts", "streams": null, "index": null, "d": 1}, {"rank": 23, "title": "Rose (feat. Skinny Brown & Homeboy)", "artist": "양홍원", "streams": null, "index": null, "d": -1}, {"rank": 24, "title": "LEMONADE", "artist": "aespa", "streams": null, "index": null, "d": 0}, {"rank": 25, "title": "한시 오분 (1:05)", "artist": "검정치마", "streams": null, "index": null, "d": 1}, {"rank": 26, "title": "Kaylee", "artist": "코드 쿤스트 & DIMO REX", "streams": null, "index": null, "d": 2}, {"rank": 27, "title": "Magnetic", "artist": "아일릿", "streams": null, "index": null, "d": -2}, {"rank": 28, "title": "BAD", "artist": "에이티즈", "streams": null, "index": null, "d": -1}, {"rank": 29, "title": "영원은 그렇듯", "artist": "리도어", "streams": null, "index": null, "d": 1}, {"rank": 30, "title": "404 (New Era)", "artist": "키키", "streams": null, "index": null, "d": -1}, {"rank": 31, "title": "생각을 멈추다 보면", "artist": "최유리", "streams": null, "index": null, "d": 1}, {"rank": 32, "title": "사랑하게 될 거야", "artist": "한로로", "streams": null, "index": null, "d": -1}, {"rank": 33, "title": "Heavy Serenade", "artist": "NMIXX", "streams": null, "index": null, "d": 12}, {"rank": 34, "title": "눈이 오잖아(feat. 헤이즈)", "artist": "이무진", "streams": null, "index": null, "d": -1}, {"rank": 35, "title": "Eyes", "artist": "코드 쿤스트 & Crush", "streams": null, "index": null, "d": 0}, {"rank": 36, "title": "거리에서", "artist": "성시경", "streams": null, "index": null, "d": -2}, {"rank": 37, "title": "Deja Vu", "artist": "리센느", "streams": null, "index": null, "d": -1}, {"rank": 38, "title": "거리에서 (feat. ASH ISLAND)", "artist": "릴러말즈", "streams": null, "index": null, "d": 2}, {"rank": 39, "title": "How Sweet", "artist": "뉴진스", "streams": null, "index": null, "d": 2}, {"rank": 40, "title": "Last Christmas (Single Version)", "artist": "Wham!", "streams": null, "index": null, "d": -3}, {"rank": 41, "title": "Looks Can Kill", "artist": "아이브", "streams": null, "index": null, "d": -3}, {"rank": 42, "title": "0+0", "artist": "한로로", "streams": null, "index": null, "d": -3}, {"rank": 43, "title": "FOCUS", "artist": "Hearts2Hearts", "streams": null, "index": null, "d": -1}, {"rank": 44, "title": "첫 눈", "artist": "EXO", "streams": null, "index": null, "d": -1}, {"rank": 45, "title": "Hype Boy", "artist": "뉴진스", "streams": null, "index": null, "d": 1}, {"rank": 46, "title": "EVERYTHING", "artist": "검정치마", "streams": null, "index": null, "d": -2}, {"rank": 47, "title": "노스탈지아", "artist": "BIG Naughty", "streams": null, "index": null, "d": 0}, {"rank": 48, "title": "VOGUE (feat. Tame Impala & FKA twigs)", "artist": "Don Toliver", "streams": null, "index": null, "d": 8}, {"rank": 49, "title": "Pop Off Pop Off", "artist": "키키", "streams": null, "index": null, "d": 1}, {"rank": 50, "title": "입춘", "artist": "한로로", "streams": null, "index": null, "d": -1}, {"rank": 51, "title": "Whiplash", "artist": "aespa", "streams": null, "index": null, "d": -3}, {"rank": 52, "title": "Attention", "artist": "뉴진스", "streams": null, "index": null, "d": -1}, {"rank": 53, "title": "And July (feat. DEAN & dj friz)", "artist": "헤이즈", "streams": null, "index": null, "d": -1}, {"rank": 54, "title": "Flying High With U", "artist": "빈첸", "streams": null, "index": null, "d": -1}, {"rank": 55, "title": "Nicole Kidman", "artist": "ADÉLA", "streams": null, "index": null, "d": -1}, {"rank": 56, "title": "Antifreeze", "artist": "검정치마", "streams": null, "index": null, "d": -1}, {"rank": 57, "title": "Santa Tell Me", "artist": "Ariana Grande", "streams": null, "index": null, "d": 0}, {"rank": 58, "title": "Vancouver", "artist": "BIG Naughty", "streams": null, "index": null, "d": 3}, {"rank": 59, "title": "Love Love Love (feat. 융진)", "artist": "에픽하이", "streams": null, "index": null, "d": 1}, {"rank": 60, "title": "STYLE", "artist": "Hearts2Hearts", "streams": null, "index": null, "d": 3}, {"rank": 61, "title": "toxic till the end", "artist": "로제", "streams": null, "index": null, "d": 1}, {"rank": 62, "title": "빌려온 고양이 (Do the Dance)", "artist": "아일릿", "streams": null, "index": null, "d": -3}, {"rank": 63, "title": "사랑은 왜 해", "artist": "최정철", "streams": null, "index": null, "d": 2}, {"rank": 64, "title": "yours", "artist": "데이먼스 이어", "streams": null, "index": null, "d": 5}, {"rank": 65, "title": "Unspecial", "artist": "태연", "streams": null, "index": null, "d": -7}, {"rank": 66, "title": "Heroine", "artist": "백 넘버", "streams": null, "index": null, "d": -2}, {"rank": 67, "title": "사랑으로", "artist": "wave to earth", "streams": null, "index": null, "d": -1}, {"rank": 68, "title": "A", "artist": "GOT7", "streams": null, "index": null, "d": -1}, {"rank": 69, "title": "The Chase", "artist": "Hearts2Hearts", "streams": null, "index": null, "d": 2}, {"rank": 70, "title": "CRASH", "artist": "ALLDAY PROJECT", "streams": null, "index": null, "d": -2}, {"rank": 71, "title": "It's You (feat. NO:EL)", "artist": "한요한", "streams": null, "index": null, "d": -1}, {"rank": 72, "title": "KISS KISS KISS (Prod. by Hukky Shibaseki) [feat. SUNWOO]", "artist": "나우아임영 & Royal 44", "streams": null, "index": null, "d": 2}, {"rank": 73, "title": "그대 작은 나의 세상이 되어", "artist": "카더가든", "streams": null, "index": null, "d": 0}, {"rank": 74, "title": "Lucky Girl Syndrome", "artist": "아일릿", "streams": null, "index": null, "d": -2}, {"rank": 75, "title": "Antifreeze", "artist": "백예린", "streams": null, "index": null, "d": 1}, {"rank": 76, "title": "ICONIC HEART (Korean Version)", "artist": "Hearts2Hearts", "streams": null, "index": null, "d": -1}, {"rank": 77, "title": "Underneath the Tree", "artist": "Kelly Clarkson", "streams": null, "index": null, "d": 1}, {"rank": 78, "title": "사계", "artist": "양홍원", "streams": null, "index": null, "d": -1}, {"rank": 79, "title": "hate that i made you love me", "artist": "Ariana Grande", "streams": null, "index": null, "d": 3}, {"rank": 80, "title": "눈사람", "artist": "정승환", "streams": null, "index": null, "d": 0}, {"rank": 81, "title": "사쿠란보", "artist": "최예나", "streams": null, "index": null, "d": 0}, {"rank": 82, "title": "Sink!", "artist": "코드 쿤스트 & WOODZ", "streams": null, "index": null, "d": 4}, {"rank": 83, "title": "어떻게 이별까지 사랑하겠어, 널 사랑하는 거지", "artist": "악뮤", "streams": null, "index": null, "d": 1}, {"rank": 84, "title": "사랑은 봄비처럼...이별은 겨울비처럼", "artist": "임현정", "streams": null, "index": null, "d": -1}, {"rank": 85, "title": "그녀가 웃잖아", "artist": "김형중", "streams": null, "index": null, "d": 0}, {"rank": 86, "title": "Next Level", "artist": "aespa", "streams": null, "index": null, "d": -7}, {"rank": 87, "title": "그대만 있다면 (영화 '여름날 우리')", "artist": "Nerd Connection", "streams": null, "index": null, "d": 1}, {"rank": 88, "title": "Pinball", "artist": "리센느", "streams": null, "index": null, "d": 3}, {"rank": 89, "title": "Bloody Paradise", "artist": "엔하이픈", "streams": null, "index": null, "d": -2}, {"rank": 90, "title": "Trip (feat. Hannah)", "artist": "릴러말즈", "streams": null, "index": null, "d": -1}, {"rank": 91, "title": "좋은 밤 좋은 꿈", "artist": "Nerd Connection", "streams": null, "index": null, "d": 2}, {"rank": 92, "title": "작은 것들을 위한 시 (Boy With Luv) [feat. Halsey]", "artist": "방탄소년단", "streams": null, "index": null, "d": 0}, {"rank": 93, "title": "사랑합니다...", "artist": "팀", "streams": null, "index": null, "d": -3}, {"rank": 94, "title": "It's Beginning To Look a Lot Like Christmas", "artist": "Michael Bublé", "streams": null, "index": null, "d": 1}, {"rank": 95, "title": "Candy Interlude", "artist": "코드 쿤스트, Bryan Chase & Cero Ismael", "streams": null, "index": null, "d": -1}, {"rank": 96, "title": "Angel Number 999", "artist": "코드 쿤스트 & 김민하", "streams": null, "index": null, "d": 2}, {"rank": 97, "title": "Ditto", "artist": "뉴진스", "streams": null, "index": null, "d": null}, {"rank": 98, "title": "OMG", "artist": "뉴진스", "streams": null, "index": null, "d": null}, {"rank": 99, "title": "Pretty Girl", "artist": "리센느", "streams": null, "index": null, "d": -2}, {"rank": 100, "title": "I'll Like You", "artist": "아일릿", "streams": null, "index": null, "d": -4}]}], "circle": [{"rank": 1, "title": "꿈꾸던 어른이 되었나요?", "artist": "머무르", "index": 0}, {"rank": 2, "title": "NEON", "artist": "A2O, A2O LITE", "index": 0}, {"rank": 3, "title": "With", "artist": "RESCENE (리센느)", "index": 0}, {"rank": 4, "title": "체포하겠어", "artist": "아일릿(ILLIT)", "index": 0}, {"rank": 5, "title": "기립 (GiiiRIP)", "artist": "BIGBANG (빅뱅)", "index": 0}, {"rank": 6, "title": "연애의 조건 (Love Options)", "artist": "베스티 (BESTie)", "index": 0}, {"rank": 7, "title": "LOVE ATTACK", "artist": "RESCENE (리센느)", "index": 0}, {"rank": 8, "title": "퇴사할게여 (Narr. 기안84)", "artist": "소연 (SOYEON)", "index": 0}, {"rank": 9, "title": "Drip", "artist": "ATEEZ (에이티즈)", "index": 0}, {"rank": 10, "title": "백화요란 (Inside Out)", "artist": "RESCENE (리센느)", "index": 0}, {"rank": 11, "title": "생각을 멈추다 보면", "artist": "최유리", "index": 0}, {"rank": 12, "title": "REDRED", "artist": "CORTIS (코르티스)", "index": 0}, {"rank": 13, "title": "삐그덕 (Feat. 아이유)", "artist": "크러쉬 (CRUSH)", "index": 0}, {"rank": 14, "title": "Looks Can Kill", "artist": "IVE (아이브)", "index": 0}, {"rank": 15, "title": "BAD", "artist": "ATEEZ (에이티즈)", "index": 0}], "circleGl": [{"rank": 1, "title": "Die With A Smile", "artist": "Lady Gaga, Bruno Mars", "index": 0}, {"rank": 2, "title": "Santa Tell Me", "artist": "Ariana Grande", "index": 0}, {"rank": 3, "title": "Underneath The Tree", "artist": "Kelly Clarkson", "index": 0}, {"rank": 4, "title": "All I Want For Christmas Is You", "artist": "Mariah Carey", "index": 0}, {"rank": 5, "title": "Make It To Christmas", "artist": "Alessia Cara", "index": 0}, {"rank": 6, "title": "Snowman", "artist": "Sia", "index": 0}, {"rank": 7, "title": "Heroine", "artist": "Back Number", "index": 0}, {"rank": 8, "title": "Pretender", "artist": "Official Hige Dandism", "index": 0}, {"rank": 9, "title": "All I Want For Christmas Is You", "artist": "Mariah Carey", "index": 0}, {"rank": 10, "title": "Stay", "artist": "The Kid LAROI, Justin Bieber", "index": 0}], "glMax": 0, "yt": [{"slug": "illit", "group": "ILLIT", "title": "ILLIT '체포하겠어' Official MV", "vid": "V2V9-9VhYJo", "dates": ["2026-11-26", "2026-11-27", "2026-11-28", "2026-11-29", "2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06"], "vals": [1236960, 1243973, 1320624, 1320624, 1242694, 1133448, 1133448, 1317219, 1459488, 1448650, 1199352], "lastDate": "2026-12-06", "last": 1199352, "prev": 1448650, "d": -249298, "pct": -17.2, "d7": -9.2, "total": 14056480}, {"slug": "a2o", "group": "A2O", "title": "A2O LITE 'NEON' Official Video", "vid": "D968qfUZMUE", "dates": ["2026-11-27", "2026-11-28", "2026-11-29", "2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07", "2026-12-08"], "vals": [905688, 868502, 802850, 695837, 750189, 767057, 731306, 884958, 895452, 806413, 734091, 708685], "lastDate": "2026-12-08", "last": 708685, "prev": 734091, "d": -25406, "pct": -3.5, "d7": -5.5, "total": 9551028}, {"slug": "newjeans", "group": "NewJeans", "title": "NewJeans (뉴진스) 'OMG' Official MV (Performance ver.1)", "vid": "sVTy_wmn5SU", "dates": ["2026-11-26", "2026-11-27", "2026-11-28", "2026-11-29", "2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06"], "vals": [237360, 235306, 258240, 258240, 242458, 235944, 236828, 256992, 256992, 245431, 226032], "lastDate": "2026-12-06", "last": 226032, "prev": 245431, "d": -19399, "pct": -7.9, "d7": -12.5, "total": 2689823}, {"slug": "ive", "group": "IVE", "title": "IVE 아이브 'I AM' MV", "vid": "6ZUIwj3FgUY", "dates": ["2026-11-25", "2026-11-26", "2026-11-27", "2026-11-28", "2026-11-29", "2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05"], "vals": [137232, 156552, 164424, 157626, 149856, 149856, 141921, 125880, 125880, 131496, 134304], "lastDate": "2026-12-05", "last": 134304, "prev": 131496, "d": 2808, "pct": 2.1, "d7": -14.8, "total": 1575027}, {"slug": "enhypen", "group": "ENHYPEN", "title": "ENHYPEN (엔하이픈) 'Bite Me' Official MV", "vid": "wXFLzODIdUI", "dates": ["2026-11-25", "2026-11-26", "2026-11-27", "2026-11-28", "2026-11-29", "2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05"], "vals": [115008, 116419, 123288, 123288, 118703, 114096, 114096, 110127, 115032, 114624, 111288], "lastDate": "2026-12-05", "last": 111288, "prev": 114624, "d": -3336, "pct": -2.9, "d7": -9.7, "total": 1275969}, {"slug": "newjeans", "group": "NewJeans", "title": "NewJeans (뉴진스) 'Super Shy' Official MV", "vid": "ArmDp-zijuc", "dates": ["2026-11-26", "2026-11-27", "2026-11-28", "2026-11-29", "2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06"], "vals": [105144, 109310, 127800, 127800, 114491, 109008, 109571, 121752, 121752, 116945, 108864], "lastDate": "2026-12-06", "last": 108864, "prev": 116945, "d": -8081, "pct": -6.9, "d7": -14.8, "total": 1272437}, {"slug": "ive", "group": "IVE", "title": "IVE 아이브 'After LIKE' MV", "vid": "F0B7HDiY-10", "dates": ["2026-11-25", "2026-11-26", "2026-11-27", "2026-11-28", "2026-11-29", "2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05"], "vals": [89088, 102327, 107736, 103280, 106080, 106080, 100673, 89736, 89736, 91387, 92208], "lastDate": "2026-12-05", "last": 92208, "prev": 91387, "d": 821, "pct": 0.9, "d7": -10.7, "total": 1078331}, {"slug": "straykids", "group": "Stray Kids", "title": "Stray Kids \"神메뉴(God's Menu)\" M/V", "vid": "TQTlCHxyuu8", "dates": ["2026-11-27", "2026-11-28", "2026-11-29", "2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07"], "vals": [90816, 94938, 96624, 95924, 78480, 78480, 81250, 85824, 85824, 80745, 83544], "lastDate": "2026-12-07", "last": 83544, "prev": 80745, "d": 2799, "pct": 3.5, "d7": -12.9, "total": 952449}, {"slug": "straykids", "group": "Stray Kids", "title": "Stray Kids \"소리꾼(Thunderous)\" M/V", "vid": "EaswWiwMVs8", "dates": ["2026-11-27", "2026-11-28", "2026-11-29", "2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07"], "vals": [68496, 71252, 72336, 71754, 58344, 58344, 61332, 66264, 66264, 59939, 60912], "lastDate": "2026-12-07", "last": 60912, "prev": 59939, "d": 973, "pct": 1.6, "d7": -15.1, "total": 715237}, {"slug": "itzy", "group": "ITZY", "title": "ITZY \"WANNABE\" M/V @ITZY", "vid": "fE2h3lGlOsk", "dates": ["2026-11-25", "2026-11-26", "2026-11-27", "2026-11-28", "2026-11-29", "2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05"], "vals": [45024, 45659, 46656, 46656, 40936, 40920, 40925, 42024, 42024, 42357, 43008], "lastDate": "2026-12-05", "last": 43008, "prev": 42357, "d": 651, "pct": 1.5, "d7": -7.8, "total": 476189}, {"slug": "cortis", "group": "CORTIS", "title": "CORTIS 'TNT' Official MV", "vid": "kRpaqR5sbf0", "dates": ["2026-11-26", "2026-11-27", "2026-11-28", "2026-11-29", "2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06"], "vals": [39264, 39237, 38496, 38496, 35644, 31512, 31512, 35432, 38832, 38621, 33720], "lastDate": "2026-12-06", "last": 33720, "prev": 38621, "d": -4901, "pct": -12.7, "d7": -12.4, "total": 400766}, {"slug": "enhypen", "group": "ENHYPEN", "title": "ENHYPEN (엔하이픈) 'Drunk-Dazed' Official MV", "vid": "Fc7-Oe0tj5k", "dates": ["2026-11-25", "2026-11-26", "2026-11-27", "2026-11-28", "2026-11-29", "2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05"], "vals": [30480, 30710, 31512, 31512, 29941, 28344, 28344, 27263, 28440, 28681, 30264], "lastDate": "2026-12-05", "last": 30264, "prev": 28681, "d": 1583, "pct": 5.5, "d7": -4.0, "total": 325491}, {"slug": "treasure", "group": "TREASURE", "title": "TREASURE - '직진 (JIKJIN)' M/V", "vid": "ZJaKdBBzUYk", "dates": ["2026-11-27", "2026-11-28", "2026-11-29", "2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07"], "vals": [15648, 15076, 14736, 14766, 14568, 14568, 14024, 14664, 14664, 13680, 13056], "lastDate": "2026-12-07", "last": 13056, "prev": 13680, "d": -624, "pct": -4.6, "d7": -11.6, "total": 159450}, {"slug": "itzy", "group": "ITZY", "title": "ITZY \"달라달라(DALLA DALLA)\" M/V @ITZY", "vid": "pNfTK39k55U", "dates": ["2026-11-25", "2026-11-26", "2026-11-27", "2026-11-28", "2026-11-29", "2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05"], "vals": [11640, 11764, 11952, 11952, 10938, 11112, 11138, 11880, 11880, 11794, 11472], "lastDate": "2026-12-05", "last": 11472, "prev": 11794, "d": -322, "pct": -2.7, "d7": -4.0, "total": 127522}, {"slug": "treasure", "group": "TREASURE", "title": "TREASURE - 'BOY' M/V", "vid": "JSAfPh1A25E", "dates": ["2026-11-27", "2026-11-28", "2026-11-29", "2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07"], "vals": [5688, 5491, 5304, 5350, 5232, 5232, 5022, 5136, 5136, 4812, 4584], "lastDate": "2026-12-07", "last": 4584, "prev": 4812, "d": -228, "pct": -4.7, "d7": -14.3, "total": 56987}], "status": [{"platform": "melon", "ok": true, "chain": "①桌面版", "rows": 100, "ms": 2277, "tried": []}, {"platform": "genie", "ok": true, "chain": "①桌面版", "rows": 50, "ms": 1893, "tried": []}, {"platform": "bugs", "ok": true, "chain": "①移动渲染页", "rows": 100, "ms": 13627, "tried": []}, {"platform": "flo", "ok": true, "chain": "①官方 API", "rows": 100, "ms": 1133, "tried": []}, {"platform": "vibe", "ok": true, "chain": "①官方 API", "rows": 100, "ms": 1309, "tried": []}, {"platform": "spotify_kr", "ok": true, "chain": "①kworb country", "rows": 196, "ms": 6278, "tried": []}, {"platform": "spotify_global", "ok": true, "chain": "①kworb country", "rows": 197, "ms": 5611, "tried": []}, {"platform": "apple_kr", "ok": true, "chain": "①官方 RSS kr", "rows": 100, "ms": 62455, "tried": []}, {"platform": "youtube_rank", "ok": true, "chain": "①亚洲实时榜", "rows": 100, "ms": 1301, "tried": []}, {"platform": "youtube", "ok": true, "chain": "①artist页+单视频页", "rows": 12, "ms": 0, "tried": []}, {"platform": "circle_kr", "ok": true, "chain": "①POST api W49", "rows": 200, "ms": 0, "tried": []}, {"platform": "circle_global", "ok": true, "chain": "①POST api W49", "rows": 200, "ms": 0, "tried": []}], "ones": {"머무르": ["Melon", "Genie", "Bugs", "FLO", "VIBE", "Spotify KR", "Circle W49"], "아일릿": ["Apple Music KR"]}, "ytDays": ["2026-11-26", "2026-11-27", "2026-11-28", "2026-11-29", "2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06"], "ytTotal": [2082159, 3199730, 3274733, 3193464, 2969326, 2853822, 2841950, 3037321, 3354249, 3339531, 2533557], "ytLines": [{"name": "ILLIT '체포하겠어' Offi", "slug": "illit", "vid": "V2V9-9VhYJo", "dates": ["2026-11-26", "2026-11-27", "2026-11-28", "2026-11-29", "2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06"], "vals": [1236960, 1243973, 1320624, 1320624, 1242694, 1133448, 1133448, 1317219, 1459488, 1448650, 1199352]}, {"name": "A2O LITE 'NEON' Of", "slug": "a2o", "vid": "D968qfUZMUE", "dates": ["2026-11-26", "2026-11-27", "2026-11-28", "2026-11-29", "2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06"], "vals": [null, 905688, 868502, 802850, 695837, 750189, 767057, 731306, 884958, 895452, 806413]}, {"name": "NewJeans (뉴진스) 'OM", "slug": "newjeans", "vid": "sVTy_wmn5SU", "dates": ["2026-11-26", "2026-11-27", "2026-11-28", "2026-11-29", "2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06"], "vals": [237360, 235306, 258240, 258240, 242458, 235944, 236828, 256992, 256992, 245431, 226032]}, {"name": "IVE 아이브 'I AM' MV", "slug": "ive", "vid": "6ZUIwj3FgUY", "dates": ["2026-11-26", "2026-11-27", "2026-11-28", "2026-11-29", "2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06"], "vals": [156552, 164424, 157626, 149856, 149856, 141921, 125880, 125880, 131496, 134304, null]}, {"name": "ENHYPEN (엔하이픈) 'Bi", "slug": "enhypen", "vid": "wXFLzODIdUI", "dates": ["2026-11-26", "2026-11-27", "2026-11-28", "2026-11-29", "2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06"], "vals": [116419, 123288, 123288, 118703, 114096, 114096, 110127, 115032, 114624, 111288, null]}, {"name": "NewJeans (뉴진스) 'Su", "slug": "newjeans", "vid": "ArmDp-zijuc", "dates": ["2026-11-26", "2026-11-27", "2026-11-28", "2026-11-29", "2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06"], "vals": [105144, 109310, 127800, 127800, 114491, 109008, 109571, 121752, 121752, 116945, 108864]}], "ytBars": [{"title": "ILLIT '체포하겠어' Official MV", "group": "ILLIT", "total": 14056480, "last": 1199352, "days": 11}, {"title": "A2O LITE 'NEON' Official Video", "group": "A2O", "total": 9551028, "last": 708685, "days": 12}, {"title": "NewJeans (뉴진스) 'OMG' Official MV (Performance ver.1)", "group": "NewJeans", "total": 2689823, "last": 226032, "days": 11}, {"title": "IVE 아이브 'I AM' MV", "group": "IVE", "total": 1575027, "last": 134304, "days": 11}, {"title": "ENHYPEN (엔하이픈) 'Bite Me' Official MV", "group": "ENHYPEN", "total": 1275969, "last": 111288, "days": 11}, {"title": "NewJeans (뉴진스) 'Super Shy' Official MV", "group": "NewJeans", "total": 1272437, "last": 108864, "days": 11}, {"title": "IVE 아이브 'After LIKE' MV", "group": "IVE", "total": 1078331, "last": 92208, "days": 11}, {"title": "Stray Kids \"神메뉴(God's Menu)\" M/V", "group": "Stray Kids", "total": 952449, "last": 83544, "days": 11}, {"title": "Stray Kids \"소리꾼(Thunderous)\" M/V", "group": "Stray Kids", "total": 715237, "last": 60912, "days": 11}, {"title": "ITZY \"WANNABE\" M/V @ITZY", "group": "ITZY", "total": 476189, "last": 43008, "days": 11}], "ytDonut": [{"k": "ILLIT", "v": 14056480}, {"k": "A2O", "v": 8108252}, {"k": "NewJeans", "v": 3962260}, {"k": "IVE", "v": 2427038}, {"k": "Stray Kids", "v": 1523230}, {"k": "ENHYPEN", "v": 1455972}, {"k": "ITZY", "v": 547047}, {"k": "CORTIS", "v": 400766}], "ytKpi": {"total": 32679842, "avg": 2970894, "peak": 3354249, "peakDay": "2026-12-04", "days": 11}, "spBars": [], "trend": {"dates": ["2026-12-09", "2026-12-10"], "series": [{"name": "머무르", "vals": [1.6, 15.4]}, {"name": "RESCENE (리센느)", "vals": [23.1, 21.3]}, {"name": "ATEEZ(에이티즈)", "vals": [29.6, 30.1]}, {"name": "베스티", "vals": [16.6, 30.4]}, {"name": "아일릿(ILLIT)", "vals": [17.1, 31.6]}, {"name": "CORTIS (코르티스)", "vals": [30.6, 32.6]}, {"name": "IVE (아이브)", "vals": [33.6, 33.4]}, {"name": "WOODZ", "vals": [34.0, 33.9]}]}, "prevDate": "2026-12-08", "chg": {"boards": [{"id": "melon", "name": "Melon", "color": "#00cd3c", "up": 11, "down": 64, "new": 7, "gone": 7}, {"id": "genie", "name": "Genie", "color": "#2d6cff", "up": 14, "down": 16, "new": 2, "gone": 2}, {"id": "bugs", "name": "Bugs", "color": "#ff5a1f", "up": 47, "down": 40, "new": 5, "gone": 5}, {"id": "flo", "name": "FLO", "color": "#5b3fd6", "up": 25, "down": 35, "new": 0, "gone": 0}, {"id": "vibe", "name": "VIBE", "color": "#ff2d55", "up": 31, "down": 31, "new": 0, "gone": 0}, {"id": "spotify_kr", "name": "Spotify KR", "color": "#1db954", "up": 45, "down": 44, "new": 1, "gone": 19}, {"id": "apple_kr", "name": "Apple Music KR", "color": "#fa2d48", "up": 33, "down": 44, "new": 2, "gone": 2}], "rows": [{"title": "Lowkey", "artist": "PLAVE", "cur": 92, "prev": 77, "d": -15}, {"title": "부디 행복해질 것", "artist": "임영웅", "cur": 82, "prev": 70, "d": -12}, {"title": "Love wins all", "artist": "아이유", "cur": 87, "prev": 75, "d": -12}, {"title": "Runaway", "artist": "RESCENE (리센느)", "cur": 19, "prev": 30, "d": 11}, {"title": "우리들의 블루스", "artist": "임영웅", "cur": 53, "prev": 42, "d": -11}, {"title": "Dear my crazy soulmate", "artist": "아이유", "cur": 98, "prev": 87, "d": -11}, {"title": "또또", "artist": "임영웅", "cur": 54, "prev": 44, "d": -10}, {"title": "소문의 낙원", "artist": "AKMU (악뮤)", "cur": 78, "prev": 68, "d": -10}, {"title": "멸종위기사랑", "artist": "이찬혁", "cur": 79, "prev": 69, "d": -10}, {"title": "순간을 영원처럼", "artist": "임영웅", "cur": 63, "prev": 54, "d": -9}, {"title": "Whiplash", "artist": "aespa", "cur": 85, "prev": 76, "d": -9}, {"title": "입춘", "artist": "한로로", "cur": 94, "prev": 86, "d": -8}, {"title": "CRASH", "artist": "ALLDAY PROJECT", "cur": 96, "prev": 88, "d": -8}, {"title": "오늘만 I LOVE YOU", "artist": "BOYNEXTDOOR", "cur": 100, "prev": 92, "d": -8}, {"title": "사랑은 늘 도망가", "artist": "임영웅", "cur": 31, "prev": 24, "d": -7}, {"title": "toxic till the end", "artist": "로제 (ROSÉ)", "cur": 74, "prev": 67, "d": -7}, {"title": "첫 만남은 계획대로 되지 않아", "artist": "TWS (투어스)", "cur": 90, "prev": 83, "d": -7}, {"title": "예뻤어", "artist": "DAY6 (데이식스)", "cur": 91, "prev": 84, "d": -7}], "date": "2026-12-08"}, "ytTop": {"pool": 15, "source": "", "candidates": 0}, "arch": [{"d": "2026-12-10", "cur": false, "url": "https://zzl120111.github.io/kpop-daily-board/daily/2026-12-10.html"}, {"d": "2026-12-09", "cur": true, "url": ""}, {"d": "2026-12-08", "cur": false, "url": "https://zzl120111.github.io/kpop-daily-board/daily/2026-12-08.html"}]};
const KPI = [{"chart": "Melon", "sub": "TOP100 日榜", "title": "꿈꾸던 어른이 되었나요?", "artist": "머무르", "color": "#00cd3c"}, {"chart": "Genie", "sub": "TOP200 实时", "title": "꿈꾸던 어른이 되었나요?", "artist": "머무르", "color": "#2d6cff"}, {"chart": "Bugs", "sub": "实时榜", "title": "꿈꾸던 어른이 되었나요?", "artist": "머무르", "color": "#ff5a1f"}, {"chart": "FLO", "sub": "实时榜", "title": "꿈꾸던 어른이 되었나요?", "artist": "머무르", "color": "#5b3fd6"}, {"chart": "VIBE", "sub": "实时榜", "title": "꿈꾸던 어른이 되었나요?", "artist": "머무르", "color": "#ff2d55"}, {"chart": "Spotify KR", "sub": "每日榜", "title": "The Adult I Dreamed Of", "artist": "머무르", "color": "#1db954"}, {"chart": "Apple Music KR", "sub": "Top100", "title": "체포하겠어", "artist": "아일릿", "color": "#fa2d48"}, {"chart": "Circle", "sub": "第 49 周 数字榜", "title": "꿈꾸던 어른이 되었나요?", "artist": "머무르", "color": "#00e0b8"}];
const CIRC_MAX = 0;
const CH = S.tabs.map(t=>({id:t.id,name:t.name,color:t.color}));
/* ==== 署名纠错：同一企划下的子团 / 合作曲归属（人工核对，勿删） ==== */
const ARTFIX={'neon':'A2O LITE','superstar':'A2O SOUL'};
const _kfix=s=>String(s||'').toLowerCase().replace(/\([^)]*\)/g,' ').replace(/[^0-9a-z\uac00-\ud7a3]/g,'');
S.tabs.forEach(t=>(t.rows||[]).forEach(r=>{const fx=ARTFIX[_kfix(r.title)];if(fx&&/a2o/i.test(r.artist||''))r.artist=fx;}));
S.tabs.forEach(t=>(t.rows||[]).forEach(r=>{r.artist=canonArtist(r.artist);}));
const PAL = ['#ff6ea8','#8b5cff','#2ee6c0','#ffc247','#5b8cff','#ff9f5a','#c1a8ff'];
const esc = s => String(s ?? '').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const arLink = (n,cls) => `<span class="alink ${cls||''}" data-artist="${esc(n)}" title="查看艺人介绍页">${esc(n)}</span>`;
const pickQuote = s => { const m=String(s).match(/['"“”‘’「」]([^'"“”‘’「」]{2,})['"“”‘’「」]/); return m?m[1]:String(s); };
  /* ==== 站内艺人档案（写在本页，不外链） ==== */
  const BIO_RAW=[
    {keys:['aespa'],meta:'SM 娱乐 · 2020 出道 · 女团 4 人',txt:'Karina、Giselle、Winter、Ningning 组成，以「元宇宙世界观」出道，凭《Next Level》《Savage》确立合成器重型舞曲路线，2024 年《Supernova》再度横扫年榜。'},
    {keys:['ive','아이브'],meta:'Starship · 2021 出道 · 女团 6 人',txt:'由 IZ*ONE 出身的张元英、安宥真领衔，出道曲《ELEVEN》起连续以《LOVE DIVE》《After LIKE》《I AM》累积大众度，旋律记忆点是其标志。'},
    {keys:['nmixx'],meta:'JYP 娱乐 · 2022 出道 · 女团 6 人',txt:'主打「MIXX POP」拼接式曲风，一首歌内切换多种类型；《DICE》《Love Me Like This》后逐渐被大众接受，2026 年迷你五辑《Heavy Serenade》收录曲持续在榜。'},
    {keys:['illit','아일릿'],meta:'BELIFT LAB（HYBE）· 2024 出道 · 女团 5 人',txt:'通过选秀《R U Next?》成团，出道曲《Magnetic》靠手指舞在全球短视频扩散；2026 年《체포하겠어》继续稳居内榜前列。'},
    {keys:['rescene','리센느'],meta:'THE MUZE 娱乐 · 2024 出道 · 女团 5 人',txt:'五人女团，以《UhUh》《LOVE ATTACK》建立清亮合成器流行风格，2026 年《With》进入 Melon 上位圈，是近年小型企划社逆袭样本。'},
    {keys:['hearts2hearts','하츠투하츠'],meta:'SM 娱乐 · 2025 出道 · 女团 8 人',txt:'SM 时隔多年推出的多人女团，出道曲《The Chase》以复古合成器与柔和声线为标识，是 SM 新世代阵容的核心。'},
    {keys:['kiiikiii','키키'],meta:'Starship · 2025 出道 · 女团 5 人',txt:'Starship 新女团，出道曲《I Do Me》走清爽 Y2K 路线，《BTG》延续同一气质，与同社 IVE 形成风格互补。'},
    {keys:['allday project'],meta:'THE BLACK LABEL · 2025 出道 · 混声 5 人',txt:'Annie、Tarzzan、Bailey、Woochan、Youngseo 组成的混声组合，出道曲《Famous》以强节奏与舞台表现力打开局面，是近年少见的大型社混声企划。'},
    {keys:['plave'],meta:'VLAST · 2023 出道 · 虚拟男团 5 人',txt:'Noah、Bamby、Yejun、Eunho、Hamin 五位虚拟成员，由真人动捕与演唱驱动，靠《Wait for You》《WAY 4 LUV》证明虚拟偶像也能打进音源榜。'},
    {keys:['cortis','코르티스'],meta:'BIGHIT MUSIC · 2025 出道 · 男团 5 人',txt:'HYBE 旗下新男团，定位「自写自演」的乐队型偶像，成员参与词曲与编曲，是 BIGHIT 继 BTS、TXT 后的新一线布局。'},
    {keys:['a2o'],meta:'A2O Entertainment · 2026 · 多团体企划',txt:'李秀满 2024 年创立的 A2O Entertainment 的团体企划：男团 A2O SOUL（15 人）与女团 A2O LITE（9 人）于 2026-10-12 联合举行《WELCOME TO SOULITE》出道秀、10-13 同日发曲，另有面向中国市场的女团 A2O MAY。'},
    {keys:['a2o lite'],meta:'A2O Entertainment · 2026 出道 · 女团 9 人',txt:'李秀满 A2O Entertainment 推出的九人跨国女团，与男团 A2O SOUL 同日（2026-10-13）出道，出道曲《NEON》次日登顶 Melon Top100。'},
    {keys:['a2o soul'],meta:'A2O Entertainment · 2026 出道 · 男团 15 人',txt:'与 A2O LITE 同期出道的十五人男团，先行曲《SUPERSTAR》、出道 EP 双主打《SUPERSTAR》《Dancing in the Dark》，2026-11-17 拿下《THE SHOW》首个一位。'},
    {keys:['izna'],meta:'WakeOne · 2024 出道 · 女团',txt:'选自选秀《I-LAND 2》，以整齐群舞与中低音声线为特色，出道后稳定在实时榜中段徘徊。'},
    {keys:['tws','투어스'],meta:'PLEDIS · 2024 出道 · 男团 6 人',txt:'以「少年感清新」为定位，出道曲《plot twist》靠校园氛围与易记副歌扩散，是五代男团里大众度上升最快的一批。'},
    {keys:['boynextdoor'],meta:'KOZ（HYBE）· 2023 出道 · 男团 6 人',txt:'走日常叙事与轻嘻哈路线，《But Sometimes》《Earth, Wind & Fire》以生活化歌词获得年轻听众共鸣。'},
    {keys:['bigbang','빅뱅'],meta:'YG 娱乐 · 2006 出道 · 男团',txt:'二代团代表，G-Dragon、太阳、大声为核心；《FANTASTIC BABY》《봄여름가을겨울》仍是长期在榜曲目，2026 年回归带动旧曲回流。'},
    {keys:['bts','방탄소년단'],meta:'BIGHIT MUSIC · 2013 出道 · 男团 7 人',txt:'全球销量与流媒体纪录保持者；2026 年正规五辑《ARIRANG》主打《Swim》进入 Billboard 年度百大歌曲第 40 位，为当年 K-POP 最高。'},
    {keys:['blackpink'],meta:'YG 娱乐 · 2016 出道 · 女团 4 人',txt:'Jennie、Lisa、Rosé、Jisoo 组成，团体活动与个人作品双线并行，是全球流媒体体量最大的 K-POP 女团之一。'},
    {keys:['exo'],meta:'SM 娱乐 · 2012 出道 · 男团',txt:'三代团代表，以强和声与冬季抒情曲见长；成员个人活动活跃，D.O.、Kai 等均有独立作品在榜。'},
    {keys:['newjeans','뉴진스'],meta:'2022 出道 · 女团 5 人',txt:'以 UK garage、Jersey club 等电子语汇与极简视觉重塑四代女团审美，《Hype Boy》《Ditto》《Super Shorts》长期被翻唱与采样。'},
    {keys:['i.o.i','아이오아이'],meta:'2016 企划 · 女团 11 人',txt:'《PRODUCE 101》第一季选出的限定组合，2017 年解散；此后多次以完整体舞台重聚，旧曲每逢重聚便回流榜单。'},
    {keys:['akmu','악뮤'],meta:'YG 娱乐 · 2014 出道 · 兄妹二人',txt:'李灿赫、李秀贤兄妹，以叙事型歌词与和声见长；《오랜 날 오랜 밤》《어떻게 이별까지 사랑하겠어》是长期在榜的国民曲。'},
    {keys:['day6','데이식스'],meta:'JYP 娱乐 · 2015 出道 · 乐队',txt:'自写自唱的乐队，靠《한 페이지가 될 수 있게》《예뻤어》在音源榜长期逆袭，是韩国乐队大众化的代表。'},
    {keys:['ateez','에이티즈'],meta:'KQ 娱乐 · 2018 出道 · 男团 8 人',txt:'以强烈表演与「海盗」世界观著称，全球巡演体量大于本土音源，属典型的「海外强、内榜稳」结构。'},
    {keys:['tomorrow x together','투모로우바이투게더'],meta:'BIGHIT MUSIC · 2019 出道 · 男团 5 人',txt:'以青春叙事与摇滚流行融合为路线，《Sugar Rush Ride》《Deja Vu》确立舞台标签。'},
    {keys:['enhypen','엔하이픈'],meta:'BELIFT LAB · 2020 出道 · 男团',txt:'出自《I-LAND》，以暗黑概念与高完成度表演见长，海外流媒体权重高于本土实时榜。'},
    {keys:['got7'],meta:'2014 出道 · 男团 7 人',txt:'以《Just Right》《Hard Carry》建立标识，成员个人活动横跨歌手、演员与制作。'},
    {keys:['i-dle','아이들'],meta:'2018 出道 · 女团',txt:'以自作曲与强势概念著称，田小娟（SOYEON）担任主要制作，2026 年仍以个人与团体双线在榜。'},
    {keys:['hwasa','화사'],meta:'MAMAMOO · 2014 出道 · 个人 2019 起',txt:'以独特音色与舞台表现力著称，个人曲《멍청이》《I Love My Body》均取得音源佳绩。'},
    {keys:['taeyeon','태연'],meta:'少女时代 · 2007 出道 · 个人 2015 起',txt:'少女时代主唱，个人路线以抒情与都市流行见长，《I》《Fine》《INVU》构成其代表作序列。'},
    {keys:['rosé','로제'],meta:'BLACKPINK · 个人 2021 起',txt:'以清亮音色与吉他流行见长，2024 年与 Bruno Mars 合作的《APT.》成为全球现象级单曲。'},
    {keys:['jennie','제니'],meta:'BLACKPINK · 个人 2023 起',txt:'说唱与流行兼顾，个人专辑《Ruby》以合作曲目密集著称；2026 年与 Tame Impala 合作的《Dracula》进入 Billboard 年度百大歌曲第 52 位。'},
    {keys:['jung kook','정국','jungkook'],meta:'BTS · 个人 2023 起',txt:'BTS 主唱之一，个人单曲《Seven》《Standing Next to You》在全球榜长期停留。'},
    {keys:['jimin'],meta:'BTS · 个人 2023 起',txt:'BTS 主舞兼主唱，个人作品《Like Crazy》曾登 Billboard Hot 100 首位。'},
    {keys:['g-dragon'],meta:'BIGBANG · 个人 2009 起',txt:'BIGBANG 队长，K-POP 创作型偶像的早期范式，个人曲《Crooked》《무제》长期被引用。'},
    {keys:['도경수','d.o.','do kyungsoo'],meta:'EXO · 个人 2021 起',txt:'EXO 主唱，个人路线偏抒情与 R&B，代表作《Rose》《Expectation》。'},
    {keys:['진영','jinyoung'],meta:'GOT7 · 个人 2019 起',txt:'GOT7 成员，兼演员与创作歌手，个人曲偏温柔抒情。'},
    {keys:['yena','최예나'],meta:'IZ*ONE 出身 · 个人 2022 起',txt:'以元气流行与自嘲式歌词见长，代表作《SMILEY》《Hate Rodrigo》。'},
    {keys:['soyeon','소연'],meta:'(G)I-DLE 队长 · 个人 2018 起',txt:'团队主要制作人，个人说唱作品以直白表达与强节奏见长。'},
    {keys:['이찬혁'],meta:'AKMU · 个人 2022 起',txt:'AKMU 兄，个人作品延续其叙事型写作与戏谑语气。'},
    {keys:['이수현'],meta:'AKMU · 个人 2019 起',txt:'AKMU 妹，声线清亮，个人曲多为抒情与翻唱企划。'},
    {keys:['iu','아이유'],meta:'EDAM 娱乐 · 2008 出道 · 个人',txt:'韩国国民级创作歌手与演员，《좋은 날》《Palette》《Love wins all》横跨三个世代的年榜；作词以生活细节见长。'},
    {keys:['임영웅','lim young woong'],meta:' Trot 歌手 · 2020《Mr. Trot》优胜',txt:'以中低音与情感张力著称，听众年龄层跨越极广，其音源表现常年不受偶像周期影响。'},
    {keys:['김호중'],meta:'Trot / 跨界歌手 · 2020 起',txt:'《내일은 미스터트롯》出身，融合美声与 Trot，主要受众为中壮年层。'},
    {keys:['성시경','sung si kyung'],meta:'抒情歌手 · 2001 出道',txt:'韩国抒情曲代表声线，冬季与年末时点音源回流明显，被称为「圣诞必听」。'},
    {keys:['crush'],meta:'R&B 歌手 · 2012 出道',txt:'Amoeba Culture 出身，以柔和 R&B 与 OST 见长，近年频繁与偶像合作。'},
    {keys:['로이킴','roy kim'],meta:'创作歌手 · 2012《Superstar K4》优胜',txt:'以民谣摇滚与温暖声线著称，秋季音源回流稳定。'},
    {keys:['폴킴','paul kim'],meta:'创作歌手 · 2014 出道',txt:'《모든 날, 모든 순간》长期占据婚礼与 OST 场景，是韩国「日常抒情」代表。'},
    {keys:['10cm'],meta:'创作歌手 · 2010 出道',txt:'权正烈一人体制，以轻快吉他流行与生活化歌词见长。'},
    {keys:['최유리','choi yu ree'],meta:'创作歌手 · 2020 出道',txt:'以低语式声线与自写曲目著称，《동그라미》后被大量翻唱，是近年独立流行代表。'},
    {keys:['woodz','우즈','조승연'],meta:'创作歌手 · UNIQ 出身 · 个人 2020 起',txt:'曹承衍，兼作词作曲与制作，风格在摇滚、R&B 与流行间切换。'},
    {keys:['이무진','lee mu jin'],meta:'创作歌手 · 2021《Sing Again》出身',txt:'以《신호등》走红，作品多为观察日常的叙事型抒情。'},
    {keys:['잔나비','jannabi'],meta:'乐队 · 2014 出道',txt:'以复古摇滚与文学性歌词见长，《주저하는 연인들을 위해》是其大众化转折点。'},
    {keys:['검정치마','the black skirts'],meta:'独立乐队 · 2008 起',txt:'赵休日主导的个人企划，以复古吉他流行与英文歌词著称，《Everything》常年被选为广告曲。'},
    {keys:['nerd connection','너드커넥션'],meta:'独立乐队 · 2017 出道',txt:'以 Blues Rock 与现场感著称，近年靠电视剧 OST 扩大听众。'},
    {keys:['카더가든','car, the garden'],meta:'创作歌手 · 2013 出道',txt:'本名车正元，以沙哑声线与《Home》等曲目建立标识，冬季回流明显。'},
    {keys:['헤이즈','heize'],meta:'创作歌手 · 2014 出道',txt:'说唱与演唱兼顾，歌词以城市孤独感见长，《비도 오고 그래서》是长期在榜曲。'},
    {keys:['zion.t'],meta:'R&B 歌手 · 2011 出道',txt:'以独特发音与极简编曲著称，是韩国 R&B 大众化的关键人物之一。'},
    {keys:['dynamicduo'],meta:'嘻哈二人组 · 2004 出道',txt:'Gaeko 与 Choiza 组成，韩国嘻哈大众化的中坚，作品长期出现在年榜。'},
    {keys:['epik high','에픽하이'],meta:'嘻哈三人组 · 2003 出道',txt:'Tablo、Mithra Jin、DJ Tukutz，以文学性歌词与社会观察著称，是韩国嘻哈的长青树。'},
    {keys:['code kunst','코드 쿤스트'],meta:'制作人 · 2013 出道',txt:'以氛围化钢琴与 Lo-fi 节奏见长，常与偶像、R&B 歌手合作，2026 年多首合作曲同时进榜。'},
    {keys:['big naughty'],meta:'说唱歌手 · 2019 出道',txt:'本名徐东贤，以少年感声线与旋律说唱见长，《Joker》为其代表作。'},
    {keys:['leellamarz','릴러말즈'],meta:'说唱歌手 · Ambition Musik',txt:'以高产与旋律化说唱著称，作品多与同厂牌艺人合作。'},
    {keys:['양홍원'],meta:'说唱歌手 · 2017《고등래퍼》出身',txt:'以低音声线与冷调 beat 见长，属韩国地下与主流交界的一线说唱。'},
    {keys:['멜로망스','melomance'],meta:'二人组 · 2015 出道',txt:'金敏硕、郑同焕组成，以钢琴抒情与和声见长，《선물》《동화》是长期在榜的告白曲。'},
    {keys:['다비치'],meta:'二人组 · 2008 出道',txt:'李海丽、姜敏京，OST 与抒情曲双线发展，是韩国「信听」女声组合代表。'},
    {keys:['김나영'],meta:'抒情歌手 · 2012 出道',txt:'以清亮声线与 OST 见长，作品常出现在冬季与离别主题场景。'},
    {keys:['백예린','yerin baek'],meta:'创作歌手 · 15& 出身 · 个人 2015 起',txt:'以爵士与 Lo-fi 流行见长，个人厂牌 BLUE VINYL 后作品更偏自我表达。'},
    {keys:['정승환','jung seung hwan'],meta:'抒情歌手 · 2016 出道',txt:'《K팝스타》出身，以克制的高音与叙事型演唱著称。'},
    {keys:['박재정'],meta:'抒情歌手 · 2013 出道',txt:'以《눈, 코, 입》翻唱与 OST 走红，声线偏沙哑温柔。'},
    {keys:['볼빨간사춘기'],meta:'创作歌手 · 2014 出道',txt:'安智英一人体制，以清新民谣流行与直白歌词见长。'},
    {keys:['베스티','bestie'],meta:'2013 出道 · 女团 4 人',txt:'YNB 娱乐出身，代表曲《연애의 조건》《Excuse Me》；近年重聚舞台带动旧曲回流实时榜。'},
    {keys:['mariah carey','머라이어 캐리'],meta:'美国歌手 · 1990 出道',txt:'《All I Want for Christmas Is You》自 1994 年起每年 12 月回流全球榜单，是圣诞季固定现象。'},
    {keys:['ariana grande','아리아나 그란데'],meta:'美国歌手 · 2013 出道',txt:'以多八度音域与流行 R&B 见长，作品在韩国流媒体长期保有存量播放。'},
    {keys:['lady gaga','레이디 가가'],meta:'美国歌手 · 2008 出道',txt:'流行舞曲与视觉企划的代表人物，与 Bruno Mars 合作的《Die With A Smile》长期在榜。'},
    {keys:['bruno mars'],meta:'美国歌手 · 2010 起',txt:'以复古灵魂与放克见长，2024 年与 Rosé 合作的《APT.》成为全球爆款。'},
    {keys:['sia'],meta:'澳大利亚歌手 · 1997 出道',txt:'以独特嗓音与「遮脸」视觉著称，作品大量进入影视与节日歌单。'},
    {keys:['alessia cara'],meta:'加拿大歌手 · 2015 出道',txt:'以《Scars to Your Beautiful》等自我赋权题材见长。'},
    {keys:['post malone'],meta:'美国歌手 · 2016 出道',txt:'融合嘻哈、乡村与流行的跨界型歌手，流媒体体量长期居前。'},
    {keys:['don toliver'],meta:'美国说唱歌手 · 2018 起',txt:'以旋律化说唱与氛围制作见长，常与 K-POP 艺人合作。'},
    {keys:['michael bublé'],meta:'加拿大歌手 · 2003 出道',txt:'以爵士流行与圣诞专辑著称，年末音源回流稳定。'},
    {keys:['kelly clarkson'],meta:'美国歌手 · 2002 出道',txt:'以强力流行与高音见长，作品在节日歌单中占比稳定。'},
    {keys:['wham!'],meta:'英国二人组 · 1981–1986',txt:'《Last Christmas》自 1984 年起每年 12 月回到全球榜单，是圣诞季最长寿的单曲之一。'},
    {keys:['official hige dandism'],meta:'日本乐队 · 2012 出道',txt:'以钢琴摇滚与高难度旋律见长，《Pretender》《I Love...》在日韩两地均有存量播放。'},
    {keys:['back number'],meta:'日本乐队 · 2004 出道',txt:'以抒情摇滚与失恋题材著称，长期为日剧与电影提供主题曲。'},
    {keys:['huntr/x','kpop demon hunters cast'],meta:'动画电影《K-Pop 猎魔女团》虚构女团 · 2025',txt:'电影中 Rumi、Mira、Zoey 组成的三人组合，主题曲《Golden》在 2025 年横扫全球榜单，是「虚构团体真实打榜」的代表案例。'},
    {keys:['MAMAMOO','마마무'],meta:'RBW · 2014 出道 · 女团 4 人',txt:'以强力主唱线与爵士放克底色著称，四名成员个人活动同样活跃，华莎的个人作品长期在榜。'},
    {keys:["Girls' Generation",'소녀시대','少女时代'],meta:'SM 娱乐 · 2007 出道 · 女团',txt:'二代女团的代表之一，团体与个人活动并行，泰妍的个人音源成绩长期稳定。'},
    {keys:['IZ*ONE','아이즈원'],meta:'Off The Record · 2018–2021 · 限定女团 12 人',txt:'由选秀节目组建的限定团，解散后成员分别以 IVE、LE SSERAFIM 等团体继续活动。'},
    {keys:['UNIQ','유니크'],meta:'乐华娱乐 · 2014 出道 · 中韩男团',txt:'中韩联合男团，成员曹承衍（WOODZ）现以个人歌手身份活动。'},
    {keys:['woody','우디'],meta:'韩国创作歌手 · 2019 起',txt:'以抒情旋律与细腻声线见长，作品长期停留在韩国音源榜中上游。'},
    {keys:['15&'],meta:'JYP 娱乐 · 2012 出道 · 双人组合',txt:'由朴智敏与白艺潾组成的双人组合，白艺潾现为独立创作歌手。'},

  ];
  const BIOM=new Map();

  /* 中文名 / 别称 / 粉丝名 / 成员（资料以百科口径为准，未查证者留空） */
  const EX={
    mamamoo:{zh:'',aka:[],fan:'Moomoo',members:'Solar 金容仙 · Moonbyul 文星伊 · Wheein 丁辉人 · Hwasa 安惠真'},
    "girls' generation":{zh:'少女时代',aka:['少时'],fan:'SONE',members:'Taeyeon 金泰妍 · Sunny 李顺圭 · Tiffany · Hyoyeon 金孝渊 · Yuri 权俞利 · Sooyoung 崔秀英 · Yoona 林允儿 · Seohyun 徐珠贤'},
    "iz*one":{zh:'',aka:[],fan:'WIZ*ONE',members:'张元英 · 宫胁咲良 · 曹柔理 · 崔睿娜 · 安宥真 · 奈子 · 权恩妃 · 姜惠元 · 本田仁美 · 金采源 · 金珉周 · 李彩演'},
    uniq:{zh:'',aka:[],members:'周艺轩 · 金圣柱 · 李汶翰 · 曹承衍 · 王一博'},
    '15&':{zh:'',aka:[],members:'朴智敏 · 白艺潾'},
    aespa:{zh:"", aka:[], fan:"MY", members:"Karina 柳智敏 · Giselle · Winter 金旼炡 · Ningning 宁艺卓", keys2:"에스파"},
    ive:{zh:"", aka:["芙"], fan:"DIVE", members:"张元英 · 安宥真 · Gaeul 金秋天 · Rei 直井怜 · Liz 金志垣 · Leeseo 李贤瑞", keys2:"아이브"},
    nmixx:{zh:"", aka:[], fan:"NSWER", members:"Lily · Haewon 吴海嫄 · Sullyoon 薛仑娥 · BAE 裴真率 · Jiwoo 金智友 · Kyujin 张圭珍", keys2:"엔믹스"},
    illit:{zh:"", aka:[], fan:"GLLIT", members:"Yunah 卢玧我 · Minju 朴慜柱 · Moka 境萌花 · Wonhee 李沅禧 · Iroha 外园彩羽", keys2:"아일릿"},
    rescene:{zh:"", aka:[], fan:"REMINE", members:"Woni · Liv · Minami · May · Zena", keys2:"리센느"},
    hearts2hearts:{zh:"", aka:["H2H"], fan:"S2U", members:"Jiwoo 崔志宇 · Carmen · Yuha 柳河览 · Stella 金多绚 · Juun 金主恩 · A-na 卢惟那 · Ian 郑伊安 · Ye-on 金奈延", keys2:"하츠투하츠"},
    kiiikiii:{zh:"", aka:[], fan:"TiiiKiii", members:"Jiyu · Leesol · Sui · Haum · Kya", keys2:"키키"},
    'allday project':{zh:"", aka:["ADP"], members:"Annie 文徐允 · Tarzzan · Bailey · Woochan 赵旴灿 · Youngseo 李荣书", keys2:"올데이 프로젝트"},
    plave:{zh:"", aka:[], fan:"PLLI", members:"Noah · Bamby · Yejun · Eunho · Hamin", keys2:"플레이브"},
    cortis:{zh:"", aka:[], fan:"COER", members:"James · Juhoon · Martin · Seonghyeon · Keonho", keys2:"코르티스"},
    tws:{zh:"", aka:[], fan:"42", members:"Shinyu · Dohoon · Youngjae · Hanjin · Jihoon · Kyungmin", keys2:"투어스"},
    boynextdoor:{zh:"", aka:["门童"], fan:"ONEDOOR", members:"Sungho 朴成淏 · Riwoo 李常赫 · Jaehyun 明宰铉 · Taesan 汉东旼 · Leehan 金桐儇 · Woonhak 金云鹤", keys2:"보이넥스트도어"},
    izna:{zh:"", aka:[], fan:"naya", members:"Mai 富冈茉衣 · Jeemin 房智玟 · Koko 奈良井瑚瑚 · Sarang 柳莎朗 · Jungeun 崔庭银 · Saebi 郑势譬", keys2:"이즈나"},
    bigbang:{zh:"", aka:["宇宙大爆炸","大爆炸"], fan:"V.I.P", members:"G-Dragon 权志龙 · Taeyang 东永裴 · Daesung 姜大声", keys2:"빅뱅"},
    bts:{zh:"防弹少年团", aka:["防弹"], fan:"ARMY", members:"RM 金南俊 · Jin 金硕珍 · SUGA 闵玧其 · j-hope 郑号锡 · Jimin 朴智旻 · V 金泰亨 · Jung Kook 田柾国", keys2:"방탄소년단"},
    blackpink:{zh:"", aka:["粉墨"], fan:"BLINK", members:"Jisoo 金智秀 · Jennie 金珍妮 · Rosé 朴彩英 · Lisa", keys2:"블랙핑크"},
    exo:{zh:"", aka:["行星团"], fan:"EXO-L", members:"Xiumin 金珉锡 · Suho 金俊勉 · Lay 张艺兴 · Baekhyun 边伯贤 · Chen 金钟大 · Chanyeol 朴灿烈 · D.O. 都敬秀 · Kai 金钟仁 · Sehun 吴世勋", keys2:"엑소"},
    newjeans:{zh:"", aka:[], fan:"Bunnies", members:"Minji 金敏智 · Hanni · Danielle · Haerin 姜谐潾 · Hyein 李惠仁", keys2:"뉴진스"},
    'i.o.i':{zh:"", aka:[], members:"全昭弥 · 金世正 · 崔有情 · 金请夏 · 金度延 · 姜美娜 · 郑彩妍 · 周洁琼 · 俞琏静 · 金素慧 · 林娜荣", keys2:"아이오아이"},
    akmu:{zh:"乐童音乐家", aka:["乐童"], members:"李灿赫 · 李秀贤", keys2:"악뮤"},
    day6:{zh:"", aka:[], fan:"My Day", members:"Sungjin 朴晟镇 · Young K 姜永晛 · Wonpil 金元弼 · Dowoon 尹度云", keys2:"데이식스"},
    ateez:{zh:"", aka:[], fan:"ATINY", members:"Hongjoong 金弘中 · Seonghwa 朴星化 · Yunho 丁润浩 · Yeosang 姜吕尚 · San 崔伞 · Mingi 宋旼琦 · Wooyoung 郑友荣 · Jongho 崔钟浩", keys2:"에이티즈"},
    'tomorrow x together':{zh:"", aka:[], fan:"MOA", members:"Soobin 崔秀彬 · Yeonjun 崔然竣 · Beomgyu 崔范圭 · Taehyun 姜太显 · Huening Kai", keys2:"투모로우바이투게더"},
    enhypen:{zh:"", aka:[], fan:"ENGENE", members:"Jungwon 梁祯元 · Heeseung 李羲承 · Jay 朴综星 · Jake · Sunghoon 朴成训 · Sunoo 金善禹 · Ni-ki", keys2:"엔하이픈"},
    got7:{zh:"", aka:[], fan:"iGOT7", members:"Jay B 林在范 · Mark 段宜恩 · Jackson 王嘉尔 · Jinyoung 朴珍荣 · Youngjae 崔荣宰 · BamBam · Yugyeom 金有谦", keys2:"갓세븐"},
    'i-dle':{zh:"", aka:["女娃"], fan:"NEVERLAND", members:"Miyeon 赵美延 · Minnie · Soyeon 田小娟 · Yuqi 宋雨琦 · Shuhua 叶舒华", keys2:"(여자)아이들"},
    'epik high':{zh:"", aka:[], fan:"High Skool", members:"Tablo · Mithra Jin · DJ Tukutz", keys2:"에픽하이"},
    dynamicduo:{zh:"", aka:[], members:"Gaeko · Choiza", keys2:"다이나믹듀오"},
    '멜로망스':{zh:"", aka:[], members:"金敏硕 · 郑同焕"},
    '다비치':{zh:"", aka:[], members:"李海丽 · 姜敏京"},
    '잔나비':{zh:"", aka:[], members:"崔政勋 · 金度亨"},
    '베스티':{zh:"", aka:[], members:"Hyeryung · Uji · Hyeyeon · Dahye"},
    '볼빨간사춘기':{zh:"脸红的思春期", aka:[], members:"安智英（一人体制）"},
    '검정치마':{zh:"黑裙子", aka:[], members:"赵休日（一人企划）"},
    hwasa:{zh:"安惠真", aka:["华莎"], belong:"MAMAMOO", keys2:"화사"},
    taeyeon:{zh:"金泰妍", aka:["泰妍"], fan:"SONE", belong:"少女时代", keys2:"태연"},
    'rosé':{zh:"朴彩英", aka:[], belong:"BLACKPINK", keys2:"로제"},
    jennie:{zh:"金珍妮", aka:[], belong:"BLACKPINK", keys2:"제니"},
    'jung kook':{zh:"田柾国", aka:["JK"], belong:"BTS", keys2:"정국"},
    jimin:{zh:"朴智旻", aka:[], belong:"BTS", keys2:"지민"},
    'g-dragon':{zh:"权志龙", aka:["GD"], belong:"BIGBANG", keys2:"지드래곤"},
    '도경수':{zh:"都敬秀", aka:[], belong:"EXO"},
    '진영':{zh:"朴珍荣", aka:[], belong:"GOT7"},
    yena:{zh:"崔艺娜", aka:[], belong:"IZ*ONE", keys2:"최예나"},
    soyeon:{zh:"田小娟", aka:[], belong:"(G)I-DLE", keys2:"소연"},
    '이찬혁':{zh:"李灿赫", aka:[], belong:"AKMU"},
    '이수현':{zh:"李秀贤", aka:[], belong:"AKMU"},
    woodz:{zh:"曹承衍", aka:[], belong:"UNIQ", keys2:"우즈"},
    '백예린':{zh:"白艺潾", aka:[], belong:"15&"},
    iu:{zh:"李知恩", aka:[], fan:"UAENA", keys2:"아이유"},
    '임영웅':{zh:"林英雄", aka:[], fan:"영웅시대"},
    '김호중':{zh:"金浩中", aka:[]},
    '성시경':{zh:"成始璄", aka:[]},
    crush:{zh:"申效涉", aka:[], keys2:"크러쉬"},
    '로이킴':{zh:"金相佑", aka:[]},
    '폴킴':{zh:"金泰亨", aka:[]},
    '10cm':{zh:"权正烈", aka:[], keys2:"십센치"},
    '이무진':{zh:"李茂珍", aka:[]},
    '카더가든':{zh:"车正元", aka:[]},
    '헤이즈':{zh:"张多慧", aka:[]},
    'zion.t':{zh:"金海率", aka:[], keys2:"자이언티"},
    'code kunst':{zh:"赵元宇", aka:[], keys2:"코드 쿤스트"},
    'big naughty':{zh:"徐东贤", aka:[]},
    '양홍원':{zh:"梁洪元", aka:[]},
    '김나영':{zh:"金娜英", aka:[]},
    '정승환':{zh:"郑承焕", aka:[]},
    '박재정':{zh:"朴载正", aka:[]},
    'mariah carey':{zh:"玛丽亚·凯莉", aka:["牛姐"], fan:"Lambs"},
    'ariana grande':{zh:"爱莉安娜·格兰德", aka:["A妹"], fan:"Arianators"},
    'lady gaga':{zh:"嘎嘎小姐", aka:[], fan:"Little Monsters"},
    'bruno mars':{zh:"布鲁诺·马尔斯", aka:["火星哥"], fan:"Hooligans"},
    sia:{zh:"希雅", aka:[]},
    'alessia cara':{zh:"阿莱西娅·卡拉", aka:[]},
    'post malone':{zh:"波兹·马龙", aka:[]},
    'don toliver':{zh:"唐·托利弗", aka:[]},
    'michael bublé':{zh:"麦可·布雷", aka:[]},
    'kelly clarkson':{zh:"凯莉·克拉克森", aka:[]},
    'wham!':{zh:"威猛乐队", aka:[], members:"George Michael · Andrew Ridgeley"},
    'official hige dandism':{zh:"官方髭男dism", aka:["髭男"], members:"藤原聪 · 小笹大辅 · 楢崎诚 · 松浦匡希"},
    'back number':{zh:"", aka:[], members:"清水依与吏 · 小岛和也 · 栗原寿"},
    'huntr/x':{zh:"", aka:[], members:"Rumi · Mira · Zoey（动画虚构）"},
  };
  const _exk=s=>String(s).toLowerCase().replace(/\([^)]*\)/g,' ').replace(/[^0-9a-z\uac00-\ud7a3 ]/g,' ').replace(/\s+/g,' ').trim();
  const EXM=new Map(); Object.keys(EX).forEach(k=>EXM.set(_exk(k),EX[k]));
/* ==== 百科扩展档案：公司 / 出道 / 年表 / 作品 / 奖项（仅收录可核实的公开信息） ==== */
  const PROF={

    a2o:{type:'企划（多团体）',co:'A2O Entertainment（李秀满 2024 创立）',deb:'2026-10-12',debT:'联合出道 Showcase《WELCOME TO SOULITE》',gen:'六代',style:'Zalpha Pop',site:'https://www.a2oentertainment.world/',mem:'A2O SOUL（男团 15 人）· A2O LITE（女团 9 人）· A2O MAY（中国女团）',
      tl:[['2024','李秀满成立 A2O Entertainment，先在中国推出女团 A2O MAY'],['2026-10-12','A2O SOUL 与 A2O LITE 在 KINTEX 举行联合出道 Showcase'],['2026-10-13','两组同日发行出道曲：A2O SOUL《SUPERSTAR》、A2O LITE《NEON》'],['2026-11-09','A2O SOUL 发行出道 EP《SUPERSTAR》，双主打《SUPERSTAR》《Dancing in the Dark》'],['2026-11-17','A2O SOUL 凭《Dancing in the Dark》拿下《THE SHOW》首个一位']]},
    'a2o soul':{type:'男团',co:'A2O Entertainment',deb:'2026-10-13',debT:'单曲《SUPERSTAR》（EP 2026-11-09）',gen:'六代',style:'synth-pop · Zalpha Pop',site:'https://www.a2oentertainment.world/',mem:'TAI · MOON · GAKU · SEE-ONE · SEOHA · SONO · LUCIEN · ZAI · AYDEN · ZET · ALURE · SORA · TEO · JUNE · HANSUNG',
      tl:[['2026-10-12','与 A2O LITE 共同举行出道 Showcase'],['2026-10-13','发行先行曲《SUPERSTAR》'],['2026-11-09','发行出道 EP《SUPERSTAR》'],['2026-11-17','《THE SHOW》出道首个一位（《Dancing in the Dark》）']]},
    'a2o lite':{type:'女团',co:'A2O Entertainment',deb:'2026-10-13',debT:'单曲《NEON》',gen:'六代',style:'dance-pop · Zalpha Pop',site:'https://www.a2oentertainment.world/',mem:'Young · Vora · Ayune · Himeki · Xili · Merci · Aijing · Rada · Oa',
      tl:[['2026-10-12','与 A2O SOUL 共同举行出道 Showcase'],['2026-10-13','发行《NEON》，次日登顶 Melon Top100']]},
    bts:{type:'男团',co:'HYBE · BIGHIT MUSIC',deb:'2013-06-13',debT:'单曲专辑《2 Cool 4 Skool》',gen:'三代',style:'嘻哈 · 流行 · EDM',site:'https://ibighit.com/bts',
      tl:[['2013','6 月 13 日出道，主打《No More Dream》走强硬嘻哈路线'],['2015','《I NEED U》起以青春叙事转向大众化，《花样年华》系列成为转折'],['2017','《DNA》首进 Billboard Hot 100，此后《Dynamite》《Butter》两度登顶'],['2020','《Dynamite》成为首支登顶 Hot 100 的韩国团体单曲'],['2026','正规五辑《ARIRANG》发行，主打《Swim》进入 Billboard 年榜歌曲第 40 位']],
      al:[['2026','正规五辑','ARIRANG','主打《Swim》'],['2022','精选辑','Proof','收录历代主打与新曲《Yet To Come》'],['2020','正规四辑','Map of the Soul: 7','主打《ON》']],
      aw:['Billboard Hot 100 首位· 主打《Dynamite》《Butter》','格莱美提名（2021、2022）','Circle 专辑榜累计销量历史前列']},
    blackpink:{type:'女团',co:'YG 娱乐',deb:'2016-08-08',debT:'单曲专辑《SQUARE ONE》· 主打《WHISTLE》《BOOMBAYAH》',gen:'三代',style:'舞曲 · 嘻哈 · 流行',site:'https://www.ygfamily.com',
      tl:[['2016','8 月出道即以《WHISTLE》拿下音源榜一位，创女团出道速度纪录'],['2019','登上 Coachella 主舞台，为首组登场的 K-POP 女团'],['2020','正规一辑《THE ALBUM》发行，《How You Like That》全球扩散'],['2022','正规二辑《BORN PINK》与巡演同步，累计销量破百万'],['2023','团体续约 YG，个人厂牌并行发展']],
      al:[['2022','正规二辑','BORN PINK','主打《Pink Venom》《Shut Down》'],['2020','正规一辑','THE ALBUM','主打《How You Like That》《Lovesick Girls》'],['2018','迷你一辑','SQUARE UP','主打《DDU-DU DDU-DU》']],
      aw:['MTV VMA 年度歌曲提名','Circle 榜单首位最多女团之一']},
    aespa:{type:'女团',co:'SM 娱乐',deb:'2020-11-17',debT:'单曲《Black Mamba》',gen:'四代',style:'电子舞曲 · 嘻哈 · 舞曲',site:'https://www.smtown.com',
      tl:[['2020','11 月以《Black Mamba》出道，搭配「KWANGYA」虚拟世界观'],['2021','《Next Level》翻红为国民级热曲，确立重型合成器路线'],['2023','正规一辑《MY WORLD》主打《Spicy》，销量破两百万'],['2024','《Supernova》《Armageddon》连续占据年榜前列']],
      al:[['2024','正规一辑','Armageddon','主打《Supernova》《Armageddon》'],['2023','迷你三辑','MY WORLD','主打《Spicy》'],['2021','迷你一辑','Savage','主打《Savage》']],
      aw:['MAMA 年度歌曲（2024）','Circle 数字榜年度一位']},
    ive:{type:'女团',co:'Starship 娱乐',deb:'2021-12-01',debT:'单曲专辑《ELEVEN》',gen:'四代',style:'舞曲 · 流行 · 合成器流行',site:'https://www.starship-ent.com',
      tl:[['2021','12 月以《ELEVEN》出道，首周即进入音源榜上位圈'],['2022','《LOVE DIVE》《After LIKE》连续爆红，确立「自信叙事」路线'],['2023','正规一辑《I’ve IVE》主打《I AM》，销量破百万'],['2024','《HEYA》转向东方美学概念']],
      al:[['2023','正规一辑','I’ve IVE','主打《I AM》'],['2022','单曲专辑','After LIKE','同名主打'],['2022','迷你二辑','LOVE DIVE','同名主打']],
      aw:['MAMA 年度歌曲提名','Circle 数字榜多周一位']},
    illit:{type:'女团',co:'HYBE · BELIFT LAB',deb:'2024-03-25',debT:'迷你一辑《SUPER REAL ME》· 主打《Magnetic》',gen:'五代',style:'舞曲 · 流行 · 电子',site:'https://beliftlab.com',
      tl:[['2024','经选秀《R U Next?》成团，3 月《Magnetic》以手指舞全球扩散'],['2024','《Magnetic》进入 Billboard Hot 100，为当年 K-POP 女团最高位'],['2026','迷你五辑《BREAK EVEN》主打《체포하겠어》音源长跑，音放累计 7 冠'],['2026','连续 5 周进入 Billboard 200，Global 200 最高第 78 位']],
      al:[['2026','迷你五辑','BREAK EVEN','主打《체포하겠어》'],['2025','迷你三辑','bomb','主打《Do the Dance》'],['2024','迷你一辑','SUPER REAL ME','主打《Magnetic》']],
      aw:['音放一位累计 7 冠（2026 本次活动）','Billboard 200 连续在榜']},
    newjeans:{type:'女团',co:'HYBE · ADOR',deb:'2022-07-22',debT:'首张 EP《New Jeans》· 主打《Attention》《Hype Boy》',gen:'四代',style:'UK Garage · Jersey Club · 流行',site:'https://www.newjeans.kr',
      tl:[['2022','7 月无预告连发《Attention》《Hype Boy》，重塑四代女团审美'],['2022','《Ditto》《OMG》冬季连霸，成为年度回放最高曲目之一'],['2023','EP《Get Up》三主打同时进榜'],['2024','《Supernatural》《How Sweet》延续极简电子语汇']],
      al:[['2023','迷你二辑','Get Up','主打《Super Shy》《ETA》'],['2022','单曲','OMG','同名主打'],['2022','EP','New Jeans','主打《Attention》《Hype Boy》']]},
    nmixx:{type:'女团',co:'JYP 娱乐',deb:'2022-02-22',debT:'单曲《O.O》',gen:'四代',style:'MIXX POP（多类型拼接）',site:'https://nmixx.jype.com',
      tl:[['2022','2 月以《O.O》出道，主打「MIXX POP」拼接式曲风'],['2023','《Love Me Like This》起大众度提升'],['2025','迷你四辑《Fe3O4: FORWARD》确立现场型团体评价'],['2026','迷你五辑《Heavy Serenade》收录曲持续在榜']],
      al:[['2026','迷你五辑','Heavy Serenade','收录曲多首在榜'],['2023','迷你三辑','expérgo','主打《Love Me Like This》'],['2022','单曲','DICE','同名主打']]},
    hearts2hearts:{type:'女团',co:'SM 娱乐',deb:'2025-02-24',debT:'单曲《The Chase》',gen:'五代',style:'复古合成器 · 舞曲',site:'https://www.smtown.com',
      tl:[['2025','2 月以 8 人体制出道，单曲《The Chase》定调复古合成器'],['2025','《Style》延续同一质感，成为 SM 新世代核心阵容'],['2026','多首收录曲同时进入实时榜中上位圈']],
      al:[['2026','迷你二辑','Pretty Little Thing','收录曲多首在榜'],['2025','单曲','The Chase','出道曲']]},
    kiiikiii:{type:'女团',co:'Starship 娱乐',deb:'2025-03-24',debT:'单曲《I Do Me》',gen:'五代',style:'Y2K 流行 · 舞曲',site:'https://www.starship-ent.com',
      tl:[['2025','3 月以《I Do Me》出道，走清爽 Y2K 路线'],['2025','《BTG》延续同气质，与同社 IVE 形成风格互补'],['2026','收录曲稳定进入内榜']],
      al:[['2026','迷你二辑','Dancing Alone','收录曲在榜'],['2025','单曲','I Do Me','出道曲']]},
    rescene:{type:'女团',co:'THE MUZE 娱乐',deb:'2024-03-26',debT:'单曲《UhUh》',gen:'五代',style:'合成器流行 · 舞曲',
      tl:[['2024','3 月以《UhUh》出道，小型企划社出身'],['2025','《LOVE ATTACK》起在音源榜稳定上升'],['2026','《With》进入 Melon 上位圈，同日多曲同时在榜，成为年内逆袭样本']],
      al:[['2026','迷你三辑','lip bomb','主打《With》'],['2025','单曲','LOVE ATTACK','同名主打']]},
    'allday project':{type:'混声组合',co:'THE BLACK LABEL',deb:'2025-06-16',debT:'单曲《Famous》',gen:'五代',style:'嘻哈 · 舞曲 · 流行',
      tl:[['2025','6 月以混声 5 人体制出道，《Famous》以强节奏打开局面'],['2026','多首收录曲同时进入内榜，为近年少见的大型社混声企划']],
      al:[['2025','单曲','Famous','出道曲']]},
    plave:{type:'虚拟男团',co:'VLAST',deb:'2023-03-12',debT:'单曲《Wait for You》',gen:'五代',style:'流行摇滚 · 抒情',
      tl:[['2023','3 月以 5 人虚拟体制出道，真人动捕与演唱驱动'],['2024','《WAY 4 LUV》首进音源榜上位圈，证明虚拟偶像可打榜'],['2026','多首曲目同时在榜，成为虚拟艺人代表案例']],
      al:[['2025','迷你三辑','Caligo Pt.1','主打《Dash》'],['2024','单曲','WAY 4 LUV','同名主打']]},
    cortis:{type:'男团',co:'HYBE · BIGHIT MUSIC',deb:'2025',debT:'出道单曲（自写自演体制）',gen:'五代',style:'摇滚 · 嘻哈 · 流行',
      tl:[['2025','以「自写自演」乐队型偶像定位出道，成员参与词曲编曲'],['2026','收录曲持续进入内榜，为 BIGHIT 继 BTS、TXT 后的新一线布局']],
      al:[['2026','迷你二辑','Color Outside the Lines','收录曲在榜']]},
    tws:{type:'男团',co:'PLEDIS 娱乐',deb:'2024-01-22',debT:'迷你一辑《Sparkling Blue》· 主打《plot twist》',gen:'五代',style:'清新流行 · 舞曲',site:'https://www.pledis.co.kr',
      tl:[['2024','1 月以《plot twist》出道，校园氛围与易记副歌快速扩散'],['2025','《Countdown!》延续少年感路线'],['2026','收录曲稳定在榜，五代男团中大众度上升最快的一批']],
      al:[['2026','迷你四辑','play hard','收录曲在榜'],['2024','迷你一辑','Sparkling Blue','主打《plot twist》']]},
    boynextdoor:{type:'男团',co:'HYBE · KOZ',deb:'2023-05-30',debT:'单曲专辑《WHO!》· 主打《But I Like You》',gen:'五代',style:'嘻哈 · 流行 · 轻摇滚',
      tl:[['2023','5 月出道，走日常叙事与轻嘻哈路线'],['2024','《Earth, Wind & Fire》以生活化歌词获年轻听众共鸣'],['2026','《No Genre》延续自写曲目路线']],
      al:[['2026','迷你四辑','No Genre','收录曲在榜'],['2024','迷你二辑','HOW?','主打《Earth, Wind & Fire》']]},
    izna:{type:'女团',co:'WAKEONE',deb:'2024-11-25',debT:'单曲《IZNA》',gen:'五代',style:'舞曲 · R&B · 流行',
      tl:[['2024','经选秀《I-LAND 2》成团，11 月出道'],['2026','以整齐群舞与中低音声线为标识，稳定在实时榜中段']],
      al:[['2026','迷你二辑','Not Just Pretty','收录曲在榜']]},
    exo:{type:'男团',co:'SM 娱乐',deb:'2012-04-08',debT:'迷你一辑《MAMA》',gen:'三代',style:'R&B · 舞曲 · 抒情',site:'https://www.smtown.com',
      tl:[['2012','4 月中韩双队体制出道，主打《MAMA》'],['2013','正规一辑《XOXO》以《Growl》成为三代团代表作'],['2016','《Monster》《Lucky One》确立强和声与舞台标签'],['2021','特别专辑《DON’T FIGHT THE FEELING》，成员个人活动全面展开']],
      al:[['2023','正规七辑','EXIST','主打《Cream Soda》'],['2013','正规一辑','XOXO','主打《Growl》']],
      aw:['MAMA 年度专辑（2013–2016 多次）']},
    bigbang:{type:'男团',co:'YG 娱乐',deb:'2006-08-19',debT:'单曲《Lies》前后出道企划',gen:'二代',style:'嘻哈 · 舞曲 · 电子',site:'https://www.ygfamily.com',
      tl:[['2006','8 月出道，以自写曲目打破偶像范式'],['2007','《Lies》成为国民级热曲，奠定二代团代表地位'],['2015','《MADE》系列四张单曲连发，《BANG BANG BANG》全球扩散'],['2018','《봄여름가을겨울》后进入长时间空白期'],['2026','回归带动旧曲回流，多首旧作重回实时榜']],
      al:[['2022','单曲','봄여름가을겨울 (Still Life)','四人体制告别单曲'],['2016','正规三辑','MADE','收录《FANTASTIC BABY》等']],
      aw:['MAMA 年度歌手（多次）']},
    mamamoo:{type:'女团',co:'RBW',deb:'2014-06-18',debT:'迷你一辑《Hello》· 主打《Mr. Ambiguous》',gen:'三代',style:'爵士 · 放克 · R&B',
      tl:[['2014','6 月出道，以强力主唱线与爵士放克底色区分于同期女团'],['2016','《You’re the Best》首夺音源榜一位'],['2019','《gogobebe》《HIP》确立大众度'],['2021','四名成员个人活动全面展开，华莎个人成绩尤为突出']],
      al:[['2021','迷你十一辑','WAW','主打《Where Are We Now》'],['2019','正规二辑','reality in BLACK','主打《HIP》']]},
    "girls' generation":{type:'女团',co:'SM 娱乐',deb:'2007-08-05',debT:'单曲《Into the New World》',gen:'二代',style:'舞曲 · 流行 · 电子',site:'https://www.smtown.com',
      tl:[['2007','8 月以《Into the New World》出道'],['2009','《Gee》成为国民级热曲，二代女团时代起点'],['2010','日本出道，《Genie》《Oh!》持续扩张'],['2017','十周年专辑《Holiday Night》后转为个人与小分队活动']],
      al:[['2017','正规六辑','Holiday Night','主打《All Night》'],['2013','正规四辑','I Got a Boy','同名主打']]},
    'iz*one':{type:'限定女团',co:'Off The Record',deb:'2018-10-29',debT:'迷你一辑《COLOR*IZ》· 主打《La Vie en Rose》',gen:'四代',style:'舞曲 · 流行 · 电子',
      tl:[['2018','经《PRODUCE 48》成团，10 月出道'],['2019','《Violeta》《Fiesta》连续进榜'],['2021','4 月解散，成员分赴 IVE、LE SSERAFIM 等团体']],
      al:[['2020','正规一辑','One-reeler / Act IV','主打《Panorama》']]},
    'i.o.i':{type:'限定女团',co:'企划组合',deb:'2016-05-04',debT:'迷你一辑《Chrysalis》· 主打《Dream Girls》',gen:'三代',style:'舞曲 · 流行',
      tl:[['2016','经《PRODUCE 101》第一季成团，5 月出道'],['2017','1 月解散，此后多次以完整体舞台重聚'],['2026','重聚带动《갑자기》等旧曲回流']],
      al:[['2016','迷你二辑','Miss Me?','主打《Very Very Very》']]},
    got7:{type:'男团',co:'JYP 娱乐（原）· 现各自厂牌',deb:'2014-01-16',debT:'迷你一辑《Got It?》· 主打《Girls Girls Girls》',gen:'三代',style:'嘻哈 · 舞曲 · 流行',
      tl:[['2014','1 月出道，以高难度舞台与团体综艺建立认知'],['2016','《Just Right》《Hard Carry》成为代表作'],['2021','全员离开 JYP，团体名保留'],['2022','以完整体发行《GOT7》，维持团体活动']],
      al:[['2022','EP','GOT7','主打《NANANA》'],['2019','正规四辑','Call My Name','主打《You Calling My Name》']]},
    'i-dle':{type:'女团',co:'CUBE 娱乐',deb:'2018-05-02',debT:'迷你一辑《I am》· 主打《LATATA》',gen:'四代',style:'嘻哈 · 舞曲 · 摇滚',
      tl:[['2018','5 月以自作曲《LATATA》出道，田小娟担任主要制作'],['2020','《Oh my god》《DUMDi DUMDi》扩张概念范围'],['2022','《TOMBOY》成为生涯转折，横扫年榜'],['2024','《Super Lady》《Fate》延续自写自演路线']],
      al:[['2024','正规二辑','2','主打《Super Lady》'],['2022','正规一辑','I NEVER DIE','主打《TOMBOY》']],
      aw:['Melon 年榜前列· 主打《TOMBOY》《Fate》']},
    day6:{type:'乐队',co:'JYP 娱乐',deb:'2015-09-07',debT:'迷你一辑《The Day》· 主打《Congratulations》',gen:'三代',style:'摇滚 · 流行摇滚',
      tl:[['2015','9 月以乐队体制出道，全员参与演奏与创作'],['2017','《You Were Beautiful》靠口碑长期回流'],['2019','《Time of Our Life》进入音源榜前列'],['2024','《HAPPY》成为年度长跑曲']],
      al:[['2024','迷你九辑','Fourever','主打《Welcome to the Show》'],['2019','正规三辑','The Book of Us: Entropy','主打《Sweet Chaos》']]},
    ateez:{type:'男团',co:'KQ 娱乐',deb:'2018-10-24',debT:'迷你一辑《TREASURE EP.1》· 主打《Treasure》',gen:'四代',style:'嘻哈 · 电子 · 舞曲',site:'https://ateez.kqent.com',
      tl:[['2018','10 月出道，以「海盗」世界观与强表演见长'],['2019','首次世界巡演，海外体量快速扩张'],['2023','《BOUNCY》确立高密度舞台标签'],['2025','Billboard 200 首位· 主打《GOLDEN HOUR : Part.2》']],
      al:[['2025','EP','GOLDEN HOUR : Part.2','主打《Ice On My Teeth》'],['2023','EP','THE WORLD EP.2 : OUTLAW','主打《BOUNCY》']],
      aw:['Billboard 200 一位（2025）']},
    'tomorrow x together':{type:'男团',co:'HYBE · BIGHIT MUSIC',deb:'2019-03-04',debT:'迷你一辑《The Dream Chapter: STAR》· 主打《CROWN》',gen:'四代',style:'流行摇滚 · 舞曲 · 嘻哈',
      tl:[['2019','3 月出道，以青春叙事为团体主轴'],['2021','《0X1=LOVESONG》转向摇滚流行，确立舞台标签'],['2023','《Sugar Rush Ride》延续概念叙事'],['2025','巡演与专辑双线推进，海外权重上升']],
      al:[['2024','迷你七辑','The Star Chapter: SANCTUARY','主打《Over The Moon》'],['2021','正规二辑','The Chaos Chapter: FREEZE','主打《0X1=LOVESONG》']]},
    enhypen:{type:'男团',co:'HYBE · BELIFT LAB',deb:'2020-11-30',debT:'迷你一辑《BORDER : DAY ONE》· 主打《Given-Taken》',gen:'四代',style:'舞曲 · 电子 · R&B',
      tl:[['2020','经《I-LAND》成团，11 月出道'],['2021','《Drunk-Dazed》《Tamed-Dashed》完成世界观铺陈'],['2023','《Bite Me》确立暗黑概念与高完成度表演'],['2025','巡演规模扩大，海外流媒体权重高于本土实时榜']],
      al:[['2024','正规二辑','ROMANCE : UNTOLD','主打《XO (Only If You Say Yes)》'],['2023','迷你四辑','DARK BLOOD','主打《Bite Me》']]},
    akmu:{type:'兄妹二人组',co:'YG 娱乐',deb:'2014-04-07',debT:'正规一辑《PLAY》· 主打《200%》',gen:'三代',style:'民谣 · 流行 · 抒情',
      tl:[['2012','《K-Pop Star 2》优胜，签约 YG'],['2014','正规一辑《PLAY》出道，包办全部词曲'],['2019','《How Can I Love the Heartbreak》成为长期在榜国民曲'],['2021','《NEXT EPISODE》以合作曲形式扩张']],
      al:[['2021','合作专辑','NEXT EPISODE','主打《낙하》'],['2019','正规三辑','SAILING','主打《How Can I Love the Heartbreak》']]},
    iu:{type:'个人歌手 · 演员',co:'EDAM 娱乐',deb:'2008-09-18',debT:'迷你一辑《Lost and Found》· 主打《Lost Child》',gen:'二代起',style:'抒情 · 流行 · 民谣',site:'https://edam-ent.com',
      tl:[['2008','9 月以《Lost Child》出道，初期反响平淡'],['2010','《好日子》三段高音成为国民级热曲'],['2017','《Palette》《夜信》确立创作歌手身份'],['2024','《Love wins all》横扫年榜，巡演规模创个人纪录']],
      al:[['2024','迷你六辑','The Winning','主打《Love wins all》'],['2021','正规五辑','LILAC','主打《LILAC》'],['2017','正规四辑','Palette','主打《Palette》']],
      aw:['MAMA 年度歌手（多次）','Melon 年榜一位最多个人歌手之一']},
    taeyeon:{type:'个人歌手',co:'SM 娱乐',deb:'2015-10-07',debT:'迷你一辑《I》',gen:'二代 · 少女时代',style:'抒情 · 都市流行 · R&B',
      tl:[['2007','以少女时代主唱出道'],['2015','首张个人迷你专辑《I》，主打同名曲'],['2019','《Four Seasons》成为长期在榜曲'],['2022','正规三辑《INVU》确立都市流行路线']],
      al:[['2022','正规三辑','INVU','同名主打'],['2019','单曲','Four Seasons','同名主打']]},
    hwasa:{type:'个人歌手',co:'P NATION（原 RBW）',deb:'2019-02-13',debT:'单曲《멍청이 (TWIT)》',gen:'三代 · MAMAMOO',style:'流行 · R&B · 舞曲',
      tl:[['2014','以 MAMAMOO 成员出道'],['2019','个人单曲《멍청이》取得音源佳绩'],['2020','《Maria》成为全球扩散的个人代表作'],['2023','《I Love My Body》转向自我叙事']],
      al:[['2021','迷你一辑','Guilty Pleasure','主打《I’m a B》'],['2020','迷你一辑','María','主打《Maria》']]},
    jennie:{type:'个人歌手',co:'OA 娱乐',deb:'2018-11-12',debT:'单曲《SOLO》',gen:'三代 · BLACKPINK',style:'嘻哈 · 流行 · R&B',
      tl:[['2016','以 BLACKPINK 成员出道'],['2018','个人单曲《SOLO》创下女团成员个人成绩纪录'],['2023','成立个人厂牌 OA，发行《You & Me》'],['2025','正规一辑《Ruby》以密集合作曲著称']],
      al:[['2025','正规一辑','Ruby','主打《like JENNIE》'],['2018','单曲','SOLO','同名主打']]},
    'rosé':{type:'个人歌手',co:'THE BLACK LABEL',deb:'2021-03-12',debT:'单曲专辑《R》· 主打《On The Ground》',gen:'三代 · BLACKPINK',style:'流行 · 摇滚 · 抒情',
      tl:[['2016','以 BLACKPINK 成员出道'],['2021','个人专辑《R》主打《On The Ground》，创当时女团成员个人 Billboard 高位'],['2024','与 Bruno Mars 合作《APT.》成为全球现象级单曲']],
      al:[['2024','正规一辑','rosie','主打《APT.》《number one girl》'],['2021','单曲专辑','R','主打《On The Ground》']]},
    'jung kook':{type:'个人歌手',co:'HYBE · BIGHIT MUSIC',deb:'2023-07-14',debT:'单曲《Seven》',gen:'三代 · BTS',style:'流行 · R&B · 舞曲',
      tl:[['2013','以 BTS 成员出道，担任主唱'],['2023','个人单曲《Seven》登顶 Billboard Hot 100'],['2023','正规一辑《GOLDEN》发行，主打《Standing Next to You》']],
      al:[['2023','正规一辑','GOLDEN','主打《Standing Next to You》']],
      aw:['Billboard Hot 100 一位· 主打《Seven》']},
    jimin:{type:'个人歌手',co:'HYBE · BIGHIT MUSIC',deb:'2023-03-24',debT:'迷你一辑《FACE》· 主打《Like Crazy》',gen:'三代 · BTS',style:'流行 · R&B · 抒情',
      tl:[['2013','以 BTS 成员出道，担任主舞与主唱'],['2023','个人专辑《FACE》主打《Like Crazy》登顶 Billboard Hot 100'],['2024','《MUSE》延续个人叙事']],
      al:[['2024','迷你二辑','MUSE','主打《Who》']],
      aw:['Billboard Hot 100 一位· 主打《Like Crazy》']},
    'g-dragon':{type:'个人歌手 · 制作人',co:'GALAXY CORP（原 YG）',deb:'2009-08-18',debT:'正规一辑《Heartbreaker》',gen:'二代 · BIGBANG',style:'嘻哈 · 电子 · 流行',
      tl:[['2006','以 BIGBANG 队长出道，负责团体主要创作'],['2009','个人正规一辑《Heartbreaker》成为销量与话题双料焦点'],['2013','《COUP D’ETAT》确立制作人身份'],['2025','《Übermensch》发行，时隔多年回归个人活动']],
      al:[['2025','正规三辑','Übermensch','主打《TOO BAD》'],['2013','正规二辑','COUP D’ETAT','主打《Crooked》']]},
    '도경수':{type:'个人歌手 · 演员',co:'Company Soosoo',deb:'2021-07-26',debT:'迷你一辑《공감 (Empathy)》· 主打《Rose》',gen:'三代 · EXO',style:'抒情 · R&B · 民谣',
      tl:[['2012','以 EXO 成员出道，担任主唱'],['2021','个人出道专辑《공감》，主打《Rose》'],['2023','《기다림 (Expectation)》延续抒情路线']],
      al:[['2023','迷你二辑','기다림','主打《Expectation》'],['2021','迷你一辑','공감','主打《Rose》']]},
    yena:{type:'个人歌手',co:'YUEHUA 娱乐',deb:'2022-01-17',debT:'迷你一辑《ˣ‿ˣ (SMiLEY)》',gen:'四代 · IZ*ONE',style:'流行 · 摇滚 · 舞曲',
      tl:[['2018','以 IZ*ONE 成员出道'],['2022','个人出道，主打《SMiLEY》走元气流行路线'],['2023','《Hate Rodrigo》以自嘲式叙事引发讨论']],
      al:[['2023','迷你二辑','HATE XX','主打《Hate Rodrigo》'],['2022','迷你一辑','ˣ‿ˣ (SMiLEY)','同名主打']]},
    soyeon:{type:'个人歌手 · 制作人',co:'CUBE 娱乐',deb:'2018-08-14',debT:'单曲《Jelly》',gen:'四代 · (G)I-DLE',style:'嘻哈 · 舞曲',
      tl:[['2018','以 (G)I-DLE 队长出道，负责团体主要制作'],['2018','个人单曲《Jelly》发行'],['2024','个人迷你专辑《YUQ1》']],
      al:[['2024','迷你一辑','YUQ1','主打《Super Lady》个人版']]},
    '임영웅':{type:'Trot 歌手',co:'물고기뮤직',deb:'2016',debT:'单曲《미워요》',gen:'Trot',style:'Trot · 抒情',fan:'영웅시대',
      tl:[['2016','以 Trot 单曲出道，长期在地方舞台积累'],['2020','《Mr. Trot》优胜后大众度爆发'],['2021','《별빛 같은 나의 사랑아》横扫音源榜'],['2024','体育场级巡演，成为韩国演出市场票房标杆']],
      al:[['2021','正规一辑','IM HERO','主打《다시 만날 수 있을까》'],['2020','单曲','별빛 같은 나의 사랑아','同名主打']]},
    '성시경':{type:'个人歌手',co:'Jellyfish 娱乐',deb:'2001-04',debT:'正规一辑《처음처럼》',gen:'二代前',style:'抒情 · 民谣',
      tl:[['2001','以《처음처럼》出道，确立抒情声线'],['2008','《거리에서》成为长期在榜曲'],['2022','《너의 모든 순간》现场版冬季回流常态化']],
      al:[['2011','正规七辑','처음',"主打《너의 모든 순간》"],['2001','正规一辑','처음처럼','同名主打']]},
    '이무진':{type:'个人歌手',co:'BPM 娱乐',deb:'2021-05',debT:'迷你一辑《신호등》',gen:'四代',style:'民谣 · 抒情 · 摇滚',
      tl:[['2020','《Sing Again》出身进入大众视野'],['2021','《신호등》成为年度长跑热曲'],['2023','《Ordinary Confession》延续叙事型写作']],
      al:[['2023','迷你二辑','Ordinary Confession','主打《Ordinary Confession》'],['2021','迷你一辑','신호등','同名主打']]},
    '최유리':{type:'个人歌手',co:'이니셜뮤직',deb:'2020',debT:'单曲《동그라미》前后',gen:'四代',style:'民谣 · 独立流行',
      tl:[['2020','以独立创作歌手身份开始发表作品'],['2022','《동그라미》被大量翻唱，进入大众视野'],['2024','OST 与专辑双线推进，冬季回流明显']],
      al:[['2024','正规一辑','너의 바다','主打《너의 바다》']]},
    '카더가든':{type:'个人歌手',co:'어뮤즈',deb:'2013',debT:'单曲《Home》前后',gen:'三代',style:'R&B · 抒情 · 民谣',
      tl:[['2013','以创作歌手身份出道'],['2019','《Home》成为长期在榜曲'],['2023','OST 与个人作品并行，冬季回流稳定']],
      al:[['2022','正规二辑','Harmony','主打《Good Night》']]},
    '10cm':{type:'个人企划',co:'MAGIC STRAWBERRY SOUND',deb:'2010',debT:'单曲《아메리카노》',gen:'二代后',style:'民谣 · 吉他流行',
      tl:[['2010','以《아메리카노》出道，成为独立流行代表作'],['2017','转为权正烈一人体制'],['2023','《봄이 오면》等曲目季节回流稳定']],
      al:[['2019','正规五辑','5.0','主打《However》']]},
    crush:{type:'个人歌手',co:'Amoeba Culture',deb:'2012',debT:'单曲《Red Dress》',gen:'三代',style:'R&B · 嘻哈',
      tl:[['2012','以《Red Dress》出道'],['2016','《Don’t Forget》成为 R&B 代表作'],['2020','《Ohio》与多组偶像合作，扩大大众度']],
      al:[['2020','正规二辑','with HER','主打《Ohio》']]},
    '로이킴':{type:'个人歌手',co:'Stone Music',deb:'2012',debT:'《Superstar K4》优胜后出道',gen:'三代',style:'民谣摇滚 · 抒情',
      tl:[['2012','《Superstar K4》优胜'],['2013','《Love Love Love》走红'],['2020','《그때 헤어지면 돼》长期在榜']],
      al:[['2017','正规三辑','개화기','主打《그때 헤어지면 돼》']]},
    '박재정':{type:'个人歌手',co:'Romantic Factory',deb:'2013',debT:'单曲《눈, 코, 입》翻唱',gen:'三代',style:'抒情 · R&B',
      tl:[['2013','以《K-Pop Star》出身进入歌坛'],['2014','《눈, 코, 입》翻唱走红'],['2022','《만약에》成为长期在榜曲']],
      al:[['2022','迷你一辑','만약에','同名主打']]},
    '김나영':{type:'个人歌手',co:'CJ ENM',deb:'2012',debT:'单曲《그대라는 시》前后',gen:'三代',style:'抒情 · OST',
      tl:[['2012','以抒情歌手身份出道'],['2019','《그대라는 시》OST 成为现象级长跑曲'],['2023','冬季与离别主题 OST 持续在榜']],
      al:[['2020','迷你一辑','Taste of Love','主打《그대라는 시》']]},
    '다비치':{type:'二人组',co:'WAKEONE',deb:'2008-02',debT:'正规一辑《Amaranth》· 主打《미워도 사랑하니까》',gen:'二代',style:'抒情 · OST',
      tl:[['2008','2 月出道，以双主唱配置确立「信听」标签'],['2015','《이 사랑》成为长期在榜 OST'],['2023','电视剧 OST 与个人活动并行']],
      al:[['2019','迷你六辑','DAVICHI 6','主打《너에게 못했던 내 마지막 말은》']]},
    '멜로망스':{type:'二人组',co:'MINE FIELD',deb:'2015',debT:'单曲《선물》',gen:'三代',style:'钢琴抒情 · 和声',
      tl:[['2015','以《선물》出道'],['2017','《선물》逆袭成为婚礼与告白场景国民曲'],['2020','《동화》延续钢琴抒情路线']],
      al:[['2018','正规二辑','The Fairy Tale','主打《동화》']]},
    '김호중':{type:'Trot 歌手',co:'생각엔터테인먼트',deb:'2020',debT:'《Mr. Trot》出身',gen:'Trot',style:'Trot · 美声跨界',fan:'아리스',
      tl:[['2020','《Mr. Trot》出身，以美声与 Trot 融合打开知名度'],['2021','正规一辑《The Classic Album》'],['2023','舞台剧与个人演唱会并行']],
      al:[['2021','正规一辑','The Classic Album','主打《별빛 같은 나의 사랑아》']]},
    woodz:{type:'个人歌手 · 制作人',co:'EDAM 娱乐',deb:'2020-06',debT:'迷你一辑《EQUAL》',gen:'四代 · UNIQ',style:'摇滚 · R&B · 流行',
      tl:[['2014','以中韩男团 UNIQ 出道'],['2020','个人出道，专辑《EQUAL》'],['2023','《OO-LI》确立摇滚流行路线']],
      al:[['2023','迷你五辑','OO-LI','主打《Journey》'],['2020','迷你一辑','EQUAL','主打《Love Me Harder》']]},
    '머무르':{type:'AI 声乐企划',co:'글로리웨이브 사운드（发行：OGQ 블렌딩）',deb:'2026',debT:'单曲《꿈꾸던 어른이 되었나요?》（2026-06-23）',gen:'2026',style:'独立摇滚 · 现代摇滚 · 抒情摇滚',
      tl:[['2026','由作曲团队 Glorywave（이용석、최성혁）企划，5–8 月连续发表多首单曲'],['2026','6 月 23 日《꿈꾸던 어른이 되었나요?》发行，作词作曲与整体制作由企划方完成，演唱声部由 Suno AI 生成'],['2026','该曲在 Melon 最高第 18 位，随后进入内榜前列，并在 SBS《人气歌谣》取得一位'],['2026','企划方公开表示「AI 是现代乐器」，后续作品加入真实演奏与和声']],
      al:[['2026','单曲','꿈꾸던 어른이 되었나요?','摇滚/金属分类，发行：OGQ'],['2026','单曲','쉬었음 청년','后续单曲'],['2026','单曲','내 사랑은 길고양이 같아','后续单曲']]},
    '황가람':{type:'个人歌手',co:'Double X Entertainment（JMG）',deb:'2011',debT:'混声二重唱 NADV EP《Memory》',gen:'2010s',style:'抒情 · Trot 跨界',
      tl:[['2011','与 여행스케치 李善雅组成 NADV，发行 EP《Memory》'],['2020','加入乐队 Pinocchio 担任客席主唱'],['2024','《나는 반딧불》在六大音源榜登顶，成为国民级抒情曲'],['2025','获首尔歌谣大赏抒情奖、Hanteo Music Awards 特别奖']],
      al:[['2024','单曲','나는 반딧불','六大榜一位，累计流媒体破亿'],['2021','单曲','벌써 그립다','个人代表抒情曲']],
      aw:['第34届首尔歌谣大赏 抒情奖','2025 Hanteo Music Awards 特别奖（翻唱）']},
    '이창섭':{type:'个人歌手 · 音乐剧演员',co:'CUBE 娱乐',deb:'2024',debT:'个人正规一辑《1991》',gen:'三代 · BTOB',style:'抒情 · 摇滚',
      tl:[['2012','以 BTOB 成员出道，担任主唱'],['2024','个人正规一辑《1991》，以摇滚抒情路线单飞'],['2025','音乐剧与个人演唱会并行']],
      al:[['2024','正规一辑','1991','主打《천상연》']]},
    '강다니엘':{type:'个人歌手',co:'ARA 娱乐',deb:'2019-07-25',debT:'迷你一辑《color on me》',gen:'四代 · Wanna One',style:'舞曲 · R&B · 流行',
      tl:[['2017','以 Wanna One 成员出道'],['2019','个人出道，迷你一辑《color on me》'],['2022','正规一辑《The Story》'],['2024','《ACT》转向更成熟的舞台叙事']],
      al:[['2024','EP','ACT','主打《Electric》'],['2022','正规一辑','The Story','主打《Upside Down》']]},
    'mariah carey':{type:'个人歌手',co:'Columbia / Epic（美国）',deb:'1990',debT:'同名出道专辑',style:'流行 · R&B · 圣诞',
      tl:[['1990','同名专辑出道，创下连续五支单曲登顶纪录'],['1994','《All I Want for Christmas Is You》发行'],['2019','该曲首度登顶 Billboard Hot 100，历时 25 年'],['2020s','每年 12 月固定回流全球榜单']],
      al:[['1994','圣诞专辑','Merry Christmas','收录《All I Want for Christmas Is You》']],
      aw:['Billboard Hot 100 一位 19 首']},
    'ariana grande':{type:'个人歌手',co:'Republic Records（美国）',deb:'2013',debT:'正规一辑《Yours Truly》',style:'流行 · R&B',
      tl:[['2013','《Yours Truly》出道，主打《The Way》'],['2018','《thank u, next》创流媒体纪录'],['2024','《eternal sunshine》延续高位成绩']],
      al:[['2024','正规七辑','eternal sunshine','主打《yes, and?》']]},
    'bruno mars':{type:'个人歌手 · 制作人',co:'Atlantic Records（美国）',deb:'2010',debT:'EP《It’s Better If You Don’t Understand》',style:'放克 · 灵魂 · 流行',
      tl:[['2010','《Just the Way You Are》全球走红'],['2014','《Uptown Funk》成为十年代表单曲'],['2024','与 Rosé 合作《APT.》全球爆红']],
      al:[['2016','正规三辑','24K Magic','主打《24K Magic》']],
      aw:['格莱美多项获奖']},
    'the weeknd':{type:'个人歌手',co:'XO / Republic（加拿大）',deb:'2011',debT:'混音带三部曲',style:'R&B · 合成器流行',
      tl:[['2011','以混音带三部曲出道'],['2015','《Beauty Behind the Madness》主流突破'],['2020','《Blinding Lights》成为 Billboard 历史最长在榜曲之一']],
      al:[['2020','正规四辑','After Hours','主打《Blinding Lights》']]},
    'justin bieber':{type:'个人歌手',co:'Def Jam（加拿大）',deb:'2009',debT:'EP《My World》',style:'流行 · R&B',
      tl:[['2009','《My World》出道'],['2015','《Purpose》完成成年转型'],['2021','《Peaches》再度全球走红']],
      al:[['2021','正规六辑','Justice','主打《Peaches》']]},
    'sia':{type:'个人歌手',co:'Monkey Puzzle / RCA（澳大利亚）',deb:'1997',debT:'专辑《OnlySee》',style:'流行 · 电子',
      tl:[['1997','首张专辑《OnlySee》'],['2014','《Chandelier》全球突破，确立「遮脸」视觉'],['2017','圣诞专辑《Everyday Is Christmas》成为年末固定曲目']],
      al:[['2017','圣诞专辑','Everyday Is Christmas','收录《Snowman》']]},
    'ed sheeran':{type:'个人歌手',co:'Asylum / Atlantic（英国）',deb:'2011',debT:'EP《No. 5 Collaborations Project》',style:'民谣流行 · 创作歌手',
      tl:[['2011','独立 EP 后被签约，首专《+》'],['2017','《÷》成为全球销量年冠'],['2023','《-》转向减法式编曲']],
      al:[['2017','正规三辑','÷','主打《Shape of You》']]},
    'olivia rodrigo':{type:'个人歌手',co:'Geffen Records（美国）',deb:'2021',debT:'正规一辑《SOUR》',style:'流行摇滚 · 创作歌手',
      tl:[['2021','《SOUR》与《drivers license》全球爆红'],['2023','《GUTS》转向摇滚编制'],['2025','巡演规模扩至体育场级']],
      al:[['2023','正规二辑','GUTS','主打《vampire》']]},
    'billie eilish':{type:'个人歌手',co:'Darkroom / Interscope（美国）',deb:'2016',debT:'单曲《Ocean Eyes》',style:'另类流行 · 电子',
      tl:[['2016','《Ocean Eyes》网络走红'],['2019','首专《WHEN WE ALL FALL ASLEEP》横扫格莱美'],['2024','《HIT ME HARD AND SOFT》延续低语式制作']],
      al:[['2024','正规三辑','HIT ME HARD AND SOFT','主打《BIRDS OF A FEATHER》']]},
    'dua lipa':{type:'个人歌手',co:'Warner Records（英国）',deb:'2017',debT:'同名正规一辑《Dua Lipa》',style:'迪斯科流行 · 电子',
      tl:[['2017','同名专辑出道，《New Rules》全球走红'],['2020','《Future Nostalgia》确立复古迪斯科路线'],['2024','《Radical Optimism》']],
      al:[['2020','正规二辑','Future Nostalgia','主打《Levitating》']]},
    'charlie puth':{type:'个人歌手',co:'Atlantic Records（美国）',deb:'2015',debT:'单曲《Marvin Gaye》',style:'流行 · R&B',
      tl:[['2015','《See You Again》全球爆红'],['2018','《Voicenotes》'],['2022','《CHARLIE》']],
      al:[['2022','正规三辑','CHARLIE','主打《Light Switch》']]},
    'wham!':{type:'二人组',co:'Columbia / Epic（英国）',deb:'1981',debT:'单曲《Wham Rap!》',style:'流行 · 放克',
      tl:[['1981','George Michael 与 Andrew Ridgeley 组成'],['1984','《Last Christmas》发行'],['1986','解散，曲目成为每年 12 月固定回流单曲']],
      al:[['1984','专辑','Make It Big','收录《Last Christmas》']]},
    'kelly clarkson':{type:'个人歌手',co:'Atlantic Records（美国）',deb:'2003',debT:'正规一辑《Thankful》',style:'流行摇滚 · 流行',
      tl:[['2002','《American Idol》第一季优胜'],['2004','《Since U Been Gone》确立强力流行路线'],['2010s','转向电视主持与节日歌单常驻']],
      al:[['2011','正规五辑','Stronger','主打《Stronger (What Doesn’t Kill You)》']]},
    'don toliver':{type:'个人歌手',co:'Cactus Jack / Atlantic（美国）',deb:'2018',debT:'混音带《Donny Womack》',style:'旋律说唱 · 氛围 R&B',
      tl:[['2018','签约 Cactus Jack，发行混音带'],['2020','《Heaven or Hell》'],['2024','《HARDSTONE PSYCHO》与多组 K-POP 艺人合作']],
      al:[['2024','正规专辑','HARDSTONE PSYCHO','收录多首合作曲']]},
    'back number':{type:'乐队',co:'Universal Sigma（日本）',deb:'2011',debT:'单曲《はなびな》',style:'抒情摇滚',
      tl:[['2004','乐队组建，2011 年主流出道'],['2015','《クリスマスソング》成为冬季固定曲'],['2020s','持续为日剧与电影提供主题曲']],
      al:[['2015','专辑','シャンデリア','收录《クリスマスソング》']]},
    'kenshi yonezu':{type:'个人歌手 · 制作人',co:'Sony Music（日本）',deb:'2012',debT:'专辑《diorama》',style:'另类摇滚 · 电子',
      tl:[['2009','以 Vocaloid 制作人 Hachi 身份活动'],['2012','以本名发行《diorama》'],['2018','《Lemon》成为日本现象级单曲']],
      al:[['2018','专辑','BOOTLEG','收录《Lemon》']]},
    'izna':{type:'女团',co:'WAKEONE',deb:'2024-11-25',debT:'单曲《IZNA》',gen:'五代',style:'舞曲 · R&B · 流行',
      tl:[['2024','经选秀《I-LAND 2》成团，11 月出道'],['2026','以整齐群舞与中低音声线为标识，稳定在实时榜中段']],
      al:[['2026','迷你二辑','Not Just Pretty','收录曲在榜']]},
  };
/* ==== 成员细节（生日 / 队内担当 / 国籍，取自公开资料，未核实者留空） ==== */
  const MEMX={
    lily:{zh:'',b:'2002-10-17',pos:'主唱',nat:'澳大利亚（韩裔）'},
    haewon:{zh:'吴海嫄',b:'2003-02-25',pos:'队长 · 主唱',nat:'韩国'},
    sullyoon:{zh:'薛仑娥',b:'2004-01-26',pos:'主唱 · 门面',nat:'韩国'},
    bae:{zh:'裴真率',b:'2004-12-28',pos:'领唱',nat:'韩国'},
    jiwoo:{zh:'金智友',b:'2005-04-13',pos:'主 Rapper · 领舞',nat:'韩国'},
    kyujin:{zh:'张圭珍',b:'2006-05-26',pos:'主舞 · 忙内',nat:'韩国'},
    rm:{zh:'金南俊',b:'1994-09-12',pos:'队长 · 主 Rapper',nat:'韩国'},
    jin:{zh:'金硕珍',b:'1992-12-04',pos:'副唱 · 门面',nat:'韩国'},
    suga:{zh:'闵玧其',b:'1993-03-09',pos:'主 Rapper',nat:'韩国'},
    'j-hope':{zh:'郑号锡',b:'1994-02-18',pos:'主舞 · Rapper',nat:'韩国'},
    jimin:{zh:'朴智旻',b:'1995-10-13',pos:'主唱 · 主舞',nat:'韩国'},
    v:{zh:'金泰亨',b:'1995-12-30',pos:'副唱 · 门面',nat:'韩国'},
    'jung kook':{zh:'田柾国',b:'1997-09-01',pos:'主唱 · 忙内',nat:'韩国'},
    jisoo:{zh:'金智秀',b:'1995-01-03',pos:'副唱 · 门面',nat:'韩国'},
    jennie:{zh:'金珍妮',b:'1996-01-16',pos:'主 Rapper · 副唱',nat:'韩国'},
    'rosé':{zh:'朴彩英',b:'1997-02-11',pos:'主唱 · 主舞',nat:'韩国 / 新西兰'},
    lisa:{zh:'',b:'1997-03-27',pos:'主舞 · Rapper',nat:'泰国'},
    karina:{zh:'柳智敏',b:'2000-04-11',pos:'队长 · 主舞 · Rapper',nat:'韩国'},
    giselle:{zh:'',b:'2000-10-30',pos:'Rapper',nat:'日本'},
    winter:{zh:'金旼炡',b:'2001-01-01',pos:'主唱 · 主舞',nat:'韩国'},
    ningning:{zh:'宁艺卓',b:'2002-10-23',pos:'主唱 · 忙内',nat:'中国'},
    gaeul:{zh:'金秋天',b:'2002-09-24',pos:'主 Rapper',nat:'韩国'},
    yujin:{zh:'安宥真',b:'2003-09-01',pos:'队长 · 副唱',nat:'韩国'},
    rei:{zh:'直井怜',b:'2004-02-03',pos:'Rapper',nat:'日本'},
    wonyoung:{zh:'张元英',b:'2004-08-31',pos:'副唱 · 门面',nat:'韩国'},
    liz:{zh:'金智媛',b:'2004-11-21',pos:'主唱',nat:'韩国'},
    leeseo:{zh:'李瑞',b:'2007-02-21',pos:'副唱 · 忙内',nat:'韩国'},
    yunah:{zh:'卢玧我',b:'2004-01-16',pos:'队长 · 主唱',nat:'韩国'},
    minju:{zh:'朴慜柱',b:'2004-05-11',pos:'副唱',nat:'韩国'},
    moka:{zh:'境萌花',b:'2004-10-08',pos:'副唱',nat:'日本'},
    wonhee:{zh:'李沅禧',b:'2007-06-26',pos:'副唱 · 门面',nat:'韩国'},
    iroha:{zh:'外园彩羽',b:'2008-02-04',pos:'主舞 · 忙内',nat:'日本'},
    minji:{zh:'金敏智',b:'2004-05-07',pos:'队长 · 副唱',nat:'韩国'},
    hanni:{zh:'范玉欣',b:'2004-10-06',pos:'副唱',nat:'澳大利亚（越南裔）'},
    danielle:{zh:'丹妮尔',b:'2005-04-11',pos:'副唱',nat:'澳大利亚（韩裔）'},
    haerin:{zh:'姜谐潾',b:'2006-05-15',pos:'副唱',nat:'韩国'},
    hyein:{zh:'李惠仁',b:'2008-04-21',pos:'副唱 · 忙内',nat:'韩国'},
    solar:{zh:'金容仙',b:'1991-02-21',pos:'队长 · 主唱',nat:'韩国'},
    moonbyul:{zh:'文星伊',b:'1992-12-22',pos:'主 Rapper',nat:'韩国'},
    wheein:{zh:'丁辉人',b:'1995-04-17',pos:'主唱',nat:'韩国'},
    hwasa:{zh:'安惠真',b:'1995-07-23',pos:'主唱 · Rapper',nat:'韩国'},
    'g-dragon':{zh:'权志龙',b:'1988-08-18',pos:'队长 · 主 Rapper',nat:'韩国'},
    taeyang:{zh:'东永裴',b:'1988-05-18',pos:'主唱',nat:'韩国'},
    daesung:{zh:'姜大声',b:'1989-04-26',pos:'主唱',nat:'韩国'},
    xiumin:{zh:'金珉锡',b:'1990-03-26',pos:'副唱',nat:'韩国'},
    suho:{zh:'金俊勉',b:'1991-05-22',pos:'队长 · 主唱',nat:'韩国'},
    lay:{zh:'张艺兴',b:'1991-10-07',pos:'主舞',nat:'中国'},
    baekhyun:{zh:'边伯贤',b:'1992-05-06',pos:'主唱',nat:'韩国'},
    chen:{zh:'金钟大',b:'1992-09-21',pos:'主唱',nat:'韩国'},
    chanyeol:{zh:'朴灿烈',b:'1992-11-27',pos:'主 Rapper',nat:'韩国'},
    'd.o.':{zh:'都敬秀',b:'1993-01-12',pos:'主唱',nat:'韩国'},
    kai:{zh:'金钟仁',b:'1994-01-14',pos:'主舞 · 门面',nat:'韩国'},
    sehun:{zh:'吴世勋',b:'1994-04-12',pos:'副 Rapper · 忙内',nat:'韩国'},
    miyeon:{zh:'赵美延',b:'1997-01-31',pos:'主唱 · 门面',nat:'韩国'},
    minnie:{zh:'',b:'1997-10-23',pos:'主唱',nat:'泰国'},
    soyeon:{zh:'田小娟',b:'1998-08-26',pos:'队长 · 主 Rapper · 制作',nat:'韩国'},
    yuqi:{zh:'宋雨琦',b:'1999-09-23',pos:'副唱 · 舞',nat:'中国'},
    shuhua:{zh:'叶舒华',b:'2000-01-06',pos:'副唱 · 忙内',nat:'中国台湾'},
    soobin:{zh:'崔秀彬',b:'2000-12-05',pos:'队长 · 副唱',nat:'韩国'},
    yeonjun:{zh:'崔然竣',b:'1999-09-13',pos:'主舞 · Rapper',nat:'韩国'},
    beomgyu:{zh:'崔范圭',b:'2001-03-13',pos:'副唱',nat:'韩国'},
    taehyun:{zh:'姜太显',b:'2002-02-05',pos:'主唱',nat:'韩国'},
    'huening kai':{zh:'',b:'2002-08-14',pos:'副唱 · 忙内',nat:'韩国（巴西裔）'},
    jungwon:{zh:'梁祯元',b:'2004-02-09',pos:'队长 · 主唱',nat:'韩国'},
    heeseung:{zh:'李熙胜',b:'2001-10-15',pos:'主唱',nat:'韩国'},
    jay:{zh:'朴综星',b:'2002-04-20',pos:'主 Rapper',nat:'韩国 / 美国'},
    jake:{zh:'',b:'2002-11-15',pos:'副唱',nat:'澳大利亚'},
    sunghoon:{zh:'朴成焄',b:'2002-12-08',pos:'副唱 · 门面',nat:'韩国'},
    sunoo:{zh:'金善禹',b:'2003-06-24',pos:'副唱',nat:'韩国'},
    'ni-ki':{zh:'',b:'2005-12-09',pos:'主舞 · 忙内',nat:'日本'},
    hongjoong:{zh:'金弘中',b:'1998-11-07',pos:'队长 · 主 Rapper',nat:'韩国'},
    seonghwa:{zh:'朴星和',b:'1998-04-03',pos:'副唱 · 门面',nat:'韩国'},
    yunho:{zh:'郑允浩',b:'1999-03-23',pos:'主舞',nat:'韩国'},
    yeosang:{zh:'姜吕尚',b:'1999-06-15',pos:'副唱 · 门面',nat:'韩国'},
    san:{zh:'崔伞',b:'1999-07-10',pos:'主舞 · 副唱',nat:'韩国'},
    mingi:{zh:'宋旻琦',b:'1999-08-09',pos:'主 Rapper',nat:'韩国'},
    wooyoung:{zh:'郑友荣',b:'1999-11-26',pos:'主舞 · 副唱',nat:'韩国'},
    jongho:{zh:'崔钟浩',b:'2000-10-12',pos:'主唱 · 忙内',nat:'韩国'},
    'jay b':{zh:'林在范',b:'1994-01-06',pos:'队长 · 主唱',nat:'韩国'},
    mark:{zh:'段宜恩',b:'1993-09-04',pos:'Rapper · 门面',nat:'美国（中国台湾裔）'},
    jackson:{zh:'王嘉尔',b:'1994-03-28',pos:'Rapper',nat:'中国香港'},
    jinyoung:{zh:'朴珍荣',b:'1994-09-22',pos:'副唱 · 演员',nat:'韩国'},
    youngjae:{zh:'崔荣宰',b:'1996-09-17',pos:'主唱',nat:'韩国'},
    bambam:{zh:'',b:'1997-05-02',pos:'Rapper',nat:'泰国'},
    yugyeom:{zh:'金有谦',b:'1997-11-17',pos:'主舞 · 忙内',nat:'韩国'},
    taeyeon:{zh:'金泰妍',b:'1989-03-09',pos:'队长 · 主唱',nat:'韩国'},
    sunny:{zh:'李顺圭',b:'1989-05-15',pos:'副唱',nat:'韩国'},
    tiffany:{zh:'',b:'1989-08-01',pos:'副唱',nat:'美国'},
    hyoyeon:{zh:'金孝渊',b:'1989-09-22',pos:'主舞 · Rapper',nat:'韩国'},
    yuri:{zh:'权俞利',b:'1989-12-05',pos:'副唱 · 舞',nat:'韩国'},
    sooyoung:{zh:'崔秀英',b:'1990-02-10',pos:'副唱',nat:'韩国'},
    yoona:{zh:'林允儿',b:'1990-05-30',pos:'副唱 · 门面',nat:'韩国'},
    seohyun:{zh:'徐珠贤',b:'1991-06-28',pos:'主唱 · 忙内',nat:'韩国'},
    sungjin:{zh:'朴晟镇',b:'1993-01-16',pos:'队长 · 主唱',nat:'韩国'},
    'young k':{zh:'姜永晛',b:'1993-12-19',pos:'贝斯 · 主唱',nat:'韩国'},
    wonpil:{zh:'金元弼',b:'1994-04-28',pos:'键盘 · 副唱',nat:'韩国'},
    dowoon:{zh:'尹度云',b:'1995-08-25',pos:'鼓 · 忙内',nat:'韩国'},
    sakura:{zh:'宫胁咲良',b:'1998-03-19',pos:'副唱',nat:'日本'}
  };
  const _exHit=b=>{let e=null;(b.keys||[]).forEach(k=>{if(!e)e=EXM.get(_exk(k))||null;});return e;};
  BIO_RAW.forEach(b=>{ const e=_exHit(b); if(e){ if(e.keys2) b.keys=(b.keys||[]).concat(e.keys2); Object.assign(b,e); } });
  BIO_RAW.forEach(b=>{ (b.keys||[]).forEach(k=>BIOM.set(String(k).toLowerCase().trim(),b)); });
  const bioOf=name=>BIOM.get(_ak(name))||BIOM.get(_nm(name))||null;
  function aliasesOf(name){
    const b=bioOf(name), set=new Set([_ak(name),_nm(name)]);
    if(b) (b.keys||[]).forEach(k=>set.add(String(k).toLowerCase().trim()));
    return [...set].filter(x=>x&&x.length>1);
  }

const ABC=new Map();
function nameVariants(name){
  const ak=_ak(name), set=new Set([name]);
  S.tabs.forEach(t=>t.rows.forEach(r=>{ if(_ak(r.artist)===ak) set.add(r.artist); }));
  (S.matrix||[]).forEach(m=>{ if(_ak(m.name)===ak) set.add(m.name); });
  const b=bioOf(name); if(b) (b.keys||[]).forEach(k=>set.add(/^[\x00-\x7F]+$/.test(k)?k.toUpperCase():k));
  return [...set].filter(Boolean);
}
    const SONG_AL={
    "연애의조건":["Love Options", "恋爱条件"],
    "꿈꾸던어른이되었나요":["The Adult I Dreamed Of", "曾梦想成为的大人"],
    "체포하겠어":["You're Under Arrest", "Arrest Me", "要逮捕你"],
    "생각을멈추다보면":["When I Stop Thinking", "停下思绪时"],
    "퇴사할게여":["I Will Quit My Job", "我要辞职"],
    "갑자기":["Suddenly", "突然"],
    "삐그덕":["Squeak", "吱呀作响"],
    "만찬가":["Banquet Song", "晚宴歌"],
    "어떻게이별까지사랑하겠어널사랑하는거지":["How Can I Love You Until Parting", "怎么能爱到离别"],
    "외사랑":["Unrequited Love", "单恋"],
    "너의모든순간":["Every Moment of You", "你的每一瞬间"],
    "사랑하게될거야":["You Will Fall in Love", "总会爱上你"],
    "내게사랑이뭐냐고물어본다면":["If You Ask Me What Love Is", "如果问我爱情是什么"],
    "기쁨슬픔아름다운마음":["Joy Sorrow Beautiful Heart", "喜悦悲伤美丽的心"],
    "첫눈":["First Snow", "初雪"],
    "봄내음보다너를":["You More Than Spring Scent", "你胜过春的气息"],
    "어제보다슬픈오늘":["Sadder Today Than Yesterday", "比昨天更悲伤的今天"],
    "타임캡슐":["Time Capsule", "时间胶囊"],
    "캐치캐치":["Catch Catch", "抓住抓住"],
    "천상연":["Cheonsangyeon", "天上缘"],
    "봄날":["Spring Day", "春日"],
    "봄날에":["Spring Day", "春日"],
    "작은것들을위한시feathalsey":["Boy With Luv", "为微小事物写的诗"],
    "dynamite":["Dynamite", "炸药"]
  };
  const _fold=s=>String(s||'').toLowerCase().normalize('NFKC')
    .replace(/[（(][^)）]*[)）]/g,' ')
    .replace(/[\u2018\u2019'’`´"]/g,'')
    .replace(/[^\p{L}\p{N}]+/gu,'');
  const FAN={'aespa': 'MY', 'ive': 'DIVE', 'nmixx': 'NSWER', 'illit': 'GLLIT', 'rescene': 'REMINE', 'hearts2hearts': 'S2U', 'kiiikiii': 'TiiiKiii', 'alldayproject': 'DAY ONE', 'plave': 'PLLI（噗哩）', 'cortis': 'COER', 'tws': '42（SAI）', 'boynextdoor': 'ONEDOOR', 'bigbang': 'V.I.P', 'bts': 'ARMY（阿米）', 'blackpink': 'BLINK', 'exo': 'EXO-L', 'newjeans': 'Bunnies（버니즈）', 'akmu': 'AKKADEMY', 'day6': 'My Day', 'ateez': 'ATINY', 'tomorrowxtogether': 'MOA', 'enhypen': 'ENGENE', 'got7': 'IGOT7（AHGASE）', 'i-dle': 'NEVERLAND', 'hwasa': 'Moomoo（무무）', 'taeyeon': 'SONE（소원）', 'rosé': 'BLINK', 'jennie': 'BLINK', 'jungkook': 'ARMY', 'jimin': 'ARMY', 'g-dragon': 'V.I.P', '도경수': 'EXO-L', '진영': 'IGOT7', 'yena': 'Jigumi（지구미）', 'soyeon': 'NEVERLAND', '이찬혁': 'AKKADEMY', '이수현': 'AKKADEMY', 'iu': 'Uaena（유애나）', '임영웅': '영웅시대（Hero Generation）', '김호중': 'ARIS（아리스）', 'epikhigh': 'High Skool（하이스쿨）', '다비치': 'DAVICHI CHORD', 'mariahcarey': 'Lambs（램스）', 'arianagrande': 'Arianators', 'ladygaga': 'Little Monsters', 'bruno': 'Hooligans', 'brunomars': 'Hooligans', 'izna': 'naya', 'wham!': 'Wham! fans'};
  const FANX=new Map(); Object.keys(FAN).forEach(k=>{FANX.set(k,FAN[k]);FANX.set(_fold(k),FAN[k]);});
  function fanOf(name){ const b=bioOf(name); const cands=[name].concat(b&&b.keys?b.keys:[]);
    for(const c of cands){ const v=FANX.get(_fold(c))||FANX.get(String(c).toLowerCase()); if(v) return v; } return ''; }
  const _sub=(q,t)=>{ if(!q||!t) return false; let i=0; for(const c of t){ if(c===q[i]){ i++; if(i===q.length) return true; } } return false; };
  const _ALC=new Map();
  function songAliases(t){
    const k=_fold(String(t||'').replace(/[（(][^)）]*[)）]/g,''));
    if(_ALC.has(k)) return _ALC.get(k);
    const out=[String(t||''), String(t||'').replace(/[（(][^)）]*[)）]/g,'')];
    if(SONG_AL[k]) out.push(...SONG_AL[k]);
    _ALC.set(k,out); return out;
  }
  /* 单条字符串打分：3=连续命中 2=跳字模糊 */
  function _s1(alias,q){
    const f=_fold(alias);
    if(!f) return 0;
    if(f.includes(q)) return 3;
    if(q.length>=3 && _sub(q,f)) return 2;
    return 0;
  }
  /* 一组别名打分 */
  function _scr(aliases,q){
    if(!q) return 0; let best=0;
    const toks=String(q).split(/\s+/).filter(Boolean);
    for(const a of aliases){ const s=_s1(a,q); if(s>best) best=s; if(best===3) return 3; }
    if(toks.length>1 && toks.every(t=>aliases.some(a=>_fold(a).includes(_fold(t))))) return 2.5;
    return best;
  }
  function artistAliases(name){ return String(aliasBlob(name)).split(' ').concat([name, cleanArtist(name)]); }
  function rowScore(r,qRaw){
    const s1=_scr(songAliases(r.title),qRaw), s2=_scr(artistAliases(r.artist),qRaw);
    return Math.max(s1,s2);
  }
function aliasBlob(name){
  const ak=_ak(name);
  if(ABC.has(ak)) return ABC.get(ak);
  const set=new Set(aliasesOf(name));
  nameVariants(name).forEach(v=>set.add(_nm(v)));
  const b=bioOf(name);
  if(b){
    if(b.zh) set.add(_nm(b.zh));
    (b.aka||[]).forEach(a=>set.add(_nm(a)));
    if(b.members) String(b.members).split(/[、·,，\/]/).forEach(m=>{const s=_nm(m).replace(/（.*?）/g,'').trim(); if(s) set.add(s);});
  }
  const blob=[...set].filter(Boolean).join(' ');
  ABC.set(ak,blob); return blob;
}

const _nm=s=>String(s||'').toLowerCase().trim();
const _ak=s=>_nm(s).replace(/\(.*?\)/g,'').replace(/\s+/g,' ').trim();
function findSongRow(title,artist){
  const tq=_nm(pickQuote(title)).replace(/\s+/g,' '), ak=artist?_ak(artist):'';
  let loose=null;
  for(const tb of S.tabs) for(const r of tb.rows){
    const rt=_nm(r.title).replace(/\s+/g,' ');
    const same=!ak||_ak(r.artist)===ak;
    if(same&&rt===tq) return r;
    if(same&&!loose&&(rt.includes(tq)||tq.includes(rt))) loose=r;
  }
  return loose;
}
function sgLink(label,title,artist,cls){
  const r=findSongRow(title,artist);
  if(!r) return esc(label);
  return `<span class="alink slink ${cls||''}" data-song="${esc(r.title)}" data-sartist="${esc(r.artist)}" title="查看曲目详情">${esc(label)}</span>`;
}

/* 分块渐显：滚动到视口内才逐块淡入（跳转后同样触发） */
(function(){
  const secs=[...document.querySelectorAll('section.reveal')];
  secs.forEach(s=>{
    s.classList.add('rev');
    [...s.children].forEach((c,i)=>c.style.setProperty('--d',Math.min(i,9)));
  });
  let tick=0;
  function check(){
    const vh=window.innerHeight;
    secs.forEach(s=>{
      if(s.classList.contains('in')) return;
      const r=s.getBoundingClientRect();
      if(r.top<vh*0.92&&r.bottom>0) s.classList.add('in');
    });
  }
  window.addEventListener('scroll',()=>{ if(!tick){tick=requestAnimationFrame(()=>{tick=0;check();});} },{passive:true});
  window.addEventListener('resize',check,{passive:true});
  requestAnimationFrame(check);
})();

/* 一位速览 */
document.getElementById('kpiGrid').innerHTML = KPI.map(k=>`
  <div class="kpi glass iter klink" style="--c:${k.color}" data-kb="${esc(k.chart)}" data-sub="${esc(k.sub)}" role="button" tabindex="0" aria-label="查看 ${esc(k.chart)} 榜单">
    <div class="ch"><b>${k.chart}</b><span>${k.sub}</span></div>
    <div class="tt">${sgLink(k.title,k.title,k.artist)}</div>
    <div class="ar">${arLink(k.artist)}</div>
    <div class="big">1</div>
    <div class="kgo">查看榜单 →</div>
  </div>`).join('');

/* 点卡片直达对应榜单 */
(function(){
  const grid=document.getElementById('kpiGrid');
  function jump(card){
    const nm=(card.dataset.kb||'').toLowerCase();
    const sub=(card.dataset.sub||'');
    if(/circle/.test(nm)){ document.getElementById('circle').scrollIntoView({behavior:'smooth',block:'start'}); return; }
    const btns=[...document.querySelectorAll('#tabbar button')];
    const key=nm.split(/[\s·]/)[0];
    let b=btns.find(x=>x.textContent.trim().toLowerCase().startsWith(key));
    if(!b) b=btns.find(x=>nm.includes(x.textContent.trim().toLowerCase()));
    if(b) b.click();
    /* 榜深：TOP100 就切 TOP100，TOP200 切 TOP200；手机端一律 TOP20 */
    const mobile = window.matchMedia('(max-width:760px)').matches;
    let want = mobile ? 20 : 0;
    if(!mobile){
      const m=sub.match(/TOP\s*(\d+)/i);
      want = m ? +m[1] : 0;
    }
    const chips=[...document.querySelectorAll('#blim .chip[data-bn]')];
    let chip=null;
    if(want){
      chip=chips.find(x=>+x.dataset.bn===want);
      if(!chip){ const lower=chips.filter(x=>+x.dataset.bn<=want); chip=lower.length?lower[lower.length-1]:chips[0]; }
    } else {
      chip=chips.find(x=>+x.dataset.bn===20)||chips[0];
    }
    if(chip && !chip.classList.contains('on')) chip.click();
    const boards=document.getElementById('boards');
    boards.scrollIntoView({behavior:'smooth',block:'start'});
    if(b){ b.classList.add('flash'); setTimeout(()=>b.classList.remove('flash'),900); }
  }
  grid.addEventListener('click',e=>{ const c=e.target.closest('.klink'); if(c) jump(c); });
  grid.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ const c=e.target.closest('.klink'); if(c){ e.preventDefault(); jump(c);} } });
})();

/* ===== 单团聚焦 ===== */
const topArtists = S.matrix.slice(0,12).map(m=>m.name);
const map = new Map(S.matrix.map(m=>[m.name,m]));
let cur = topArtists[0];
document.getElementById('focusBar').innerHTML =
  topArtists.map(n=>`<button class="chip${n===cur?' on':''}" data-nm="${esc(n)}">${esc(n.split('(')[0].trim())}</button>`).join('') +
  `<select class="gsel" id="allSel"><option value="">全部艺人…</option>${S.matrix.map(m=>`<option value="${esc(m.name)}">${esc(m.name)}</option>`).join('')}</select>`;

function drawFocus(name){
  const a = map.get(name); if(!a) return;
  cur = name;
  document.querySelectorAll('#focusBar .chip').forEach(c=>c.classList.toggle('on', c.dataset.nm===name));
  document.getElementById('fName').innerHTML = arLink(a.name);
  document.getElementById('fAvg').textContent = a.avg.toFixed(1);
  const best = Math.min(...Object.values(a.ranks));
  document.getElementById('fMeta').textContent = `${a.n}/7 榜在榜 · 最高 #${best}`;
  document.getElementById('fLegend').innerHTML =
    `<span><i style="background:linear-gradient(90deg,#ff6ea8,#2ee6c0)"></i>位次折线（上方=高位）</span>
     <span><i style="background:rgba(255,255,255,.35)"></i>横轴为 7 个平台，纵轴为榜内位次</span>`;

  const W=880,H=320,PL=54,PR=30,PT=58,PB=56;
  const pts = CH.map((c,i)=>({c, i, rk:a.ranks[c.id], title:a.titles[c.id],
    x: PL + (W-PL-PR)*i/(CH.length-1)}));
  const ranks = pts.filter(p=>p.rk).map(p=>p.rk);
  const maxR = Math.min(101, Math.max(5, Math.max(...ranks)+2));
  const linear = maxR <= 15;
  const sy = r => linear
      ? PT + 6 + (H-PT-PB-6) * (r-1)/(maxR-1)
      : PT + (H-PT-PB) * (Math.sqrt(r)-1)/(Math.sqrt(maxR)-1);
  pts.forEach(p=>p.y = p.rk? sy(p.rk) : null);

  const ticks=[1,5,10,25,50,100].filter(t=>t<=maxR);
  let grid = ticks.map(t=>`<line x1="${PL}" x2="${W-PR}" y1="${sy(t)}" y2="${sy(t)}"
      stroke="rgba(255,255,255,.09)" stroke-dasharray="3 5"/>
    <text x="${PL-10}" y="${sy(t)+3.5}" class="axl2" font-size="10" text-anchor="end" font-family="SF Mono,monospace">#${t}</text>`).join('');

  let segs=[], seg=[];
  pts.forEach(p=>{ if(p.y!=null){seg.push(p)} else {if(seg.length)segs.push(seg); seg=[];} });
  if(seg.length) segs.push(seg);

  let paths = segs.map(seg=>{
    const d = 'M' + seg.map(p=>`${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L');
    return `<path d="${d}" fill="none" stroke="url(#lg)" stroke-width="2.6" stroke-linecap="round"
       stroke-linejoin="round" class="draw"/>`;
  }).join('');

  const areaSeg = segs.slice().sort((a,b)=>b.length-a.length)[0];
  const area = (areaSeg && areaSeg.length>1) ? `<path d="M${areaSeg.map(p=>`${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L')}
      L${areaSeg[areaSeg.length-1].x.toFixed(1)},${H-PB} L${areaSeg[0].x.toFixed(1)},${H-PB} Z"
      fill="url(#areag)" opacity=".5"/>` : '';

  const dots = pts.map(p=>{
    if(p.y==null) return `<text x="${p.x}" y="${H-PB-6}" fill="#3f4457" font-size="11" text-anchor="middle">—</text>`;
    const col = p.rk<=3?'#ffffff':p.rk<=10?'#ffd9e6':'#cfd4e4';
    return `<g>
      <circle cx="${p.x}" cy="${p.y}" r="8.5" fill="rgba(255,255,255,.07)"/>
      <circle cx="${p.x}" cy="${p.y}" r="3.8" fill="${p.c.color}" stroke="#fff" stroke-width="1.3"/>
      <text x="${p.x}" y="${Math.max(12,p.y-14)}" fill="${col}" font-size="12.5" font-weight="700" text-anchor="middle"
        font-family="SF Mono,monospace">${p.rk}</text>
    </g>`;
  }).join('');

  const labels = pts.map((p,i)=>{
    const anc = i===0 ? 'start' : (i===pts.length-1 ? 'end' : 'middle');
    return `<text x="${p.x}" y="${H-PB+22}" class="xlb" font-size="10.5" text-anchor="${anc}">${p.c.name}</text>
    <text x="${p.x}" y="${H-PB+37}" class="xlb2" font-size="8.6" text-anchor="${anc}">${esc((p.title||'').slice(0,10))}</text>`;
  }).join('');

  document.getElementById('fChart').innerHTML = `<svg viewBox="0 0 ${W} ${H}">
    <defs>
      <linearGradient id="lg" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#ff6ea8"/><stop offset="52%" stop-color="#c39bff"/><stop offset="100%" stop-color="#2ee6c0"/>
      </linearGradient>
      <linearGradient id="areag" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#c39bff" stop-opacity=".45"/><stop offset="1" stop-color="#c39bff" stop-opacity="0"/>
      </linearGradient>
    </defs>
    ${grid}${area}${paths}${dots}${labels}
  </svg>`;
  document.querySelectorAll('#fChart .draw').forEach(p=>{
    const L = p.getTotalLength();
    p.animate([{strokeDasharray:L,strokeDashoffset:L},{strokeDasharray:L,strokeDashoffset:0}],
      {duration:1150,easing:'cubic-bezier(.2,.8,.2,1)',fill:'forwards'});
  });
  const miss = pts.filter(p=>!p.rk).map(p=>p.c.name);
  document.getElementById('fNote').textContent =
    `位次取该艺人在各榜的最高位曲目${miss.length?`；${miss.join('、')} 未进前 100，折线在此断开`:''}。折线仅反映当日位次，趋势需连续多日数据累积。`;

  document.getElementById('fList').innerHTML = CH.map(c=>{
    const rk = a.ranks[c.id], tt = a.titles[c.id];
    const pct = rk? Math.max(4, Math.min(100, 100-(rk-1)*1.05)) : 0;
    const sn = c.name.replace('Apple Music KR','Apple KR').replace('Spotify KR','Spotify');
    return `<div class="frow"><i>${sn}</i>
      <span class="tt">${rk?esc(tt):'未进前 100'}</span>
      <b style="color:${rk?(rk<=10?c.color:'#cfd4e4'):'#4a5063'}">${rk?'#'+rk:'—'}</b>
      <span class="bar"><u style="width:${pct}%;background:linear-gradient(90deg,${c.color},rgba(255,255,255,.55))"></u></span>
    </div>`;
  }).join('');
}
drawFocus(cur);
document.getElementById('focusBar').addEventListener('click', e=>{
  const b = e.target.closest('.chip[data-nm]'); if(b) drawFocus(b.dataset.nm);
});
document.getElementById('allSel').addEventListener('change', e=>{ if(e.target.value) drawFocus(e.target.value); });
window.__focusData=()=>({name:cur,a:map.get(cur),ch:CH});

/* ===== 跨榜矩阵 ===== */
document.getElementById('mhead').innerHTML =
  `<th>艺人 / 最高位曲目</th>` + CH.map(c=>`<th style="color:${c.color}">${c.name}</th>`).join('') + `<th>综合分</th>`;
let limit = 20;
function hexA(hex,a){const n=parseInt(hex.slice(1),16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a.toFixed(2)})`}
function heat(color,rank){ if(!rank) return 'transparent';
  return hexA(color, Math.max(.07, Math.min(.5, 1-(rank-1)/40))); }
function renderMatrix(){
  const q = document.getElementById('q').value.trim().toLowerCase();
  const rows = S.matrix.filter(r=>!q || _scr(artistAliases(r.name),q)>0 || Object.values(r.titles).some(t=>_scr(songAliases(t),q)>0)).slice(0,limit);
  document.getElementById('mbody').innerHTML = rows.map((r,i)=>{
    const cells = CH.map(c=>{
      const rk=r.ranks[c.id], tt=r.titles[c.id];
      if(!rk) return `<td><span class="na">—</span></td>`;
      return `<td style="background:${heat(c.color,rk)}"><span class="cell">
        <span class="rk" style="color:${rk<=10?c.color:'var(--tx2)'}">${rk}</span>
        <span class="st">${sgLink(tt,tt,r.name)}</span></span></td>`;
    }).join('');
    const pct = Math.max(4, Math.min(100, 100-(r.avg-1)*3.2));
    return `<tr><td><div class="an"><span class="pos">${i+1}</span>
        <span class="aname" data-artist="${esc(r.name)}" title="查看艺人介绍页"><b>${esc(r.name)}</b><span class="rel">${r.n}榜</span></span></div></td>
      ${cells}
      <td><span style="display:inline-flex;align-items:center;gap:8px">
        <span class="avgbar"><i style="width:${pct}%"></i></span>
        <span style="font-family:var(--mono);font-size:11px;color:var(--tx2)">${r.avg.toFixed(1)}</span></span></td></tr>`;
  }).join('');

  document.getElementById('mxCards').innerHTML = rows.map((r,i)=>{
    const cells = CH.map(c=>{
      const rk = r.ranks[c.id];
      return `<b><i>${c.name}</i><span style="color:${rk?(rk<=10?c.color:'var(--tx2)'):'#454b5e'}">${rk?rk:'—'}</span></b>`;
    }).join('');
    return `<div class="mxc glass"><div class="h"><span class="p">${i+1}</span>
      <span class="nm" data-artist="${esc(r.name)}" title="查看艺人介绍页">${esc(r.name)}<span class="rel">${r.n}榜</span></span>
      <span class="av">${r.avg.toFixed(1)}</span></div><div class="g">${cells}</div></div>`;
  }).join('');
}
document.getElementById('q').addEventListener('input', renderMatrix);
document.querySelectorAll('[data-n]').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('[data-n]').forEach(x=>x.classList.remove('on'));
  b.classList.add('on'); limit=+b.dataset.n; renderMatrix();
}));
renderMatrix();

/* ===== 分榜 tabs ===== */
const bar = document.getElementById('tabbar');
window.__tabs=S.tabs;
bar.innerHTML = S.tabs.map((t,i)=>`<button data-i="${i}" class="${i===0?'on':''}" style="--c:${t.color}"><i></i>${t.name}</button>`).join('');
let blimit=20, curBoard=0, bq='', bsort='rank', fuzzyHit=false;
const nm=s=>String(s||'').toLowerCase().trim();
const SONG={};
function hl(txt){
  const s=String(txt||''); if(!bq) return esc(s);
  const i=s.toLowerCase().indexOf(bq); if(i<0) return esc(s);
  return esc(s.slice(0,i))+'<mark>'+esc(s.slice(i,i+bq.length))+'</mark>'+esc(s.slice(i+bq.length));
}
function rowsFor(i){
  let out=S.tabs[i].rows.slice();
  if(bq){
    const q=_fold(bq);
    let hit=out.map(r=>({r,s:rowScore(r,String(bq))})).filter(x=>x.s>0);
    if(hit.some(x=>x.s>=2.5)) hit=hit.filter(x=>x.s>=2.5);
    hit.sort((a,b)=>b.s-a.s||a.r.rank-b.r.rank);
    out=hit.map(x=>x.r);
    fuzzyHit=hit.some(x=>x.s<2.5);
  } else fuzzyHit=false;
  if(bsort==='up') out=out.filter(r=>typeof r.d==='number'&&r.d>0).sort((a,b)=>b.d-a.d);
  if(bsort==='down') out=out.filter(r=>typeof r.d==='number'&&r.d<0).sort((a,b)=>a.d-b.d);
  if(bsort==='new') out=out.filter(r=>typeof r.d!=='number'||r.d===null);
  return out;
}
function ranksOf(r){
  const kt=nm(r.title), ka=nm(r.artist);
  return S.tabs.map(t=>{
    const hit=t.rows.find(x=>nm(x.title)===kt&&nm(x.artist)===ka)||t.rows.find(x=>nm(x.title)===kt);
    return {name:t.name,color:t.color,rank:hit?hit.rank:null};
  });
}
const artistKey=a=>{const k=_dia(nm(a)).replace(/\(.*?\)/g,'').replace(/\s+/g,' ').trim();const v=ALIAS[_aliasKey(a)]||ALIAS[k];return _dia(v||k).toLowerCase();};
/* 含分隔符但并非合作的单体名（保留原样，不拆分） */
const CRED_KEEP=['she & him','tyler, the creator','car, the garden','dan + shay','huntrix','huntr/x','sg 워너비','먼데이 키즈','앤 마리','10cm','wave to earth','hyukoh'];
function creditsOf(raw){
  const s=String(raw||'').trim();
  if(!s) return [];
  if(CRED_KEEP.includes(s.toLowerCase())) return [s];
  const parts=s.split(/\s*[,&/]\s*|\s+and\s+/i).map(x=>x.replace(/\s*\([^)]*\)\s*/g,' ').trim()).filter(Boolean);
  const out=[];
  parts.forEach(p=>{ if(p&&!out.includes(p)) out.push(p); });
  if(out.length>1){
    /* 企划名与子团同现（如 A2O & A2O LITE）不算合作：只保留子团 */
    const ks=out.map(x=>artistKey(x));
    if(ks.includes('a2o')){
      const sub=out.filter((x,i)=>/^a2o (lite|soul)$/.test(ks[i]));
      if(sub.length) return sub;
    }
  }
  return out.length?out:[s];
}
const cleanArtist=a=>String(a||'').replace(/\(.*?\)/g,'').replace(/\s+/g,' ').trim()||String(a||'');
const Q=e=>encodeURIComponent(e);
const SRC={
  melon:q=>`https://www.melon.com/search/total/index.htm?q=${Q(q)}`,
  genie:q=>`https://www.genie.co.kr/search/searchMain?query=${Q(q)}`,
  bugs:q=>`https://music.bugs.co.kr/search/integrated?q=${Q(q)}`,
  flo:q=>`https://www.music-flo.com/search?keyword=${Q(q)}`,
  vibe:q=>`https://vibe.naver.com/search?query=${Q(q)}`,
  spotify_kr:q=>`https://open.spotify.com/search/${Q(q)}`,
  apple_kr:q=>`https://music.apple.com/kr/search?term=${Q(q)}`
};
const SRC_META={
  melon:{n:'Melon',c:'linear-gradient(135deg,#00cd3c,#0f9b46)'},
  genie:{n:'Genie',c:'linear-gradient(135deg,#3b6bff,#2a3fd0)'},
  bugs:{n:'Bugs',c:'linear-gradient(135deg,#ff7a3d,#e2452a)'},
  flo:{n:'FLO',c:'linear-gradient(135deg,#6c7bff,#3d46d8)'},
  vibe:{n:'VIBE',c:'linear-gradient(135deg,#ff3b6b,#d2164a)'},
  spotify_kr:{n:'Spotify',c:'linear-gradient(135deg,#1ed760,#0f9b45)'},
  apple_kr:{n:'Apple Music',c:'linear-gradient(135deg,#fa2d48,#c0122b)'},
  youtube:{n:'YouTube',c:'linear-gradient(135deg,#ff4b4b,#c00)'}
};
function playLinks(q){
  const order=['melon','genie','bugs','flo','vibe','spotify_kr','apple_kr','youtube'];
  return order.map(k=>{
    const m=SRC_META[k];
    const href=k==='youtube'?`https://www.youtube.com/results?search_query=${Q(q)}`:SRC[k](q);
    return `<a class="playlink" href="${href}" target="_blank" rel="noopener"><i class="lg" style="background:${m.c}"></i>${m.n}</a>`;
  }).join('');
}
function renderBoard(i){
  curBoard=i;
  const t=S.tabs[i], rows=rowsFor(i), list=rows.slice(0,blimit);
  document.getElementById('boardBox').innerHTML = list.length? list.map((r,k)=>{
    const md=r.rank===1?'🥇':r.rank===2?'🥈':r.rank===3?'🥉':'';
    const d=(r.d===undefined)?null:r.d;
    const rk=(S.prevDate&&d!==null)
      ? (d>0?`<span class="rk up">▲+${d}</span>`:d<0?`<span class="rk dn">▼${d}</span>`:`<span class="rk eq">—</span>`)
      : (S.prevDate?`<span class="rk new">NEW</span>`:'');
    const key=nm(r.title)+'|'+nm(r.artist);
    SONG[key]=`${r.title} - ${r.artist} · ${t.name} #${r.rank}`;
    return `<div class="bcell"><div class="brow ${r.rank<=3?'top':''}" data-k="${esc(key)}" style="--ac:${t.color};animation-delay:${Math.min(k,24)*16}ms">
      <span class="n">${r.rank}</span>
      <span class="info"><span class="t">${hl(r.title)}</span><a class="a ar" data-ar="${esc(artistKey(r.artist))}">${hl(r.artist)}</a></span>
      <span class="inb">在榜 ${ranksOf(r).filter(x=>x.rank).length}/7</span>
      ${rk}<span class="md">${md}</span><span class="chev">›</span></div></div>`;
  }).join('') : `<div class="bempty">${(()=>{
      if(!bq) return '没有可显示的曲目';
      const q=_fold(bq);
      const other=S.tabs.map((t2,i)=>({t:t2,i,n:i===curBoard?0:t2.rows.filter(r=>rowScore(r,String(bq))>0).length})).filter(x=>x.n>0);
      const tip=other.length?`<div class="bxhint">其他榜有：${other.map(x=>`<a data-xb="${x.i}">${esc(x.t.name)} ${x.n}</a>`).join('、')}</div>`:'';
      return `本榜没有匹配「${esc(bq)}」的曲目，换个关键词试试${tip}`;
    })()}</div>`;
  const hit=document.getElementById('bhit');
  if(hit) hit.textContent = bq? `${rows.length} 命中${fuzzyHit?' · 模糊':''}` : `${Math.min(blimit,t.rows.length)} / ${t.rows.length}`;
}
function switchBoard(i){
  i=(i+S.tabs.length)%S.tabs.length;
  bar.querySelectorAll('button').forEach((x,k)=>x.classList.toggle('on',k===i));
  renderBoard(i);
}
function findRow(k){
  for(const t of S.tabs){ const f=t.rows.find(x=>nm(x.title)+'|'+nm(x.artist)===k); if(f) return f; }
  return null;
}
const bbox=document.getElementById('boardBox');
bbox.addEventListener('click',e=>{
  if(e.target.closest('.brow .t,.brow .a')) return;   // 交给详情面板的统一委托
  const row=e.target.closest('.brow'); if(!row) return;
  const t=row.querySelector('.t'); if(t) t.click();
});
bar.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>switchBoard(+b.dataset.i)));
document.querySelectorAll('[data-bn]').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('[data-bn]').forEach(x=>x.classList.remove('on'));
  b.classList.add('on'); blimit=+b.dataset.bn; renderBoard(curBoard);
}));
document.querySelectorAll('[data-bs]').forEach(c=>c.addEventListener('click',()=>{
  document.querySelectorAll('[data-bs]').forEach(x=>x.classList.remove('on'));
  c.classList.add('on'); bsort=c.dataset.bs; renderBoard(curBoard);
}));
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-xb]'); if(!a) return;
  const i=+a.dataset.xb; if(typeof switchBoard==='function'){ switchBoard(i); }
});
const bqi=document.getElementById('bq2');
if(bqi) bqi.addEventListener('input',()=>{ bq=bqi.value.trim().toLowerCase(); renderBoard(curBoard); });
function dice(){
  const bi=Math.floor(Math.random()*S.tabs.length); switchBoard(bi);
  const rows=rowsFor(bi).slice(0,20); if(!rows.length) return;
  const r=rows[Math.floor(Math.random()*rows.length)];
  requestAnimationFrame(()=>{
    const row=[...document.querySelectorAll('.brow')].find(x=>x.dataset.k===nm(r.title)+'|'+nm(r.artist));
    if(row){ row.scrollIntoView({block:'center'}); const t=row.querySelector('.t'); t&&t.click(); }
  });
}
const dbtn=document.getElementById('dice'); if(dbtn) dbtn.addEventListener('click',dice);
renderBoard(0);

/* ===== Circle ===== */
document.getElementById('circBars').innerHTML = S.circle.map(r=>{
  const w = CIRC_MAX? Math.max(2, r.index/CIRC_MAX*100):0;
  return `<div class="cbar"><div class="lab"><em>${r.rank}</em><b>${sgLink(r.title,r.title,r.artist)} · ${arLink(r.artist)}</b>
    <span>${r.index?r.index.toLocaleString('en-US'):'—'}</span></div>
    <div class="track"><i style="width:${w}%"></i></div></div>`;
}).join('');
document.getElementById('circGl').innerHTML = S.circleGl.map(r=>{
  const w = Math.max(2, r.index/(S.glMax||1)*100);
  return `<div class="cbar"><div class="lab"><em>${r.rank}</em><b>${sgLink(r.title,r.title,r.artist)} · ${arLink(r.artist)}</b>
    <span>${r.index?r.index.toLocaleString('en-US'):'—'}</span></div>
    <div class="track"><i style="width:${w}%;background:linear-gradient(90deg,#ff6ea8,#c39bff)"></i></div></div>`;
}).join('');

/* ===== YouTube 折线（数值标签） ===== */
function short(n){ if(Math.abs(n)>=1e8) return (n/1e8).toFixed(2)+'亿';
  if(Math.abs(n)>=1e4) return (n/1e4).toFixed(1)+'万'; return String(n); }
function fmt(n){ if(Math.abs(n)>=1e8) return (n/1e8).toFixed(2)+'亿';
  if(Math.abs(n)>=1e4) return (n/1e4).toFixed(1)+'万'; return String(n); }
function spark(vals,color){
  const w=260,h=66,pl=10,pr=10,pt=22,pb=5;
  const mn=Math.min(...vals), mx=Math.max(...vals), rng=(mx-mn)||1;
  const X=i=>pl+(w-pl-pr)*i/(vals.length-1||1);
  const Y=v=>pt+(h-pt-pb)*(1-(v-mn)/rng);
  const P=vals.map((v,i)=>[X(i),Y(v)]);
  const d='M'+P.map(p=>`${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L');
  const area=d+` L${P[P.length-1][0].toFixed(1)},${h} L${P[0][0].toFixed(1)},${h} Z`;
  const id='g'+Math.random().toString(36).slice(2,7);
  const peak=vals.indexOf(mx);
  const seen=new Set();
  const nearEnd=Math.abs(peak-(vals.length-1))<=2&&vals.length>3;
  const marks=(nearEnd?[[vals.length-1,'end']]:[[peak,'middle'],[vals.length-1,'end']]).filter(([i])=>{
      if(seen.has(i)) return false; seen.add(i); return true;
  }).map(([i,anc])=>{
    const p=P[i];
    const ty=Math.max(9,p[1]-6);
    return `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2.2" fill="${color}"/>
      <text x="${p[0].toFixed(1)}" y="${ty.toFixed(1)}" fill="#e2e6f2" font-size="8"
        text-anchor="${anc}" font-family="SF Mono,monospace">${short(vals[i])}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" style="width:100%;height:66px;display:block;margin-top:4px">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${color}" stop-opacity=".38"/>
      <stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>
    <path d="${area}" fill="url(#${id})"/>
    <path d="${d}" fill="none" stroke="${color}" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
    ${marks}</svg>`;
}
/* ===== 共用常量 ===== */
const LC=['#ff6ea8','#c39bff','#2ee6c0','#5b8cff','#ffc247','#ff8a5b'];
const ds=d=>String(d).slice(5);

/* ===== MV 总表（15 支合一，含真实日变化） ===== */
function mini(vals,color,idx){
  const W=86,H=24,P=2;
  const mx=Math.max(...vals), mn=Math.min(...vals), sp=(mx-mn)||1;
  const X=i=>P+(W-2*P)*(vals.length===1?.5:i/(vals.length-1));
  const Y=v=>H-P-(H-2*P)*((v-mn)/sp);
  const d='M'+vals.map((v,i)=>`${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' L');
  return `<svg class="mvmini"${idx==null?'':` data-i="${idx}"`} viewBox="0 0 ${W} ${H}"><path d="${d}" fill="none" stroke="${color}" stroke-width="1.6"
    stroke-linejoin="round" stroke-linecap="round"/><circle cx="${X(vals.length-1).toFixed(1)}" cy="${Y(vals[vals.length-1]).toFixed(1)}" r="2.2" fill="${color}"/></svg>`;
}
(function(){
  const box=document.getElementById('ytMaster'), rows=S.yt||[];
  if(!rows.length){box.innerHTML='<div class="footnote" style="padding:16px">暂无数据</div>';return;}
  const sign=v=>(v>0?'+':'')+v;
  const cls=v=>v>0?'up':v<0?'dn':'flat';
  const head=`<table class="mvtbl"><thead><tr>
    <th>#</th><th>MV</th><th style="text-align:right">${ds(rows[0].lastDate)} 播放</th>
    <th style="text-align:right">日变化</th><th style="text-align:right">Δ%</th>
    <th style="text-align:right">7 日</th><th style="text-align:right">14 日累计</th><th>走势</th>
  </tr></thead><tbody>`;
  const trs=rows.map((c,i)=>{
    const col=LC[i%LC.length];
    return `<tr data-mvid="${esc(artistKey(c.group))}" data-mvt="${esc(nm(c.title))}"><td class="pi">${i+1}</td>
      <td class="mt"><b>${sgLink(c.title,c.title,c.group)}</b><span>${arLink(c.group)} · ${c.vals.length} 天</span></td>
      <td class="num">${fmt(c.last)}</td>
      <td class="dd ${cls(c.d)}">${sign(c.d)>=0?'+':''}${fmt(c.d)}</td>
      <td class="dd ${cls(c.d)}">${c.pct>0?'+':''}${c.pct}%</td>
      <td class="dd ${c.d7==null?'flat':cls(c.d7)}">${c.d7==null?'—':(c.d7>0?'+':'')+c.d7+'%'}</td>
      <td class="num">${fmt(c.total)}</td>
      <td>${mini(c.vals,col,i)}</td></tr>`;
  }).join('');
  const cards=rows.map((c,i)=>`<div class="mvcard" data-mvid="${esc(artistKey(c.group))}" data-mvt="${esc(nm(c.title))}">
      <div class="h"><b>${i+1}. ${sgLink(c.title,c.title,c.group)}</b><em>${arLink(c.group)}</em></div>
      <div class="m">
        <div>${ds(c.lastDate)} 播放<b>${fmt(c.last)}</b></div>
        <div>日变化<b class="${cls(c.d)}">${c.d>=0?'+':''}${fmt(c.d)}</b></div>
        <div>Δ%<b class="${cls(c.d)}">${c.pct>0?'+':''}${c.pct}%</b></div>
      </div>
      <div class="m" style="margin-top:6px">
        <div>7 日<b class="${c.d7==null?'':cls(c.d7)}">${c.d7==null?'—':(c.d7>0?'+':'')+c.d7+'%'}</b></div>
        <div>累计<b>${fmt(c.total)}</b></div>
        <div>走势<b>${mini(c.vals,LC[i%LC.length],i)}</b></div>
      </div>
    </div>`).join('');
  box.innerHTML=head+trs+'</tbody></table><div class="mvcards">'+cards+'</div>';
})();

/* ===== 跨日变化 ===== */
(function(){
  const C=S.chg||{}, b=C.boards||[];
  const mel=b.find(x=>x.id==='melon')||{up:0,down:0,new:0,gone:0};
  const kp=[
    {n:mel.up,l:'Melon 上升',s:'较 '+S.prevDate+' 前移',c:'up'},
    {n:mel.down,l:'Melon 下降',s:'较 '+S.prevDate+' 后退',c:'dn'},
    {n:mel.new,l:'Melon 新进榜',s:'昨日不在 TOP100',c:'nw'},
    {n:mel.gone,l:'Melon 掉榜',s:'今日跌出 TOP100',c:'ot'}
  ];
  document.getElementById('chgKpi').innerHTML=kp.map(k=>
    `<div class="chgk ${k.c}"><div class="n">${k.n}</div><div class="l">${k.l}</div><div class="s">${k.s}</div></div>`).join('');
  document.getElementById('chgBoards').innerHTML=b.map(x=>`
    <div class="chgb"><div class="nm"><i style="background:${x.color}"></i>${x.name}</div>
      <div class="v">
        <div class="up">↑<b>${x.up}</b></div>
        <div class="dn">↓<b>${x.down}</b></div>
        <div class="nw">新<b>${x.new}</b></div>
        <div><span>掉</span><b>${x.gone}</b></div>
      </div></div>`).join('');
  const rows=(C.rows||[]);
  document.getElementById('chgRows').innerHTML = rows.length? rows.map((r,i)=>`
    <div class="chgrow">
      <span class="idx">${i+1}</span>
      <span class="tt">${sgLink(r.title,r.title,r.artist)}<em>${arLink(r.artist)}</em></span>
      <span class="rk">${r.prev}</span>
      <span class="rk">${r.cur}</span>
      <span class="dl ${r.d>0?'up':'dn'}">${r.d>0?'▲ +':'▼ '}${r.d>0?r.d:r.d}</span>
    </div>`).join('') : '<div class="footnote" style="padding:14px">前一日快照缺失，无法计算变化。</div>';
})();

/* ===== 玻璃动感滑杆 ===== */
(function(){
  const rg=document.getElementById('gintRange'), out=document.getElementById('gintVal');
  if(!rg) return;
  const apply=v=>{
    const k=(v/100).toFixed(2);
    document.documentElement.style.setProperty('--gint',k);
    out.textContent=v;
  };
  const saved=localStorage.getItem('kp_gint');
  if(saved!==null){rg.value=saved;}
  apply(+rg.value);
  rg.addEventListener('input',()=>{apply(+rg.value);localStorage.setItem('kp_gint',rg.value);});

  // 导航透明度：0=几乎全透明，100=不透明
  const nr=document.getElementById('navRange'), nv=document.getElementById('navVal');
  if(!nr) return;
  const applyNav=v=>{                                // v=不透明度 0-100
    const p=v/100;
    document.documentElement.style.setProperty('--navA',(p*0.215).toFixed(3));
    document.documentElement.style.setProperty('--navB',(0.08+p*0.13).toFixed(3));
    document.documentElement.style.setProperty('--navBlur',(9+p*11).toFixed(0)+'px');
    document.documentElement.style.setProperty('--navSat',(1.55+p*0.65).toFixed(2));
    document.documentElement.style.setProperty('--lkA',(0.055+p*0.16).toFixed(3));
    document.documentElement.style.setProperty('--navBright',(1+p*0.05).toFixed(3));
    document.documentElement.style.setProperty('--navO',p.toFixed(2));
    nv.textContent=v+'%';
  };
  const gf=document.getElementById('gfloat'), tg=document.getElementById('gtog');
  const ICO='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6.6" x2="17" y2="6.6"/><circle cx="7.4" cy="6.6" r="2.1"/><line x1="3" y1="13.4" x2="17" y2="13.4"/><circle cx="13" cy="13.4" r="2.1"/></svg>';
  if(gf&&tg){
    const _fs=localStorage.getItem('kp_gfold');
    let _user=false;
    if(_fs==='1'||(_fs===null&&innerWidth<=720)){ gf.classList.add('fold'); tg.innerHTML=ICO; }
    tg.addEventListener('click',e=>{ e.stopPropagation(); _user=true;
      const f=gf.classList.toggle('fold'); tg.innerHTML=f?ICO:'—';
      localStorage.setItem('kp_gfold',f?'1':'0'); });
    if(innerWidth<=720){ let _f=gf.classList.contains('fold');
      addEventListener('scroll',()=>{ if(_user) return; const y=scrollY;
        const want = y>520 || _f;
        if(want!==_f){ _f=want; gf.classList.toggle('fold',_f); tg.innerHTML=_f?ICO:'—'; } },{passive:true});
    }
  }
  const savedN=localStorage.getItem('kp_navO');
  if(savedN!==null) nr.value=savedN;
  applyNav(+nr.value);
  nr.addEventListener('input',()=>{applyNav(+nr.value);localStorage.setItem('kp_navO',nr.value);});
})();

/* ===== 播放量走势（真实日增） ===== */
const YK=S.ytKpi||{};
const MOB=window.innerWidth<720;
function fS(n){n=+n||0;const u=[[1e8,'亿'],[1e4,'万']];for(const [b,s] of u){if(n>=b){const x=n/b;return (x>=10?x.toFixed(0):x.toFixed(1).replace(/\.0$/,''))+s;}}return String(n);}
function fN(n){n=+n||0;return n>=1e8?(n/1e8).toFixed(2)+'亿':n>=1e4?(n/1e4).toFixed(1)+'万':String(n);}

document.getElementById('ytKpiBox').innerHTML=[
 {n:fN(YK.total),l:'累计总播放',s:(YK.days||0)+' 天 · 15 支 MV'},
 {n:fN(YK.avg),l:'日均播放',s:'窗口内平均'},
 {n:fN(YK.peak),l:'单日峰值',s:ds(YK.peakDay||'')+' 当日'},
 {n:(YK.days||0)+' 天',l:'统计窗口',s:'逐日差分 · 非估算'}
].map(k=>`<div class="ytk glass"><div class="n">${k.n}</div><div class="l">${k.l}</div><div class="s">${k.s}</div></div>`).join('');

/* --- 每日总播放量 --- */
(function(){
  const box=document.getElementById('ytTotalChart');
  const v=S.ytTotal||[], d=S.ytDays||[];
  if(!v.length){box.innerHTML='<div class="footnote">暂无播放数据</div>';return;}
  function render(){
  const CW=Math.max(300,Math.round(box.clientWidth||900));
  const tight=CW<520;
  const W=CW,H=Math.round(Math.min(270,Math.max(190,CW*0.26))),PL=tight?56:70,PR=tight?52:74,PT=30,PB=tight?32:38;
  const mx=Math.max(...v), lo=Math.min(...v)*0.92, hi=mx*1.06;
  const X=i=>PL+(W-PL-PR)*(v.length===1?.5:i/(v.length-1));
  const Y=x=>PT+(H-PT-PB)*(1-(x-lo)/(hi-lo));
  const pts=v.map((y,i)=>[X(i),Y(y)]);
  const line='M'+pts.map(q=>`${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' L');
  const area=line+`L${pts[pts.length-1][0].toFixed(1)},${H-PB} L${pts[0][0].toFixed(1)},${H-PB} Z`;
  const ticks=[0,.5,1].map(t=>lo+(hi-lo)*t);
  const grid=ticks.map(t=>`<line x1="${PL}" x2="${W-PR}" y1="${Y(t)}" y2="${Y(t)}" stroke="rgba(255,255,255,.08)" stroke-dasharray="3 5"/>
    <text x="${PL-9}" y="${Y(t)+4}" class="axl" font-size="${MOB?12:13}" text-anchor="end" font-family="SF Mono,monospace">${fN(Math.round(t))}</text>`).join('');
  const step=MOB?4:2;
  const xl=d.map((dd,i)=>i%step===0?`<text x="${X(i)}" y="${H-7}" class="xlb" font-size="${MOB?11:12}" text-anchor="middle" font-family="SF Mono,monospace">${ds(dd)}</text>`:'').join('');
  const peak=v.indexOf(mx), last=v.length-1;
  const near=Math.abs(pts[peak][1]-pts[last][1])<34;
  const labs=(peak===last?[[peak,'end',-10]]:[[peak,'middle',-10],[last,'end',near?28:-10]]).map(([i,anc,dy])=>{
    const q=pts[i];
    return `<text x="${q[0].toFixed(1)}" y="${(q[1]+dy).toFixed(1)}" class="plb" font-size="${MOB?12.5:14}" font-weight="700"
      text-anchor="${anc}" font-family="SF Mono,monospace">${fN(v[i])}</text>`;
  }).join('');
  box.innerHTML=`<svg viewBox="0 0 ${W} ${H}" id="tsvg">
    <defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ff6ea8" stop-opacity=".42"/><stop offset="1" stop-color="#ff6ea8" stop-opacity="0"/>
    </linearGradient></defs>
    ${grid}${xl}
    <path d="${area}" fill="url(#tg)"/>
    <path d="${line}" fill="none" stroke="#ff8fb8" stroke-width="${MOB?2.2:2.4}" stroke-linecap="round" stroke-linejoin="round"/>
    ${pts.map((q,i)=>`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${i===last?3.6:2.2}" class="cd" stroke="#ff8fb8" stroke-width="1.6"/>`).join('')}
    ${labs}
    <line id="tCross" x1="0" x2="0" y1="${PT}" y2="${H-PB}" stroke="rgba(255,255,255,.4)" stroke-dasharray="3 4" opacity="0"/>
    <circle id="tDot" r="4.5" fill="#fff" opacity="0"/>
    <rect id="tHit" x="${PL}" y="${PT}" width="${W-PL-PR}" height="${H-PT-PB}" fill="transparent" style="cursor:crosshair"/>
  </svg>`;
  const tip=document.createElement('div');tip.className='tip';box.appendChild(tip);
  const svg=box.querySelector('#tsvg'),hit=box.querySelector('#tHit'),
        cross=box.querySelector('#tCross'),dot=box.querySelector('#tDot');
  hit.addEventListener('pointermove',e=>{
    const r=svg.getBoundingClientRect();
    const vx=(e.clientX-r.left)/r.width*W;
    let i=Math.round((vx-PL)/((W-PL-PR)/Math.max(1,v.length-1)));
    i=Math.max(0,Math.min(v.length-1,i));
    const x=X(i),y=Y(v[i]);
    cross.setAttribute('x1',x);cross.setAttribute('x2',x);cross.setAttribute('opacity','1');
    dot.setAttribute('cx',x);dot.setAttribute('cy',y);dot.setAttribute('opacity','1');
    tip.style.left=(x/W*100)+'%';tip.style.top=(y/H*100)+'%';tip.style.opacity='1';
    tip.innerHTML=`<i>${d[i]}</i><br><b>${fN(v[i])}</b> 次`;
  });
  hit.addEventListener('pointerleave',()=>{
    tip.style.opacity='0';cross.setAttribute('opacity','0');dot.setAttribute('opacity','0');
  });
  }
  render();
  addEventListener('resize',()=>{clearTimeout(window.__yr1);window.__yr1=setTimeout(render,180)},{passive:true});
})();

/* --- Top6 单曲多线（线性/对数自适应） --- */
function niceStep(raw){const p=Math.pow(10,Math.floor(Math.log10(raw))),n=raw/p;
  return (n<=1?1:n<=2?2:n<=2.5?2.5:n<=5?5:10)*p;}
(function(){
  const box=document.getElementById('ytLinesChart'), lines=S.ytLines||[];
  if(!lines.length){box.innerHTML='<div class="footnote">暂无数据</div>';return;}
  const d0=S.ytDays||[];
  function render(){
  const CW=Math.max(300,Math.round(box.clientWidth||900)), tight=CW<520;
  const W=CW,H=Math.round(Math.min(300,Math.max(200,CW*0.29))),PL=tight?48:58,PR=tight?60:92,PT=24,PB=tight?32:38;
  const mx=Math.max(...lines.flatMap(l=>l.vals.filter(x=>x!=null)));
  const mn=Math.min(...lines.flatMap(l=>l.vals.filter(x=>x!=null)));
  const LIN = mx/Math.max(1,mn) < 2.6;              // 量级接近时用线性轴，读数更直观
  const L0=Math.log10(Math.max(1,mn*0.55)), L1=Math.log10(mx*1.45);
  const Y0=Math.max(0, mn*0.82), Y1=mx*1.06;
  const X=i=>PL+(W-PL-PR)*(d0.length===1?.5:i/(d0.length-1));
  const Y=x=> LIN
    ? PT+(H-PT-PB)*(1-(x-Y0)/((Y1-Y0)||1))
    : PT+(H-PT-PB)*(1-(Math.log10(Math.max(x,1))-L0)/((L1-L0)||1));
  let tk=[];
  if(LIN){ const st=niceStep((Y1-Y0)/4); for(let v=Math.ceil(Y0/st)*st; v<=Y1; v+=st) tk.push(v); }
  else { const e0=Math.floor(L0), e1=Math.ceil(L1);
    for(let e=e0;e<=e1;e++){ [1,3].forEach(k=>{const v=k*Math.pow(10,e);
      if(Math.log10(v)>L0+0.02&&Math.log10(v)<L1-0.02) tk.push(v);}); } }
  const grid=tk.map(v=>{const y=Y(v);return `<line x1="${PL}" x2="${W-PR}" y1="${y}" y2="${y}" stroke="rgba(255,255,255,.07)" stroke-dasharray="3 5"/>
    <text x="${PL-9}" y="${y+4}" class="axl" font-size="${MOB?12:14}" text-anchor="end" font-family="SF Mono,monospace">${fS(v)}</text>`}).join('');
  const step=MOB?4:3;
  const xl=d0.map((dd,i)=>i%step===0?`<text x="${X(i)}" y="${H-7}" class="xlb" font-size="${MOB?11:11.5}" text-anchor="middle" font-family="SF Mono,monospace">${ds(dd)}</text>`:'').join('');
  let paths=''; const endLbl=[];
  lines.forEach((l,k)=>{
    const col=LC[k%LC.length];
    const segs=[];let cur=[];
    l.vals.forEach((y,i)=>{ if(y==null){ if(cur.length>1)segs.push(cur); cur=[]; } else cur.push([X(i),Y(y)]); });
    if(cur.length>1) segs.push(cur);
    segs.forEach(sg=>{paths+=`<path d="M${sg.map(q=>`${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' L')}" fill="none"
      stroke="${col}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>`;});
    const pts=l.vals.map((y,i)=>[X(i),Y(y??0)]).filter((q,ii)=>l.vals[ii]!=null);
    if(!pts.length) return;
    const lp=pts[pts.length-1];
    paths+=`<circle cx="${lp[0].toFixed(1)}" cy="${lp[1].toFixed(1)}" r="3" fill="${col}" stroke="#0b0d14" stroke-width="1.3"/>`;
    endLbl.push({x:lp[0],y:lp[1],col,v:l.vals[l.vals.length-1],k});
  });
  endLbl.sort((a,b)=>a.y-b.y);
  for(let i=1;i<endLbl.length;i++) if(endLbl[i].y-endLbl[i-1].y<19) endLbl[i].y=endLbl[i-1].y+19;
  const lbOver=endLbl.length?endLbl[endLbl.length-1].y-(H-PB-2):0;
  if(lbOver>0) endLbl.forEach(e=>e.y-=lbOver);
  endLbl.forEach(e=>{e.y=Math.max(PT+8,Math.min(H-PB-2,e.y));});
  const lbls=endLbl.map(e=>`<text x="${(e.x+7).toFixed(1)}" y="${(e.y+4).toFixed(1)}" fill="${e.col}" font-size="${MOB?10:11}"
    font-weight="700" font-family="SF Mono,monospace">${fS(e.v)}</text>`).join('');
  box.innerHTML=`<svg viewBox="0 0 ${W} ${H}" style="overflow:hidden">${grid}${xl}${paths}${lbls}</svg>`;
  document.getElementById('ytLegend').innerHTML=lines.map((l,k)=>
    `<span><i style="background:${LC[k%LC.length]}"></i>${esc(l.name.slice(0,16))}</span>`).join('');
  const sumAt=f=>lines.reduce((a,l)=>a+(l.vals[Math.min(l.vals.length-1,f(l.vals.length))]||0),0);
  const last=sumAt(n=>n-1), prev=sumAt(n=>n-8);
  const chg=prev?(last-prev)/prev*100:0;
  document.getElementById('ytLineStats').innerHTML=
    `<div><b>${fS(last)}</b>6 支合计 · 最新日</div>`+
    `<div><b>${fS(Math.round(last/lines.length))}</b>单支日均</div>`+
    `<div><b class="${chg>=0?'up':'dn'}">${chg>=0?'+':''}${chg.toFixed(1)}%</b>较 7 日前</div>`;
  }
  render();
  addEventListener('resize',()=>{clearTimeout(window.__yr2);window.__yr2=setTimeout(render,180)},{passive:true});
})();

/* --- 累计 Top10 条形 --- */
(function(){
  const box=document.getElementById('ytBarsBox'), rows=S.ytBars||[];
  if(!rows.length){box.innerHTML='<div class="footnote">暂无数据</div>';return;}
  const mx=Math.max(...rows.map(r=>r.total));
  box.innerHTML=rows.map((r,i)=>{
    const w=Math.max(3,r.total/mx*100);
    const col=i<3?['#ffc247','#cfd4e4','#ff9d7a'][i]:'#8b93ad';
    return `<div class="bitem"><div class="bt"><span>${i+1}. ${esc(r.title)}</span>
      <b>${fN(r.total)}</b></div><div class="btrack"><i style="width:${w}%;background:linear-gradient(90deg,${col},rgba(255,255,255,.30))"></i></div></div>`;
  }).join('');
})();

/* --- 团体占比环图 --- */
(function(){
  const box=document.getElementById('ytDonut'), lg=document.getElementById('ytDLg'), rows=S.ytDonut||[];
  if(!rows.length){box.innerHTML='<div class="footnote">暂无数据</div>';return;}
  const total=rows.reduce((a,b)=>a+b.v,0), R=52, C=2*Math.PI*R;
  let off=0, arcs='';
  rows.forEach((r,i)=>{
    const len=C*(r.v/total);
    arcs+=`<circle cx="66" cy="66" r="${R}" fill="none" stroke="${LC[i%LC.length]}" stroke-width="17"
      stroke-dasharray="${len.toFixed(2)} ${(C-len).toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}"
      transform="rotate(-90 66 66)" opacity=".92"/>`;
    off+=len;
  });
  box.innerHTML=`<svg viewBox="0 0 132 132">${arcs}
    <text x="66" y="62" text-anchor="middle" fill="var(--tx)" font-size="13" font-weight="700" font-family="SF Mono,monospace">${fN(total)}</text>
    <text x="66" y="78" text-anchor="middle" class="axl2" font-size="8.5" font-family="SF Mono,monospace">TOTAL VIEWS</text></svg>`;
  lg.innerHTML=rows.map((r,i)=>`<div class="r"><i style="background:${LC[i%LC.length]}"></i>
    <span>${arLink(r.k)}</span><b>${(r.v/total*100).toFixed(1)}%</b></div>`).join('');
})();

/* --- Spotify 韩国累计播放 --- */
(function(){
  const box=document.getElementById('spBox'), rows=S.spBars||[];
  if(!rows.length){box.innerHTML='<div class="footnote">暂无数据</div>';return;}
  const mx=Math.max(...rows.map(r=>r.v));
  box.innerHTML=rows.map(r=>{
    const w=Math.max(3,r.v/mx*100);
    return `<div class="bitem"><div class="bt"><span>${sgLink(r.title,r.title,r.artist)} · ${arLink(r.artist)}</span>
      <b>${fN(r.v)}</b></div><div class="btrack"><i style="width:${w}%;background:linear-gradient(90deg,#1ed760,rgba(30,215,96,.22))"></i></div></div>`;
  }).join('');
})();

/* --- 音源综合走势 --- */
(function(){
  const box=document.getElementById('trendChart'), t=S.trend||{dates:[],series:[]}, note=document.getElementById('trendNote');
  const dates=t.dates||[], series=(t.series||[]).slice(0,6);
  if(!dates.length){box.innerHTML='<div class="footnote">暂无快照</div>';return;}
  if(dates.length<2){
    const today=series.map(x=>({n:x.name,v:x.vals[x.vals.length-1]})).filter(x=>x.v!=null);
    box.innerHTML='<div class="blist">'+today.map((r,i)=>{
      const w=Math.max(4,Math.min(100,r.v/30*100));
      return `<div class="bitem"><div class="bt"><span>${i+1}. ${esc(r.n)}</span><b>均位 ${r.v.toFixed(1)}</b></div>
        <div class="btrack"><i style="width:${w}%;background:linear-gradient(90deg,#c39bff,rgba(195,155,255,.22))"></i></div></div>`;
    }).join('')+'</div>';
    note.textContent='当前仅 1 天快照（'+dates[0]+'）。每日 23:10 归档后自动累积，第 2 天起切换为多日走势线；均位=七榜位次均值，越小越强。';
    return;
  }
  const tw=t=>[...String(t)].reduce((a,c)=>a+(c.charCodeAt(0)>0x2e80?11.4:6.7),0);
  const lbl=n=>{let t=String(n).replace(/[（(][^）)]*[）)]/g,'').trim()||String(n),out='';
    for(const c of t){if(tw(out+c)>92)return out+'…';out+=c}return out};
  const nameW=Math.max(40,...series.map(s=>tw(lbl(s.name))));
  const W=MOB?460:920,H=dates.length<4?(MOB?150:170):(MOB?240:250),PL=MOB?44:52,
        PR=MOB?52:Math.min(150,Math.round(nameW)+16),PT=18,PB=MOB?24:30;
  const all=series.flatMap(s=>s.vals.filter(x=>x!=null));
  const hi=Math.min(101,Math.max(...all)*1.25+3), lo=0;
  const X=i=>PL+(W-PL-PR)*(dates.length===1?.5:i/(dates.length-1));
  const Y=x=>PT+(H-PT-PB)*(1-(x-lo)/(hi-lo));
  const grid=[0,.5,1].map(f=>{const y=Y(hi*f);return `<line x1="${PL}" x2="${W-PR}" y1="${y}" y2="${y}" stroke="rgba(255,255,255,.07)" stroke-dasharray="3 5"/>
    <text x="${PL-8}" y="${y+4}" class="axl" font-size="${MOB?11:12}" text-anchor="end" font-family="SF Mono,monospace">${(hi*f).toFixed(0)}</text>`}).join('');
  const step=MOB?4:2;
  const xl=dates.map((dd,i)=>i%step===0?`<text x="${X(i)}" y="${H-7}" class="xlb" font-size="${MOB?11:11.5}" text-anchor="middle" font-family="SF Mono,monospace">${ds(dd)}</text>`:'').join('');
  let body='';const labels=[];
  series.forEach((s,k)=>{
    const col=LC[k%LC.length];
    const pts=s.vals.map((y,i)=>y==null?null:[X(i),Y(y)]).filter(Boolean);
    if(pts.length>1) body+=`<path d="M${pts.map(q=>`${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' L')}" fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round"/>`;
    body+=`<circle cx="${pts[0][0].toFixed(1)}" cy="${pts[0][1].toFixed(1)}" r="2.6" fill="${col}"/>`;
    const lp=pts[pts.length-1];
    body+=`<circle cx="${lp[0].toFixed(1)}" cy="${lp[1].toFixed(1)}" r="3" fill="${col}" stroke="#0b0d14" stroke-width="1.2"/>`;
    if(!MOB) labels.push({y:lp[1],x:lp[0]+7,col,name:lbl(s.name)});
  });
  /* 末端标签避让：按 y 排序后强制最小间距，越界则回拉 */
  if(labels.length){
    labels.sort((a,b)=>a.y-b.y);
    const GAP=15, top=PT+5, bot=H-PB+2;
    labels.forEach((l,i)=>{ if(i&&l.y-labels[i-1].y<GAP) l.y=labels[i-1].y+GAP; });
    if(labels[labels.length-1].y>bot){
      labels[labels.length-1].y=bot;
      for(let i=labels.length-2;i>=0;i--) if(labels[i+1].y-labels[i].y<GAP) labels[i].y=labels[i+1].y-GAP;
    }
    labels.forEach(l=>{ l.y=Math.max(top,l.y); });
    labels.forEach(l=>{
      body+=`<text x="${l.x.toFixed(1)}" y="${(l.y+3.8).toFixed(1)}" fill="${l.col}" font-size="11.5" font-family="SF Mono,monospace">${esc(l.name)}</text>`;
    });
  }
  box.innerHTML=`<svg viewBox="0 0 ${W} ${H}">${grid}${xl}${body}</svg>`;
  note.textContent=`统计窗口 ${dates[0]} ~ ${dates[dates.length-1]}，共 ${dates.length} 天。数值为七榜位次均值（未上榜按 101 计），越小越强。`;
})();

/* ===== 状态 ===== */
document.getElementById('stBox').innerHTML = S.status.map(s=>`
  <div class="strow"><span class="led ${s.ok?'on':'off'}"></span>
    <span class="p">${s.platform}</span>
    <span class="c">${s.ok?esc(s.chain||'-'):'采集失败'}</span>
    <span class="r">${s.rows} 行</span></div>`).join('');
document.getElementById('okCnt').textContent = `${S.status.filter(s=>s.ok).length}/${S.status.length} 成功`;

