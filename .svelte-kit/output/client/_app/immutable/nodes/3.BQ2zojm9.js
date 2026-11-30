import{c as S,l as I,a as g,s as f,e as h,b as w,f as T}from"../chunks/iVWqym0O.js";import{i as L,D as N,M as P,T as q}from"../chunks/DgiCmpxO.js";import{p as B,e as G,g as y,a as H,h as t,j as s,r as a,s as d,o as b,t as J,F as m}from"../chunks/BnEwB6b9.js";import{e as K,i as O,s as Q}from"../chunks/DgCZsxJP.js";r[m]="src/routes/templates/+page.svelte";var _=w(T(`<a style="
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
            height: 300px;
            overflow: hidden;
            display: flex;
            justify-content: center;
            align-items: flex-start;
            border-bottom: 1px solid var(--border);
          "><div class="doc" style="scale: 0.3; transform-origin: top center; pointer-events: none;"><!></div></div> <div style="padding: 0.875rem 1rem;"><div style="font-weight: 600; font-size: 0.9375rem; margin-bottom: 0.125rem;"> </div> <div style="font-size: 0.8125rem; color: var(--muted-fg);"> </div></div></a>`),r[m],[[40,6,[[60,8,[[72,10]]],[77,8,[[78,10],[81,10]]]]]]),x=w(T(`<main style="
    max-width: 1120px;
    margin: 0 auto;
    padding: 2rem 1.25rem 4rem;
  "><div style="margin-bottom: 1.5rem;"><h1 style="margin: 0 0 0.25rem; color: var(--fg);">Templates</h1> <p style="margin: 0; font-size: 0.875rem; color: var(--muted-fg);">Choose a resume layout. All templates export identically to PDF.</p></div> <div style="
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.25rem;
    "></div></main>`),r[m],[[18,0,[[25,2,[[26,4],[27,4]]],[32,2]]]]);function r(M,k){S(new.target),B(k,!1,r);const C=[{name:"default",label:"Default",desc:"Serif header, mono section rules and hairline skill chips",component:N},{name:"minimal",label:"Minimal",desc:"Clean typographic layout with hairline rules",component:P},{name:"tile",label:"Tile",desc:"Structured two-column editorial grid",component:q}];G(()=>{document.body.style.overflow="visible"});var D={...I()};L();var o=x(),c=d(t(o),2);return y(()=>K(c,5,()=>C,O,(z,i)=>{var e=_(),n=t(e),v=t(n),F=t(v);y(()=>s(i).component(F,{}),"component",r,73,12,{componentTag:"item.component"}),a(v),a(n);var p=d(n,2),u=t(p),$=b(u,!0),j=d(u,2),A=b(j,!0);a(p),a(e),J(()=>{Q(e,"href",`/?theme=${s(i).name??""}`),f($,s(i).label),f(A,s(i).desc)}),h("mouseenter",e,function(l){l.currentTarget.style.borderColor="var(--accent)"}),h("mouseleave",e,function(l){l.currentTarget.style.borderColor="var(--border)"}),_.hydrate_assign_locations(e),g(z,e)}),"each",r,39,4),a(c),a(o),x.hydrate_assign_locations(o),g(M,o),H(D)}export{r as component};
