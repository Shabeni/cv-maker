import{c as L,l as P,a as b,s as h,e as _,b as T,f as k}from"../chunks/BLccW8q-.js";import{i as j}from"../chunks/Bj4p_ODe.js";import{p as D,b as I,c as N,a as S,d as l,o as m,s as v,r as s,t as Y,g as r,F as c}from"../chunks/CMZ-Z-g9.js";import{e as q,T as B,s as i}from"../chunks/ldDR1Xxx.js";t[c]="src/routes/templates/+page.svelte";var x=T(k(`<a style="
          display: flex;
          flex-direction: column;
          background: var(--panel-bg);
          border: 1px solid var(--border);
          border-radius: var(--radius-card);
          overflow: hidden;
          text-decoration: none;
          color: var(--fg);
          transition: border-color 150ms ease;
        "><div style="
            background: var(--canvas-bg);
            padding: 1rem;
            display: flex;
            justify-content: center;
            border-bottom: 1px solid var(--border);
          "><img loading="lazy" style="display: block; width: 100%; max-width: 220px; aspect-ratio: 210 / 297; background: #fff; box-shadow: var(--shadow-paper);"/></div> <div style="padding: 0.875rem 1rem;"><div style="font-weight: 600; font-size: 0.9375rem; margin-bottom: 0.125rem;"> </div> <div style="font-size: 0.8125rem; color: var(--muted-fg);"> </div></div></a>`),t[c],[[32,6,[[54,8,[[63,10]]],[71,8,[[72,10],[75,10]]]]]]),w=T(k(`<main style="
    max-width: 1120px;
    margin: 0 auto;
    padding: 2rem 1.25rem 4rem;
  "><div style="margin-bottom: 1.5rem;"><h1 style="margin: 0 0 0.25rem; color: var(--fg);">Templates</h1> <p style="margin: 0; font-size: 0.875rem; color: var(--muted-fg);">Choose a resume layout. Your content carries over when you switch, and every template exports identically to PDF.</p></div> <div style="
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 1.25rem;
    "></div></main>`),t[c],[[10,0,[[17,2,[[18,4],[19,4]]],[24,2]]]]);function t(z,E){L(new.target),D(E,!1,t),I(()=>{document.body.style.overflow="visible"});var $={...P()};j();var o=w(),p=v(l(o),2);return N(()=>q(p,5,()=>B,d=>d.id,(d,a)=>{var e=x(),g=l(e),u=m(g),f=v(g,2),y=l(f),C=m(y,!0),F=v(y,2),M=m(F,!0);s(f),s(e),Y(()=>{i(e,"href",`/?theme=${r(a).id??""}`),i(e,"data-template-card",r(a).id),i(u,"src",r(a).thumbnail),i(u,"alt",`${r(a).name??""} template preview`),h(C,r(a).name),h(M,r(a).description)}),_("mouseenter",e,function(n){n.currentTarget.style.borderColor="var(--accent)"}),_("mouseleave",e,function(n){n.currentTarget.style.borderColor="var(--border)"}),x.hydrate_assign_locations(e),b(d,e)}),"each",t,31,4),s(p),s(o),w.hydrate_assign_locations(o),b(z,o),S($)}export{t as component};
