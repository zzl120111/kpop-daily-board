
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
const S = {"date": "2026-12-17", "built": "2026-12-18 12:12", "matrix": [{"name": "머무르", "ranks": {"melon": 1, "genie": 1, "bugs": 1, "flo": 1, "vibe": 1, "spotify_kr": 3, "apple_kr": 8}, "titles": {"melon": "꿈꾸던 어른이 되었나요?", "genie": "꿈꾸던 어른이 되었나요?", "bugs": "꿈꾸던 어른이 되었나요?", "flo": "꿈꾸던 어른이 되었나요?", "vibe": "꿈꾸던 어른이 되었나요?", "spotify_kr": "The Adult I Dreamed Of", "apple_kr": "꿈꾸던 어른이 되었나요?"}, "avg": 2.3, "n": 7}, {"name": "ILLIT", "ranks": {"melon": 3, "genie": 3, "bugs": 4, "flo": 5, "vibe": 3, "spotify_kr": 2, "apple_kr": 3}, "titles": {"melon": "체포하겠어", "genie": "체포하겠어", "bugs": "체포하겠어", "flo": "체포하겠어", "vibe": "체포하겠어", "spotify_kr": "체포하겠어", "apple_kr": "체포하겠어"}, "avg": 3.3, "n": 7}, {"name": "RESCENE", "ranks": {"melon": 4, "genie": 26, "bugs": 6, "flo": 11, "vibe": 7, "spotify_kr": 7, "apple_kr": 7}, "titles": {"melon": "With", "genie": "With", "bugs": "LOVE ATTACK", "flo": "With", "vibe": "With", "spotify_kr": "With", "apple_kr": "With"}, "avg": 9.7, "n": 7}, {"name": "베스티", "ranks": {"melon": 2, "genie": 2, "bugs": 2, "flo": 2, "vibe": 2, "apple_kr": 1}, "titles": {"melon": "연애의 조건 (Love Options)", "genie": "연애의 조건 (Love Options)", "bugs": "연애의 조건 (Love Options)", "flo": "연애의 조건", "vibe": "연애의 조건 (Love Options)", "apple_kr": "Love Options"}, "avg": 16.0, "n": 6}, {"name": "CORTIS", "ranks": {"melon": 18, "genie": 37, "bugs": 23, "flo": 19, "vibe": 12, "spotify_kr": 8, "apple_kr": 9}, "titles": {"melon": "REDRED", "genie": "REDRED", "bugs": "REDRED", "flo": "REDRED", "vibe": "REDRED", "spotify_kr": "REDRED", "apple_kr": "REDRED"}, "avg": 18.0, "n": 7}, {"name": "최유리", "ranks": {"melon": 7, "genie": 5, "bugs": 10, "flo": 14, "vibe": 6, "apple_kr": 27}, "titles": {"melon": "생각을 멈추다 보면", "genie": "생각을 멈추다 보면", "bugs": "생각을 멈추다 보면", "flo": "생각을 멈추다 보면", "vibe": "생각을 멈추다 보면", "apple_kr": "생각을 멈추다 보면"}, "avg": 24.3, "n": 6}, {"name": "ATEEZ(에이티즈)", "ranks": {"melon": 20, "genie": 36, "bugs": 9, "flo": 18, "vibe": 10, "spotify_kr": 17}, "titles": {"melon": "BAD", "genie": "BAD", "bugs": "BAD", "flo": "BAD", "vibe": "BAD", "spotify_kr": "BAD"}, "avg": 30.1, "n": 6}, {"name": "NMIXX", "ranks": {"melon": 15, "bugs": 18, "flo": 24, "vibe": 39, "spotify_kr": 27, "apple_kr": 10}, "titles": {"melon": "Heavy Serenade", "bugs": "Heavy Serenade", "flo": "Heavy Serenade", "vibe": "Heavy Serenade", "spotify_kr": "Heavy Serenade", "apple_kr": "Heavy Serenade"}, "avg": 33.4, "n": 6}, {"name": "WOODZ", "ranks": {"melon": 9, "genie": 34, "bugs": 25, "flo": 27, "vibe": 15, "spotify_kr": 32}, "titles": {"melon": "Drowning", "genie": "Drowning", "bugs": "Drowning", "flo": "Drowning", "vibe": "Drowning", "spotify_kr": "Drowning"}, "avg": 34.7, "n": 6}, {"name": "IVE (아이브)", "ranks": {"melon": 21, "genie": 41, "bugs": 16, "flo": 26, "vibe": 14, "spotify_kr": 25}, "titles": {"melon": "Looks Can Kill", "genie": "Looks Can Kill", "bugs": "Looks Can Kill", "flo": "Looks Can Kill", "vibe": "Looks Can Kill", "spotify_kr": "Looks Can Kill"}, "avg": 34.9, "n": 6}, {"name": "진영 (GOT7)", "ranks": {"melon": 16, "genie": 45, "bugs": 11, "flo": 22, "vibe": 57, "apple_kr": 23}, "titles": {"melon": "외사랑 (feat. 최유리)", "genie": "외사랑 (feat. 최유리)", "bugs": "외사랑 (feat. 최유리)", "flo": "외사랑 (feat. 최유리)", "vibe": "외사랑 (feat. 최유리)", "apple_kr": "외사랑 (feat. 최유리)"}, "avg": 39.3, "n": 6}, {"name": "소연 (SOYEON)", "ranks": {"melon": 13, "genie": 29, "bugs": 13, "flo": 16, "vibe": 5}, "titles": {"melon": "퇴사할게여 (Narr. 기안84)", "genie": "퇴사할게여 (Narr. 기안84)", "bugs": "퇴사할게여 (Narr. 기안84)", "flo": "퇴사할게여 (Narr. 기안84)", "vibe": "퇴사할게여 (Narr. 기안84)"}, "avg": 39.7, "n": 5}, {"name": "아이오아이 (I.O.I)", "ranks": {"melon": 17, "genie": 35, "bugs": 17, "flo": 20, "vibe": 9}, "titles": {"melon": "갑자기", "genie": "갑자기", "bugs": "갑자기", "flo": "갑자기", "vibe": "갑자기"}, "avg": 42.9, "n": 5}, {"name": "AKMU", "ranks": {"melon": 24, "genie": 46, "bugs": 33, "flo": 51, "vibe": 19, "spotify_kr": 40, "apple_kr": 87}, "titles": {"melon": "어떻게 이별까지 사랑하겠어, 널 사랑하는 거지", "genie": "소문의 낙원", "bugs": "기쁨, 슬픔, 아름다운 마음", "flo": "기쁨, 슬픔, 아름다운 마음", "vibe": "기쁨, 슬픔, 아름다운 마음", "spotify_kr": "How can I love the heartbreak, you're the one I love", "apple_kr": "어떻게 이별까지 사랑하겠어, 널 사랑하는 거지"}, "avg": 42.9, "n": 7}, {"name": "Hearts2Hearts (하츠투하츠)", "ranks": {"melon": 39, "bugs": 32, "flo": 68, "vibe": 41, "spotify_kr": 12, "apple_kr": 11}, "titles": {"melon": "RUDE!", "bugs": "RUDE!", "flo": "RUDE!", "vibe": "RUDE!", "spotify_kr": "RUDE!", "apple_kr": "RUDE!"}, "avg": 43.4, "n": 6}, {"name": "Crush", "ranks": {"melon": 23, "bugs": 15, "flo": 69, "vibe": 42, "spotify_kr": 45, "apple_kr": 22}, "titles": {"melon": "삐그덕 (Feat. 아이유)", "bugs": "삐그덕 (Feat. 아이유)", "flo": "삐그덕 (Feat. 아이유)", "vibe": "삐그덕 (Feat. 아이유)", "spotify_kr": "seesaw (Feat. IU) (w/ IU)", "apple_kr": "삐그덕 (feat. 아이유)"}, "avg": 45.3, "n": 6}, {"name": "Mariah Carey", "ranks": {"melon": 70, "bugs": 27, "flo": 52, "vibe": 22, "spotify_kr": 24, "apple_kr": 24}, "titles": {"melon": "All I Want for Christmas Is You", "bugs": "All I Want for Christmas Is You", "flo": "All I Want for Christmas Is You", "vibe": "All I Want for Christmas Is You", "spotify_kr": "All I Want for Christmas Is You", "apple_kr": "All I Want for Christmas Is You"}, "avg": 45.7, "n": 6}, {"name": "태연 (TAEYEON)", "ranks": {"melon": 19, "genie": 38, "bugs": 19, "flo": 30, "vibe": 13}, "titles": {"melon": "만찬가", "genie": "만찬가", "bugs": "만찬가", "flo": "만찬가", "vibe": "만찬가"}, "avg": 45.9, "n": 5}, {"name": "aespa", "ranks": {"melon": 50, "bugs": 30, "flo": 65, "vibe": 51, "spotify_kr": 22, "apple_kr": 5}, "titles": {"melon": "LEMONADE", "bugs": "LEMONADE", "flo": "LEMONADE", "vibe": "LEMONADE", "spotify_kr": "KISS N TELL", "apple_kr": "KISS N TELL"}, "avg": 46.3, "n": 6}, {"name": "한로로", "ranks": {"melon": 30, "genie": 39, "bugs": 42, "flo": 53, "vibe": 25, "apple_kr": 39}, "titles": {"melon": "사랑하게 될 거야", "genie": "사랑하게 될 거야", "bugs": "사랑하게 될 거야", "flo": "사랑하게 될 거야", "vibe": "사랑하게 될 거야", "apple_kr": "사랑하게 될 거야"}, "avg": 47.0, "n": 6}, {"name": "BIGBANG (빅뱅)", "ranks": {"melon": 12, "bugs": 20, "flo": 67, "vibe": 20, "spotify_kr": 20}, "titles": {"melon": "기립 (GiiiRIP)", "bugs": "기립 (GiiiRIP)", "flo": "기립 (GiiiRIP)", "vibe": "기립 (GiiiRIP)", "spotify_kr": "GiiiRIP"}, "avg": 48.7, "n": 5}, {"name": "화사 (HWASA)", "ranks": {"melon": 27, "genie": 44, "bugs": 31, "flo": 32, "vibe": 21}, "titles": {"melon": "Good Goodbye", "genie": "Good Goodbye", "bugs": "Good Goodbye", "flo": "Good Goodbye", "vibe": "Good Goodbye"}, "avg": 51.0, "n": 5}, {"name": "로이킴", "ranks": {"melon": 31, "genie": 43, "bugs": 28, "flo": 33, "vibe": 33}, "titles": {"melon": "내게 사랑이 뭐냐고 물어본다면", "genie": "내게 사랑이 뭐냐고 물어본다면", "bugs": "내게 사랑이 뭐냐고 물어본다면", "flo": "내게 사랑이 뭐냐고 물어본다면", "vibe": "내게 사랑이 뭐냐고 물어본다면"}, "avg": 52.9, "n": 5}, {"name": "YENA (최예나)", "ranks": {"melon": 48, "bugs": 24, "flo": 66, "vibe": 28, "spotify_kr": 41}, "titles": {"melon": "캐치 캐치", "bugs": "사쿠란보", "flo": "캐치 캐치", "vibe": "사쿠란보", "spotify_kr": "Catch Catch"}, "avg": 58.4, "n": 5}, {"name": "A2O & A2O LITE", "ranks": {"genie": 4, "bugs": 5, "apple_kr": 4}, "titles": {"genie": "NEON", "bugs": "NEON", "apple_kr": "NEON"}, "avg": 59.6, "n": 3}, {"name": "A2O", "ranks": {"melon": 5, "vibe": 4, "spotify_kr": 5}, "titles": {"melon": "NEON", "vibe": "NEON", "spotify_kr": "NEON (w/ A2O LITE)"}, "avg": 59.7, "n": 3}, {"name": "김나영", "ranks": {"melon": 34, "bugs": 29, "flo": 49, "vibe": 18}, "titles": {"melon": "봄 내음보다 너를", "bugs": "봄 내음보다 너를", "flo": "봄 내음보다 너를", "vibe": "봄 내음보다 너를"}, "avg": 61.9, "n": 4}, {"name": "임영웅", "ranks": {"melon": 26, "genie": 6, "flo": 21, "spotify_kr": 81}, "titles": {"melon": "사랑은 늘 도망가", "genie": "사랑은 늘 도망가", "flo": "사랑은 늘 도망가", "spotify_kr": "ToTo"}, "avg": 62.4, "n": 4}, {"name": "Ariana Grande(아리아나 그란데)", "ranks": {"bugs": 26, "flo": 48, "vibe": 53, "spotify_kr": 39, "apple_kr": 70}, "titles": {"bugs": "Santa Tell Me", "flo": "Santa Tell Me", "vibe": "Santa Tell Me", "spotify_kr": "Santa Tell Me", "apple_kr": "Santa Tell Me"}, "avg": 62.6, "n": 5}, {"name": "도경수(D.O.)", "ranks": {"melon": 44, "genie": 50, "bugs": 54, "flo": 47, "vibe": 43}, "titles": {"melon": "Popcorn", "genie": "Popcorn", "bugs": "Guitarist", "flo": "Popcorn", "vibe": "Popcorn"}, "avg": 62.9, "n": 5}, {"name": "KiiiKiii", "ranks": {"melon": 71, "bugs": 67, "flo": 86, "vibe": 50, "spotify_kr": 38, "apple_kr": 33}, "titles": {"melon": "404 (New Era)", "bugs": "404 (New Era)", "flo": "404 (New Era)", "vibe": "Pop Off Pop Off", "spotify_kr": "404 (New Era)", "apple_kr": "404 (New Era)"}, "avg": 63.7, "n": 6}, {"name": "PLAVE", "ranks": {"melon": 33, "genie": 7, "flo": 3}, "titles": {"melon": "이 밤을 빌려 말해요", "genie": "Star Trace", "flo": "이 밤을 빌려 말해요"}, "avg": 63.9, "n": 3}, {"name": "코드 쿤스트 (CODE KUNST) & 정국", "ranks": {"genie": 40, "bugs": 7, "apple_kr": 2}, "titles": {"genie": "Love is Blind (Feat. Jung Kook of BTS)", "bugs": "Love is Blind (Feat. Jung Kook of BTS)", "apple_kr": "Love is Blind"}, "avg": 64.7, "n": 3}, {"name": "성시경", "ranks": {"melon": 25, "flo": 78, "vibe": 30, "apple_kr": 35}, "titles": {"melon": "너의 모든 순간", "flo": "너의 모든 순간", "vibe": "너의 모든 순간", "apple_kr": "거리에서"}, "avg": 67.3, "n": 4}, {"name": "너드커넥션 (Nerd Connection)", "ranks": {"melon": 52, "bugs": 45, "flo": 55, "vibe": 38}, "titles": {"melon": "그대만 있다면 (여름날 우리 X 너드커넥션 (Nerd Connection))", "bugs": "그대만 있다면 (여름날 우리 X 너드커넥션 (Nerd Connection))", "flo": "그대만 있다면 (여름날 우리 X 너드커넥션 (Nerd Connection))", "vibe": "그대만 있다면 (여름날 우리 X 너드커넥션 (Nerd Connection))"}, "avg": 70.4, "n": 4}, {"name": "이무진", "ranks": {"melon": 53, "bugs": 63, "flo": 76, "vibe": 56, "apple_kr": 49}, "titles": {"melon": "눈이 오잖아(Feat.헤이즈)", "bugs": "에피소드", "flo": "눈이 오잖아(Feat.헤이즈)", "vibe": "청춘만화", "apple_kr": "눈이 오잖아(feat. 헤이즈)"}, "avg": 71.3, "n": 5}, {"name": "EXO", "ranks": {"melon": 28, "bugs": 73, "flo": 75, "spotify_kr": 59, "apple_kr": 65}, "titles": {"melon": "첫 눈", "bugs": "첫 눈", "flo": "첫 눈", "spotify_kr": "The First Snow", "apple_kr": "첫 눈"}, "avg": 71.7, "n": 5}, {"name": "다비치", "ranks": {"melon": 41, "bugs": 69, "flo": 62, "vibe": 27}, "titles": {"melon": "타임캡슐", "bugs": "타임캡슐", "flo": "타임캡슐", "vibe": "타임캡슐"}, "avg": 71.7, "n": 4}, {"name": "조선힙합", "ranks": {"genie": 16, "flo": 71, "vibe": 11}, "titles": {"genie": "마음의 숲", "flo": "마음의 숲", "vibe": "너의 차선"}, "avg": 71.7, "n": 3}, {"name": "조째즈", "ranks": {"melon": 59, "bugs": 71, "flo": 82, "vibe": 23}, "titles": {"melon": "모르시나요(PROD.로코베리)", "bugs": "모르시나요(PROD.로코베리)", "flo": "모르시나요(PROD.로코베리)", "vibe": "모르시나요 (PROD. 로코베리)"}, "avg": 76.9, "n": 4}], "tabs": [{"id": "melon", "name": "Melon", "sub": "TOP100 日榜", "color": "#00cd3c", "rows": [{"rank": 1, "title": "꿈꾸던 어른이 되었나요?", "artist": "머무르", "streams": null, "index": null, "d": 0}, {"rank": 2, "title": "연애의 조건 (Love Options)", "artist": "베스티", "streams": null, "index": null, "d": 0}, {"rank": 3, "title": "체포하겠어", "artist": "아일릿(ILLIT)", "streams": null, "index": null, "d": 1}, {"rank": 4, "title": "With", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": -1}, {"rank": 5, "title": "NEON", "artist": "A2O", "streams": null, "index": null, "d": 0}, {"rank": 6, "title": "LOVE ATTACK", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 0}, {"rank": 7, "title": "생각을 멈추다 보면", "artist": "최유리", "streams": null, "index": null, "d": 0}, {"rank": 8, "title": "백화요란 (Inside Out)", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 1}, {"rank": 9, "title": "Drowning", "artist": "WOODZ", "streams": null, "index": null, "d": -1}, {"rank": 10, "title": "Love is Blind (Feat. Jung Kook of BTS)", "artist": "코드 쿤스트 (CODE KUNST)", "streams": null, "index": null, "d": 0}, {"rank": 11, "title": "Deja Vu", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 0}, {"rank": 12, "title": "기립 (GiiiRIP)", "artist": "BIGBANG (빅뱅)", "streams": null, "index": null, "d": 0}, {"rank": 13, "title": "퇴사할게여 (Narr. 기안84)", "artist": "소연 (SOYEON)", "streams": null, "index": null, "d": 0}, {"rank": 14, "title": "Pretty Girl", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 0}, {"rank": 15, "title": "Heavy Serenade", "artist": "NMIXX", "streams": null, "index": null, "d": 3}, {"rank": 16, "title": "외사랑 (feat. 최유리)", "artist": "진영 (GOT7)", "streams": null, "index": null, "d": -1}, {"rank": 17, "title": "갑자기", "artist": "아이오아이 (I.O.I)", "streams": null, "index": null, "d": -1}, {"rank": 18, "title": "REDRED", "artist": "CORTIS (코르티스)", "streams": null, "index": null, "d": -1}, {"rank": 19, "title": "만찬가", "artist": "태연 (TAEYEON)", "streams": null, "index": null, "d": 0}, {"rank": 20, "title": "BAD", "artist": "ATEEZ(에이티즈)", "streams": null, "index": null, "d": 0}, {"rank": 21, "title": "Looks Can Kill", "artist": "IVE (아이브)", "streams": null, "index": null, "d": 0}, {"rank": 22, "title": "Runaway", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 0}, {"rank": 23, "title": "삐그덕 (Feat. 아이유)", "artist": "Crush", "streams": null, "index": null, "d": 0}, {"rank": 24, "title": "어떻게 이별까지 사랑하겠어, 널 사랑하는 거지", "artist": "AKMU (악뮤)", "streams": null, "index": null, "d": 1}, {"rank": 25, "title": "너의 모든 순간", "artist": "성시경", "streams": null, "index": null, "d": -1}, {"rank": 26, "title": "사랑은 늘 도망가", "artist": "임영웅", "streams": null, "index": null, "d": 0}, {"rank": 27, "title": "Good Goodbye", "artist": "화사 (HWASA)", "streams": null, "index": null, "d": 0}, {"rank": 28, "title": "첫 눈", "artist": "EXO", "streams": null, "index": null, "d": 4}, {"rank": 29, "title": "It′s Me", "artist": "아일릿(ILLIT)", "streams": null, "index": null, "d": 2}, {"rank": 30, "title": "사랑하게 될 거야", "artist": "한로로", "streams": null, "index": null, "d": 0}, {"rank": 31, "title": "내게 사랑이 뭐냐고 물어본다면", "artist": "로이킴", "streams": null, "index": null, "d": -3}, {"rank": 32, "title": "Pinball", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": -3}, {"rank": 33, "title": "이 밤을 빌려 말해요", "artist": "PLAVE", "streams": null, "index": null, "d": 0}, {"rank": 34, "title": "봄 내음보다 너를", "artist": "김나영", "streams": null, "index": null, "d": 1}, {"rank": 35, "title": "기쁨, 슬픔, 아름다운 마음", "artist": "AKMU (악뮤)", "streams": null, "index": null, "d": 4}, {"rank": 36, "title": "HOME SWEET HOME (feat. 태양, 대성)", "artist": "G-DRAGON", "streams": null, "index": null, "d": 0}, {"rank": 37, "title": "0+0", "artist": "한로로", "streams": null, "index": null, "d": 1}, {"rank": 38, "title": "Finest Thing", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 6}, {"rank": 39, "title": "RUDE!", "artist": "Hearts2Hearts (하츠투하츠)", "streams": null, "index": null, "d": -5}, {"rank": 40, "title": "어제보다 슬픈 오늘", "artist": "우디 (Woody)", "streams": null, "index": null, "d": 5}, {"rank": 41, "title": "타임캡슐", "artist": "다비치", "streams": null, "index": null, "d": 5}, {"rank": 42, "title": "Blue Valentine", "artist": "NMIXX", "streams": null, "index": null, "d": 1}, {"rank": 43, "title": "우리들의 블루스", "artist": "임영웅", "streams": null, "index": null, "d": -6}, {"rank": 44, "title": "Popcorn", "artist": "도경수(D.O.)", "streams": null, "index": null, "d": 5}, {"rank": 45, "title": "BiiiG", "artist": "BIGBANG (빅뱅)", "streams": null, "index": null, "d": 7}, {"rank": 46, "title": "Seven (feat. Latto) - Clean Ver.", "artist": "정국", "streams": null, "index": null, "d": -4}, {"rank": 47, "title": "천상연", "artist": "이창섭", "streams": null, "index": null, "d": 7}, {"rank": 48, "title": "캐치 캐치", "artist": "YENA (최예나)", "streams": null, "index": null, "d": 0}, {"rank": 49, "title": "또또", "artist": "임영웅", "streams": null, "index": null, "d": -9}, {"rank": 50, "title": "LEMONADE", "artist": "aespa", "streams": null, "index": null, "d": 3}, {"rank": 51, "title": "봄날", "artist": "방탄소년단", "streams": null, "index": null, "d": -4}, {"rank": 52, "title": "그대만 있다면 (여름날 우리 X 너드커넥션 (Nerd Connection))", "artist": "너드커넥션 (Nerd Connection)", "streams": null, "index": null, "d": 4}, {"rank": 53, "title": "눈이 오잖아(Feat.헤이즈)", "artist": "이무진", "streams": null, "index": null, "d": 6}, {"rank": 54, "title": "모든 날, 모든 순간 (Every day, Every Moment)", "artist": "폴킴", "streams": null, "index": null, "d": 3}, {"rank": 55, "title": "Dragon", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": -5}, {"rank": 56, "title": "SWIM", "artist": "방탄소년단", "streams": null, "index": null, "d": -1}, {"rank": 57, "title": "MEME", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": -16}, {"rank": 58, "title": "Star Trace", "artist": "PLAVE", "streams": null, "index": null, "d": 3}, {"rank": 59, "title": "모르시나요(PROD.로코베리)", "artist": "조째즈", "streams": null, "index": null, "d": 3}, {"rank": 60, "title": "순간을 영원처럼", "artist": "임영웅", "streams": null, "index": null, "d": -2}, {"rank": 61, "title": "REBELS", "artist": "이세계아이돌 (ISEGYE IDOL)", "streams": null, "index": null, "d": -10}, {"rank": 62, "title": "Dynamite", "artist": "방탄소년단", "streams": null, "index": null, "d": -2}, {"rank": 63, "title": "소나기", "artist": "이클립스 (ECLIPSE)", "streams": null, "index": null, "d": 0}, {"rank": 64, "title": "주저하는 연인들을 위해", "artist": "잔나비", "streams": null, "index": null, "d": 1}, {"rank": 65, "title": "toxic till the end", "artist": "로제 (ROSÉ)", "streams": null, "index": null, "d": -1}, {"rank": 66, "title": "헤어지자 말해요", "artist": "박재정", "streams": null, "index": null, "d": 6}, {"rank": 67, "title": "그대 작은 나의 세상이 되어", "artist": "카더가든", "streams": null, "index": null, "d": -1}, {"rank": 68, "title": "청춘만화", "artist": "이무진", "streams": null, "index": null, "d": 5}, {"rank": 69, "title": "멸종위기사랑", "artist": "이찬혁", "streams": null, "index": null, "d": -1}, {"rank": 70, "title": "All I Want for Christmas Is You", "artist": "Mariah Carey", "streams": null, "index": null, "d": 7}, {"rank": 71, "title": "404 (New Era)", "artist": "KiiiKiii (키키)", "streams": null, "index": null, "d": 0}, {"rank": 72, "title": "노스탈지아", "artist": "BIG Naughty (서동현)", "streams": null, "index": null, "d": 2}, {"rank": 73, "title": "소문의 낙원", "artist": "AKMU (악뮤)", "streams": null, "index": null, "d": -3}, {"rank": 74, "title": "Love wins all", "artist": "아이유", "streams": null, "index": null, "d": 6}, {"rank": 75, "title": "Angel Bite", "artist": "투모로우바이투게더", "streams": null, "index": null, "d": -8}, {"rank": 76, "title": "너에게 닿기를", "artist": "10CM", "streams": null, "index": null, "d": -1}, {"rank": 77, "title": "한 페이지가 될 수 있게", "artist": "DAY6 (데이식스)", "streams": null, "index": null, "d": 2}, {"rank": 78, "title": "부디 행복해질 것", "artist": "임영웅", "streams": null, "index": null, "d": -9}, {"rank": 79, "title": "Whiplash", "artist": "aespa", "streams": null, "index": null, "d": 6}, {"rank": 80, "title": "첫 만남은 계획대로 되지 않아", "artist": "TWS (투어스)", "streams": null, "index": null, "d": -2}, {"rank": 81, "title": "청혼하지 않을 이유를 못 찾았어", "artist": "이무진", "streams": null, "index": null, "d": 2}, {"rank": 82, "title": "BANG BANG", "artist": "IVE (아이브)", "streams": null, "index": null, "d": -1}, {"rank": 83, "title": "나는 반딧불", "artist": "황가람", "streams": null, "index": null, "d": -7}, {"rank": 84, "title": "예뻤어", "artist": "DAY6 (데이식스)", "streams": null, "index": null, "d": -2}, {"rank": 85, "title": "사랑인가 봐", "artist": "멜로망스", "streams": null, "index": null, "d": -1}, {"rank": 86, "title": "HAPPY", "artist": "DAY6 (데이식스)", "streams": null, "index": null, "d": 1}, {"rank": 87, "title": "입춘", "artist": "한로로", "streams": null, "index": null, "d": 2}, {"rank": 88, "title": "다정히 내 이름을 부르면", "artist": "경서예지", "streams": null, "index": null, "d": -2}, {"rank": 89, "title": "Dear my crazy soulmate", "artist": "아이유", "streams": null, "index": null, "d": -1}, {"rank": 90, "title": "Lemon Tang", "artist": "Hearts2Hearts (하츠투하츠)", "streams": null, "index": null, "d": 0}, {"rank": 91, "title": "오늘만 I LOVE YOU", "artist": "BOYNEXTDOOR", "streams": null, "index": null, "d": 3}, {"rank": 92, "title": "뛰어(JUMP)", "artist": "BLACKPINK", "streams": null, "index": null, "d": -1}, {"rank": 93, "title": "Welcome to the Show", "artist": "DAY6 (데이식스)", "streams": null, "index": null, "d": -1}, {"rank": 94, "title": "CRASH", "artist": "ALLDAY PROJECT", "streams": null, "index": null, "d": -1}, {"rank": 95, "title": "like JENNIE", "artist": "제니 (JENNIE)", "streams": null, "index": null, "d": 4}, {"rank": 96, "title": "눈사람", "artist": "정승환", "streams": null, "index": null, "d": null}, {"rank": 97, "title": "Die With A Smile", "artist": "Lady Gaga", "streams": null, "index": null, "d": null}, {"rank": 98, "title": "Golden", "artist": "HUNTR/X", "streams": null, "index": null, "d": null}, {"rank": 99, "title": "Pop Off Pop Off", "artist": "KiiiKiii (키키)", "streams": null, "index": null, "d": -2}, {"rank": 100, "title": "APT.", "artist": "로제 (ROSÉ)", "streams": null, "index": null, "d": null}]}, {"id": "genie", "name": "Genie", "sub": "实时榜", "color": "#2d6cff", "rows": [{"rank": 1, "title": "꿈꾸던 어른이 되었나요?", "artist": "머무르", "streams": null, "index": null, "d": 0}, {"rank": 2, "title": "연애의 조건 (Love Options)", "artist": "베스티", "streams": null, "index": null, "d": 0}, {"rank": 3, "title": "체포하겠어", "artist": "아일릿(ILLIT)", "streams": null, "index": null, "d": 0}, {"rank": 4, "title": "NEON", "artist": "A2O & A2O LITE", "streams": null, "index": null, "d": 1}, {"rank": 5, "title": "생각을 멈추다 보면", "artist": "최유리", "streams": null, "index": null, "d": 1}, {"rank": 6, "title": "사랑은 늘 도망가", "artist": "임영웅", "streams": null, "index": null, "d": -2}, {"rank": 7, "title": "Star Trace", "artist": "PLAVE", "streams": null, "index": null, "d": 2}, {"rank": 8, "title": "우리들의 블루스", "artist": "임영웅", "streams": null, "index": null, "d": -1}, {"rank": 9, "title": "또또", "artist": "임영웅", "streams": null, "index": null, "d": -1}, {"rank": 10, "title": "푸른 하늘에 단비", "artist": "PLAVE", "streams": null, "index": null, "d": 1}, {"rank": 11, "title": "이 밤을 빌려 말해요", "artist": "PLAVE", "streams": null, "index": null, "d": 9}, {"rank": 12, "title": "Lowkey", "artist": "PLAVE & RIIZE", "streams": null, "index": null, "d": 12}, {"rank": 13, "title": "순간을 영원처럼", "artist": "임영웅", "streams": null, "index": null, "d": 0}, {"rank": 14, "title": "부디 행복해질 것", "artist": "임영웅", "streams": null, "index": null, "d": -4}, {"rank": 15, "title": "모이세", "artist": "임영웅", "streams": null, "index": null, "d": -3}, {"rank": 16, "title": "마음의 숲", "artist": "조선힙합", "streams": null, "index": null, "d": 10}, {"rank": 17, "title": "모래 알갱이 RE", "artist": "임영웅", "streams": null, "index": null, "d": -3}, {"rank": 18, "title": "사랑은 늘 도망가 RE", "artist": "임영웅", "streams": null, "index": null, "d": 0}, {"rank": 19, "title": "The Answer Is Yes", "artist": "PLAVE", "streams": null, "index": null, "d": 8}, {"rank": 20, "title": "Baila", "artist": "임영웅", "streams": null, "index": null, "d": -4}, {"rank": 21, "title": "A Bientot RE", "artist": "임영웅", "streams": null, "index": null, "d": -6}, {"rank": 22, "title": "살아온 우리에게", "artist": "임영웅", "streams": null, "index": null, "d": -3}, {"rank": 23, "title": "꾼", "artist": "PLAVE", "streams": null, "index": null, "d": 5}, {"rank": 24, "title": "New York", "artist": "임영웅", "streams": null, "index": null, "d": -3}, {"rank": 25, "title": "미워요 RE", "artist": "임영웅", "streams": null, "index": null, "d": -8}, {"rank": 26, "title": "With", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 4}, {"rank": 27, "title": "그댈 위한 멜로디", "artist": "임영웅", "streams": null, "index": null, "d": -5}, {"rank": 28, "title": "Rewind", "artist": "PLAVE", "streams": null, "index": null, "d": 1}, {"rank": 29, "title": "퇴사할게여 (Narr. 기안84)", "artist": "소연 (SOYEON)", "streams": null, "index": null, "d": -6}, {"rank": 30, "title": "나는야 HERO", "artist": "임영웅", "streams": null, "index": null, "d": -5}, {"rank": 31, "title": "LOVE ATTACK", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 2}, {"rank": 32, "title": "Star Trace (Afro Remix by IMLAY)", "artist": "PLAVE", "streams": null, "index": null, "d": -23}, {"rank": 33, "title": "Star Trace (Future House Remix by jeonghyeon)", "artist": "PLAVE", "streams": null, "index": null, "d": -24}, {"rank": 34, "title": "Drowning", "artist": "WOODZ", "streams": null, "index": null, "d": 0}, {"rank": 35, "title": "갑자기", "artist": "아이오아이 (I.O.I)", "streams": null, "index": null, "d": 0}, {"rank": 36, "title": "BAD", "artist": "ATEEZ (에이티즈)", "streams": null, "index": null, "d": 0}, {"rank": 37, "title": "REDRED", "artist": "CORTIS (코르티스)", "streams": null, "index": null, "d": 1}, {"rank": 38, "title": "만찬가", "artist": "태연 (TAEYEON)", "streams": null, "index": null, "d": -1}, {"rank": 39, "title": "사랑하게 될 거야", "artist": "한로로", "streams": null, "index": null, "d": 0}, {"rank": 40, "title": "Love is Blind (Feat. Jung Kook of BTS)", "artist": "코드 쿤스트 (CODE KUNST) & 정국", "streams": null, "index": null, "d": 1}, {"rank": 41, "title": "Looks Can Kill", "artist": "IVE (아이브)", "streams": null, "index": null, "d": 1}, {"rank": 42, "title": "It's Me", "artist": "아일릿(ILLIT)", "streams": null, "index": null, "d": 1}, {"rank": 43, "title": "내게 사랑이 뭐냐고 물어본다면", "artist": "로이킴", "streams": null, "index": null, "d": -3}, {"rank": 44, "title": "Good Goodbye", "artist": "화사 (HWASA)", "streams": null, "index": null, "d": 1}, {"rank": 45, "title": "외사랑 (feat. 최유리)", "artist": "진영 (GOT7)", "streams": null, "index": null, "d": 1}, {"rank": 46, "title": "소문의 낙원", "artist": "AKMU (악뮤)", "streams": null, "index": null, "d": null}, {"rank": 47, "title": "Deja Vu", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": -3}, {"rank": 48, "title": "0＋0", "artist": "한로로", "streams": null, "index": null, "d": -1}, {"rank": 49, "title": "Pretty Girl", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": -1}, {"rank": 50, "title": "Popcorn", "artist": "도경수 (D.O.)", "streams": null, "index": null, "d": -1}]}, {"id": "bugs", "name": "Bugs", "sub": "实时榜", "color": "#ff5a1f", "rows": [{"rank": 1, "title": "꿈꾸던 어른이 되었나요?", "artist": "머무르", "streams": null, "index": null, "d": 0}, {"rank": 2, "title": "연애의 조건 (Love Options)", "artist": "베스티(BESTie)", "streams": null, "index": null, "d": 1}, {"rank": 3, "title": "This is our Christmas", "artist": "포레스텔라(Forestella)", "streams": null, "index": null, "d": -1}, {"rank": 4, "title": "체포하겠어", "artist": "아일릿(ILLIT)", "streams": null, "index": null, "d": 0}, {"rank": 5, "title": "NEON", "artist": "A2O, A2O LITE", "streams": null, "index": null, "d": 0}, {"rank": 6, "title": "LOVE ATTACK", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 7}, {"rank": 7, "title": "Love is Blind (Feat. Jung Kook of BTS)", "artist": "코드 쿤스트, 정국", "streams": null, "index": null, "d": -1}, {"rank": 8, "title": "With", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": -1}, {"rank": 9, "title": "BAD", "artist": "ATEEZ(에이티즈)", "streams": null, "index": null, "d": 2}, {"rank": 10, "title": "생각을 멈추다 보면", "artist": "최유리", "streams": null, "index": null, "d": 2}, {"rank": 11, "title": "외사랑 (feat. 최유리)", "artist": "진영 (GOT7)", "streams": null, "index": null, "d": -2}, {"rank": 12, "title": "미장센", "artist": "에픽하이 (EPIK HIGH), 다비치", "streams": null, "index": null, "d": 5}, {"rank": 13, "title": "퇴사할게여 (Narr. 기안84)", "artist": "소연 (SOYEON)", "streams": null, "index": null, "d": 19}, {"rank": 14, "title": "백화요란 (Inside Out)", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 1}, {"rank": 15, "title": "삐그덕 (Feat. 아이유)", "artist": "Crush", "streams": null, "index": null, "d": -5}, {"rank": 16, "title": "Looks Can Kill", "artist": "IVE (아이브)", "streams": null, "index": null, "d": 0}, {"rank": 17, "title": "갑자기", "artist": "아이오아이(I.O.I)", "streams": null, "index": null, "d": 1}, {"rank": 18, "title": "Heavy Serenade", "artist": "NMIXX", "streams": null, "index": null, "d": -10}, {"rank": 19, "title": "만찬가", "artist": "태연 (TAEYEON)", "streams": null, "index": null, "d": -5}, {"rank": 20, "title": "기립 (GiiiRIP)", "artist": "BIGBANG (빅뱅)", "streams": null, "index": null, "d": 0}, {"rank": 21, "title": "It′s Me", "artist": "아일릿(ILLIT)", "streams": null, "index": null, "d": 5}, {"rank": 22, "title": "Unspecial", "artist": "태연 (TAEYEON)", "streams": null, "index": null, "d": 9}, {"rank": 23, "title": "REDRED", "artist": "CORTIS (코르티스)", "streams": null, "index": null, "d": -2}, {"rank": 24, "title": "사쿠란보", "artist": "YENA (최예나)", "streams": null, "index": null, "d": 11}, {"rank": 25, "title": "Drowning", "artist": "WOODZ", "streams": null, "index": null, "d": 4}, {"rank": 26, "title": "Santa Tell Me", "artist": "Ariana Grande(아리아나 그란데)", "streams": null, "index": null, "d": 21}, {"rank": 27, "title": "All I Want for Christmas Is You", "artist": "Mariah Carey(머라이어 캐리)", "streams": null, "index": null, "d": 0}, {"rank": 28, "title": "내게 사랑이 뭐냐고 물어본다면", "artist": "로이킴", "streams": null, "index": null, "d": -6}, {"rank": 29, "title": "봄 내음보다 너를", "artist": "김나영", "streams": null, "index": null, "d": -1}, {"rank": 30, "title": "LEMONADE", "artist": "aespa", "streams": null, "index": null, "d": 12}, {"rank": 31, "title": "Good Goodbye", "artist": "화사 (HWASA)", "streams": null, "index": null, "d": -8}, {"rank": 32, "title": "RUDE!", "artist": "Hearts2Hearts (하츠투하츠)", "streams": null, "index": null, "d": 14}, {"rank": 33, "title": "기쁨, 슬픔, 아름다운 마음", "artist": "AKMU(악뮤)", "streams": null, "index": null, "d": -3}, {"rank": 34, "title": "사랑은 봄비처럼... 이별은 겨울비처럼", "artist": "임현정", "streams": null, "index": null, "d": 6}, {"rank": 35, "title": "모든 날, 모든 순간 (Every day, Every Moment)", "artist": "폴킴(Paul Kim)", "streams": null, "index": null, "d": -1}, {"rank": 36, "title": "멸종위기사랑", "artist": "이찬혁", "streams": null, "index": null, "d": 33}, {"rank": 37, "title": "Deja Vu", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": -4}, {"rank": 38, "title": "toxic till the end", "artist": "로제(ROSÉ)", "streams": null, "index": null, "d": -1}, {"rank": 39, "title": "어떻게 이별까지 사랑하겠어, 널 사랑하는 거지", "artist": "AKMU(악뮤)", "streams": null, "index": null, "d": 5}, {"rank": 40, "title": "Pretty Girl", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": -2}, {"rank": 41, "title": "Drip", "artist": "ATEEZ(에이티즈)", "streams": null, "index": null, "d": -17}, {"rank": 42, "title": "사랑하게 될 거야", "artist": "한로로", "streams": null, "index": null, "d": -23}, {"rank": 43, "title": "CRASH", "artist": "ALLDAY PROJECT", "streams": null, "index": null, "d": 5}, {"rank": 44, "title": "Blue Valentine", "artist": "NMIXX", "streams": null, "index": null, "d": -5}, {"rank": 45, "title": "그대만 있다면 (여름날 우리 X 너드커넥션 (Nerd Connection))", "artist": "너드커넥션(Nerd Connection)", "streams": null, "index": null, "d": 31}, {"rank": 46, "title": "Ditto", "artist": "NewJeans", "streams": null, "index": null, "d": 5}, {"rank": 47, "title": "like JENNIE", "artist": "제니 (JENNIE)", "streams": null, "index": null, "d": 40}, {"rank": 48, "title": "천상연", "artist": "이창섭", "streams": null, "index": null, "d": 7}, {"rank": 49, "title": "Prankstar (Feat. DPR IAN)", "artist": "코드 쿤스트, DPR IAN", "streams": null, "index": null, "d": 11}, {"rank": 50, "title": "뛰어(JUMP)", "artist": "BLACKPINK", "streams": null, "index": null, "d": 14}, {"rank": 51, "title": "HAPPY", "artist": "DAY6 (데이식스)", "streams": null, "index": null, "d": -8}, {"rank": 52, "title": "너에게 닿기를", "artist": "10CM", "streams": null, "index": null, "d": 23}, {"rank": 53, "title": "Whiplash", "artist": "aespa", "streams": null, "index": null, "d": 12}, {"rank": 54, "title": "Guitarist", "artist": "도경수(D.O.)", "streams": null, "index": null, "d": 42}, {"rank": 55, "title": "캐치 캐치", "artist": "YENA (최예나)", "streams": null, "index": null, "d": 3}, {"rank": 56, "title": "FAMOUS", "artist": "ALLDAY PROJECT", "streams": null, "index": null, "d": 30}, {"rank": 57, "title": "한 페이지가 될 수 있게", "artist": "DAY6 (데이식스)", "streams": null, "index": null, "d": -1}, {"rank": 58, "title": "Dear my crazy soulmate", "artist": "아이유(IU)", "streams": null, "index": null, "d": -9}, {"rank": 59, "title": "Hype Boy", "artist": "NewJeans", "streams": null, "index": null, "d": 12}, {"rank": 60, "title": "그대 작은 나의 세상이 되어", "artist": "카더가든", "streams": null, "index": null, "d": 35}, {"rank": 61, "title": "Golden", "artist": "HUNTR/X, EJAE, AUDREY NUNA, REI AMI, KPop Demon Hunters Cast", "streams": null, "index": null, "d": null}, {"rank": 62, "title": "소문의 낙원", "artist": "AKMU(악뮤)", "streams": null, "index": null, "d": 31}, {"rank": 63, "title": "에피소드", "artist": "이무진", "streams": null, "index": null, "d": null}, {"rank": 64, "title": "0+0", "artist": "한로로", "streams": null, "index": null, "d": -39}, {"rank": 65, "title": "소나기", "artist": "이클립스 (ECLIPSE)", "streams": null, "index": null, "d": 18}, {"rank": 66, "title": "주저하는 연인들을 위해", "artist": "잔나비", "streams": null, "index": null, "d": -9}, {"rank": 67, "title": "404 (New Era)", "artist": "KiiiKiii (키키)", "streams": null, "index": null, "d": -22}, {"rank": 68, "title": "첫 만남은 계획대로 되지 않아", "artist": "TWS (투어스)", "streams": null, "index": null, "d": 30}, {"rank": 69, "title": "타임캡슐", "artist": "다비치", "streams": null, "index": null, "d": -6}, {"rank": 70, "title": "REBEL HEART", "artist": "IVE (아이브)", "streams": null, "index": null, "d": 11}, {"rank": 71, "title": "모르시나요(PROD.로코베리)", "artist": "조째즈", "streams": null, "index": null, "d": -21}, {"rank": 72, "title": "Pinball", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 16}, {"rank": 73, "title": "첫 눈", "artist": "EXO", "streams": null, "index": null, "d": -14}, {"rank": 74, "title": "Angel Bite", "artist": "투모로우바이투게더", "streams": null, "index": null, "d": 5}, {"rank": 75, "title": "Pop Off Pop Off", "artist": "KiiiKiii (키키)", "streams": null, "index": null, "d": -7}, {"rank": 76, "title": "청춘만화", "artist": "이무진", "streams": null, "index": null, "d": 18}, {"rank": 77, "title": "Snowman", "artist": "Sia(시아)", "streams": null, "index": null, "d": null}, {"rank": 78, "title": "Popcorn", "artist": "도경수(D.O.)", "streams": null, "index": null, "d": -42}, {"rank": 79, "title": "Skibidi", "artist": "소녀시대-효리수 (Girls' Generation-HRS)", "streams": null, "index": null, "d": 21}, {"rank": 80, "title": "Runaway", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 0}, {"rank": 81, "title": "I AM", "artist": "IVE (아이브)", "streams": null, "index": null, "d": -15}, {"rank": 82, "title": "이 별로부터", "artist": "아이유(IU)", "streams": null, "index": null, "d": -8}, {"rank": 83, "title": "NOT CUTE ANYMORE", "artist": "아일릿(ILLIT)", "streams": null, "index": null, "d": 1}, {"rank": 84, "title": "Magnetic", "artist": "아일릿(ILLIT)", "streams": null, "index": null, "d": -7}, {"rank": 85, "title": "Welcome to the Show", "artist": "DAY6 (데이식스)", "streams": null, "index": null, "d": -7}, {"rank": 86, "title": "입춘", "artist": "한로로", "streams": null, "index": null, "d": -32}, {"rank": 87, "title": "사랑인가 봐", "artist": "멜로망스(MeloMance)", "streams": null, "index": null, "d": 5}, {"rank": 88, "title": "달리 표현할 수 없어요", "artist": "로이킴", "streams": null, "index": null, "d": -3}, {"rank": 89, "title": "나는 반딧불", "artist": "황가람", "streams": null, "index": null, "d": null}, {"rank": 90, "title": "Lemon Tang", "artist": "Hearts2Hearts (하츠투하츠)", "streams": null, "index": null, "d": 7}, {"rank": 91, "title": "BANG BANG", "artist": "IVE (아이브)", "streams": null, "index": null, "d": -29}, {"rank": 92, "title": "XOXO (feat. Tabber, Rad Museum)", "artist": "DEAN(딘)", "streams": null, "index": null, "d": null}, {"rank": 93, "title": "Supernova", "artist": "aespa", "streams": null, "index": null, "d": -23}, {"rank": 94, "title": "예뻤어", "artist": "DAY6 (데이식스)", "streams": null, "index": null, "d": -22}, {"rank": 95, "title": "Less than a Lover", "artist": "제니 (JENNIE)", "streams": null, "index": null, "d": -28}, {"rank": 96, "title": "BiiiG", "artist": "BIGBANG (빅뱅)", "streams": null, "index": null, "d": -35}, {"rank": 97, "title": "고민중독", "artist": "QWER", "streams": null, "index": null, "d": -6}, {"rank": 98, "title": "널", "artist": "이소라", "streams": null, "index": null, "d": -25}, {"rank": 99, "title": "APT.", "artist": "로제(ROSÉ), Bruno Mars(브루노 마스)", "streams": null, "index": null, "d": -17}, {"rank": 100, "title": "당신이 좋아", "artist": "찐이", "streams": null, "index": null, "d": null}]}, {"id": "flo", "name": "FLO", "sub": "实时榜", "color": "#5b3fd6", "rows": [{"rank": 1, "title": "꿈꾸던 어른이 되었나요?", "artist": "머무르", "streams": null, "index": null, "d": 0}, {"rank": 2, "title": "연애의 조건", "artist": "베스티 (BESTie)", "streams": null, "index": null, "d": 0}, {"rank": 3, "title": "이 밤을 빌려 말해요", "artist": "PLAVE", "streams": null, "index": null, "d": 0}, {"rank": 4, "title": "NEON", "artist": "A2O LITE", "streams": null, "index": null, "d": 0}, {"rank": 5, "title": "체포하겠어", "artist": "아일릿(ILLIT)", "streams": null, "index": null, "d": 0}, {"rank": 6, "title": "Star Trace", "artist": "PLAVE", "streams": null, "index": null, "d": 0}, {"rank": 7, "title": "푸른 하늘에 단비", "artist": "PLAVE", "streams": null, "index": null, "d": 0}, {"rank": 8, "title": "Lowkey", "artist": "PLAVE", "streams": null, "index": null, "d": 1}, {"rank": 9, "title": "The Answer Is Yes", "artist": "PLAVE", "streams": null, "index": null, "d": -1}, {"rank": 10, "title": "Rewind", "artist": "PLAVE", "streams": null, "index": null, "d": 0}, {"rank": 11, "title": "With", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 1}, {"rank": 12, "title": "꾼", "artist": "PLAVE", "streams": null, "index": null, "d": -1}, {"rank": 13, "title": "LOVE ATTACK", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 2}, {"rank": 14, "title": "생각을 멈추다 보면", "artist": "최유리", "streams": null, "index": null, "d": 0}, {"rank": 15, "title": "Star Trace (Future House Remix by jeonghyeon)", "artist": "PLAVE", "streams": null, "index": null, "d": -9}, {"rank": 16, "title": "퇴사할게여 (Narr. 기안84)", "artist": "소연 (SOYEON)", "streams": null, "index": null, "d": 1}, {"rank": 17, "title": "Star Trace (Afro Remix by IMLAY)", "artist": "PLAVE", "streams": null, "index": null, "d": -11}, {"rank": 18, "title": "BAD", "artist": "ATEEZ(에이티즈)", "streams": null, "index": null, "d": 0}, {"rank": 19, "title": "REDRED", "artist": "CORTIS (코르티스)", "streams": null, "index": null, "d": 0}, {"rank": 20, "title": "갑자기", "artist": "아이오아이 (I.O.I)", "streams": null, "index": null, "d": 1}, {"rank": 21, "title": "사랑은 늘 도망가", "artist": "임영웅", "streams": null, "index": null, "d": -1}, {"rank": 22, "title": "외사랑 (feat. 최유리)", "artist": "진영", "streams": null, "index": null, "d": 0}, {"rank": 23, "title": "우리들의 블루스", "artist": "임영웅", "streams": null, "index": null, "d": 0}, {"rank": 24, "title": "Heavy Serenade", "artist": "NMIXX", "streams": null, "index": null, "d": 4}, {"rank": 25, "title": "It′s Me", "artist": "아일릿(ILLIT)", "streams": null, "index": null, "d": -1}, {"rank": 26, "title": "Looks Can Kill", "artist": "IVE (아이브)", "streams": null, "index": null, "d": 0}, {"rank": 27, "title": "Drowning", "artist": "WOODZ", "streams": null, "index": null, "d": -2}, {"rank": 28, "title": "Love is Blind (Feat. Jung Kook of BTS)", "artist": "코드 쿤스트 (CODE KUNST)", "streams": null, "index": null, "d": 2}, {"rank": 29, "title": "또또", "artist": "임영웅", "streams": null, "index": null, "d": -2}, {"rank": 30, "title": "만찬가", "artist": "태연 (TAEYEON)", "streams": null, "index": null, "d": 8}, {"rank": 31, "title": "순간을 영원처럼", "artist": "임영웅", "streams": null, "index": null, "d": -2}, {"rank": 32, "title": "Good Goodbye", "artist": "화사 (HWASA)", "streams": null, "index": null, "d": 12}, {"rank": 33, "title": "내게 사랑이 뭐냐고 물어본다면", "artist": "로이킴", "streams": null, "index": null, "d": 9}, {"rank": 34, "title": "부디 행복해질 것", "artist": "임영웅", "streams": null, "index": null, "d": -3}, {"rank": 35, "title": "Baila", "artist": "임영웅", "streams": null, "index": null, "d": -3}, {"rank": 36, "title": "백화요란 (Inside Out)", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 10}, {"rank": 37, "title": "그댈 위한 멜로디", "artist": "임영웅", "streams": null, "index": null, "d": -3}, {"rank": 38, "title": "모래 알갱이 RE", "artist": "임영웅", "streams": null, "index": null, "d": -5}, {"rank": 39, "title": "Deja Vu", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 6}, {"rank": 40, "title": "모이세", "artist": "임영웅", "streams": null, "index": null, "d": -5}, {"rank": 41, "title": "살아온 우리에게", "artist": "임영웅", "streams": null, "index": null, "d": -4}, {"rank": 42, "title": "사랑은 늘 도망가 RE", "artist": "임영웅", "streams": null, "index": null, "d": -3}, {"rank": 43, "title": "A Bientot RE", "artist": "임영웅", "streams": null, "index": null, "d": -7}, {"rank": 44, "title": "미워요 RE", "artist": "임영웅", "streams": null, "index": null, "d": -3}, {"rank": 45, "title": "New York", "artist": "임영웅", "streams": null, "index": null, "d": -5}, {"rank": 46, "title": "나는야 HERO", "artist": "임영웅", "streams": null, "index": null, "d": -3}, {"rank": 47, "title": "Popcorn", "artist": "도경수(D.O.)", "streams": null, "index": null, "d": 0}, {"rank": 48, "title": "Santa Tell Me", "artist": "Ariana Grande", "streams": null, "index": null, "d": 1}, {"rank": 49, "title": "봄 내음보다 너를", "artist": "김나영", "streams": null, "index": null, "d": -1}, {"rank": 50, "title": "Pretty Girl", "artist": "RESCENE (리센느)", "streams": null, "index": null, "d": 0}, {"rank": 51, "title": "기쁨, 슬픔, 아름다운 마음", "artist": "AKMU (악뮤)", "streams": null, "index": null, "d": 1}, {"rank": 52, "title": "All I Want for Christmas Is You", "artist": "Mariah Carey", "streams": null, "index": null, "d": 11}, {"rank": 53, "title": "사랑하게 될 거야", "artist": "한로로", "streams": null, "index": null, "d": 8}, {"rank": 54, "title": "어떻게 이별까지 사랑하겠어, 널 사랑하는 거지", "artist": "AKMU (악뮤)", "streams": null, "index": null, "d": -3}, {"rank": 55, "title": "그대만 있다면 (여름날 우리 X 너드커넥션 (Nerd Connection))", "artist": "너드커넥션 (Nerd Connection)", "streams": null, "index": null, "d": 5}, {"rank": 56, "title": "빛이 나는 사람", "artist": "김호중", "streams": null, "index": null, "d": -3}, {"rank": 57, "title": "함께 가 줄래", "artist": "김호중", "streams": null, "index": null, "d": -1}, {"rank": 58, "title": "쏜살", "artist": "김호중", "streams": null, "index": null, "d": -4}, {"rank": 59, "title": "그대... 떠나도", "artist": "김호중", "streams": null, "index": null, "d": -4}, {"rank": 60, "title": "봄날에", "artist": "김호중", "streams": null, "index": null, "d": -3}, {"rank": 61, "title": "바람이 부는 날엔", "artist": "김호중", "streams": null, "index": null, "d": -3}, {"rank": 62, "title": "타임캡슐", "artist": "다비치", "streams": null, "index": null, "d": 3}, {"rank": 63, "title": "별 헤는 밤", "artist": "김호중", "streams": null, "index": null, "d": -4}, {"rank": 64, "title": "어제보다 슬픈 오늘", "artist": "우디 (Woody)", "streams": null, "index": null, "d": 2}, {"rank": 65, "title": "LEMONADE", "artist": "aespa", "streams": null, "index": null, "d": 2}, {"rank": 66, "title": "캐치 캐치", "artist": "YENA (최예나)", "streams": null, "index": null, "d": -2}, {"rank": 67, "title": "기립 (GiiiRIP)", "artist": "BIGBANG (빅뱅)", "streams": null, "index": null, "d": 2}, {"rank": 68, "title": "RUDE!", "artist": "Hearts2Hearts (하츠투하츠)", "streams": null, "index": null, "d": -6}, {"rank": 69, "title": "삐그덕 (Feat. 아이유)", "artist": "Crush", "streams": null, "index": null, "d": 3}, {"rank": 70, "title": "Flower", "artist": "오반(OVAN)", "streams": null, "index": null, "d": -2}, {"rank": 71, "title": "마음의 숲", "artist": "조선힙합", "streams": null, "index": null, "d": -1}, {"rank": 72, "title": "소나기", "artist": "이클립스 (ECLIPSE)", "streams": null, "index": null, "d": -1}, {"rank": 73, "title": "Make It To Christmas", "artist": "Alessia Cara", "streams": null, "index": null, "d": 5}, {"rank": 74, "title": "Blue Valentine", "artist": "NMIXX", "streams": null, "index": null, "d": -1}, {"rank": 75, "title": "첫 눈", "artist": "EXO", "streams": null, "index": null, "d": -1}, {"rank": 76, "title": "눈이 오잖아(Feat.헤이즈)", "artist": "이무진", "streams": null, "index": null, "d": 0}, {"rank": 77, "title": "천상연", "artist": "이창섭", "streams": null, "index": null, "d": 0}, {"rank": 78, "title": "너의 모든 순간", "artist": "성시경", "streams": null, "index": null, "d": 2}, {"rank": 79, "title": "인사", "artist": "범진", "streams": null, "index": null, "d": -4}, {"rank": 80, "title": "다정히 내 이름을 부르면", "artist": "경서예지", "streams": null, "index": null, "d": -1}, {"rank": 81, "title": "0+0", "artist": "한로로", "streams": null, "index": null, "d": 1}, {"rank": 82, "title": "모르시나요(PROD.로코베리)", "artist": "조째즈", "streams": null, "index": null, "d": 1}, {"rank": 83, "title": "멸종위기사랑", "artist": "이찬혁", "streams": null, "index": null, "d": 1}, {"rank": 84, "title": "BANG BANG", "artist": "IVE (아이브)", "streams": null, "index": null, "d": -3}, {"rank": 85, "title": "소문의 낙원", "artist": "AKMU (악뮤)", "streams": null, "index": null, "d": 0}, {"rank": 86, "title": "404 (New Era)", "artist": "KiiiKiii (키키)", "streams": null, "index": null, "d": 0}, {"rank": 87, "title": "Snowman", "artist": "Sia", "streams": null, "index": null, "d": 3}, {"rank": 88, "title": "Drip", "artist": "ATEEZ(에이티즈)", "streams": null, "index": null, "d": 1}, {"rank": 89, "title": "Whiplash", "artist": "aespa", "streams": null, "index": null, "d": 4}, {"rank": 90, "title": "CRASH", "artist": "ALLDAY PROJECT", "streams": null, "index": null, "d": 4}, {"rank": 91, "title": "사쿠란보", "artist": "YENA (최예나)", "streams": null, "index": null, "d": 1}, {"rank": 92, "title": "떠나가요, 떠나지마요 : 시대를 초월한 마음", "artist": "순순희(기태)", "streams": null, "index": null, "d": -5}, {"rank": 93, "title": "가까운 듯 먼 그대여", "artist": "카더가든", "streams": null, "index": null, "d": -5}, {"rank": 94, "title": "크리스마스니까", "artist": "성시경", "streams": null, "index": null, "d": 2}, {"rank": 95, "title": "like JENNIE", "artist": "제니 (JENNIE)", "streams": null, "index": null, "d": 2}, {"rank": 96, "title": "toxic till the end", "artist": "로제 (ROSÉ)", "streams": null, "index": null, "d": -5}, {"rank": 97, "title": "Pop Off Pop Off", "artist": "KiiiKiii (키키)", "streams": null, "index": null, "d": -2}, {"rank": 98, "title": "헤어지자 말해요", "artist": "박재정", "streams": null, "index": null, "d": 0}, {"rank": 99, "title": "Must Have Love (우리들의 겨울)", "artist": "SG워너비", "streams": null, "index": null, "d": null}, {"rank": 100, "title": "나는 반딧불", "artist": "황가람", "streams": null, "index": null, "d": -1}]}, {"id": "vibe", "name": "VIBE", "sub": "实时榜", "color": "#ff2d55", "rows": [{"rank": 1, "title": "꿈꾸던 어른이 되었나요?", "artist": "머무르", "streams": null, "index": null, "d": 0}, {"rank": 2, "title": "연애의 조건 (Love Options)", "artist": "베스티", "streams": null, "index": null, "d": 0}, {"rank": 3, "title": "체포하겠어", "artist": "아일릿(ILLIT)", "streams": null, "index": null, "d": 0}, {"rank": 4, "title": "NEON", "artist": "A2O", "streams": null, "index": null, "d": 0}, {"rank": 5, "title": "퇴사할게여 (Narr. 기안84)", "artist": "소연 (SOYEON)", "streams": null, "index": null, "d": 0}, {"rank": 6, "title": "생각을 멈추다 보면", "artist": "최유리", "streams": null, "index": null, "d": 0}, {"rank": 7, "title": "With", "artist": "RESCENE(리센느)", "streams": null, "index": null, "d": 0}, {"rank": 8, "title": "LOVE ATTACK", "artist": "RESCENE(리센느)", "streams": null, "index": null, "d": 0}, {"rank": 9, "title": "갑자기", "artist": "아이오아이 (I.O.I)", "streams": null, "index": null, "d": 0}, {"rank": 10, "title": "BAD", "artist": "ATEEZ(에이티즈)", "streams": null, "index": null, "d": 0}, {"rank": 11, "title": "너의 차선", "artist": "조선힙합", "streams": null, "index": null, "d": 0}, {"rank": 12, "title": "REDRED", "artist": "CORTIS (코르티스)", "streams": null, "index": null, "d": 0}, {"rank": 13, "title": "만찬가", "artist": "태연 (TAEYEON)", "streams": null, "index": null, "d": 0}, {"rank": 14, "title": "Looks Can Kill", "artist": "IVE(아이브)", "streams": null, "index": null, "d": 0}, {"rank": 15, "title": "Drowning", "artist": "WOODZ", "streams": null, "index": null, "d": 0}, {"rank": 16, "title": "마음의 숲", "artist": "조선힙합", "streams": null, "index": null, "d": 0}, {"rank": 17, "title": "It's Me", "artist": "아일릿(ILLIT)", "streams": null, "index": null, "d": 0}, {"rank": 18, "title": "봄 내음보다 너를", "artist": "김나영", "streams": null, "index": null, "d": 2}, {"rank": 19, "title": "기쁨, 슬픔, 아름다운 마음", "artist": "AKMU(악뮤)", "streams": null, "index": null, "d": 0}, {"rank": 20, "title": "기립 (GiiiRIP)", "artist": "BIGBANG (빅뱅)", "streams": null, "index": null, "d": -2}, {"rank": 21, "title": "Good Goodbye", "artist": "화사(HWASA)", "streams": null, "index": null, "d": 0}, {"rank": 22, "title": "All I Want for Christmas Is You", "artist": "Mariah Carey", "streams": null, "index": null, "d": 0}, {"rank": 23, "title": "모르시나요 (PROD. 로코베리)", "artist": "조째즈", "streams": null, "index": null, "d": 1}, {"rank": 24, "title": "Pretty Girl", "artist": "RESCENE(리센느)", "streams": null, "index": null, "d": -1}, {"rank": 25, "title": "사랑하게 될 거야", "artist": "한로로", "streams": null, "index": null, "d": 0}, {"rank": 26, "title": "어떻게 이별까지 사랑하겠어, 널 사랑하는 거지", "artist": "AKMU(악뮤)", "streams": null, "index": null, "d": 3}, {"rank": 27, "title": "타임캡슐", "artist": "다비치", "streams": null, "index": null, "d": 1}, {"rank": 28, "title": "사쿠란보", "artist": "YENA(최예나)", "streams": null, "index": null, "d": -1}, {"rank": 29, "title": "캐치 캐치", "artist": "YENA(최예나)", "streams": null, "index": null, "d": -3}, {"rank": 30, "title": "너의 모든 순간", "artist": "성시경", "streams": null, "index": null, "d": 0}, {"rank": 31, "title": "백화요란 (Inside Out)", "artist": "RESCENE(리센느)", "streams": null, "index": null, "d": 0}, {"rank": 32, "title": "Deja Vu", "artist": "RESCENE(리센느)", "streams": null, "index": null, "d": 0}, {"rank": 33, "title": "내게 사랑이 뭐냐고 물어본다면", "artist": "로이킴", "streams": null, "index": null, "d": 2}, {"rank": 34, "title": "어제보다 슬픈 오늘", "artist": "우디 (Woody)", "streams": null, "index": null, "d": -1}, {"rank": 35, "title": "0+0", "artist": "한로로", "streams": null, "index": null, "d": 1}, {"rank": 36, "title": "소문의 낙원", "artist": "AKMU(악뮤)", "streams": null, "index": null, "d": -2}, {"rank": 37, "title": "나는 반딧불", "artist": "황가람", "streams": null, "index": null, "d": 2}, {"rank": 38, "title": "그대만 있다면 (여름날 우리 X 너드커넥션 (Nerd Connection))", "artist": "너드커넥션(Nerd Connection)", "streams": null, "index": null, "d": -1}, {"rank": 39, "title": "Heavy Serenade", "artist": "NMIXX", "streams": null, "index": null, "d": 2}, {"rank": 40, "title": "마음이라는 우물", "artist": "조선힙합", "streams": null, "index": null, "d": -2}, {"rank": 41, "title": "RUDE!", "artist": "Hearts2Hearts (하츠투하츠)", "streams": null, "index": null, "d": 1}, {"rank": 42, "title": "삐그덕 (Feat. 아이유)", "artist": "Crush", "streams": null, "index": null, "d": -2}, {"rank": 43, "title": "Popcorn", "artist": "도경수(D.O.)", "streams": null, "index": null, "d": 0}, {"rank": 44, "title": "CRASH", "artist": "ALLDAY PROJECT", "streams": null, "index": null, "d": 0}, {"rank": 45, "title": "여름아 부탁해", "artist": "볼빨간사춘기", "streams": null, "index": null, "d": 0}, {"rank": 46, "title": "거리에서", "artist": "성시경", "streams": null, "index": null, "d": 1}, {"rank": 47, "title": "첫눈처럼 너에게 가겠다", "artist": "에일리(Ailee)", "streams": null, "index": null, "d": 2}, {"rank": 48, "title": "BANG BANG", "artist": "IVE(아이브)", "streams": null, "index": null, "d": -2}, {"rank": 49, "title": "나를 사랑하지 말아요", "artist": "허각", "streams": null, "index": null, "d": 29}, {"rank": 50, "title": "Pop Off Pop Off", "artist": "KiiiKiii (키키)", "streams": null, "index": null, "d": 0}, {"rank": 51, "title": "LEMONADE", "artist": "aespa", "streams": null, "index": null, "d": -3}, {"rank": 52, "title": "뛰어(JUMP)", "artist": "BLACKPINK", "streams": null, "index": null, "d": -1}, {"rank": 53, "title": "Santa Tell Me", "artist": "Ariana Grande", "streams": null, "index": null, "d": 6}, {"rank": 54, "title": "Golden", "artist": "KPop Demon Hunters Cast", "streams": null, "index": null, "d": 0}, {"rank": 55, "title": "헤어지자 말해요", "artist": "박재정", "streams": null, "index": null, "d": 2}, {"rank": 56, "title": "청춘만화", "artist": "이무진", "streams": null, "index": null, "d": -3}, {"rank": 57, "title": "외사랑 (feat. 최유리)", "artist": "진영 (GOT7)", "streams": null, "index": null, "d": 3}, {"rank": 58, "title": "Whiplash", "artist": "aespa", "streams": null, "index": null, "d": -3}, {"rank": 59, "title": "주저하는 연인들을 위해", "artist": "잔나비", "streams": null, "index": null, "d": -7}, {"rank": 60, "title": "비의 랩소디", "artist": "임재현", "streams": null, "index": null, "d": 1}, {"rank": 61, "title": "멸종위기사랑", "artist": "이찬혁", "streams": null, "index": null, "d": -5}, {"rank": 62, "title": "Drip", "artist": "ATEEZ(에이티즈)", "streams": null, "index": null, "d": 3}, {"rank": 63, "title": "Skibidi", "artist": "소녀시대-효리수 (Girls' Generation-HRS)", "streams": null, "index": null, "d": -5}, {"rank": 64, "title": "404 (New Era)", "artist": "KiiiKiii (키키)", "streams": null, "index": null, "d": 3}, {"rank": 65, "title": "한 페이지가 될 수 있게", "artist": "DAY6(데이식스)", "streams": null, "index": null, "d": 4}, {"rank": 66, "title": "너에게 닿기를", "artist": "10CM", "streams": null, "index": null, "d": -3}, {"rank": 67, "title": "BiiiG", "artist": "BIGBANG (빅뱅)", "streams": null, "index": null, "d": -1}, {"rank": 68, "title": "그대 작은 나의 세상이 되어", "artist": "카더가든", "streams": null, "index": null, "d": -6}, {"rank": 69, "title": "행복하지 말아요", "artist": "DK(디셈버)", "streams": null, "index": null, "d": -5}, {"rank": 70, "title": "에피소드", "artist": "이무진", "streams": null, "index": null, "d": -2}, {"rank": 71, "title": "또 사랑이라니 (Prod. 윤종신)", "artist": "이창섭", "streams": null, "index": null, "d": 1}, {"rank": 72, "title": "푸른 산호초", "artist": "이수현", "streams": null, "index": null, "d": -2}, {"rank": 73, "title": "눈을 감아도(2026)", "artist": "순순희(지환)", "streams": null, "index": null, "d": 1}, {"rank": 74, "title": "슬픈 초대장", "artist": "순순희(지환)", "streams": null, "index": null, "d": 2}, {"rank": 75, "title": "그래 늦지 않았어 (2025)", "artist": "아샤트리", "streams": null, "index": null, "d": 2}, {"rank": 76, "title": "떠나가요, 떠나지마요 : 시대를 초월한 마음", "artist": "순순희(기태)", "streams": null, "index": null, "d": -5}, {"rank": 77, "title": "Lemon Tang", "artist": "Hearts2Hearts (하츠투하츠)", "streams": null, "index": null, "d": 2}, {"rank": 78, "title": "입춘", "artist": "한로로", "streams": null, "index": null, "d": -5}, {"rank": 79, "title": "HAPPY", "artist": "DAY6(데이식스)", "streams": null, "index": null, "d": 4}, {"rank": 80, "title": "눈물이 더 가까운 사람 (2026)", "artist": "먼데이 키즈", "streams": null, "index": null, "d": 0}, {"rank": 81, "title": "미치게 그리워서", "artist": "황가람", "streams": null, "index": null, "d": 0}, {"rank": 82, "title": "HOME SWEET HOME (feat. 태양, 대성)", "artist": "G-DRAGON", "streams": null, "index": null, "d": -7}, {"rank": 83, "title": "Love wins all", "artist": "아이유(IU)", "streams": null, "index": null, "d": -1}, {"rank": 84, "title": "MY LOVE(2025)", "artist": "이예은", "streams": null, "index": null, "d": 0}, {"rank": 85, "title": "like JENNIE", "artist": "제니 (JENNIE)", "streams": null, "index": null, "d": 3}, {"rank": 86, "title": "Magnetic", "artist": "아일릿(ILLIT)", "streams": null, "index": null, "d": 5}, {"rank": 87, "title": "계절의 끝", "artist": "박재정", "streams": null, "index": null, "d": 6}, {"rank": 88, "title": "APT.", "artist": "로제 (ROSÉ)", "streams": null, "index": null, "d": -2}, {"rank": 89, "title": "Pretender", "artist": "OFFICIAL HIGE DANDISM", "streams": null, "index": null, "d": 0}, {"rank": 90, "title": "Stay", "artist": "씨야(SeeYa)", "streams": null, "index": null, "d": 0}, {"rank": 91, "title": "미장센", "artist": "에픽하이 (EPIK HIGH)", "streams": null, "index": null, "d": -4}, {"rank": 92, "title": "시작의 아이", "artist": "마크툽(Maktub)", "streams": null, "index": null, "d": -7}, {"rank": 93, "title": "Die With A Smile", "artist": "Lady Gaga", "streams": null, "index": null, "d": 2}, {"rank": 94, "title": "마치 오늘처럼", "artist": "정승환", "streams": null, "index": null, "d": 2}, {"rank": 95, "title": "나의 하루처럼", "artist": "성시경", "streams": null, "index": null, "d": 2}, {"rank": 96, "title": "REBEL HEART", "artist": "IVE(아이브)", "streams": null, "index": null, "d": -2}, {"rank": 97, "title": "toxic till the end", "artist": "로제 (ROSÉ)", "streams": null, "index": null, "d": -5}, {"rank": 98, "title": "노스탈지아", "artist": "BIG Naughty (서동현)", "streams": null, "index": null, "d": 1}, {"rank": 99, "title": "나는 아픈 건 딱 질색이니까", "artist": "i-dle (아이들)", "streams": null, "index": null, "d": -1}, {"rank": 100, "title": "Last Christmas", "artist": "Wham!", "streams": null, "index": null, "d": 0}]}, {"id": "spotify_kr", "name": "Spotify KR", "sub": "每日榜", "color": "#1db954", "rows": [{"rank": 1, "title": "Love Options", "artist": "BESTie", "streams": null, "index": null, "d": 0}, {"rank": 2, "title": "체포하겠어", "artist": "ILLIT", "streams": null, "index": null, "d": 0}, {"rank": 3, "title": "The Adult I Dreamed Of", "artist": "머무르", "streams": null, "index": null, "d": 1}, {"rank": 4, "title": "Love is Blind (Feat. Jung Kook of BTS) (w/ Jung Kook)", "artist": "CODE KUNST", "streams": null, "index": null, "d": -1}, {"rank": 5, "title": "NEON (w/ A2O LITE)", "artist": "A2O", "streams": null, "index": null, "d": 0}, {"rank": 6, "title": "Who", "artist": "Jimin", "streams": null, "index": null, "d": 1}, {"rank": 7, "title": "With", "artist": "RESCENE", "streams": null, "index": null, "d": -1}, {"rank": 8, "title": "REDRED", "artist": "CORTIS", "streams": null, "index": null, "d": 0}, {"rank": 9, "title": "LOVE ATTACK", "artist": "RESCENE", "streams": null, "index": null, "d": 0}, {"rank": 10, "title": "Seven (w/ Latto)", "artist": "Jung Kook", "streams": null, "index": null, "d": 0}, {"rank": 11, "title": "If I have you only (My love X Nerd Connection)", "artist": "Nerd Connection", "streams": null, "index": null, "d": 2}, {"rank": 12, "title": "RUDE!", "artist": "Hearts2Hearts", "streams": null, "index": null, "d": 3}, {"rank": 13, "title": "Inside Out", "artist": "RESCENE", "streams": null, "index": null, "d": 1}, {"rank": 14, "title": "When I stop thinking", "artist": "Choi Yu Ree", "streams": null, "index": null, "d": -2}, {"rank": 15, "title": "It's Me", "artist": "ILLIT", "streams": null, "index": null, "d": 2}, {"rank": 16, "title": "NO FUCKERY (Feat. YANGHONGWON, ARAHEUN) (w/ Lil Moshpit, YANGHONGWON, ARAHEUN)", "artist": "Sik-K", "streams": null, "index": null, "d": -5}, {"rank": 17, "title": "BAD", "artist": "ATEEZ", "streams": null, "index": null, "d": 1}, {"rank": 18, "title": "Forever Has Always Been", "artist": "Redoor", "streams": null, "index": null, "d": -2}, {"rank": 19, "title": "Landing in Love", "artist": "HANRORO", "streams": null, "index": null, "d": 2}, {"rank": 20, "title": "GiiiRIP", "artist": "BIGBANG", "streams": null, "index": null, "d": -1}, {"rank": 21, "title": "0+0", "artist": "HANRORO", "streams": null, "index": null, "d": -1}, {"rank": 22, "title": "KISS N TELL", "artist": "aespa", "streams": null, "index": null, "d": 0}, {"rank": 23, "title": "LEMONADE", "artist": "aespa", "streams": null, "index": null, "d": 1}, {"rank": 24, "title": "All I Want for Christmas Is You", "artist": "Mariah Carey", "streams": null, "index": null, "d": 2}, {"rank": 25, "title": "Looks Can Kill", "artist": "IVE", "streams": null, "index": null, "d": -2}, {"rank": 26, "title": "Deja Vu", "artist": "RESCENE", "streams": null, "index": null, "d": -1}, {"rank": 27, "title": "Heavy Serenade", "artist": "NMIXX", "streams": null, "index": null, "d": 1}, {"rank": 28, "title": "Let Me Love My Youth", "artist": "HANRORO", "streams": null, "index": null, "d": -1}, {"rank": 29, "title": "‎Good Night Good Dream", "artist": "Nerd Connection", "streams": null, "index": null, "d": 0}, {"rank": 30, "title": "Pretty Girl", "artist": "RESCENE", "streams": null, "index": null, "d": 3}, {"rank": 31, "title": "I’m gonna TOESA", "artist": "SOYEON", "streams": null, "index": null, "d": -1}, {"rank": 32, "title": "Drowning", "artist": "WOODZ", "streams": null, "index": null, "d": -1}, {"rank": 33, "title": "A Letter For You", "artist": "Kim Na Young", "streams": null, "index": null, "d": -1}, {"rank": 34, "title": "Ling Ling", "artist": "The Black Skirts", "streams": null, "index": null, "d": 0}, {"rank": 35, "title": "Snowman", "artist": "Sia", "streams": null, "index": null, "d": 6}, {"rank": 36, "title": "Every moment of you", "artist": "Sung Si Kyung", "streams": null, "index": null, "d": 3}, {"rank": 37, "title": "When it snows(Feat.Heize) (w/ Heize)", "artist": "LEE MU JIN", "streams": null, "index": null, "d": 1}, {"rank": 38, "title": "404 (New Era)", "artist": "KiiiKiii", "streams": null, "index": null, "d": -1}, {"rank": 39, "title": "Santa Tell Me", "artist": "Ariana Grande", "streams": null, "index": null, "d": -3}, {"rank": 40, "title": "How can I love the heartbreak, you're the one I love", "artist": "AKMU", "streams": null, "index": null, "d": 0}, {"rank": 41, "title": "Catch Catch", "artist": "YENA", "streams": null, "index": null, "d": 3}, {"rank": 42, "title": "yours", "artist": "데이먼스 이어 Damons year", "streams": null, "index": null, "d": 0}, {"rank": 43, "title": "OK OK OK (Feat. ZICO) (w/ Lil Moshpit, ZICO)", "artist": "Sik-K", "streams": null, "index": null, "d": -8}, {"rank": 44, "title": "for lovers who hesitate", "artist": "JANNABI", "streams": null, "index": null, "d": 1}, {"rank": 45, "title": "seesaw (Feat. IU) (w/ IU)", "artist": "Crush", "streams": null, "index": null, "d": -2}, {"rank": 46, "title": "Suddenly", "artist": "I.O.I", "streams": null, "index": null, "d": 0}, {"rank": 47, "title": "We Are (w/ Loco, GRAY)", "artist": "Woo", "streams": null, "index": null, "d": 0}, {"rank": 48, "title": "Vancouver", "artist": "BIG Naughty", "streams": null, "index": null, "d": 0}, {"rank": 49, "title": "Angel Bite", "artist": "TOMORROW X TOGETHER", "streams": null, "index": null, "d": 0}, {"rank": 50, "title": "Sunflower - Spider-Man: Into the Spider-Verse (w/ Swae Lee)", "artist": "Post Malone", "streams": null, "index": null, "d": 0}, {"rank": 51, "title": "Last Christmas", "artist": "Wham!", "streams": null, "index": null, "d": 1}, {"rank": 52, "title": "Magnetic", "artist": "ILLIT", "streams": null, "index": null, "d": 5}, {"rank": 53, "title": "Ditto", "artist": "NewJeans", "streams": null, "index": null, "d": 0}, {"rank": 54, "title": "One-sided love (w/ Choi Yu Ree)", "artist": "Jinyoung", "streams": null, "index": null, "d": 1}, {"rank": 55, "title": "Pop Off Pop Off", "artist": "KiiiKiii", "streams": null, "index": null, "d": -1}, {"rank": 56, "title": "Sakuranbo", "artist": "YENA", "streams": null, "index": null, "d": -5}, {"rank": 57, "title": "On the street (Feat. ASH ISLAND) (w/ ASH ISLAND)", "artist": "Leellamarz", "streams": null, "index": null, "d": 1}, {"rank": 58, "title": "Nostalgia", "artist": "BIG Naughty", "streams": null, "index": null, "d": -2}, {"rank": 59, "title": "The First Snow", "artist": "EXO", "streams": null, "index": null, "d": 1}, {"rank": 60, "title": "The Snowman", "artist": "Jung Seung Hwan", "streams": null, "index": null, "d": 4}, {"rank": 61, "title": "Michide -On The Road-", "artist": "Sung Si Kyung", "streams": null, "index": null, "d": 0}, {"rank": 62, "title": "나였으면", "artist": "Na Yoon Kwon", "streams": null, "index": null, "d": 0}, {"rank": 63, "title": "Love Love Love", "artist": "Epik High", "streams": null, "index": null, "d": -4}, {"rank": 64, "title": "STYLE", "artist": "Hearts2Hearts", "streams": null, "index": null, "d": 2}, {"rank": 65, "title": "晩餐歌", "artist": "tuki.", "streams": null, "index": null, "d": 2}, {"rank": 66, "title": "Lemon Tang", "artist": "Hearts2Hearts", "streams": null, "index": null, "d": 5}, {"rank": 67, "title": "사랑한 만큼", "artist": "Tim", "streams": null, "index": null, "d": -4}, {"rank": 68, "title": "사랑의 바보", "artist": "The NuTs", "streams": null, "index": null, "d": 0}, {"rank": 69, "title": "Blue Valentine", "artist": "NMIXX", "streams": null, "index": null, "d": 1}, {"rank": 70, "title": "SIGN", "artist": "izna", "streams": null, "index": null, "d": 7}, {"rank": 71, "title": "NOT CUTE ANYMORE", "artist": "ILLIT", "streams": null, "index": null, "d": -2}, {"rank": 72, "title": "Forest", "artist": "Choi Yu Ree", "streams": null, "index": null, "d": 11}, {"rank": 73, "title": "Joy, Sorrow, A Beautiful Heart", "artist": "AKMU", "streams": null, "index": null, "d": 5}, {"rank": 74, "title": "FOCUS", "artist": "Hearts2Hearts", "streams": null, "index": null, "d": 5}, {"rank": 75, "title": "Standing Next to You", "artist": "Jung Kook", "streams": null, "index": null, "d": 16}, {"rank": 76, "title": "Prankstar (Feat. DPR IAN) (w/ DPR IAN)", "artist": "CODE KUNST", "streams": null, "index": null, "d": -11}, {"rank": 77, "title": "Runaway", "artist": "RESCENE", "streams": null, "index": null, "d": -5}, {"rank": 78, "title": "Every day, Every Moment", "artist": "Paul Kim", "streams": null, "index": null, "d": 20}, {"rank": 79, "title": "Boat", "artist": "george", "streams": null, "index": null, "d": 42}, {"rank": 80, "title": "Underneath the Tree", "artist": "Kelly Clarkson", "streams": null, "index": null, "d": 10}, {"rank": 81, "title": "ToTo", "artist": "Lim Young Woong", "streams": null, "index": null, "d": -6}, {"rank": 82, "title": "벌써 일년", "artist": "Brown Eyes", "streams": null, "index": null, "d": 0}, {"rank": 83, "title": "IWALY (Remain in Love)", "artist": "izna", "streams": null, "index": null, "d": -9}, {"rank": 84, "title": "Slayz (w/ YANGHONGWON, Bumby)", "artist": "RYUHAIF", "streams": null, "index": null, "d": null}, {"rank": 85, "title": "Die With A Smile (w/ Bruno Mars)", "artist": "Lady Gaga", "streams": null, "index": null, "d": 8}, {"rank": 86, "title": "Heavenly fate", "artist": "LEECHANGSUB", "streams": null, "index": null, "d": 18}, {"rank": 87, "title": "Closely Far Away", "artist": "Car, the garden", "streams": null, "index": null, "d": -1}, {"rank": 88, "title": "Pinball", "artist": "RESCENE", "streams": null, "index": null, "d": 15}, {"rank": 89, "title": "Whiplash", "artist": "aespa", "streams": null, "index": null, "d": -4}, {"rank": 90, "title": "CRASH", "artist": "ALLDAY PROJECT", "streams": null, "index": null, "d": 11}, {"rank": 91, "title": "And July (w/ DEAN, dj friz)", "artist": "Heize", "streams": null, "index": null, "d": -15}, {"rank": 92, "title": "Like it", "artist": "Yoon Jong Shin", "streams": null, "index": null, "d": 91}, {"rank": 93, "title": "OHAYO MY NIGHT (w/ PATEKO)", "artist": "D-Hack", "streams": null, "index": null, "d": 22}, {"rank": 94, "title": "하지하지마", "artist": "GOT7", "streams": null, "index": null, "d": -5}, {"rank": 95, "title": "1:05", "artist": "The Black Skirts", "streams": null, "index": null, "d": 4}, {"rank": 96, "title": "Coming Of Age Story", "artist": "LEE MU JIN", "streams": null, "index": null, "d": 23}, {"rank": 97, "title": "사랑은 왜 해", "artist": "Choi Jung Chul", "streams": null, "index": null, "d": -5}, {"rank": 98, "title": "It's Beginning to Look a Lot like Christmas", "artist": "Michael Bublé", "streams": null, "index": null, "d": 30}, {"rank": 99, "title": "Drip", "artist": "ATEEZ", "streams": null, "index": null, "d": -3}, {"rank": 100, "title": "Unspecial", "artist": "TAEYEON", "streams": null, "index": null, "d": -3}]}, {"id": "apple_kr", "name": "Apple Music KR", "sub": "Top100", "color": "#fa2d48", "rows": [{"rank": 1, "title": "Love Options", "artist": "베스티", "streams": null, "index": null, "d": 0}, {"rank": 2, "title": "Love is Blind", "artist": "코드 쿤스트 & 정국", "streams": null, "index": null, "d": 0}, {"rank": 3, "title": "체포하겠어", "artist": "아일릿", "streams": null, "index": null, "d": 0}, {"rank": 4, "title": "NEON", "artist": "A2O & A2O LITE", "streams": null, "index": null, "d": 0}, {"rank": 5, "title": "KISS N TELL", "artist": "aespa", "streams": null, "index": null, "d": 1}, {"rank": 6, "title": "NO FUCKERY (feat. Young B & ARAHEUN)", "artist": "식케이 & 릴 모쉬핏", "streams": null, "index": null, "d": -1}, {"rank": 7, "title": "With", "artist": "리센느", "streams": null, "index": null, "d": 0}, {"rank": 8, "title": "꿈꾸던 어른이 되었나요?", "artist": "머무르", "streams": null, "index": null, "d": 0}, {"rank": 9, "title": "REDRED", "artist": "코르티스", "streams": null, "index": null, "d": 0}, {"rank": 10, "title": "Heavy Serenade", "artist": "NMIXX", "streams": null, "index": null, "d": 3}, {"rank": 11, "title": "RUDE!", "artist": "Hearts2Hearts", "streams": null, "index": null, "d": -1}, {"rank": 12, "title": "백화요란 (Inside Out)", "artist": "리센느", "streams": null, "index": null, "d": -1}, {"rank": 13, "title": "사랑한 만큼", "artist": "팀", "streams": null, "index": null, "d": 2}, {"rank": 14, "title": "LOVE ATTACK", "artist": "리센느", "streams": null, "index": null, "d": -2}, {"rank": 15, "title": "Prankstar", "artist": "코드 쿤스트 & DPR IAN", "streams": null, "index": null, "d": -1}, {"rank": 16, "title": "It's Me", "artist": "아일릿", "streams": null, "index": null, "d": 1}, {"rank": 17, "title": "Ling Ling", "artist": "검정치마", "streams": null, "index": null, "d": 2}, {"rank": 18, "title": "하지하지마", "artist": "GOT7", "streams": null, "index": null, "d": -2}, {"rank": 19, "title": "Angel Bite", "artist": "투모로우바이투게더", "streams": null, "index": null, "d": 1}, {"rank": 20, "title": "OK OK OK (feat. ZICO)", "artist": "식케이 & 릴 모쉬핏", "streams": null, "index": null, "d": -2}, {"rank": 21, "title": "사랑은 왜 해", "artist": "최정철", "streams": null, "index": null, "d": 2}, {"rank": 22, "title": "삐그덕 (feat. 아이유)", "artist": "Crush", "streams": null, "index": null, "d": -1}, {"rank": 23, "title": "외사랑 (feat. 최유리)", "artist": "진영", "streams": null, "index": null, "d": -1}, {"rank": 24, "title": "All I Want for Christmas Is You", "artist": "Mariah Carey", "streams": null, "index": null, "d": 0}, {"rank": 25, "title": "LEMONADE", "artist": "aespa", "streams": null, "index": null, "d": 1}, {"rank": 26, "title": "Lemon Tang", "artist": "Hearts2Hearts", "streams": null, "index": null, "d": -1}, {"rank": 27, "title": "생각을 멈추다 보면", "artist": "최유리", "streams": null, "index": null, "d": 0}, {"rank": 28, "title": "SUN KISS", "artist": "튜이드", "streams": null, "index": null, "d": 1}, {"rank": 29, "title": "BAD", "artist": "에이티즈", "streams": null, "index": null, "d": -1}, {"rank": 30, "title": "Magnetic", "artist": "아일릿", "streams": null, "index": null, "d": 1}, {"rank": 31, "title": "Rose (feat. Skinny Brown & Homeboy)", "artist": "양홍원", "streams": null, "index": null, "d": -1}, {"rank": 32, "title": "한시 오분 (1:05)", "artist": "검정치마", "streams": null, "index": null, "d": 1}, {"rank": 33, "title": "404 (New Era)", "artist": "키키", "streams": null, "index": null, "d": -1}, {"rank": 34, "title": "영원은 그렇듯", "artist": "리도어", "streams": null, "index": null, "d": 0}, {"rank": 35, "title": "거리에서", "artist": "성시경", "streams": null, "index": null, "d": 0}, {"rank": 36, "title": "How Sweet", "artist": "뉴진스", "streams": null, "index": null, "d": 2}, {"rank": 37, "title": "Attention", "artist": "뉴진스", "streams": null, "index": null, "d": 3}, {"rank": 38, "title": "Last Christmas (Single Version)", "artist": "Wham!", "streams": null, "index": null, "d": 4}, {"rank": 39, "title": "사랑하게 될 거야", "artist": "한로로", "streams": null, "index": null, "d": -3}, {"rank": 40, "title": "0+0", "artist": "한로로", "streams": null, "index": null, "d": -3}, {"rank": 41, "title": "거리에서 (feat. ASH ISLAND)", "artist": "릴러말즈", "streams": null, "index": null, "d": -2}, {"rank": 42, "title": "Deja Vu", "artist": "리센느", "streams": null, "index": null, "d": -1}, {"rank": 43, "title": "Hype Boy", "artist": "뉴진스", "streams": null, "index": null, "d": 2}, {"rank": 44, "title": "Antifreeze", "artist": "검정치마", "streams": null, "index": null, "d": 6}, {"rank": 45, "title": "FOCUS", "artist": "Hearts2Hearts", "streams": null, "index": null, "d": -1}, {"rank": 46, "title": "Looks Can Kill", "artist": "아이브", "streams": null, "index": null, "d": 0}, {"rank": 47, "title": "Whiplash", "artist": "aespa", "streams": null, "index": null, "d": 2}, {"rank": 48, "title": "Kaylee", "artist": "코드 쿤스트 & DIMO REX", "streams": null, "index": null, "d": -5}, {"rank": 49, "title": "눈이 오잖아(feat. 헤이즈)", "artist": "이무진", "streams": null, "index": null, "d": -1}, {"rank": 50, "title": "노스탈지아", "artist": "BIG Naughty", "streams": null, "index": null, "d": -3}, {"rank": 51, "title": "Pop Off Pop Off", "artist": "키키", "streams": null, "index": null, "d": 1}, {"rank": 52, "title": "EVERYTHING", "artist": "검정치마", "streams": null, "index": null, "d": -1}, {"rank": 53, "title": "STYLE", "artist": "Hearts2Hearts", "streams": null, "index": null, "d": 0}, {"rank": 54, "title": "입춘", "artist": "한로로", "streams": null, "index": null, "d": 1}, {"rank": 55, "title": "Flying High With U", "artist": "빈첸", "streams": null, "index": null, "d": -1}, {"rank": 56, "title": "사랑으로", "artist": "wave to earth", "streams": null, "index": null, "d": 1}, {"rank": 57, "title": "toxic till the end", "artist": "로제", "streams": null, "index": null, "d": -1}, {"rank": 58, "title": "Underneath the Tree", "artist": "Kelly Clarkson", "streams": null, "index": null, "d": 4}, {"rank": 59, "title": "빌려온 고양이 (Do the Dance)", "artist": "아일릿", "streams": null, "index": null, "d": 1}, {"rank": 60, "title": "Heroine", "artist": "백 넘버", "streams": null, "index": null, "d": -1}, {"rank": 61, "title": "Next Level", "artist": "aespa", "streams": null, "index": null, "d": 4}, {"rank": 62, "title": "And July (feat. DEAN & dj friz)", "artist": "헤이즈", "streams": null, "index": null, "d": -1}, {"rank": 63, "title": "Lucky Girl Syndrome", "artist": "아일릿", "streams": null, "index": null, "d": 4}, {"rank": 64, "title": "Vancouver", "artist": "BIG Naughty", "streams": null, "index": null, "d": -6}, {"rank": 65, "title": "첫 눈", "artist": "EXO", "streams": null, "index": null, "d": 1}, {"rank": 66, "title": "Love Love Love (feat. 융진)", "artist": "에픽하이", "streams": null, "index": null, "d": 2}, {"rank": 67, "title": "Nicole Kidman", "artist": "ADÉLA", "streams": null, "index": null, "d": 3}, {"rank": 68, "title": "Eyes", "artist": "코드 쿤스트 & Crush", "streams": null, "index": null, "d": -5}, {"rank": 69, "title": "사계", "artist": "양홍원", "streams": null, "index": null, "d": 0}, {"rank": 70, "title": "Santa Tell Me", "artist": "Ariana Grande", "streams": null, "index": null, "d": 4}, {"rank": 71, "title": "The Chase", "artist": "Hearts2Hearts", "streams": null, "index": null, "d": 1}, {"rank": 72, "title": "It's You (feat. NO:EL)", "artist": "한요한", "streams": null, "index": null, "d": 3}, {"rank": 73, "title": "It's Beginning To Look a Lot Like Christmas", "artist": "Michael Bublé", "streams": null, "index": null, "d": 5}, {"rank": 74, "title": "KISS KISS KISS (Prod. by Hukky Shibaseki) [feat. SUNWOO]", "artist": "나우아임영 & Royal 44", "streams": null, "index": null, "d": -3}, {"rank": 75, "title": "눈사람", "artist": "정승환", "streams": null, "index": null, "d": 1}, {"rank": 76, "title": "A", "artist": "GOT7", "streams": null, "index": null, "d": -3}, {"rank": 77, "title": "CRASH", "artist": "ALLDAY PROJECT", "streams": null, "index": null, "d": 0}, {"rank": 78, "title": "yours", "artist": "데이먼스 이어", "streams": null, "index": null, "d": -14}, {"rank": 79, "title": "ICONIC HEART (Korean Version)", "artist": "Hearts2Hearts", "streams": null, "index": null, "d": 0}, {"rank": 80, "title": "Trip (feat. Hannah)", "artist": "릴러말즈", "streams": null, "index": null, "d": 2}, {"rank": 81, "title": "그녀가 웃잖아", "artist": "김형중", "streams": null, "index": null, "d": 3}, {"rank": 82, "title": "hate that i made you love me", "artist": "Ariana Grande", "streams": null, "index": null, "d": 1}, {"rank": 83, "title": "VOGUE (feat. Tame Impala & FKA twigs)", "artist": "Don Toliver", "streams": null, "index": null, "d": -3}, {"rank": 84, "title": "사랑합니다...", "artist": "팀", "streams": null, "index": null, "d": 1}, {"rank": 85, "title": "OMG", "artist": "뉴진스", "streams": null, "index": null, "d": 4}, {"rank": 86, "title": "Antifreeze", "artist": "백예린", "streams": null, "index": null, "d": -5}, {"rank": 87, "title": "어떻게 이별까지 사랑하겠어, 널 사랑하는 거지", "artist": "악뮤", "streams": null, "index": null, "d": 0}, {"rank": 88, "title": "그대 작은 나의 세상이 되어", "artist": "카더가든", "streams": null, "index": null, "d": 0}, {"rank": 89, "title": "Ditto", "artist": "뉴진스", "streams": null, "index": null, "d": 1}, {"rank": 90, "title": "Jingle Bell Rock", "artist": "Bobby Helms", "streams": null, "index": null, "d": 2}, {"rank": 91, "title": "Sunflower (Spider-Man: Into the Spider-Verse)", "artist": "Post Malone & Swae Lee", "streams": null, "index": null, "d": 0}, {"rank": 92, "title": "Moonride", "artist": "Hearts2Hearts", "streams": null, "index": null, "d": 5}, {"rank": 93, "title": "그대만 있다면 (영화 '여름날 우리')", "artist": "Nerd Connection", "streams": null, "index": null, "d": -7}, {"rank": 94, "title": "Bloody Paradise", "artist": "엔하이픈", "streams": null, "index": null, "d": 1}, {"rank": 95, "title": "Drip", "artist": "에이티즈", "streams": null, "index": null, "d": 5}, {"rank": 96, "title": "사랑은 봄비처럼...이별은 겨울비처럼", "artist": "임현정", "streams": null, "index": null, "d": -2}, {"rank": 97, "title": "Pinball", "artist": "리센느", "streams": null, "index": null, "d": -1}, {"rank": 98, "title": "좋은 밤 좋은 꿈", "artist": "Nerd Connection", "streams": null, "index": null, "d": -5}, {"rank": 99, "title": "사쿠란보", "artist": "최예나", "streams": null, "index": null, "d": -1}, {"rank": 100, "title": "Skrr (feat. 지젤)", "artist": "김하온", "streams": null, "index": null, "d": -1}]}], "circle": [{"rank": 1, "title": "꿈꾸던 어른이 되었나요?", "artist": "머무르", "index": 0}, {"rank": 2, "title": "체포하겠어", "artist": "아일릿(ILLIT)", "index": 0}, {"rank": 3, "title": "NEON", "artist": "A2O, A2O LITE", "index": 0}, {"rank": 4, "title": "With", "artist": "RESCENE (리센느)", "index": 0}, {"rank": 5, "title": "연애의 조건 (Love Options)", "artist": "베스티 (BESTie)", "index": 0}, {"rank": 6, "title": "LOVE ATTACK", "artist": "RESCENE (리센느)", "index": 0}, {"rank": 7, "title": "퇴사할게여 (Narr. 기안84)", "artist": "소연 (SOYEON)", "index": 0}, {"rank": 8, "title": "생각을 멈추다 보면", "artist": "최유리", "index": 0}, {"rank": 9, "title": "REDRED", "artist": "CORTIS (코르티스)", "index": 0}, {"rank": 10, "title": "백화요란 (Inside Out)", "artist": "RESCENE (리센느)", "index": 0}, {"rank": 11, "title": "기립 (GiiiRIP)", "artist": "BIGBANG (빅뱅)", "index": 0}, {"rank": 12, "title": "BAD", "artist": "ATEEZ (에이티즈)", "index": 0}, {"rank": 13, "title": "삐그덕 (Feat. 아이유)", "artist": "크러쉬 (CRUSH)", "index": 0}, {"rank": 14, "title": "Looks Can Kill", "artist": "IVE (아이브)", "index": 0}, {"rank": 15, "title": "Deja Vu", "artist": "RESCENE (리센느)", "index": 0}], "circleGl": [{"rank": 1, "title": "Die With A Smile", "artist": "Lady Gaga, Bruno Mars", "index": 0}, {"rank": 2, "title": "Santa Tell Me", "artist": "Ariana Grande", "index": 0}, {"rank": 3, "title": "KISS N TELL", "artist": "aespa", "index": 0}, {"rank": 4, "title": "Underneath The Tree", "artist": "Kelly Clarkson", "index": 0}, {"rank": 5, "title": "Snowman", "artist": "Sia", "index": 0}, {"rank": 6, "title": "All I Want For Christmas Is You", "artist": "Mariah Carey", "index": 0}, {"rank": 7, "title": "All I Want For Christmas Is You", "artist": "Mariah Carey", "index": 0}, {"rank": 8, "title": "Make It To Christmas", "artist": "Alessia Cara", "index": 0}, {"rank": 9, "title": "Heroine", "artist": "Back Number", "index": 0}, {"rank": 10, "title": "Pretender", "artist": "Official Hige Dandism", "index": 0}], "glMax": 0, "yt": [{"slug": "kpop_top", "group": "LISA", "title": "LISA - SaWaDiKa (Official Music Video)", "vid": "FyS5dAywkEo", "dates": ["2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13", "2026-12-14", "2026-12-15"], "vals": [1282780, 1444801, 1383388, 1182646, 1143560, 1172682, 1024795, 1153004, 1163809, 990889, 1082033, 1193118], "lastDate": "2026-12-15", "last": 1193118, "prev": 1082033, "d": 111085, "pct": 10.3, "d7": 4.3, "total": 14217505}, {"slug": "illit", "group": "ILLIT", "title": "ILLIT '체포하겠어' Official MV", "vid": "V2V9-9VhYJo", "dates": ["2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13", "2026-12-14"], "vals": [1459488, 1448650, 1199352, 1199352, 1168962, 1118280, 1118280, 1254925, 1311144, 1303105, 1117152], "lastDate": "2026-12-14", "last": 1117152, "prev": 1303105, "d": -185953, "pct": -14.3, "d7": -6.9, "total": 13698690}, {"slug": "kpop_top", "group": "ILLIT", "title": "ILLIT (아일릿) ‘It’s Me’ Official MV", "vid": "bMhDJ0S0OBA", "dates": ["2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13", "2026-12-14"], "vals": [1106472, 1100918, 971688, 971688, 982503, 1000488, 1000488, 1146511, 1206552, 1196352, 960504], "lastDate": "2026-12-14", "last": 960504, "prev": 1196352, "d": -235848, "pct": -19.7, "d7": -1.2, "total": 11644164}, {"slug": "kpop_top", "group": "KATSEYE", "title": "KATSEYE (캣츠아이) \"Animal\" Official MV", "vid": "m7k9UMcHbr0", "dates": ["2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13", "2026-12-14"], "vals": [1018608, 1009954, 810408, 810408, 803188, 790992, 790992, 949722, 1015056, 1006213, 801720], "lastDate": "2026-12-14", "last": 801720, "prev": 1006213, "d": -204493, "pct": -20.3, "d7": -1.1, "total": 9807261}, {"slug": "kpop_top", "group": "BTS", "title": "BTS (방탄소년단) '2.0' Official MV", "vid": "_gyultVTesk", "dates": ["2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13", "2026-12-14"], "vals": [778416, 775439, 706368, 706368, 701447, 693168, 693168, 750738, 774432, 771121, 694368], "lastDate": "2026-12-14", "last": 694368, "prev": 771121, "d": -76753, "pct": -10.0, "d7": -1.7, "total": 8045033}, {"slug": "kpop_top", "group": "LE SSERAFIM", "title": "LE SSERAFIM (르세라핌) x ILLIT (아일릿) x KATSEYE (캣츠아이) 'ICONIC BY MISTAKE' Official MV", "vid": "27C4pfRsf9g", "dates": ["2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13", "2026-12-14"], "vals": [756264, 751267, 635232, 635232, 653005, 682512, 682512, 786547, 829368, 821453, 638088], "lastDate": "2026-12-14", "last": 638088, "prev": 821453, "d": -183365, "pct": -22.3, "d7": 0.4, "total": 7871480}, {"slug": "kpop_top", "group": "KATSEYE", "title": "KATSEYE (캣츠아이) 'Hootie Frutti' Official MV", "vid": "is8UDe2PhKQ", "dates": ["2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13", "2026-12-14"], "vals": [832368, 824458, 641976, 641976, 635920, 625680, 625680, 745299, 794472, 787161, 617736], "lastDate": "2026-12-14", "last": 617736, "prev": 787161, "d": -169425, "pct": -21.5, "d7": -3.8, "total": 7772726}, {"slug": "a2o", "group": "A2O", "title": "A2O LITE 'NEON' Official Video", "vid": "D968qfUZMUE", "dates": ["2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13", "2026-12-14", "2026-12-15"], "vals": [884958, 895452, 806413, 734091, 708685, 740633, 731045, 840726, 871980, 743833, 687690, 590542], "lastDate": "2026-12-15", "last": 590542, "prev": 687690, "d": -97148, "pct": -14.1, "d7": -16.7, "total": 9236048}, {"slug": "kpop_top", "group": "KATSEYE", "title": "KATSEYE (캣츠아이) \"Gameboy” Official MV", "vid": "-bC4iak3kxg", "dates": ["2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13", "2026-12-14"], "vals": [655896, 649888, 511584, 511584, 501290, 483984, 483984, 570782, 606504, 603308, 529512], "lastDate": "2026-12-14", "last": 529512, "prev": 603308, "d": -73796, "pct": -12.2, "d7": 3.5, "total": 6108316}, {"slug": "kpop_top", "group": "ATEEZ", "title": "ATEEZ(에이티즈) - 'BAD' Official MV", "vid": "-q_S27LbNKU", "dates": ["2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13", "2026-12-14", "2026-12-15"], "vals": [470704, 467045, 426457, 407000, 406548, 439274, 438398, 503445, 525639, 461736, 445205, 432086], "lastDate": "2026-12-15", "last": 432086, "prev": 445205, "d": -13119, "pct": -2.9, "d7": 6.3, "total": 5423537}, {"slug": "kpop_top", "group": "LISA", "title": "LISA - Tarantino (Official Music Video)", "vid": "-5ZXrO_lYSA", "dates": ["2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13", "2026-12-14", "2026-12-15"], "vals": [542331, 516992, 442348, 450338, 484666, 432550, 350888, 395797, 425461, 360002, 364368, 389885], "lastDate": "2026-12-15", "last": 389885, "prev": 364368, "d": 25517, "pct": 7.0, "d7": -19.6, "total": 5155626}, {"slug": "newjeans", "group": "NewJeans", "title": "NewJeans (뉴진스) 'OMG' Official MV (Performance ver.1)", "vid": "sVTy_wmn5SU", "dates": ["2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13", "2026-12-14"], "vals": [256992, 245431, 226032, 226032, 251416, 261864, 251003, 283464, 283464, 276513, 262488], "lastDate": "2026-12-14", "last": 262488, "prev": 276513, "d": -14025, "pct": -5.1, "d7": 16.1, "total": 2824699}, {"slug": "ive", "group": "IVE", "title": "IVE 아이브 'I AM' MV", "vid": "6ZUIwj3FgUY", "dates": ["2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13"], "vals": [125880, 131496, 134304, 134334, 131784, 131784, 140288, 157200, 157200, 142555, 144240], "lastDate": "2026-12-13", "last": 144240, "prev": 142555, "d": 1685, "pct": 1.2, "d7": 7.4, "total": 1531065}, {"slug": "newjeans", "group": "NewJeans", "title": "NewJeans (뉴진스) 'Super Shy' Official MV", "vid": "ArmDp-zijuc", "dates": ["2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13", "2026-12-14"], "vals": [121752, 116945, 108864, 108864, 118906, 122976, 117908, 149304, 149304, 146843, 141888], "lastDate": "2026-12-14", "last": 141888, "prev": 146843, "d": -4955, "pct": -3.4, "d7": 30.3, "total": 1403554}, {"slug": "enhypen", "group": "ENHYPEN", "title": "ENHYPEN (엔하이픈) 'Bite Me' Official MV", "vid": "wXFLzODIdUI", "dates": ["2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13"], "vals": [115032, 114624, 111288, 111288, 109436, 107160, 107160, 123434, 127704, 127028, 121872], "lastDate": "2026-12-13", "last": 121872, "prev": 127028, "d": -5156, "pct": -4.1, "d7": 9.5, "total": 1276026}], "status": [{"platform": "melon", "ok": true, "chain": "①桌面版", "rows": 100, "ms": 5081, "tried": []}, {"platform": "genie", "ok": true, "chain": "①桌面版", "rows": 50, "ms": 1077, "tried": []}, {"platform": "bugs", "ok": true, "chain": "①移动渲染页", "rows": 100, "ms": 11207, "tried": []}, {"platform": "flo", "ok": true, "chain": "①官方 API", "rows": 100, "ms": 998, "tried": []}, {"platform": "vibe", "ok": true, "chain": "①官方 API", "rows": 100, "ms": 1068, "tried": []}, {"platform": "spotify_kr", "ok": true, "chain": "①kworb country", "rows": 200, "ms": 4106, "tried": []}, {"platform": "spotify_global", "ok": true, "chain": "①kworb country", "rows": 200, "ms": 5967, "tried": []}, {"platform": "apple_kr", "ok": true, "chain": "①官方 RSS kr", "rows": 100, "ms": 4619, "tried": []}, {"platform": "youtube_rank", "ok": true, "chain": "①亚洲实时榜", "rows": 100, "ms": 1002, "tried": []}, {"platform": "circle_kr", "ok": true, "chain": "①POST api W50", "rows": 200, "ms": 0, "tried": []}, {"platform": "circle_global", "ok": true, "chain": "①POST api W50", "rows": 200, "ms": 0, "tried": []}], "ones": {"머무르": ["Melon", "Genie", "Bugs", "FLO", "VIBE", "Circle W49"], "BESTie": ["Spotify KR"], "베스티": ["Apple Music KR"]}, "ytDays": ["2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13", "2026-12-14"], "ytTotal": [10413149, 10492832, 9115732, 8826799, 8799040, 8812531, 8589775, 9815168, 10226768, 9734641, 8342752], "ytLines": [{"name": "LISA - SaWaDiKa (O", "slug": "kpop_top", "vid": "FyS5dAywkEo", "dates": ["2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13", "2026-12-14"], "vals": [1282780, 1444801, 1383388, 1182646, 1143560, 1172682, 1024795, 1153004, 1163809, 990889, 1082033]}, {"name": "ILLIT '체포하겠어' Offi", "slug": "illit", "vid": "V2V9-9VhYJo", "dates": ["2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13", "2026-12-14"], "vals": [1459488, 1448650, 1199352, 1199352, 1168962, 1118280, 1118280, 1254925, 1311144, 1303105, 1117152]}, {"name": "ILLIT (아일릿) ‘It’s ", "slug": "kpop_top", "vid": "bMhDJ0S0OBA", "dates": ["2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13", "2026-12-14"], "vals": [1106472, 1100918, 971688, 971688, 982503, 1000488, 1000488, 1146511, 1206552, 1196352, 960504]}, {"name": "Animal", "slug": "kpop_top", "vid": "m7k9UMcHbr0", "dates": ["2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13", "2026-12-14"], "vals": [1018608, 1009954, 810408, 810408, 803188, 790992, 790992, 949722, 1015056, 1006213, 801720]}, {"name": "BTS (방탄소년단) '2.0' ", "slug": "kpop_top", "vid": "_gyultVTesk", "dates": ["2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13", "2026-12-14"], "vals": [778416, 775439, 706368, 706368, 701447, 693168, 693168, 750738, 774432, 771121, 694368]}, {"name": "LE SSERAFIM (르세라핌)", "slug": "kpop_top", "vid": "27C4pfRsf9g", "dates": ["2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13", "2026-12-14"], "vals": [756264, 751267, 635232, 635232, 653005, 682512, 682512, 786547, 829368, 821453, 638088]}], "ytBars": [{"title": "LISA - SaWaDiKa (Official Music Video)", "group": "LISA", "total": 14217505, "last": 1193118, "days": 12}, {"title": "ILLIT '체포하겠어' Official MV", "group": "ILLIT", "total": 13698690, "last": 1117152, "days": 11}, {"title": "ILLIT (아일릿) ‘It’s Me’ Official MV", "group": "ILLIT", "total": 11644164, "last": 960504, "days": 11}, {"title": "KATSEYE (캣츠아이) \"Animal\" Official MV", "group": "KATSEYE", "total": 9807261, "last": 801720, "days": 11}, {"title": "BTS (방탄소년단) '2.0' Official MV", "group": "BTS", "total": 8045033, "last": 694368, "days": 11}, {"title": "LE SSERAFIM (르세라핌) x ILLIT (아일릿) x KATSEYE (캣츠아이) 'ICONIC BY MISTAKE' Official MV", "group": "LE SSERAFIM", "total": 7871480, "last": 638088, "days": 11}, {"title": "KATSEYE (캣츠아이) 'Hootie Frutti' Official MV", "group": "KATSEYE", "total": 7772726, "last": 617736, "days": 11}, {"title": "A2O LITE 'NEON' Official Video", "group": "A2O", "total": 9236048, "last": 590542, "days": 12}, {"title": "KATSEYE (캣츠아이) \"Gameboy” Official MV", "group": "KATSEYE", "total": 6108316, "last": 529512, "days": 11}, {"title": "ATEEZ(에이티즈) - 'BAD' Official MV", "group": "ATEEZ", "total": 5423537, "last": 432086, "days": 12}], "ytDonut": [{"k": "ILLIT", "v": 25342854}, {"k": "KATSEYE", "v": 23688303}, {"k": "LISA", "v": 17790128}, {"k": "A2O", "v": 8645506}, {"k": "BTS", "v": 8045033}, {"k": "LE SSERAFIM", "v": 7871480}, {"k": "ATEEZ", "v": 4991451}, {"k": "NewJeans", "v": 4228253}], "ytKpi": {"total": 103169187, "avg": 9379017, "peak": 10492832, "peakDay": "2026-12-05", "days": 11}, "spBars": [], "trend": {"dates": ["2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13", "2026-12-14", "2026-12-15", "2026-12-16", "2026-12-17"], "boards": [{"id": "melon", "name": "Melon", "color": "#00cd3c"}, {"id": "genie", "name": "Genie", "color": "#2d6cff"}, {"id": "bugs", "name": "Bugs", "color": "#ff5a1f"}, {"id": "flo", "name": "FLO", "color": "#5b3fd6"}, {"id": "vibe", "name": "VIBE", "color": "#ff2d55"}, {"id": "spotify_kr", "name": "Spotify KR", "color": "#1db954"}, {"id": "apple_kr", "name": "Apple Music KR", "color": "#fa2d48"}], "arts": [{"n": "머무르", "k": "머무르", "c": [1.7, 1.6, 1.9, 2.0, 1.9, 1.9, 2.3, 2.4, 2.4, 2.3], "p": [[1, 1, 1, 1, 1, 1, 1, 1, 1, 1], [1, 1, 1, null, 1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1, 1, 2, 1, 1], [1, 1, 1, 1, 1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1, 1, 1, 1, 1], [2, 1, 2, 2, 2, 2, 3, 3, 4, 3], [5, 5, 6, 6, 6, 6, 8, 8, 8, 8]]}, {"n": "베스티", "k": "베스티", "c": [16.6, 16.6, 16.6, 19.0, 16.7, 16.3, 16.1, 16.1, 16.1, 16.0], "p": [[2, 2, 2, 2, 2, 2, 2, 2, 2, 2], [2, 2, 2, null, 2, 2, 2, 2, 2, 2], [2, 2, 2, 2, 2, 2, 2, 3, 3, 2], [3, 3, 3, 2, 3, 2, 2, 2, 2, 2], [2, 2, 2, 2, 2, 3, 3, 2, 2, 2], [null, null, null, null, null, null, null, null, null, null], [4, 4, 4, 5, 5, 2, 1, 1, 1, 1]]}, {"n": "아일릿(ILLIT)", "k": "아일릿", "c": [17.1, 17.1, 17.3, 19.5, 16.6, 17.0, 17.6, 21.7, 17.6, 17.4], "p": [[4, 4, 4, 3, 3, 3, 4, 4, 4, 3], [3, 3, 3, null, 3, 6, 4, 27, 3, 3], [3, 3, 4, 4, 3, 3, 4, 9, 4, 4], [5, 5, 5, 5, 2, 3, 5, 5, 5, 5], [3, 3, 3, 3, 3, 2, 2, 3, 3, 3], [null, null, null, null, null, null, null, null, null, null], [1, 1, 1, 1, 1, 1, 3, 3, 3, 3]]}, {"n": "RESCENE (리센느)", "k": "rescene", "c": [22.9, 23.1, 21.3, 21.7, 20.3, 24.6, 23.7, 23.6, 23.7, 23.1], "p": [[3, 3, 3, 4, 4, 4, 3, 3, 3, 4], [28, 30, 15, null, 8, 30, 31, 30, 30, 26], [5, 5, 6, 5, 8, 10, 7, 6, 7, 6], [12, 12, 12, 7, 8, 13, 12, 12, 12, 11], [6, 6, 6, 7, 7, 6, 6, 7, 7, 7], [5, 5, 6, 6, 6, 8, 6, 6, 6, 7], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "최유리", "k": "최유리", "c": [26.9, 25.9, 26.0, 28.2, 25.7, 29.0, 27.0, 27.6, 24.7, 24.3], "p": [[11, 10, 10, 8, 8, 9, 8, 8, 7, 7], [11, 7, 7, null, 5, 25, 23, 28, 6, 5], [8, 7, 8, 6, 10, 7, 5, 7, 12, 10], [18, 18, 17, 15, 18, 20, 15, 15, 14, 14], [7, 7, 7, 6, 6, 7, 7, 6, 6, 6], [null, null, null, null, null, null, null, null, null, null], [32, 31, 32, 33, 32, 34, 30, 28, 27, 27]]}, {"n": "ATEEZ(에이티즈)", "k": "ateez", "c": [29.6, 29.6, 30.1, 28.0, 28.1, 29.7, 30.0, 29.9, 30.6, 30.1], "p": [[18, 17, 19, 17, 17, 18, 19, 19, 20, 20], [34, 34, 35, null, 34, 34, 34, 36, 36, 36], [10, 10, 12, 8, 6, 8, 11, 10, 11, 9], [17, 17, 18, 16, 12, 17, 18, 18, 18, 18], [9, 9, 9, 9, 9, 9, 9, 9, 10, 10], [18, 19, 17, 17, 18, 21, 18, 16, 18, 17], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "CORTIS (코르티스)", "k": "cortis", "c": [30.1, 30.6, 32.6, 29.8, 30.0, 30.3, 30.0, 29.6, 30.9, 31.1], "p": [[16, 16, 18, 16, 16, 16, 18, 18, 17, 18], [37, 36, 37, null, 37, 39, 37, 35, 38, 37], [19, 22, 34, 23, 19, 17, 15, 14, 21, 23], [20, 20, 19, 19, 17, 18, 20, 19, 19, 19], [12, 12, 12, 12, 12, 12, 12, 12, 12, 12], [6, 7, 7, 8, 8, 9, 7, 8, 8, 8], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "NMIXX", "k": "nmixx", "c": [61.9, 52.6, 47.9, 32.7, 42.1, 41.6, 37.4, 35.9, 33.9, 33.4], "p": [[48, 46, 45, 30, 28, 25, 15, 16, 18, 15], [null, null, null, null, null, null, null, null, null, null], [41, 25, 17, 13, 26, 20, 9, 11, 8, 18], [53, 49, 47, 35, 37, 45, 42, 31, 28, 24], [59, 54, 51, 49, 46, 47, 43, 42, 41, 39], [86, 60, 48, 46, 38, 35, 36, 36, 28, 27], [45, 33, 26, 23, 19, 18, 16, 14, 13, 10]]}, {"n": "WOODZ", "k": "woodz", "c": [34.7, 34.0, 33.9, 33.3, 33.4, 34.7, 36.0, 36.1, 34.7, 34.7], "p": [[9, 8, 9, 9, 9, 8, 9, 9, 8, 9], [35, 35, 36, null, 36, 36, 36, 38, 34, 34], [22, 21, 19, 19, 17, 15, 22, 19, 29, 25], [25, 24, 25, 25, 26, 39, 39, 40, 25, 27], [15, 15, 15, 15, 15, 15, 16, 15, 15, 15], [36, 34, 32, 31, 30, 29, 29, 31, 31, 32], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "IVE (아이브)", "k": "ive", "c": [33.6, 33.6, 33.4, 32.0, 33.7, 34.7, 34.6, 35.0, 34.7, 34.9], "p": [[17, 18, 20, 18, 18, 19, 21, 21, 21, 21], [40, 38, 38, null, 39, 41, 40, 43, 42, 41], [14, 15, 15, 16, 21, 19, 17, 18, 16, 16], [24, 26, 26, 24, 23, 26, 25, 25, 26, 26], [13, 13, 13, 13, 13, 13, 13, 13, 14, 14], [26, 24, 21, 20, 21, 24, 25, 24, 23, 25], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "진영 (GOT7)", "k": "진영", "c": [47.1, 46.3, 44.7, 44.3, 44.1, 43.0, 40.0, 38.7, 39.3, 39.3], "p": [[21, 22, 22, 19, 19, 17, 16, 15, 15, 16], [46, 46, 43, null, 47, 42, 42, 42, 46, 45], [11, 9, 5, 7, 7, 5, 8, 8, 9, 11], [29, 25, 22, 22, 24, 36, 22, 22, 22, 22], [null, null, null, 99, 88, 77, 70, 62, 60, 57], [null, null, null, null, null, null, null, null, null, null], [21, 20, 19, 18, 23, 23, 21, 21, 22, 23]]}, {"n": "소연 (SOYEON)", "k": "소연", "c": [40.4, 39.7, 40.0, 40.5, 35.0, 39.0, 41.1, 41.0, 41.7, 39.7], "p": [[12, 12, 13, 12, 10, 13, 13, 13, 13, 13], [32, 32, 30, null, 9, 32, 32, 33, 23, 29], [16, 11, 14, 11, 12, 9, 19, 17, 32, 13], [16, 16, 16, 13, 7, 12, 17, 17, 17, 16], [5, 5, 5, 5, 5, 5, 5, 5, 5, 5], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "아이오아이 (I.O.I)", "k": "아이오아이", "c": [44.1, 43.0, 44.1, 44.7, 42.7, 45.0, 43.3, 45.6, 43.0, 42.9], "p": [[15, 15, 17, 15, 14, 15, 17, 17, 16, 17], [36, 37, 34, null, 35, 35, 35, 34, 35, 35], [25, 16, 25, 21, 18, 31, 18, 35, 18, 17], [21, 21, 21, 20, 20, 22, 21, 21, 21, 20], [10, 10, 10, 10, 10, 10, 10, 10, 9, 9], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "Hearts2Hearts (하츠투하츠)", "k": "hearts2hearts", "c": [47.9, 46.1, 42.1, 42.0, 44.1, 41.9, 43.4, 44.0, 44.3, 43.4], "p": [[40, 43, 47, 39, 37, 40, 39, 35, 34, 39], [null, null, null, null, null, null, null, null, null, null], [64, 45, 27, 87, 46, 27, 38, 44, 46, 32], [66, 67, 54, 58, 58, 63, 67, 65, 62, 68], [38, 40, 41, 42, 42, 39, 36, 39, 42, 41], [16, 17, 15, 15, 15, 13, 13, 14, 15, 12], [10, 10, 10, 11, 10, 10, 10, 10, 10, 11]]}, {"n": "AKMU (악뮤)", "k": "akmu", "c": [47.4, 45.3, 51.7, 44.7, 45.6, 45.7, 44.7, 55.1, 52.4, 44.9], "p": [[22, 23, 25, 22, 23, 23, 23, 23, 25, 24], [50, 48, null, null, 50, 49, 48, null, null, 46], [52, 38, 26, 34, 31, 29, 25, 50, 30, 33], [49, 50, 48, 50, 54, 62, 54, 51, 51, 51], [18, 18, 19, 19, 19, 19, 20, 19, 19, 19], [40, 39, 42, 42, 41, 37, 42, 41, 40, 40], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "Crush", "k": "crush", "c": [37.9, 38.9, 39.9, 29.5, 41.6, 43.0, 45.6, 43.7, 44.3, 45.3], "p": [[19, 21, 21, 21, 21, 21, 22, 22, 23, 23], [null, null, null, null, null, null, null, null, null, null], [13, 13, 10, 12, 16, 12, 27, 16, 10, 15], [52, 54, 64, 59, 64, 68, 65, 66, 72, 69], [36, 37, 37, 38, 39, 38, 39, 38, 40, 42], [30, 30, 30, 30, 32, 42, 45, 43, 43, 45], [14, 16, 16, 17, 18, 19, 20, 20, 21, 22]]}, {"n": "Mariah Carey(머라이어 캐리)", "k": "mariah carey", "c": [55.3, 54.3, 53.1, 44.2, 45.4, 46.7, 48.1, 49.0, 48.6, 45.7], "p": [[null, null, null, 93, 68, 73, 86, 75, 77, 70], [null, null, null, null, null, null, null, null, null, null], [28, 24, 21, 31, 27, 25, 16, 30, 27, 27], [84, 76, 72, 66, 52, 59, 69, 69, 63, 52], [29, 28, 27, 28, 26, 23, 22, 23, 22, 22], [24, 29, 29, 23, 23, 26, 20, 20, 26, 24], [20, 21, 21, 24, 21, 20, 23, 25, 24, 24]]}, {"n": "태연 (TAEYEON)", "k": "태연", "c": [42.1, 42.7, 40.0, 45.0, 47.1, 47.3, 47.3, 48.3, 46.1, 45.9], "p": [[20, 20, 23, 20, 20, 20, 20, 20, 19, 19], [39, 40, 39, null, 41, 38, 38, 39, 37, 38], [20, 18, 11, 22, 23, 13, 14, 21, 14, 19], [43, 41, 32, 30, 30, 44, 43, 42, 38, 30], [14, 14, 14, 14, 14, 14, 14, 14, 13, 13], [null, null, null, null, null, null, null, null, null, null], [58, 65, 60, 83, null, null, null, null, null, null]]}, {"n": "aespa", "k": "aespa", "c": [45.1, 45.0, 51.6, 37.2, 41.6, 46.4, 48.0, 48.9, 48.4, 46.3], "p": [[46, 48, 54, 41, 33, 46, 51, 52, 53, 50], [null, null, null, null, null, null, null, null, null, null], [23, 30, 67, 43, 20, 42, 41, 45, 42, 30], [64, 57, 61, 54, 56, 61, 64, 64, 67, 65], [46, 46, 47, 48, 49, 45, 47, 49, 48, 51], [29, 26, 24, 29, 24, 23, 26, 25, 22, 22], [7, 7, 7, 8, 8, 7, 6, 6, 6, 5]]}, {"n": "한로로", "k": "한로로", "c": [42.9, 43.3, 45.3, 43.0, 42.7, 44.3, 43.1, 47.3, 44.4, 47.0], "p": [[29, 28, 31, 26, 26, 27, 28, 28, 30, 30], [38, 39, 41, null, 38, 40, 41, 40, 39, 39], [27, 28, 37, 17, 24, 22, 21, 49, 19, 42], [51, 52, 52, 55, 53, 60, 51, 53, 61, 53], [23, 23, 22, 24, 24, 25, 25, 25, 25, 25], [null, null, null, null, null, null, null, null, null, null], [31, 32, 33, 35, 33, 35, 35, 35, 36, 39]]}, {"n": "BIGBANG (빅뱅)", "k": "bigbang", "c": [33.9, 35.3, 36.0, 33.7, 36.1, 39.4, 39.0, 47.0, 48.6, 48.7], "p": [[8, 9, 11, 10, 12, 12, 12, 12, 12, 12], [42, 45, 44, null, 48, 47, 49, null, null, null], [6, 14, 18, 14, 11, 16, 13, 15, 20, 20], [46, 47, 49, 48, 51, 67, 61, 61, 69, 67], [20, 19, 18, 17, 18, 18, 18, 18, 18, 20], [14, 12, 11, 12, 12, 15, 19, 21, 19, 20], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "화사 (HWASA)", "k": "화사", "c": [50.7, 51.4, 49.7, 49.3, 48.1, 59.7, 53.4, 55.6, 51.7, 51.0], "p": [[26, 26, 28, 25, 24, 28, 26, 26, 27, 27], [45, 47, 46, null, 43, null, 46, 47, 45, 44], [17, 20, 20, 20, 13, 18, 31, 46, 23, 31], [44, 44, 31, 28, 34, 47, 46, 46, 44, 32], [21, 21, 21, 21, 21, 22, 23, 22, 21, 21], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "로이킴", "k": "로이킴", "c": [54.4, 60.0, 53.4, 55.2, 54.6, 58.1, 54.4, 67.6, 52.7, 52.9], "p": [[33, 32, 34, 27, 30, 32, 30, 31, 28, 31], [44, 41, 40, null, 40, 44, 45, null, 40, 43], [26, 68, 30, 35, 39, 47, 23, 57, 22, 28], [42, 42, 33, 31, 35, 46, 44, 45, 42, 33], [34, 35, 35, 36, 36, 36, 37, 37, 35, 33], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "YENA (최예나)", "k": "yena", "c": [56.4, 57.9, 57.1, 49.7, 56.0, 55.0, 62.7, 62.9, 59.9, 58.4], "p": [[50, 47, 52, 40, 31, 36, 50, 46, 48, 48], [null, null, null, null, null, null, null, null, null, null], [21, 32, 22, 37, 43, 21, 60, 59, 35, 24], [54, 55, 59, 56, 50, 58, 62, 63, 64, 66], [26, 27, 29, 26, 27, 27, 24, 26, 26, 28], [42, 42, 36, 38, 39, 41, 41, 44, 44, 41], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "A2O & A2O LITE", "k": "a2o a2o lite", "c": [59.4, 59.3, 59.1, 68.3, 59.4, 63.0, 61.0, 63.0, 59.7, 59.6], "p": [[null, null, null, null, null, null, null, null, null, null], [6, 5, 4, null, 4, 26, 12, 29, 5, 4], [4, 4, 3, 3, 4, 6, 6, 4, 5, 5], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [2, 2, 3, 3, 4, 5, 5, 4, 4, 4]]}, {"n": "A2O", "k": "a2o", "c": [59.4, 59.6, 59.6, 52.7, 59.6, 59.6, 59.6, 59.6, 59.7, 59.7], "p": [[5, 5, 5, 5, 5, 5, 5, 5, 5, 5], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [4, 4, 4, 4, 4, 4, 4, 4, 4, 4], [3, 4, 4, 4, 4, 4, 4, 4, 5, 5], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "김나영", "k": "김나영", "c": [68.1, 61.3, 63.7, 54.8, 63.4, 60.4, 62.7, 68.3, 62.0, 61.9], "p": [[41, 44, 42, 37, 36, 45, 38, 38, 35, 34], [null, 50, null, null, null, 46, null, null, null, null], [67, 67, 35, 30, 36, 52, 29, 69, 28, 29], [47, 46, 46, 40, 49, 57, 48, 48, 48, 49], [19, 20, 20, 20, 20, 21, 21, 20, 20, 18], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "Ariana Grande(아리아나 그란데)", "k": "ariana grande", "c": [74.0, 75.6, 73.9, 68.5, 65.3, 62.7, 65.3, 71.9, 66.7, 62.6], "p": [[null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [49, 64, 72, 62, 34, 28, 48, 81, 47, 26], [67, 65, 57, 52, 31, 40, 49, 50, 49, 48], [94, 93, 80, 81, 74, 58, 52, 61, 59, 53], [49, 48, 47, 47, 51, 49, 37, 34, 36, 39], [57, 57, 59, 68, 65, 62, 69, 75, 74, 70]]}, {"n": "도경수(D.O.)", "k": "도경수", "c": [69.6, 67.6, 70.7, 59.3, 65.3, 70.9, 73.0, 69.1, 60.9, 62.9], "p": [[47, 49, 48, 46, 44, 54, 53, 49, 49, 44], [null, null, null, null, null, null, null, null, 49, 50], [50, 34, 55, 33, 28, 41, 63, 41, 36, 54], [45, 45, 45, 34, 41, 56, 47, 47, 47, 47], [42, 42, 44, 41, 41, 42, 45, 44, 43, 43], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "PLAVE", "k": "plave", "c": [63.3, 60.0, 59.4, 69.3, 63.0, 63.6, 63.6, 63.3, 61.1, 63.9], "p": [[31, 34, 36, 42, 45, 33, 31, 32, 33, 33], [5, 6, 6, null, 11, 18, 7, 4, 9, 7], [null, null, null, null, null, null, null, null, null, null], [2, 2, 2, 4, 5, 4, 3, 3, 3, 3], [null, null, null, null, null, null, null, null, null, null], [102, 75, 69, 67, 77, 87, null, null, 80, null], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "코드 쿤스트, 정국", "k": "코드 쿤스트 정국", "c": [73.6, 65.1, 65.7, 69.3, 73.3, 64.0, 64.0, 64.0, 64.7, 64.7], "p": [[null, null, null, null, null, null, null, null, null, null], [null, 43, 47, null, null, 37, 39, 37, 41, 40], [7, 6, 7, 10, 5, 4, 3, 5, 6, 7], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [3, 3, 2, 2, 3, 3, 2, 2, 2, 2]]}, {"n": "임영웅", "k": "임영웅", "c": [64.4, 65.4, 65.4, 75.5, 65.6, 64.0, 64.3, 64.6, 64.9, 65.3], "p": [[24, 31, 29, 28, 27, 22, 24, 25, 26, 26], [4, 4, 5, null, 6, 3, 3, 3, 4, 6], [null, null, null, null, null, null, null, null, null, null], [19, 19, 20, 21, 22, 19, 19, 20, 20, 21], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "성시경", "k": "성시경", "c": [66.4, 66.6, 59.9, 62.2, 68.6, 67.4, 68.9, 68.9, 67.4, 67.3], "p": [[25, 25, 26, 23, 25, 26, 25, 24, 24, 25], [null, null, 50, null, null, null, null, null, null, null], [null, null, null, null, null, 94, null, null, null, null], [73, 72, 74, 76, 80, 80, 82, 83, 80, 78], [30, 30, 30, 30, 31, 32, 32, 31, 30, 30], [null, null, null, null, null, null, null, null, null, null], [34, 36, 37, 42, 41, 38, 40, 41, 35, 35]]}, {"n": "너드커넥션 (Nerd Connection)", "k": "너드커넥션", "c": [70.9, 70.9, 73.9, 64.2, 77.0, 72.0, 74.0, 70.3, 76.0, 70.4], "p": [[55, 55, 57, 50, 47, 55, 56, 55, 56, 52], [null, null, null, null, null, null, null, null, null, null], [46, 44, 61, 39, 93, 44, 58, 37, 76, 45], [55, 58, 58, 57, 59, 65, 63, 62, 60, 55], [37, 36, 38, 37, 37, 37, 38, 35, 37, 38], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "이무진", "k": "이무진", "c": [66.1, 69.6, 71.4, 67.3, 68.6, 69.0, 70.0, 75.3, 76.0, 71.3], "p": [[63, 66, 65, 58, 57, 60, 60, 57, 59, 53], [null, null, null, null, null, null, null, null, null, null], [31, 55, 66, 69, 45, 50, 52, 89, 94, 63], [79, 74, 77, 77, 76, 71, 73, 75, 76, 76], [55, 56, 56, 58, 56, 57, 56, 56, 53, 56], [null, null, null, null, null, null, null, null, null, null], [33, 34, 34, 41, 44, 43, 47, 48, 48, 49]]}, {"n": "조선힙합", "k": "조선힙합", "c": [73.6, 73.7, 73.7, 79.5, 71.0, 74.7, 73.6, 74.0, 73.0, 71.7], "p": [[null, null, null, null, null, null, null, null, null, null], [31, 31, 32, null, 12, 31, 30, 31, 26, 16], [null, null, null, null, null, null, null, null, null, null], [69, 70, 69, 62, 70, 77, 70, 72, 70, 71], [11, 11, 11, 11, 11, 11, 11, 11, 11, 11], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "다비치", "k": "다비치", "c": [73.7, 75.6, 74.1, 63.7, 70.1, 69.6, 76.6, 77.3, 72.1, 71.7], "p": [[52, 52, 50, 44, 40, 51, 47, 48, 46, 41], [null, null, null, null, null, null, null, null, null, null], [65, 77, 70, 46, 59, 35, 89, 95, 63, 69], [68, 68, 68, 61, 60, 69, 68, 67, 65, 62], [28, 29, 28, 29, 29, 29, 29, 28, 28, 27], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "EXO", "k": "exo", "c": [66.6, 70.0, 75.9, 65.8, 68.3, 67.6, 73.1, 75.1, 70.4, 71.7], "p": [[45, 41, 40, 29, 29, 29, 29, 29, 32, 28], [null, null, null, null, null, null, null, null, null, null], [30, 52, 98, 66, 55, 40, 80, null, 59, 73], [80, 79, 78, 79, 73, 73, 78, 73, 74, 75], [null, null, null, null, null, null, null, null, null, null], [66, 72, 68, 63, 64, 71, 62, 59, 60, 59], [43, 44, 45, 57, 55, 58, 61, 62, 66, 65]]}, {"n": "KiiiKiii (키키)", "k": "kiiikiii", "c": [68.6, 69.0, 72.4, 65.7, 74.1, 74.3, 71.7, 72.0, 70.1, 73.4], "p": [[74, 80, 79, 72, 72, 77, 72, 70, 71, 71], [null, null, null, null, null, null, null, null, null, null], [36, 33, 57, 53, 70, 71, 50, 67, 45, 67], [83, 85, 84, 81, 85, 85, 87, 78, 86, 86], [47, 48, 50, 50, 53, 49, 48, 47, 50, 50], [38, 35, 35, 37, 37, 36, 43, 40, 37, 38], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "조째즈", "k": "조째즈", "c": [81.6, 80.0, 81.3, 66.3, 72.1, 78.0, 79.3, 78.9, 74.6, 76.9], "p": [[64, 70, 69, 59, 58, 64, 62, 63, 62, 59], [null, null, null, null, null, null, null, null, null, null], [94, 78, 91, 32, 38, 69, 76, 76, 50, 71], [85, 84, 82, 82, 83, 86, 88, 86, 83, 82], [25, 25, 24, 23, 23, 24, 26, 24, 24, 23], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "ALLDAY PROJECT", "k": "allday project", "c": [68.4, 68.9, 70.1, 67.3, 72.6, 80.9, 84.9, 79.4, 79.7, 77.0], "p": [[88, 96, 95, 92, 92, null, 92, 95, 93, 94], [null, null, null, null, null, null, null, null, null, null], [47, 35, 33, 41, 37, 67, 86, 43, 48, 43], [75, 81, 86, 87, 88, 94, 92, 93, 94, 90], [41, 43, 43, 44, 43, 44, 42, 43, 44, 44], [59, 56, 63, 68, 74, 77, null, null, null, 90], [68, 70, 70, 72, 73, 82, 80, 80, 77, 77]]}, {"n": "우디 (Woody)", "k": "우디", "c": [77.4, 78.3, 77.3, 72.5, 78.7, 79.7, 78.6, 78.7, 78.3, 77.4], "p": [[43, 45, 46, 38, 42, 49, 46, 43, 45, 40], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [60, 66, 55, 60, 71, 70, 66, 68, 66, 64], [35, 33, 36, 34, 34, 35, 34, 36, 33, 34], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "코드 쿤스트 (CODE KUNST)", "k": "코드 쿤스트", "c": [82.3, 81.4, 81.4, 78.2, 82.4, 81.6, 78.0, 77.6, 77.9, 77.6], "p": [[14, 14, 15, 14, 15, 11, 10, 10, 10, 10], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [59, 51, 50, 51, 57, 55, 31, 28, 30, 28], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [99, null, null, null, null, null, null, null, null, null]]}, {"n": "로제 (ROSÉ)", "k": "로제", "c": [80.6, 78.6, 82.0, 73.5, 80.6, 80.0, 75.4, 76.6, 76.6, 78.0], "p": [[67, 74, 72, 64, 66, 65, 67, 65, 64, 65], [null, null, null, null, null, null, null, null, null, null], [59, 39, 59, 29, 47, 57, 26, 34, 37, 38], [91, 92, 91, 93, 95, 95, 95, 92, 91, 96], [83, 82, 87, 87, 87, 78, 78, 85, 86, 88], [null, null, null, null, null, null, null, null, null, null], [62, 61, 63, 67, 67, 63, 60, 58, 56, 57]]}, {"n": "이창섭", "k": "이창섭", "c": [82.0, 80.9, 78.9, 73.7, 78.7, 79.9, 79.9, 83.0, 80.1, 78.0], "p": [[57, 58, 59, 47, 49, 59, 59, 56, 54, 47], [null, null, null, null, null, null, null, null, null, null], [72, 62, 49, 50, 51, 43, 46, 72, 55, 48], [71, 73, 73, 73, 79, 79, 75, 76, 77, 77], [71, 70, 68, 70, 69, 75, 76, 74, 72, 71], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "이찬혁", "k": "이찬혁", "c": [79.4, 85.3, 80.7, 78.5, 82.9, 87.1, 84.6, 85.4, 82.9, 78.9], "p": [[69, 79, 78, 69, 67, 70, 68, 68, 68, 69], [null, null, null, null, null, null, null, null, null, null], [45, 70, 43, 60, 69, 99, 83, 88, 69, 36], [86, 88, 88, 86, 86, 84, 84, 84, 84, 83], [53, 57, 53, 54, 55, 54, 54, 55, 56, 61], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "코드 쿤스트, DPR IAN", "k": "코드 쿤스트 dpr ian", "c": [81.7, 77.7, 80.4, 75.3, 77.6, 83.4, 77.4, 80.0, 82.7, 81.3], "p": [[null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [51, 26, 47, 36, 25, 66, 24, 42, 60, 49], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [16, 13, 11, 12, 13, 13, 13, 13, 14, 15]]}, {"n": "BIG Naughty (서동현)", "k": "big naughty", "c": [79.0, 79.4, 81.0, 77.7, 81.0, 80.0, 80.4, 80.7, 81.6, 81.6], "p": [[66, 72, 76, 73, 71, 68, 71, 69, 74, 72], [null, null, null, null, null, null, null, null, null, null], [null, null, null, 99, 100, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [98, 94, 98, 97, 99, 97, 95, 98, 99, 98], [39, 40, 43, 43, 46, 47, 49, 49, 48, 48], [47, 47, 47, 53, 49, 45, 45, 46, 47, 50]]}, {"n": "투모로우바이투게더", "k": "투모로우바이투게더", "c": [78.4, 78.4, 75.3, 73.0, 80.6, 77.7, 80.3, 84.4, 81.4, 81.7], "p": [[59, 64, 70, 67, 73, 62, 65, 64, 67, 75], [null, null, null, null, null, null, null, null, null, null], [75, 69, 40, 52, 67, 56, 71, null, 79, 74], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [11, 12, 13, 16, 20, 22, 22, 22, 20, 19]]}, {"n": "카더가든", "k": "카더가든", "c": [80.6, 83.9, 77.3, 82.0, 78.0, 86.0, 87.7, 85.4, 85.9, 82.6], "p": [[73, 75, 75, 71, 70, 71, 69, 67, 66, 67], [null, null, null, null, null, null, null, null, null, null], [60, 86, 36, 80, 33, 88, 97, 91, 95, 60], [90, 86, 85, 89, 87, 91, 91, 87, 88, 93], [66, 65, 65, 63, 66, 66, 69, 64, 62, 68], [null, null, null, null, null, null, null, null, null, null], [73, 73, 78, 88, 88, 84, 86, 87, 88, 88]]}, {"n": "잔나비", "k": "잔나비", "c": [84.7, 79.4, 80.1, 85.0, 82.1, 82.4, 79.6, 84.4, 82.6, 84.7], "p": [[65, 71, 71, 65, 64, 66, 64, 66, 65, 64], [null, null, null, null, null, null, null, null, null, null], [68, 29, 32, 89, 56, 54, 36, 70, 57, 66], [null, null, null, null, null, null, null, null, null, null], [56, 52, 54, 53, 51, 53, 53, 51, 52, 59], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "Wham!", "k": "wham", "c": [84.7, 85.6, 85.6, 84.2, 85.4, 85.1, 84.9, 85.6, 85.4, 84.7], "p": [[null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, 100, 100, 100, 100], [51, 54, 52, 53, 57, 55, 51, 51, 52, 51], [37, 40, 42, 48, 36, 36, 39, 44, 42, 38]]}, {"n": "폴킴", "k": "폴킴", "c": [86.4, 88.0, 88.7, 80.3, 85.9, 85.7, 86.6, 87.9, 85.1, 84.9], "p": [[60, 62, 63, 52, 55, 63, 61, 58, 57, 54], [null, null, null, null, null, null, null, null, null, null], [40, 49, 53, 26, 41, 32, 40, 52, 34, 35], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "DAY6 (데이식스)", "k": "day6", "c": [84.1, 85.9, 85.0, 82.8, 85.3, 86.1, 83.9, 83.0, 85.0, 85.3], "p": [[79, 81, 86, 77, 78, 78, 79, 78, 79, 77], [null, null, null, null, null, null, null, null, null, null], [39, 48, 39, 57, 53, 61, 43, 39, 43, 51], [null, null, null, null, null, null, null, null, null, null], [67, 68, 66, 60, 62, 60, 61, 60, 69, 65], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "10CM", "k": "10cm", "c": [85.0, 88.1, 85.3, 87.0, 89.9, 82.6, 87.6, 86.1, 88.1, 85.4], "p": [[80, 83, 81, 75, 75, 76, 75, 76, 75, 76], [null, null, null, null, null, null, null, null, null, null], [55, 73, 52, 88, 85, 39, 70, 56, 75, 52], [95, 95, 95, 99, null, 99, null, null, null, null], [62, 63, 64, 64, 65, 61, 64, 67, 63, 66], [null, null, 103, 95, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "BLACKPINK", "k": "blackpink", "c": [90.6, 87.1, 93.3, 84.8, 89.1, 93.9, 93.3, 84.7, 87.0, 85.4], "p": [[94, 99, 97, 87, 90, null, 98, 92, 91, 92], [null, null, null, null, null, null, null, null, null, null], [89, 60, null, 68, 78, null, null, 47, 64, 50], [98, 98, 100, 100, null, null, null, 98, 100, null], [50, 50, 52, 52, 52, 51, 50, 53, 51, 52], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "Sia(시아)", "k": "sia", "c": [92.4, 92.7, 92.6, 88.3, 86.1, 85.4, 81.4, 90.1, 90.9, 86.1], "p": [[null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [92, 93, 92, 75, 52, 53, 32, 92, null, 77], [null, null, null, null, 91, 87, 96, 96, 90, 87], [null, null, null, null, null, null, null, null, null, null], [50, 51, 51, 51, 56, 54, 38, 39, 41, 35], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "이클립스 (ECLIPSE)", "k": "이클립스", "c": [85.4, 89.9, 90.1, 86.7, 86.9, 89.9, 89.9, 90.9, 88.7, 86.3], "p": [[62, 67, 68, 61, 60, 67, 63, 62, 63, 63], [null, null, null, null, null, null, null, null, null, null], [58, 87, 88, 84, 66, 80, 88, 96, 83, 65], [74, 71, 71, 72, 78, 78, 74, 74, 71, 72], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "NewJeans", "k": "newjeans", "c": [86.9, 93.0, 89.6, 88.0, 91.4, 84.4, 90.7, 91.3, 87.0, 86.3], "p": [[null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [34, 80, 62, 65, 74, 30, 74, 80, 51, 46], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [69, 66, 60, 59, 61, 56, 56, 54, 53, 53], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "BESTie", "k": "bestie", "c": [87.1, null, 87.0, 84.7, 87.0, 87.0, null, 86.7, 86.7, 86.7], "p": [[null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [4, null, 3, 3, 3, 3, null, 1, 1, 1], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "ILLIT", "k": "illit", "c": [86.7, 86.9, 86.7, 84.3, 86.7, 86.7, 86.7, 86.9, 86.9, 86.9], "p": [[null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [1, 2, 1, 1, 1, 1, 1, 2, 2, 2], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "Nerd Connection", "k": "nerd connection", "c": [86.4, 86.4, 85.7, 84.8, 86.7, 85.3, 85.7, 85.7, 86.3, 87.0], "p": [[null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [12, 13, 14, 16, 16, 12, 12, 12, 13, 11], [88, 87, 81, 89, 86, 80, 83, 83, 86, 93]]}, {"n": "포레스텔라(Forestella)", "k": "포레스텔라", "c": [null, null, null, null, null, null, null, 86.7, 86.9, 87.0], "p": [[null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, 1, 2, 3], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "A2O LITE", "k": "a2o lite", "c": [87.1, 87.1, 87.1, 84.7, 87.1, 87.3, 87.1, 87.1, 87.1, 87.1], "p": [[null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [4, 4, 4, 3, 4, 5, 4, 4, 4, 4], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "CODE KUNST", "k": "code kunst", "c": [87.6, 87.4, null, 85.0, 87.3, 87.4, 87.3, 87.3, 87.0, 87.1], "p": [[null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [7, 6, null, 5, 5, 6, 5, 5, 3, 4], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "황가람", "k": "황가람", "c": [82.7, 85.3, 82.4, 81.7, 85.0, 84.7, 88.7, 89.9, 88.3, 87.4], "p": [[82, 88, 87, 78, 77, 86, 82, 84, 76, 83], [null, null, null, null, null, null, null, null, null, null], [56, 66, 48, 72, 79, 63, 96, null, null, 89], [99, 99, 99, 98, 96, 100, 100, null, 99, 100], [39, 41, 40, 40, 40, 41, 40, 40, 39, 37], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "Jimin", "k": "jimin", "c": [87.7, 88.0, 87.7, 85.3, 87.6, 87.6, 87.7, 87.6, 87.6, 87.4], "p": [[null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [8, 10, 8, 7, 7, 7, 8, 7, 7, 6], [null, null, null, null, null, null, null, null, null, null]]}, {"n": "식케이 & 릴 모쉬핏", "k": "식케이 릴 모쉬핏", "c": [null, null, null, 84.8, 86.9, 87.1, 87.1, 87.3, 87.3, 87.4], "p": [[null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, 4, 2, 4, 4, 5, 5, 6]]}, {"n": "리센느", "k": "리센느", "c": [87.4, 87.4, 87.3, 85.3, 87.6, 87.7, 87.6, 87.6, 87.6, 87.6], "p": [[null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [6, 6, 5, 7, 7, 8, 7, 7, 7, 7]]}, {"n": "코르티스", "k": "코르티스", "c": [87.7, 87.7, 87.7, 85.7, 87.9, 87.9, 87.9, 87.9, 87.9, 87.9], "p": [[null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [null, null, null, null, null, null, null, null, null, null], [8, 8, 8, 9, 9, 9, 9, 9, 9, 9]]}], "series": [{"name": "머무르", "vals": [1.7, 1.6, 1.9, 2.0, 1.9, 1.9, 2.3, 2.4, 2.4, 2.3]}, {"name": "베스티", "vals": [16.6, 16.6, 16.6, 19.0, 16.7, 16.3, 16.1, 16.1, 16.1, 16.0]}, {"name": "아일릿(ILLIT)", "vals": [17.1, 17.1, 17.3, 19.5, 16.6, 17.0, 17.6, 21.7, 17.6, 17.4]}, {"name": "RESCENE (리센느)", "vals": [22.9, 23.1, 21.3, 21.7, 20.3, 24.6, 23.7, 23.6, 23.7, 23.1]}, {"name": "최유리", "vals": [26.9, 25.9, 26.0, 28.2, 25.7, 29.0, 27.0, 27.6, 24.7, 24.3]}, {"name": "ATEEZ(에이티즈)", "vals": [29.6, 29.6, 30.1, 28.0, 28.1, 29.7, 30.0, 29.9, 30.6, 30.1]}, {"name": "CORTIS (코르티스)", "vals": [30.1, 30.6, 32.6, 29.8, 30.0, 30.3, 30.0, 29.6, 30.9, 31.1]}, {"name": "NMIXX", "vals": [61.9, 52.6, 47.9, 32.7, 42.1, 41.6, 37.4, 35.9, 33.9, 33.4]}]}, "prevDate": "2026-12-16", "chg": {"boards": [{"id": "melon", "name": "Melon", "color": "#00cd3c", "up": 35, "down": 37, "new": 4, "gone": 4}, {"id": "genie", "name": "Genie", "color": "#2d6cff", "up": 18, "down": 22, "new": 1, "gone": 1}, {"id": "bugs", "name": "Bugs", "color": "#ff5a1f", "up": 43, "down": 44, "new": 6, "gone": 6}, {"id": "flo", "name": "FLO", "color": "#5b3fd6", "up": 34, "down": 44, "new": 1, "gone": 1}, {"id": "vibe", "name": "VIBE", "color": "#ff2d55", "up": 32, "down": 33, "new": 0, "gone": 0}, {"id": "spotify_kr", "name": "Spotify KR", "color": "#1db954", "up": 44, "down": 34, "new": 1, "gone": 8}, {"id": "apple_kr", "name": "Apple Music KR", "color": "#fa2d48", "up": 42, "down": 39, "new": 0, "gone": 0}], "rows": [{"title": "MEME", "artist": "RESCENE (리센느)", "cur": 57, "prev": 41, "d": -16}, {"title": "REBELS", "artist": "이세계아이돌 (ISEGYE IDOL)", "cur": 61, "prev": 51, "d": -10}, {"title": "또또", "artist": "임영웅", "cur": 49, "prev": 40, "d": -9}, {"title": "부디 행복해질 것", "artist": "임영웅", "cur": 78, "prev": 69, "d": -9}, {"title": "Angel Bite", "artist": "투모로우바이투게더", "cur": 75, "prev": 67, "d": -8}, {"title": "BiiiG", "artist": "BIGBANG (빅뱅)", "cur": 45, "prev": 52, "d": 7}, {"title": "천상연", "artist": "이창섭", "cur": 47, "prev": 54, "d": 7}, {"title": "All I Want for Christmas Is You", "artist": "Mariah Carey", "cur": 70, "prev": 77, "d": 7}, {"title": "나는 반딧불", "artist": "황가람", "cur": 83, "prev": 76, "d": -7}, {"title": "Finest Thing", "artist": "RESCENE (리센느)", "cur": 38, "prev": 44, "d": 6}, {"title": "우리들의 블루스", "artist": "임영웅", "cur": 43, "prev": 37, "d": -6}, {"title": "눈이 오잖아(Feat.헤이즈)", "artist": "이무진", "cur": 53, "prev": 59, "d": 6}, {"title": "헤어지자 말해요", "artist": "박재정", "cur": 66, "prev": 72, "d": 6}, {"title": "Love wins all", "artist": "아이유", "cur": 74, "prev": 80, "d": 6}, {"title": "Whiplash", "artist": "aespa", "cur": 79, "prev": 85, "d": 6}, {"title": "RUDE!", "artist": "Hearts2Hearts (하츠투하츠)", "cur": 39, "prev": 34, "d": -5}, {"title": "어제보다 슬픈 오늘", "artist": "우디 (Woody)", "cur": 40, "prev": 45, "d": 5}, {"title": "타임캡슐", "artist": "다비치", "cur": 41, "prev": 46, "d": 5}], "date": "2026-12-16"}, "ytTop": {"pool": 26, "source": "kworb.net/youtube 全球日榜", "candidates": 11}, "mchg": {"items": [{"group": "BIGBANG", "keys": ["bigbang", "빅뱅"], "member": "Seungri", "zh": "胜利", "type": "退团", "from": "2006", "to": "2019", "role": "副唱 · 忙内", "why": "2019 年 3 月宣布退出组合", "src": "公开报道"}, {"group": "BIGBANG", "keys": ["bigbang", "빅뱅"], "member": "T.O.P", "zh": "崔胜铉", "type": "退团", "from": "2006", "to": "2023", "role": "主 Rapper", "why": "2023 年专属合约结束，此后未参与组合活动", "src": "公开报道"}, {"group": "NMIXX", "keys": ["nmixx", "엔믹스"], "member": "Jinni", "zh": "崔允珍", "type": "退团", "from": "2021", "to": "2022", "role": "主舞 · 副唱", "why": "2022 年 12 月因个人原因退团，组合转为 6 人制", "src": "公开报道"}, {"group": "DAY6", "keys": ["day6", "데이식스"], "member": "Junhyeok", "zh": "林俊赫", "type": "退团", "from": "2015", "to": "2016", "role": "键盘 · 副唱", "why": "2016 年 2 月因个人原因退出，组合转为 4 人制", "src": "公开报道"}, {"group": "i-dle", "keys": ["i-dle", "아이들", "(여자)아이들"], "member": "Soojin", "zh": "徐穗珍", "type": "退团", "from": "2018", "to": "2021", "role": "主舞 · 副唱", "why": "2021 年 8 月退出组合，组合转为 5 人制", "src": "公开报道"}, {"group": "ENHYPEN", "keys": ["enhypen", "엔하이픈"], "member": "Heeseung", "zh": "李羲承", "type": "退团", "from": "2020", "to": "2026", "role": "主唱 · 中心", "why": "2026 年 3 月 10 日 BELIFT LAB 公告退团，转为个人活动，组合以 6 人制活动", "src": "https://enews.imbc.com/News/RetrieveNewsInfo/497467"}, {"group": "볼빨간사춘기", "keys": ["볼빨간사춘기", "bolbbalgan4", "bol4"], "member": "禹智润", "zh": "禹智润", "type": "退团", "from": "2016", "to": "2020", "role": "吉他 · 副唱", "why": "2020 年 4 月退出，组合转为安智煐单人体制", "src": "公开报道"}, {"group": "잔나비", "keys": ["잔나비", "jannabi"], "member": "Yoo Young-hyun", "zh": "刘永贤", "type": "退团", "from": "2014", "to": "2019", "role": "吉他 · 副唱", "why": "2019 年 5 月因校园暴力争议自认并自愿退团", "src": "https://www.donga.com/news/Entertainment/article/all/20241126/130506391/3"}, {"group": "잔나비", "keys": ["잔나비", "jannabi"], "member": "Yoon Kyeol", "zh": "尹结", "type": "退团", "from": "2014", "to": "2021", "role": "鼓手", "why": "2021 年酒席纠纷立案，合约期满后退出", "src": "https://topstarnews.net/news/articleView.html?idxno=14652413"}], "updated": "2026-12-11"}, "arch": [{"d": "2026-12-17", "cur": true, "url": ""}, {"d": "2026-12-16", "cur": false, "url": "https://zzl120111.github.io/kpop-daily-board/daily/2026-12-16.html"}, {"d": "2026-12-15", "cur": false, "url": "https://zzl120111.github.io/kpop-daily-board/daily/2026-12-15.html"}, {"d": "2026-12-14", "cur": false, "url": "https://zzl120111.github.io/kpop-daily-board/daily/2026-12-14.html"}, {"d": "2026-12-13", "cur": false, "url": "https://zzl120111.github.io/kpop-daily-board/daily/2026-12-13.html"}, {"d": "2026-12-12", "cur": false, "url": "https://zzl120111.github.io/kpop-daily-board/daily/2026-12-12.html"}, {"d": "2026-12-11", "cur": false, "url": "https://zzl120111.github.io/kpop-daily-board/daily/2026-12-11.html"}, {"d": "2026-12-10", "cur": false, "url": "https://zzl120111.github.io/kpop-daily-board/daily/2026-12-10.html"}, {"d": "2026-12-09", "cur": false, "url": "https://zzl120111.github.io/kpop-daily-board/daily/2026-12-09.html"}, {"d": "2026-12-08", "cur": false, "url": "https://zzl120111.github.io/kpop-daily-board/daily/2026-12-08.html"}]};
window.S=S;
const KPI = [{"chart": "Melon", "sub": "TOP100 日榜", "title": "꿈꾸던 어른이 되었나요?", "artist": "머무르", "color": "#00cd3c"}, {"chart": "Genie", "sub": "实时榜", "title": "꿈꾸던 어른이 되었나요?", "artist": "머무르", "color": "#2d6cff"}, {"chart": "Bugs", "sub": "实时榜", "title": "꿈꾸던 어른이 되었나요?", "artist": "머무르", "color": "#ff5a1f"}, {"chart": "FLO", "sub": "实时榜", "title": "꿈꾸던 어른이 되었나요?", "artist": "머무르", "color": "#5b3fd6"}, {"chart": "VIBE", "sub": "实时榜", "title": "꿈꾸던 어른이 되었나요?", "artist": "머무르", "color": "#ff2d55"}, {"chart": "Spotify KR", "sub": "每日榜", "title": "Love Options", "artist": "BESTie", "color": "#1db954"}, {"chart": "Apple Music KR", "sub": "Top100", "title": "Love Options", "artist": "베스티", "color": "#fa2d48"}, {"chart": "Circle", "sub": "第 49 周 数字榜", "title": "꿈꾸던 어른이 되었나요?", "artist": "머무르", "color": "#00e0b8"}];
const CIRC_MAX = 0;
const CH = S.tabs.map(t=>({id:t.id,name:t.name,color:t.color}));
/* Preserve the source's credited artists. The official NEON video has its
   own verified performer; correct the MV labels by exact video identity only. */
const liteNeonVideo=(S.yt||[]).find(v=>v.vid==='D968qfUZMUE');
if(liteNeonVideo){
  const priorGroup=liteNeonVideo.group;
  liteNeonVideo.group='A2O LITE';
  (S.ytBars||[]).filter(v=>v.group===priorGroup&&v.title===liteNeonVideo.title)
    .forEach(v=>{v.group='A2O LITE';});
  // In this snapshot the old aggregate represents this video's previous-day
  // subtotal. Only relabel if both the evidence and the exact subtotal match.
  if(priorGroup==='A2O'&&!(S.yt||[]).some(v=>v.group==='A2O')&&!(S.ytDonut||[]).some(v=>v.k==='A2O LITE')){
    const row=(S.ytDonut||[]).find(v=>v.k==='A2O'&&v.v===liteNeonVideo.total-liteNeonVideo.last);
    if(row)row.k='A2O LITE';
  }
}

const PAL = ['#ff6ea8','#8b5cff','#2ee6c0','#ffc247','#5b8cff','#ff9f5a','#c1a8ff'];
const esc = s => String(s ?? '').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const arLink = (n,cls) => `<span class="alink ${cls||''}" data-artist="${esc(n)}" title="查看艺人介绍页">${esc(window.KPHomeArtists.display(n))}</span>`;
const pickQuote = s => { const m=String(s).match(/['"“”‘’「」]([^'"“”‘’「」]{2,})['"“”‘’「」]/); return m?m[1]:String(s); };
  /* ==== 站内艺人档案（写在本页，不外链） ==== */
  let BIO_RAW=[];;
  const BIOM=new Map();

  /* 中文名 / 别称 / 粉丝名 / 成员（资料以百科口径为准，未查证者留空） */
  let EX={};;
  const _exk=s=>String(s).toLowerCase().replace(/\([^)]*\)/g,' ').replace(/[^0-9a-z\uac00-\ud7a3 ]/g,' ').replace(/\s+/g,' ').trim();
  const EXM=new Map(); Object.keys(EX).forEach(k=>EXM.set(_exk(k),EX[k]));
/* ==== 百科扩展档案：公司 / 出道 / 年表 / 作品 / 奖项（仅收录可核实的公开信息） ==== */
  let PROF={};;
/* ==== 曲目档案库（每日榜单快照沉淀，随密文包下发） ==== */
  let SONGS={}; let SONGSMETA={};
  const SONGSI=new Map();
  const _skey=s=>{const t=String(s||'').toLowerCase().replace(/\(.*?\)/g,' ').replace(/[^0-9a-z\uac00-\ud7a3]+/g,'');const a=(window.__ALIAS||{})[t];return a||t;};
/* ==== 成员细节（生日 / 队内担当 / 国籍，取自公开资料，未核实者留空） ==== */
  let MEMX={};;
  const _exHit=b=>{let e=null;(b.keys||[]).forEach(k=>{if(!e)e=EXM.get(_exk(k))||null;});return e;};
  BIO_RAW.forEach(b=>{ const e=_exHit(b); if(e){ if(e.keys2) b.keys=(b.keys||[]).concat(e.keys2); Object.assign(b,e); } });
  BIO_RAW.forEach(b=>{ (b.keys||[]).forEach(k=>BIOM.set(String(k).toLowerCase().trim(),b)); });
  const bioOf=name=>BIOM.get(_ak(name))||BIOM.get(_nm(name))||BIOM.get(String(name||'').toLowerCase().replace(/\s+/g,''))||null;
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
  function artistAliases(name){ return String(aliasBlob(name)).split(' ').concat([name, cleanArtist(name),...window.KPHomeArtists.aliases(name)]); }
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

/* 点卡片直达对应榜单（chart → tab id 硬映射，不再靠名字模糊匹配） */
(function(){
  const grid=document.getElementById('kpiGrid');
  const TABOF={'melon':'melon','genie':'genie','bugs':'bugs','flo':'flo','vibe':'vibe',
    'spotify kr':'spotify_kr','apple music kr':'apple_kr'};
  function jump(card){
    const kb=(card.dataset.kb||'').trim().toLowerCase();
    const sub=(card.dataset.sub||'');
    if(kb.indexOf('circle')===0){
      const c=document.getElementById('circle');
      if(c) c.scrollIntoView({behavior:'smooth',block:'start'});
      return;
    }
    let tid=TABOF[kb];
    if(!tid){
      const hit=S.tabs.find(t=>t.name.toLowerCase()===kb || kb.startsWith(t.name.toLowerCase()));
      tid=hit?hit.id:null;
    }
    const idx=S.tabs.findIndex(t=>t.id===tid);
    if(idx<0) return;
    switchBoard(idx);
    /* 榜深：取「不超过卡片标注深度」的最大可用档；手机端一律最浅档 */
    const mobile=window.matchMedia('(max-width:760px)').matches;
    let want=mobile?0:+( (sub.match(/TOP\s*(\d+)/i)||[])[1] || 0);
    const chips=[...document.querySelectorAll('#blim .chip[data-bn]')]
      .filter(c=>!c.hidden&&c.style.display!=='none');
    if(want){
      let pick=null;
      chips.forEach(c=>{ if(+c.dataset.bn<=want) pick=c; });
      if(pick&&!pick.classList.contains('on')) pick.click();
    } else if(chips[0]&&!chips[0].classList.contains('on')) chips[0].click();
    const boards=document.getElementById('boards');
    boards.scrollIntoView({behavior:'smooth',block:'start'});
    const btns=[...document.querySelectorAll('#tabbar button')];
    if(btns[idx]){ btns[idx].classList.add('flash'); setTimeout(()=>btns[idx].classList.remove('flash'),900); }
  }
  grid.addEventListener('click',e=>{ const c=e.target.closest('.klink'); if(c) jump(c); });
  grid.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ const c=e.target.closest('.klink'); if(c){ e.preventDefault(); jump(c);} } });
})();

/* ===== 单团聚焦 ===== */
/* For the home display only. Use explicit proven aliases, not fuzzy names or stripped qualifiers. */
const homeText=window.KPHomeArtists.norm;
const HOME_DISPLAY={get:window.KPHomeArtists.known};
function buildHomeMatrix(matrix,channels){
 const groups=new Map(), rows=[];
 for (const row of matrix||[]) {
  const real=HOME_DISPLAY.get(homeText(row.name));
  if(!real){rows.push(row);continue;}
  let item=groups.get(real);
  if(!item) {
   item={...row,name:real,names:[row.name],ranks:{...row.ranks},titles:{...row.titles}};
   groups.set(real,item); rows.push(item);continue;
  }
  item.names.push(row.name);
  for(const {id} of channels){
   const rank=row.ranks?.[id];
   if(Number.isInteger(rank)&&rank>0&&(!item.ranks[id]||rank<item.ranks[id])) {
    item.ranks[id]=rank;item.titles[id]=row.titles?.[id]||'';
   }
  }
 }
 for(const item of groups.values())if(item.names.length>1&&channels.length) {
  const ranks=channels.map(c=>item.ranks[c.id]);
  item.n=ranks.filter(r=>Number.isInteger(r)&&r>0).length;
  item.avg=ranks.reduce((sum,r)=>sum+(Number.isInteger(r)&&r>0?r:101),0)/channels.length;
 }
 return rows.sort((a,b)=>a.avg-b.avg);
}
function homeRankSameIdentity(a,b){
 const aa=homeText(a),bb=homeText(b);
 if(!aa||!bb)return false;
 if(aa===bb)return true;
 // Exact equivalent whole release credits, not aliases of the project or team.
 const pair=/^(a2o(?:,| &) a2o lite|a2o lite(?:,| &) a2o)$/u;
 if(pair.test(aa)&&pair.test(bb))return true;
 const real=HOME_DISPLAY.get(aa);
 return !!real&&real===HOME_DISPLAY.get(bb);
}
const homeMatrix=buildHomeMatrix(S.matrix,CH);
const topArtists = homeMatrix.slice(0,12).map(m=>m.name);
const map = new Map(homeMatrix.map(m=>[m.name,m]));
let cur = topArtists[0];
document.getElementById('focusBar').innerHTML =
  topArtists.map(n=>`<button class="chip${n===cur?' on':''}" data-nm="${esc(n)}">${esc(n.split('(')[0].trim())}</button>`).join('') +
  `<select class="gsel" id="allSel"><option value="">全部艺人…</option>${homeMatrix.map(m=>`<option value="${esc(m.name)}">${esc(m.name)}</option>`).join('')}</select>`;

function drawFocus(name){
  const a = map.get(name)||map.get(HOME_DISPLAY.get(homeText(name))); if(!a) return;
  name=a.name;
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

  const fList=document.getElementById('fList');
  let inspect=document.getElementById('kp-focus-exact');
  if(!inspect){
    inspect=document.createElement('details');
    inspect.id='kp-focus-exact';inspect.style.marginBlock='12px';
    fList.before(inspect);
  }
  inspect.innerHTML='<summary style="cursor:pointer;padding:8px 0">查看 '+esc(S.date)+' 各平台榜位</summary>'
    +'<div style="overflow-x:auto"><table><caption>'+esc(S.date)+' · '+esc(a.name)+' · 最高位曲目</caption>'
    +'<thead><tr><th scope="col">平台</th><th scope="col">榜位</th><th scope="col">曲目</th></tr></thead><tbody>'
    +CH.map(c=>'<tr><th scope="row">'+esc(c.name)+'</th><td>'+esc(a.ranks[c.id]?'#'+a.ranks[c.id]:'未进前 100')+'</td><td>'+esc(a.titles[c.id]||'—')+'</td></tr>').join('')
    +'</tbody></table></div>';
  fList.innerHTML = CH.map(c=>{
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
  const rows = homeMatrix.filter(r=>!q || _scr([...(r.names||[]),...artistAliases(r.name)],q)>0 || Object.values(r.titles).some(t=>_scr(songAliases(t),q)>0)).slice(0,limit);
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
const hintLoads=new Set();
function dbHint(qRaw,host){
  let el=document.getElementById(host);
  if(!el){ el=document.createElement('div'); el.id=host; el.className='dbhint'; }
  const q=String(qRaw||'').trim();
  if(q.length<1){ el.innerHTML=''; el.style.display='none'; return; }
  const field=document.getElementById(host==='mxNote'?'q':'bq2');
  if(!el.parentNode){
    const row=field?.closest(host==='mxNote'?'.focusbar':'.btools');
    row?.insertAdjacentElement('afterend',el);
  }
  if(!window.__LIBV&&window.__ensureLib){
    el.innerHTML='<span class="lb">正在读取公开资料…</span>';el.style.display='';
    if(!hintLoads.has(host)){
      hintLoads.add(host);
      window.__ensureLib().then(()=>{
        hintLoads.delete(host);
        if(field?.value.trim())dbHint(field.value,host);
      }).catch(()=>{
        hintLoads.delete(host);
        if(field?.value.trim())el.innerHTML='<span class="lb">暂未加载资料库，榜单筛选仍可使用。</span>';
      });
    }
    return;
  }
  const hits=(window.__dbFuzzy?window.__dbFuzzy(q,8):[]);
  if(!hits.length){ el.innerHTML=''; el.style.display='none'; return; }
  el.style.display='';
  el.innerHTML='<span class="lb">资料库命中</span>'+hits.map(x=>
    `<button type="button" class="chip" ${x.mid?'data-member-id="'+esc(x.mid)+'"':'data-artist="'+esc(x.name)+'"'}><b>${esc(x.name)}</b><i>${esc([x.type,x.mid?x.status:x.why].filter(Boolean).join(' · '))}</i></button>`).join('');

}
window.__dbHint=dbHint;
document.addEventListener('click',e=>{
  const c=e.target.closest&&e.target.closest('.dbhint .chip');
  if(!c)return;
  e.preventDefault();e.stopImmediatePropagation();
  if(c.dataset.memberId)window.__openMember?.(c.dataset.memberId);
  else if(c.dataset.artist)window.__openHomeArtist?.(c.dataset.artist);
});
document.getElementById('q').addEventListener('input',()=>{ renderMatrix(); dbHint(document.getElementById('q').value,'mxNote'); });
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
  const kt=nm(r.title);
  return S.tabs.map(t=>{
    const hit=t.rows.find(x=>nm(x.title)===kt&&homeRankSameIdentity(x.artist,r.artist));
    return {name:t.name,color:t.color,rank:hit?hit.rank:null};
  });
}
const artistKey=a=>{const direct=window.KPHomeArtists.known(a); if(direct)return _dia(direct).toLowerCase(); const k=_dia(nm(a)).replace(/@.*$/,'').replace(/\(.*?\)/g,'').replace(/\s+/g,' ').trim();const v=ALIAS[_aliasKey(a)]||ALIAS[k];return _dia(v||k).toLowerCase();};
/* 含分隔符但并非合作的单体名（保留原样，不拆分） */
const CRED_KEEP=['she & him','tyler, the creator','car, the garden','dan + shay','huntrix','huntr/x','sg 워너비','먼데이 키즈','앤 마리','10cm','wave to earth','hyukoh'];
function creditsOf(raw){
  const s=String(raw||'').trim();
  if(!s) return [];
  if(CRED_KEEP.includes(s.toLowerCase())) return [s];
  const parts=s.split(/\s*[,&/]\s*|\s+and\s+/i).map(x=>x.replace(/\s*\([^)]*\)\s*/g,' ').trim()).filter(Boolean);
  const out=[];
  parts.forEach(p=>{ if(p&&!out.includes(p)) out.push(p); });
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
/* 档位只显示该榜真实存在的深度：没有 TOP100/TOP200 就不给这个选项 */
function syncLimits(t){
  const n=t.rows.length;
  const chips=[...document.querySelectorAll('#blim .chip[data-bn]')];
  if(!chips.length) return;
  const base=+chips[0].dataset.bn;
  const avail=chips.map(c=>+c.dataset.bn).filter(v=>v<=n);
  chips.forEach(c=>{
    const v=+c.dataset.bn;
    const ok=(v<=n)||v===base;
    c.hidden=!ok;
    c.style.display=ok?'':'none';
    c.setAttribute('aria-hidden',ok?'false':'true');
  });
  const max=avail.length?Math.max(...avail):base;
  if(blimit>max) blimit=max;
  chips.forEach(c=>{ if(+c.dataset.bn<=n) c._ok=1; else c._ok=0; });
  const tip=document.getElementById('blimTip');
  if(tip){
    const list=chips.filter(c=>c._ok).map(c=>c.dataset.bn);
    tip.textContent=`本榜收录 ${n} 位 · 可看 ${list.join(' / ')}`;
  }
  chips.forEach(c=>c.classList.toggle('on',+c.dataset.bn===blimit));
}
function renderBoard(i){
  curBoard=i;
  syncLimits(S.tabs[i]);
  const t=S.tabs[i], rows=rowsFor(i), list=rows.slice(0,blimit);
  document.getElementById('boardBox').innerHTML = list.length? list.map((r,k)=>{
    const md=r.rank===1?'🥇':r.rank===2?'🥈':r.rank===3?'🥉':'';
    const d=(r.d===undefined)?null:r.d;
    const rk=(S.prevDate&&d!==null)
      ? (d>0?`<span class="rk up">▲+${d}</span>`:d<0?`<span class="rk dn">▼${d}</span>`:`<span class="rk eq">—</span>`)
      : (S.prevDate?`<span class="rk new">NEW</span>`:'');
    const workCredit=window.KPTrackCredits?.find(r.title,r.artist);
    const key=nm(r.title)+'|'+nm(r.artist);
    SONG[key]=`${r.title} - ${r.artist} · ${t.name} #${r.rank}`;
    return `<div class="bcell"><div class="brow ${r.rank<=3?'top':''}" data-k="${esc(key)}" style="--ac:${t.color};animation-delay:${Math.min(k,24)*16}ms">
      <span class="n">${r.rank}</span>
      <span class="info"><span class="t">${hl(r.title)}</span>${workCredit?'<small class="kp-recording-credit">'+esc(workCredit.label)+'</small>':""}<a class="a ar" data-ar="${esc(artistKey(r.artist))}" data-artist="${esc(r.artist)}">${hl(window.KPHomeArtists.display(r.artist))}</a></span>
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
if(bqi) bqi.addEventListener('input',()=>{ bq=bqi.value.trim().toLowerCase(); renderBoard(curBoard); if(window.__dbHint) window.__dbHint(bqi.value,'bqNote'); });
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
  const w = S.glMax && typeof r.index==="number" && r.index>0 ? Math.max(2,r.index/S.glMax*100) : 0;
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
  try{
  if(!Array.isArray(vals)||vals.length<2) return '';
  vals=vals.map(v=>{const n=+v;return isFinite(n)?n:0;});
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
  return `<svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block;margin-top:4px">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${color}" stop-opacity=".38"/>
      <stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>
    <path d="${area}" fill="url(#${id})"/>
    <path d="${d}" fill="none" stroke="${color}" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
    ${marks}</svg>`;
  }catch(e){ return ''; }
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
    {n:mel.new,l:'Melon 新进榜',s:'上次快照不在 TOP100',c:'nw'},
    {n:mel.gone,l:'Melon 掉榜',s:'本次跌出 TOP100',c:'ot'}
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
  const applyNav=v=>{                                // v=不透明度 0-100：0 纯折射 / 50 雾化玻璃 / 100 实心
    const p=v/100;
    document.documentElement.style.setProperty('--navA',(p*0.215).toFixed(3));
    document.documentElement.style.setProperty('--navB',(0.08+p*0.13).toFixed(3));
    document.documentElement.style.setProperty('--navBlur',(p*11).toFixed(2)+'px');
    document.documentElement.style.setProperty('--navSat',(1.25+p*0.5).toFixed(2));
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


/* --- 音源趋势：单团多日轨迹（折线 + 内嵌数值标签） --- */
(function(){
  function artistChoices(rows){
    const groups=new Map(), out=[];
    const fill=(a,b)=>Array.from({length:Math.max(a?.length||0,b?.length||0)},(_,i)=>a?.[i]??b?.[i]??null);
    for(const row of rows){
      const name=window.KPHomeArtists.known(row.n);
      if(!name){out.push(row);continue;}
      if(!groups.has(name)){
        const rec={...row,n:name};groups.set(name,rec);out.push(rec);continue;
      }
      const rec=groups.get(name);
      rec.c=fill(rec.c,row.c);
      rec.p=Array.from({length:Math.max(rec.p?.length||0,row.p?.length||0)},(_,i)=>fill(rec.p?.[i],row.p?.[i]));
    }
    return out;
  }
  const box=document.getElementById('trendChart');
  if(!box) return;
  const note=document.getElementById('trendNote'), bar=document.getElementById('trBar'),
        modeBox=document.getElementById('trMode'), dayBox=document.getElementById('trDays'),
        sub=document.getElementById('trSub');
  const t=S.trend||{dates:[],boards:[],arts:[]};
  const dates=t.dates||[], B=t.boards||[];
  const KP=a=>!(window.isNonK&&window.isNonK(a.n));
  const arts=artistChoices((t.arts||[]).filter(KP));
  if(!dates.length||!arts.length){
    box.innerHTML='<div class="footnote">暂无多日快照，每日 23:10 归档后累积</div>';
    if(modeBox) modeBox.innerHTML=''; if(dayBox) dayBox.innerHTML=''; return;
  }
  const shortB=n=>n.replace('Apple Music KR','Apple KR').replace('Spotify KR','Spotify').replace('Spotify Global','Spotify GL');
  let cur=arts[0].n, mode='c';
  const chipN=6;
  const choices=arts.map(row=>({row,display:row.n})), top=choices.slice(0,chipN);
  bar.innerHTML=top.map(({row:a,display})=>`<button class="chip${a.n===cur?' on':''}" data-nm="${esc(a.n)}">${esc(display)}</button>`).join('')
    +`<select class="gsel" id="trSel"><option value="">全部艺人…</option>${choices.map(({row:a,display})=>`<option value="${esc(a.n)}">${esc(display)}</option>`).join('')}</select>`;
  modeBox.innerHTML=[{id:'c',name:'综合分',color:'#c39bff'}].concat(B.map(x=>({id:x.id,name:shortB(x.name),color:x.color})))
    .map(m=>`<button data-md="${m.id}" class="${m.id==='c'?'on':''}"><i style="background:${m.color}"></i>${esc(m.name)}</button>`).join('');

  const get=(a,md)=> md==='c' ? a.c : (a.p[B.findIndex(x=>x.id===md)]||[]);
  const mdColor=md=> md==='c' ? '#c39bff' : (B.find(x=>x.id===md)||{}).color||'#c39bff';
  const mdName=md=> md==='c' ? '综合分' : shortB((B.find(x=>x.id===md)||{}).name||'');

  function draw(){
    const a=arts.find(x=>x.n===cur)||arts[0];
    const display=window.KPHomeArtists.display(a.n);
    const vals=get(a,mode), isC=(mode==='c');
    const W=Math.max(240,box.clientWidth||460), tight=W<640;
    const H=Math.round(Math.min(305,Math.max(225,W*.34))), PL=tight?38:52, PR=tight?20:26, PT=tight?34:44, PB=tight?33:40;
    const pts=vals.map((v,i)=>({i,v,x:PL+(W-PL-PR)*i/(dates.length-1)}));
    const got=pts.filter(p=>p.v!=null).map(p=>p.v);
    let lo=isC?Math.max(0,Math.min(...got)*0.9-1):Math.max(1,Math.min(...got)-1.5);
    let hi=isC?Math.min(101,Math.max(...got)*1.1+1):Math.min(101,Math.max(...got)+2.5);
    if(hi-lo<(isC?3:2.5)) hi=lo+(isC?3:2.5);
    const sy=v=> isC ? PT+(H-PT-PB)*Math.min(1,(v-lo)/(hi-lo))
                     : PT+(H-PT-PB)*Math.min(1,(Math.sqrt(v)-1)/(Math.sqrt(hi)-1));
    pts.forEach(p=>p.y=p.v==null?null:sy(p.v));
    const ticks=[0,.33,.66,1].map(f=>lo+(hi-lo)*f).map(v=>isC?Math.round(v*10)/10:Math.round(v));
    const grid=ticks.map(v=>`<line x1="${PL}" x2="${W-PR}" y1="${sy(v)}" y2="${sy(v)}" stroke="rgba(255,255,255,.075)" stroke-dasharray="3 5"/>
      <text x="${PL-8}" y="${sy(v)+3.5}" font-size="${MOB?10:10.6}" text-anchor="end" fill="var(--tx4)" font-family="SF Mono,monospace">${isC?v.toFixed(1):'#'+v}</text>`).join('');
    const step=Math.max(1,Math.ceil(dates.length/Math.max(3,Math.floor((W-PL-PR)/46))));
    const xl=dates.map((d,i)=>i%step===0?`<text x="${pts[i].x}" y="${H-8}" font-size="${MOB?10:10.6}" text-anchor="middle" fill="var(--tx4)" font-family="SF Mono,monospace">${d.slice(5)}</text>`:'').join('');

    let segs=[],seg=[];
    pts.forEach(p=>{ if(p.y!=null){seg.push(p)} else {if(seg.length)segs.push(seg); seg=[];} });
    if(seg.length) segs.push(seg);
    const col=mdColor(mode);
    const paths=segs.map(g=>`<path d="M${g.map(p=>`${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L')}" fill="none" stroke="${col}"
        stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" class="trdraw"/>`).join('');
    const big=segs.slice().sort((x,y)=>y.length-x.length)[0];
    const flat=new Set(got).size<=1;
    const area=(!flat&&big&&big.length>1)?`<path d="M${big.map(p=>`${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L')}
      L${big[big.length-1].x.toFixed(1)},${H-PB} L${big[0].x.toFixed(1)},${H-PB} Z" fill="url(#trArea)" class="trarea"/>`:'';
    const dots=pts.map(p=>{
      if(p.y==null) return `<text x="${p.x}" y="${H-PB-8}" fill="#3f4457" font-size="11" text-anchor="middle">—</text>`;
      return `<g class="trpt"><circle cx="${p.x}" cy="${p.y}" r="9" fill="rgba(255,255,255,.06)"/>
        <circle cx="${p.x}" cy="${p.y}" r="3.7" fill="${col}" stroke="#fff" stroke-width="1.2"/>
        <text x="${p.x}" y="${p.y<PT+22?p.y+19:Math.max(12,p.y-11)}" fill="var(--tx)" font-size="${MOB?11:12}" font-weight="700"
          text-anchor="middle" font-family="SF Mono,monospace">${isC?p.v.toFixed(1):p.v}</text></g>`;
    }).join('');
    box.innerHTML=`<svg viewBox="0 0 ${W} ${H}">
      <defs><linearGradient id="trArea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${col}" stop-opacity=".34"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>
      ${grid}${area}${paths}${dots}${xl}</svg>`;
    box.querySelectorAll('.trdraw').forEach(p=>{
      const L=p.getTotalLength();
      p.animate([{strokeDasharray:L,strokeDashoffset:L},{strokeDasharray:L,strokeDashoffset:0}],
        {duration:950,easing:'cubic-bezier(.2,.8,.2,1)',fill:'forwards'});
    });
    box.querySelectorAll('.trpt').forEach((g,i)=>{
      g.animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'none'}],
        {duration:380,delay:120+i*52,easing:'ease-out',fill:'backwards'});
    });
    const ar=box.querySelector('.trarea');
    if(ar) ar.animate([{opacity:0},{opacity:.95}],{duration:700,delay:150,easing:'ease-out',fill:'backwards'});

    // 数据卡：每日值 + 当日最好榜位
    dayBox.innerHTML=dates.map((d,i)=>{
      const v=vals[i];
      const best=B.map((b,bi)=>({n:shortB(b.name),r:(a.p[bi]||[])[i]})).filter(x=>x.r).sort((x,y)=>x.r-y.r)[0];
      return v==null?`<div class="dcell miss"><span>${d.slice(5)}</span><b>—</b><u>未进前 100</u></div>`
        :`<div class="dcell"><span>${d.slice(5)}</span><b>${isC?v.toFixed(1):'#'+v}</b><u>${best?best.n+' #'+best.r:'—'}</u></div>`;
    }).join('');

    let inspect=document.getElementById('kp-trend-exact');
    if(!inspect){
      inspect=document.createElement('details');
      inspect.id='kp-trend-exact';inspect.style.marginBlock='12px';
      dayBox.before(inspect);
    }
    inspect.innerHTML='<summary style="cursor:pointer;padding:8px 0">查看逐日分数与平台榜位</summary>'
      +'<div style="overflow-x:auto"><table><caption>'+esc(a.n)+' · 按归档日和平台显示，无插值</caption>'
      +'<thead><tr><th scope="col">日期</th><th scope="col">综合分</th>'
      +B.map(b=>'<th scope="col">'+esc(b.name)+'</th>').join('')
      +'</tr></thead><tbody>'+dates.map((d,j)=>
        '<tr><th scope="row">'+esc(d)+'</th><td>'+esc(a.c?.[j]==null?'—':Number(a.c[j]).toFixed(1))+'</td>'
        +B.map((_,i)=>'<td>'+esc(a.p?.[i]?.[j]==null?'未进前 100':'#'+a.p[i][j])+'</td>').join('')+'</tr>'
      ).join('')+'</tbody></table></div>';

    // 变化摘要
    const first=vals.find(x=>x!=null), last=[...vals].reverse().find(x=>x!=null);
    let delta='';
    if(first!=null&&last!=null&&dates.length>1){
      const dv=+(first-last).toFixed(1);
      delta = dv>0?`<span style="color:#2ee6c0">↑${dv} 位</span>`:dv<0?`<span style="color:#ff6ea8">↓${Math.abs(dv)} 位</span>`:`<span style="color:var(--tx4)">持平</span>`;
    }
    sub.innerHTML=`${esc(String(a.n).split('(')[0].trim())} · ${mdName(mode)} · ${dates.length} 天 ${delta}`;
    note.textContent = isC
      ? `综合分 = 当日七榜位次均值（未上榜按 101 计），数值越小越强；点标注即当日综合分。`
      : `${mdName(mode)} 榜内位次，1 为榜首；空档表示当日未进该榜前 100。折线仅在连续在榜日相连。`;
  }

  function go(nm,md,anim){
    cur=nm; if(md) mode=md;
    bar.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c.dataset.nm===cur));
    modeBox.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.md===mode));
    draw();
    if(anim) box.animate([{opacity:.3,transform:'translateY(7px)'},{opacity:1,transform:'none'}],
      {duration:420,easing:'cubic-bezier(.2,.8,.2,1)'});
  }
  window.__trend=(nm,md)=>go(nm||cur,md,null);
  bar.addEventListener('click',e=>{const c=e.target.closest('.chip[data-nm]'); if(c) go(c.dataset.nm,null,true);});
  const sel=document.getElementById('trSel');
  if(sel) sel.addEventListener('change',e=>{ if(e.target.value) go(e.target.value,null,true); });
  modeBox.addEventListener('click',e=>{const b=e.target.closest('button[data-md]'); if(b) go(cur,b.dataset.md,true);});
  draw();
  if(typeof ResizeObserver==='function') {
      let chartWidth=box.clientWidth;
      new ResizeObserver(()=>{
        const next=box.clientWidth;
        if(next&&next!==chartWidth){chartWidth=next;draw();}
      }).observe(box);
    }
})();

/* ===== 状态 ===== */
document.getElementById('stBox').innerHTML = S.status.map(s=>`
  <div class="strow"><span class="led ${s.ok?'on':'off'}"></span>
    <span class="p">${s.platform}</span>
    <span class="c">${s.ok?esc(s.chain||'-'):'采集失败'}</span>
    <span class="r">${s.rows} 行</span></div>`).join('');
document.getElementById('okCnt').textContent = `${S.status.filter(s=>s.ok).length}/${S.status.length} 成功`;

