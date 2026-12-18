(() => {
  "use strict";
  const view = document.querySelector("#view");
  const stageKey = x => String(x || "").normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
  const memberLink = id => "./member.html?id=" + encodeURIComponent(id);
  const groupLink = g => "./#" + encodeURIComponent(g.anchor);
  const get = (tag, label, className) => {
    const e = document.createElement(tag);
    if (label !== undefined) e.textContent = label;
    if (className) e.className = className;
    return e;
  };
  const own = url => { try { const u = new URL(url); return u.protocol === "https:" && !u.username && !u.password ? u.href : ""; } catch (_) {return "";} };
  const link = (href, text, external = false) => {
    const a = get("a", text);
    a.href = href;
    if (external) { a.rel = "noopener noreferrer"; a.target = "_blank"; }
    return a;
  };
  const known = (selector) => /^[a-z0-9-]+$/.test(selector || "");
  function record(person, db) {
    const group = db.groups[person.group_id];
    const article = get("article", undefined, "profile");
    article.dataset.memberId=person.id;article.dataset.groupId=person.group_id;
    article.append(get("div", person.group + " · 公开成员档案", "eyebrow"), get("h1", person.stage));
    const fill = get("dl");
    const add = (label, val, fact) => { const dd = get("dd"); if(fact)dd.dataset.fact=fact; if (typeof val === "string") dd.textContent = val; else dd.append(val); fill.append(get("dt", label), dd); };
    add("艺名",person.stage,"stage");
    add("原文艺名",person.native || "暂未核实","native");
    add("官方公开生日",person.birthday || "暂未核实","birthday");
    add("所属团体",link(groupLink(group),person.group),"group");
    add("资料发布方",person.publisher,"publisher");
    const evidence=window.KPRoleEvidence?.get(person.id);
    const roleSrc=own(evidence?.source||person.role_source);
    if(roleSrc&&(evidence?.position||person.role)){
      const line=get("span");
      line.append(get("span",evidence?.position||person.role),document.createTextNode(" · "),link(roleSrc,evidence?.label||"队内担当来源",true));
      line.dataset.roleKind=evidence?.kind||"official";
      add("队内担当",line,"position");
    }else add("队内担当","公开资料暂未收录；不等于没有分工","position");
    if (person.public_skill) add("官网列出的特长",person.public_skill);
    article.append(fill);
    if (group.date_precision === "day") article.append(get("p","团体出道： "+group.date+"。团体出道日不等同于个人出道日。","muted"));
    else if (group.date) article.append(get("p","团体早期发行记录： "+group.date+"。不将发行日写成个人出道日。","muted"));
    const peers = db.records.filter(m => m.group_id === person.group_id && m.id !== person.id);
    if (peers.length) {
      article.append(get("h2","同团成员"));
      const peer = get("nav",undefined,"peer");peer.setAttribute("aria-label","同团成员");
      peers.forEach(p=>peer.append(link(memberLink(p.id),p.stage)));
      article.append(peer);
    }
    if (Array.isArray(group.works) && group.works.length) {
      const works = get("ul");
      for(const w of group.works) {
        const u=own(w.source); if(!u) continue;
        const line=get("li");line.append(document.createTextNode(w.date+" · "),link(u,w.title,true));works.append(line);
      }
      if (works.childElementCount) article.append(get("h2","所属团体的作品"), get("p","以下是团体发行，不等同于这位成员的个人作品。","muted"),works);
    }
    article.append(get("h2","来源"));
    const u=own(person.source);if(u)article.append(link(u,"查看官方成员资料",true));

    article.append(get("p","只整理已公开的演艺资料；未经核实的中文本名、联系方式等不收录。","muted"));
    view.replaceChildren(article);
    document.title = "K-PULSE · "+person.stage+"（"+person.group+"）";
  }
  function index(db,bad) {
    const contents=get("div",undefined,"index");
    contents.append(get("h1","成员索引"), get("p",bad?"没有找到这个成员，可以用正式艺名或团体名重新查找。":"按团体和官方艺名查询，点姓名进入个人档案。","muted"));
    const lab=get("label","查艺名、原文或团体");lab.htmlFor="member-search";
    const q=get("input");q.id="member-search";q.type="search";q.placeholder="例如 SULLYOON、아홉、IVE";q.autocomplete="off";
    const status=get("p");status.setAttribute("role","status");
    contents.append(lab,q,status);
    const sections = {};
    for (const p of db.records) {
      if(!sections[p.group_id]) {
        const group=db.groups[p.group_id], box=get("section"), head=get("h2");
        head.append(link(groupLink(group),group.name));
        const links=get("nav",undefined,"peer");box.append(head,links);contents.append(box);
        sections[p.group_id]={box,links,rows:[]};
      }
      const section=sections[p.group_id],a=link(memberLink(p.id),p.stage);section.links.append(a);
      section.rows.push({a,index:[p.stage,p.native,p.group,...(db.groups[p.group_id].aliases||[])].map(stageKey).join(" ")});
    }
    function apply() {
      let count=0; const s=stageKey(q.value);
      for (const {box,rows} of Object.values(sections)) {
        let n=0;
        for(const row of rows){row.a.hidden=!!(s&&!row.index.includes(s)); if(!row.a.hidden){count++;n++;}}
        box.hidden=!n;
      }
      status.textContent="显示 "+count+" / "+db.records.length+" 位成员";
    }
    q.addEventListener("input",apply); apply();view.replaceChildren(contents);
  }
  fetch("./member-profiles.json",{credentials:"omit"}).then(r=>{
    if (!r.ok) throw Error("HTTP "+r.status); return r.json();
  }).then(db=>{
    if(db?.schema!=="k-pulse-public-member-profiles.v1" || !Array.isArray(db.records) || !db.groups)
      throw Error("资料格式不符");
    const id=new URLSearchParams(location.search).get("id"), person=known(id)&&db.records.find(m=>m.id===id&&db.groups[m.group_id]);
    if(person) record(person,db); else index(db,!!id);
  }).catch(()=>{
    view.replaceChildren(get("h1","成员资料暂时无法读取"),get("p","可以返回艺人页，或稍后重试。"),link("./","← 返回艺人资料索引"));
  });
})();
