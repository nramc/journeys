import{t as aF}from"./chunk-u3vX2ku0.js";import{t as he}from"./chunk-DJezkcHF.js";import{t as At}from"./chunk-BwQIPgg7.js";import{Ai as fg,Ar as Li,At as te,Bn as x,Cr as Jm,Dr as Kn,Dt as Jn,Ei as eg,Et as Hi,Fa as r,Gi as mc,Gr as Pw,Hr as Op,Ii as i1,Ir as N,J as Ht,Ji as mu,Kn as oi,Kr as Qw,Lr as Nb,Mi as gg,Mn as me,Mr as Lr,Nn as pe,Nr as Lw,Oa as xt,Oi as fd,Ot as R,Pa as zw,Pn as pi,Pr as Mb,Qn as $w,Qr as Sg,Ri as iw,Rt as Ut,Sa as wm,Si as ce,Ti as e1,Tr as Ki,Ui as ln,Vi as kw,Wi as lw,Wr as Pb,Xi as ng,Xr as S,Y as ct,Yr as Rw,Zi as nv,Zt as mi,_a as vi,aa as rg,ai as Uh,ar as Cu,b as at,bi as bu,cn as St$1,cr as Dl,ct as P,di as Yi,dr as Dv,dt as mi$1,ea as qe$1,ei as Sr,ga as vg,gi as ab,gr as H,ha as vb,hi as a1,hn as It,ii as Tu,in as $t,jn as m,jt as A,ka as xw,ki as fe,kt as er,la as tg,li as Ww,ln as Tt,lt as Pt$1,mi as Zw,mn as In,mr as Gh,n as Y,ni as Tl,nr as CI,oi as Um,on as Pn,pi as Yw,pn as Ge$1,pt as F,qi as mg,r as de,ra as qw,sa as t1,sr as Dg,st as G,ta as qh,tn as yi,tr as Bw,ui as Xj,ut as Rt,va as vl,vi as b,vn as Qe$1,wi as dd,wr as K,x as bt,xa as wg,xi as c1,zr as Ob,zt as V}from"./main-5QWRKIF5.js";import"./chunk-CGVbM-H4.js";import"./chunk-BPILREgh.js";import{t as $o}from"./chunk-BJgYPsTo.js";import"./chunk-bBbDApzU.js";import{i as b$1,s as l,t as L}from"./chunk-LaJhsPMW.js";import{t as C}from"./chunk-zOEExulg.js";import{t as x$1}from"./chunk-CHbITUgc.js";import"./chunk-C47cBOCq.js";import"./chunk-DEQ_7a-L.js";var Xe=new S(`MatTabContent`);var ta=(()=>{class a{template=b(Sr);static ɵfac=function(e){return new(e||a)};static ɵdir=lw({type:a,selectors:[[``,`matTabContent`,``]],features:[Mb([{provide:Xe,useExisting:a}])]})}return a})();var ea=new S(`MatTabLabel`);var Oe=new S(`MAT_TAB`);var Pt=(()=>{class a extends yi{_closestTab=b(Oe,{optional:!0});static ɵfac=(()=>{let t;return function(n){return(t||(t=Dv(a)))(n||a)}})();static ɵdir=lw({type:a,selectors:[[``,`mat-tab-label`,``],[``,`matTabLabel`,``]],features:[Mb([{provide:ea,useExisting:a}]),Uh]})}return a})();var Ge=new S(`MAT_TAB_GROUP`);var Et=(()=>{class a{_viewContainerRef=b(Yi);_closestTabGroup=b(Ge,{optional:!0});disabled=!1;get templateLabel(){return this._templateLabel}set templateLabel(t){this._setTemplateLabelInput(t)}_templateLabel;_explicitContent=void 0;_implicitContent;textLabel=``;ariaLabel;ariaLabelledby;labelClass;bodyClass;id=null;_contentPortal=null;get content(){return this._contentPortal}_stateChanges=new K;position=null;origin=null;isActive=!1;constructor(){b(x).load(St$1)}ngOnChanges(t){(Object.hasOwn(t,`textLabel`)||Object.hasOwn(t,`disabled`))&&this._stateChanges.next()}ngOnDestroy(){this._stateChanges.complete()}ngOnInit(){this._contentPortal=new A(this._explicitContent||this._implicitContent,this._viewContainerRef)}_setTemplateLabelInput(t){t&&t._closestTab===this&&(this._templateLabel=t)}static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){let t=[`*`];function e(n,o){n&1&&qw(0)}return iw({type:a,selectors:[[`mat-tab`]],contentQueries:function(o,h,y){if(o&1&&gg(y,Pt,5)(y,ta,7,Sr),o&2){let x;zw(x=Qw())&&(h.templateLabel=x.first),zw(x=Qw())&&(h._explicitContent=x.first)}},viewQuery:function(o,h){if(o&1&&mg(Sr,7),o&2){let y;zw(y=Qw())&&(h._implicitContent=y.first)}},hostAttrs:[`hidden`,``],hostVars:1,hostBindings:function(o,h){o&2&&tg(`id`,null)},inputs:{disabled:[2,`disabled`,`disabled`,a1],textLabel:[0,`label`,`textLabel`],ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],labelClass:`labelClass`,bodyClass:`bodyClass`,id:`id`},exportAs:[`matTab`],features:[Mb([{provide:Oe,useExisting:a}]),nv],ngContentSelectors:t,decls:1,vars:0,template:function(o,h){o&1&&(Ww(),Gh(0,e,1,0,`ng-template`))},encapsulation:2,changeDetection:1})})()}return a})();var St=`mdc-tab-indicator--active`;var He=`mdc-tab-indicator--no-transition`;var Dt=class{_items;_currentItem;constructor(m){this._items=m}hide(){this._items.forEach(m=>m.deactivateInkBar()),this._currentItem=void 0}alignToElement(m){let t=this._items.find(n=>n.elementRef.nativeElement===m),e=this._currentItem;if(t!==e&&(e?.deactivateInkBar(),t)){let n=e?.elementRef.nativeElement.getBoundingClientRect?.();t.activateInkBar(n),this._currentItem=t}}};var aa=(()=>{class a{_elementRef=b(Lr);_inkBarElement=null;_inkBarContentElement=null;_fitToContent=!1;get fitInkBarToContent(){return this._fitToContent}set fitInkBarToContent(t){this._fitToContent!==t&&(this._fitToContent=t,this._inkBarElement&&this._appendInkBarElement())}activateInkBar(t){let e=this._elementRef.nativeElement;if(!t||!e.getBoundingClientRect||!this._inkBarContentElement){e.classList.add(St);return}let n=e.getBoundingClientRect(),o=t.width/n.width,h=t.left-n.left;e.classList.add(He),this._inkBarContentElement.style.setProperty(`transform`,`translateX(${h}px) scaleX(${o})`),e.getBoundingClientRect(),e.classList.remove(He),e.classList.add(St),this._inkBarContentElement.style.setProperty(`transform`,``)}deactivateInkBar(){this._elementRef.nativeElement.classList.remove(St)}ngOnInit(){this._createInkBarElement()}ngOnDestroy(){this._inkBarElement?.remove(),this._inkBarElement=this._inkBarContentElement=null}_createInkBarElement(){let t=this._elementRef.nativeElement.ownerDocument||document,e=this._inkBarElement=t.createElement(`span`),n=this._inkBarContentElement=t.createElement(`span`);e.className=`mdc-tab-indicator`,n.className=`mdc-tab-indicator__content mdc-tab-indicator__content--underline`,e.appendChild(this._inkBarContentElement),this._appendInkBarElement()}_appendInkBarElement(){this._inkBarElement;(this._fitToContent?this._elementRef.nativeElement.querySelector(`.mdc-tab__content`):this._elementRef.nativeElement).appendChild(this._inkBarElement)}static ɵfac=function(e){return new(e||a)};static ɵdir=lw({type:a,inputs:{fitInkBarToContent:[2,`fitInkBarToContent`,`fitInkBarToContent`,a1]}})}return a})();var $e=(()=>{class a extends aa{elementRef=b(Lr);disabled=!1;focus(){this.elementRef.nativeElement.focus()}getOffsetLeft(){return this.elementRef.nativeElement.offsetLeft}getOffsetWidth(){return this.elementRef.nativeElement.offsetWidth}static ɵfac=(()=>{let t;return function(n){return(t||(t=Dv(a)))(n||a)}})();static ɵdir=lw({type:a,selectors:[[``,`matTabLabelWrapper`,``]],hostVars:3,hostBindings:function(e,n){e&2&&(tg(`aria-disabled`,!!n.disabled),wg(`mat-mdc-tab-disabled`,n.disabled))},inputs:{disabled:[2,`disabled`,`disabled`,a1]},features:[Uh]})}return a})();var Ve={passive:!0};var na=650;var ia=100;function Mt(a){let m=a+``;return/^[0-9]+(?:\.[0-9]+)?$/.test(m)?`${a}ms`:/^[0-9]+(?:\.[0-9]+)?(?:ms|s)$/.test(m)?m:``}var oa=(()=>{class a{_elementRef=b(Lr);_changeDetectorRef=b(i1);_viewportRuler=b(V);_dir=b(Qe$1,{optional:!0});_ngZone=b(fe);_platform=b(m);_sharedResizeObserver=b(x$1);_injector=b(ce);_renderer=b(mc);_animationsDisabled=pi();_eventCleanups;_scrollDistance=0;_selectedIndexChanged=!1;_destroyed=new K;_showPaginationControls=!1;_disableScrollAfter=!0;_disableScrollBefore=!0;_tabLabelCount;_scrollDistanceChanged=!1;_keyManager;_currentTextContent;_stopScrolling=new K;disablePagination=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(t){let e=isNaN(t)?0:t;this._selectedIndex!=e&&(this._selectedIndexChanged=!0,this._selectedIndex=e,this._keyManager&&this._keyManager.updateActiveItem(e))}_selectedIndex=0;selectFocusedIndex=new qe$1;indexFocused=new qe$1;constructor(){this._eventCleanups=this._ngZone.runOutsideAngular(()=>[this._renderer.listen(this._elementRef.nativeElement,`mouseleave`,()=>this._stopInterval())])}ngAfterViewInit(){this._eventCleanups.push(this._renderer.listen(this._previousPaginator.nativeElement,`touchstart`,()=>this._handlePaginatorPress(`before`),Ve),this._renderer.listen(this._nextPaginator.nativeElement,`touchstart`,()=>this._handlePaginatorPress(`after`),Ve))}ngAfterContentInit(){let t=this._dir?this._dir.change:wm(`ltr`),e=this._sharedResizeObserver.observe(this._elementRef.nativeElement).pipe(mu(32),Cu(this._destroyed)),n=this._viewportRuler.change(150).pipe(Cu(this._destroyed)),o=()=>{this.updatePagination(),this._alignInkBarToSelectedTab()};this._keyManager=new me(this._items).withHorizontalOrientation(this._getLayoutDirection()).withHomeAndEnd().withWrap().skipPredicate(()=>!1),this._keyManager.updateActiveItem(Math.max(this._selectedIndex,0)),Op(o,{injector:this._injector}),Um(t,n,e,this._items.changes,this._itemsResized()).pipe(Cu(this._destroyed)).subscribe(()=>{this._ngZone.run(()=>{Promise.resolve().then(()=>{this._scrollDistance=Math.max(0,Math.min(this._getMaxScrollDistance(),this._scrollDistance)),o()})}),this._keyManager?.withHorizontalOrientation(this._getLayoutDirection())}),this._keyManager.change.subscribe(h=>{this.indexFocused.emit(h),this._setTabFocus(h)})}_itemsResized(){return typeof ResizeObserver!=`function`?xt:this._items.changes.pipe(bu(this._items),Tu(t=>new N(e=>this._ngZone.runOutsideAngular(()=>{let n=new ResizeObserver(o=>e.next(o));return t.forEach(o=>n.observe(o.elementRef.nativeElement)),()=>{n.disconnect()}}))),Jm(1),ln(t=>t.some(e=>e.contentRect.width>0&&e.contentRect.height>0)))}ngAfterContentChecked(){this._tabLabelCount!=this._items.length&&(this.updatePagination(),this._tabLabelCount=this._items.length,this._changeDetectorRef.markForCheck()),this._selectedIndexChanged&&(this._scrollToLabel(this._selectedIndex),this._checkScrollingControls(),this._alignInkBarToSelectedTab(),this._selectedIndexChanged=!1,this._changeDetectorRef.markForCheck()),this._scrollDistanceChanged&&(this._updateTabScrollPosition(),this._scrollDistanceChanged=!1,this._changeDetectorRef.markForCheck())}ngOnDestroy(){this._eventCleanups.forEach(t=>t()),this._keyManager?.destroy(),this._destroyed.next(),this._destroyed.complete(),this._stopScrolling.complete()}_handleKeydown(t){if(!Ge$1(t))switch(t.keyCode){case 13:case 32:if(this.focusIndex!==this.selectedIndex){let e=this._items.get(this.focusIndex);e&&!e.disabled&&(this.selectFocusedIndex.emit(this.focusIndex),this._itemSelected(t))}break;default:this._keyManager?.onKeydown(t)}}_onContentChanges(){let t=this._elementRef.nativeElement.textContent;t!==this._currentTextContent&&(this._currentTextContent=t||``,this._ngZone.run(()=>{this.updatePagination(),this._alignInkBarToSelectedTab(),this._changeDetectorRef.markForCheck()}))}updatePagination(){this._checkPaginationEnabled(),this._checkScrollingControls(),this._updateTabScrollPosition()}get focusIndex(){return this._keyManager?this._keyManager.activeItemIndex:0}set focusIndex(t){!this._isValidIndex(t)||this.focusIndex===t||!this._keyManager||this._keyManager.setActiveItem(t)}_isValidIndex(t){return this._items?!!this._items.toArray()[t]:!0}_setTabFocus(t){if(this._showPaginationControls&&this._scrollToLabel(t),this._items&&this._items.length){this._items.toArray()[t].focus();let e=this._tabListContainer.nativeElement;this._getLayoutDirection()==`ltr`?e.scrollLeft=0:e.scrollLeft=e.scrollWidth-e.offsetWidth}}_getLayoutDirection(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_updateTabScrollPosition(){if(this.disablePagination)return;let t=this.scrollDistance,e=this._getLayoutDirection()===`ltr`?-t:t;this._tabList.nativeElement.style.transform=`translateX(${Math.round(e)}px)`,(this._platform.TRIDENT||this._platform.EDGE)&&(this._tabListContainer.nativeElement.scrollLeft=0)}get scrollDistance(){return this._scrollDistance}set scrollDistance(t){this._scrollTo(t)}_scrollHeader(t){let e=this._tabListContainer.nativeElement.offsetWidth,n=(t==`before`?-1:1)*e/3;return this._scrollTo(this._scrollDistance+n)}_handlePaginatorClick(t){this._stopInterval(),this._scrollHeader(t)}_scrollToLabel(t){if(this.disablePagination)return;let e=this._items?this._items.toArray()[t]:null;if(!e)return;let n=this._tabListContainer.nativeElement.offsetWidth,{offsetLeft:o,offsetWidth:h}=e.elementRef.nativeElement,y,x;this._getLayoutDirection()==`ltr`?(y=o,x=y+h):(x=this._tabListInner.nativeElement.offsetWidth-o,y=x-h);let C=this.scrollDistance,b=this.scrollDistance+n;y<C?this.scrollDistance-=C-y:x>b&&(this.scrollDistance+=Math.min(x-b,y-C))}_checkPaginationEnabled(){if(this.disablePagination)this._showPaginationControls=!1;else{let n=this._tabListInner.nativeElement.scrollWidth-this._elementRef.nativeElement.offsetWidth>=5;n||(this.scrollDistance=0),n!==this._showPaginationControls&&(this._showPaginationControls=n,this._changeDetectorRef.markForCheck())}}_checkScrollingControls(){this.disablePagination?this._disableScrollAfter=this._disableScrollBefore=!0:(this._disableScrollBefore=this.scrollDistance==0,this._disableScrollAfter=this.scrollDistance==this._getMaxScrollDistance(),this._changeDetectorRef.markForCheck())}_getMaxScrollDistance(){return this._tabListInner.nativeElement.scrollWidth-this._tabListContainer.nativeElement.offsetWidth||0}_alignInkBarToSelectedTab(){let t=this._items&&this._items.length?this._items.toArray()[this.selectedIndex]:null,e=t?t.elementRef.nativeElement:null;e?this._inkBar.alignToElement(e):this._inkBar.hide()}_stopInterval(){this._stopScrolling.next()}_handlePaginatorPress(t,e){e&&e.button!=null&&e.button!==0||(this._stopInterval(),Kn(na,ia).pipe(Cu(Um(this._stopScrolling,this._destroyed))).subscribe(()=>{let{maxScrollDistance:n,distance:o}=this._scrollHeader(t);(o===0||o>=n)&&this._stopInterval()}))}_scrollTo(t){if(this.disablePagination)return{maxScrollDistance:0,distance:0};let e=this._getMaxScrollDistance();return this._scrollDistance=Math.max(0,Math.min(e,t)),this._scrollDistanceChanged=!0,this._checkScrollingControls(),{maxScrollDistance:e,distance:this._scrollDistance}}static ɵfac=function(e){return new(e||a)};static ɵdir=lw({type:a,inputs:{disablePagination:[2,`disablePagination`,`disablePagination`,a1],selectedIndex:[2,`selectedIndex`,`selectedIndex`,c1]},outputs:{selectFocusedIndex:`selectFocusedIndex`,indexFocused:`indexFocused`}})}return a})();var ra=(()=>{class a extends oa{_items;_tabListContainer;_tabList;_tabListInner;_nextPaginator;_previousPaginator;_inkBar;ariaLabel;ariaLabelledby;disableRipple=!1;ngAfterContentInit(){this._inkBar=new Dt(this._items),super.ngAfterContentInit()}_itemSelected(t){t.preventDefault()}static ɵfac=(()=>{let t;return function(n){return(t||(t=Dv(a)))(n||a)}})();static ɵcmp=(function(){let t=[`tabListContainer`],e=[`tabList`],n=[`tabListInner`],o=[`nextPaginator`],h=[`previousPaginator`];return iw({type:a,selectors:[[`mat-tab-header`]],contentQueries:function(C,b,l){if(C&1&&gg(l,$e,4),C&2){let u;zw(u=Qw())&&(b._items=u)}},viewQuery:function(C,b){if(C&1&&mg(t,7)(e,7)(n,7)(o,5)(h,5),C&2){let l;zw(l=Qw())&&(b._tabListContainer=l.first),zw(l=Qw())&&(b._tabList=l.first),zw(l=Qw())&&(b._tabListInner=l.first),zw(l=Qw())&&(b._nextPaginator=l.first),zw(l=Qw())&&(b._previousPaginator=l.first)}},hostAttrs:[1,`mat-mdc-tab-header`],hostVars:4,hostBindings:function(C,b){C&2&&wg(`mat-mdc-tab-header-pagination-controls-enabled`,b._showPaginationControls)(`mat-mdc-tab-header-rtl`,b._getLayoutDirection()==`rtl`)},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],disableRipple:[2,`disableRipple`,`disableRipple`,a1]},features:[Uh],ngContentSelectors:[`*`],decls:13,vars:10,consts:[[`previousPaginator`,``],[`tabListContainer`,``],[`tabList`,``],[`tabListInner`,``],[`nextPaginator`,``],[`mat-ripple`,``,1,`mat-mdc-tab-header-pagination`,`mat-mdc-tab-header-pagination-before`,3,`click`,`mousedown`,`touchend`,`matRippleDisabled`],[1,`mat-mdc-tab-header-pagination-chevron`],[1,`mat-mdc-tab-label-container`,3,`keydown`],[`role`,`tablist`,1,`mat-mdc-tab-list`,3,`cdkObserveContent`],[1,`mat-mdc-tab-labels`],[`mat-ripple`,``,1,`mat-mdc-tab-header-pagination`,`mat-mdc-tab-header-pagination-after`,3,`mousedown`,`click`,`touchend`,`matRippleDisabled`]],template:function(C,b){C&1&&(Ww(),Li(0,`div`,5,0),fg(`click`,function(){return b._handlePaginatorClick(`before`)})(`mousedown`,function(u){return b._handlePaginatorPress(`before`,u)})(`touchend`,function(){return b._stopInterval()}),rg(2,`div`,6),vl(),Li(3,`div`,7,1),fg(`keydown`,function(u){return b._handleKeydown(u)}),Li(5,`div`,8,2),fg(`cdkObserveContent`,function(){return b._onContentChanges()}),Li(7,`div`,9,3),qw(9),vl()()(),Li(10,`div`,10,4),fg(`mousedown`,function(u){return b._handlePaginatorPress(`after`,u)})(`click`,function(){return b._handlePaginatorClick(`after`)})(`touchend`,function(){return b._stopInterval()}),rg(12,`div`,6),vl()),C&2&&(wg(`mat-mdc-tab-header-pagination-disabled`,b._disableScrollBefore),ng(`matRippleDisabled`,b._disableScrollBefore||b.disableRipple),CI(3),wg(`_mat-animation-noopable`,b._animationsDisabled),CI(2),tg(`aria-label`,b.ariaLabel||null)(`aria-labelledby`,b.ariaLabelledby||null),CI(5),wg(`mat-mdc-tab-header-pagination-disabled`,b._disableScrollAfter),ng(`matRippleDisabled`,b._disableScrollAfter||b.disableRipple))},dependencies:[$t,In],styles:[`.mat-mdc-tab-header {
  display: flex;
  overflow: hidden;
  position: relative;
  flex-shrink: 0;
}

.mdc-tab-indicator .mdc-tab-indicator__content {
  transition-duration: var(--%NS%mat-tab-header-animation-duration, 250ms);
}

.mat-mdc-tab-header-pagination {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: none;
  justify-content: center;
  align-items: center;
  min-width: 32px;
  cursor: pointer;
  z-index: 2;
  -webkit-tap-highlight-color: transparent;
  touch-action: none;
  box-sizing: content-box;
  outline: 0;
}
.mat-mdc-tab-header-pagination::-moz-focus-inner {
  border: 0;
}
.mat-mdc-tab-header-pagination .mat-ripple-element {
  opacity: 0.12;
  background-color: var(--%NS%mat-tab-inactive-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab-header-pagination-controls-enabled .mat-mdc-tab-header-pagination {
  display: flex;
}

.mat-mdc-tab-header-pagination-before,
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after {
  padding-left: 4px;
}
.mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {
  transform: rotate(-135deg);
}

.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before,
.mat-mdc-tab-header-pagination-after {
  padding-right: 4px;
}
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {
  transform: rotate(45deg);
}

.mat-mdc-tab-header-pagination-chevron {
  border-style: solid;
  border-width: 2px 2px 0 0;
  height: 8px;
  width: 8px;
  border-color: var(--%NS%mat-tab-pagination-icon-color, var(--%NS%mat-sys-on-surface));
}

.mat-mdc-tab-header-pagination-disabled {
  box-shadow: none;
  cursor: default;
  pointer-events: none;
}
.mat-mdc-tab-header-pagination-disabled .mat-mdc-tab-header-pagination-chevron {
  opacity: 0.4;
}

.mat-mdc-tab-list {
  flex-grow: 1;
  position: relative;
  transition: transform 500ms cubic-bezier(0.35, 0, 0.25, 1);
}
._mat-animation-noopable .mat-mdc-tab-list {
  transition: none;
}

.mat-mdc-tab-label-container {
  display: flex;
  flex-grow: 1;
  overflow: hidden;
  z-index: 1;
  border-bottom-style: solid;
  border-bottom-width: var(--%NS%mat-tab-divider-height, 1px);
  border-bottom-color: var(--%NS%mat-tab-divider-color, var(--%NS%mat-sys-surface-variant));
}
.mat-mdc-tab-group-inverted-header .mat-mdc-tab-label-container {
  border-bottom: none;
  border-top-style: solid;
  border-top-width: var(--%NS%mat-tab-divider-height, 1px);
  border-top-color: var(--%NS%mat-tab-divider-color, var(--%NS%mat-sys-surface-variant));
}

.mat-mdc-tab-labels {
  display: flex;
  flex: 1 0 auto;
}
[mat-align-tabs=center] > .mat-mdc-tab-header .mat-mdc-tab-labels {
  justify-content: center;
}
[mat-align-tabs=end] > .mat-mdc-tab-header .mat-mdc-tab-labels {
  justify-content: flex-end;
}
.cdk-drop-list .mat-mdc-tab-labels, .mat-mdc-tab-labels.cdk-drop-list {
  min-height: var(--%NS%mat-tab-container-height, 48px);
}

.mat-mdc-tab::before {
  margin: 5px;
}
@media (forced-colors: active) {
  .mat-mdc-tab[aria-disabled=true] {
    color: GrayText;
  }
}
`],encapsulation:2,changeDetection:1})})()}return a})();var sa=new S(`MAT_TABS_CONFIG`);var ze=(()=>{class a extends mi{_host=b(Lt);_ngZone=b(fe);_centeringSub=H.EMPTY;_leavingSub=H.EMPTY;ngOnInit(){super.ngOnInit(),this._centeringSub=this._host._beforeCentering.pipe(bu(this._host._isCenterPosition())).subscribe(t=>{this._host._content&&t&&!this.hasAttached()&&this._ngZone.run(()=>{Promise.resolve().then(),this.attach(this._host._content)})}),this._leavingSub=this._host._afterLeavingCenter.subscribe(()=>{this._host.preserveContent||this._ngZone.run(()=>this.detach())})}ngOnDestroy(){super.ngOnDestroy(),this._centeringSub.unsubscribe(),this._leavingSub.unsubscribe()}static ɵfac=(()=>{let t;return function(n){return(t||(t=Dv(a)))(n||a)}})();static ɵdir=lw({type:a,selectors:[[``,`matTabBodyHost`,``]],features:[Uh]})}return a})();var Lt=(()=>{class a{_elementRef=b(Lr);_dir=b(Qe$1,{optional:!0});_ngZone=b(fe);_injector=b(ce);_renderer=b(mc);_diAnimationsDisabled=pi();_eventCleanups;_initialized=!1;_fallbackTimer;_positionIndex;_dirChangeSubscription=H.EMPTY;_position;_previousPosition;_onCentering=new qe$1;_beforeCentering=new qe$1;_afterLeavingCenter=new qe$1;_onCentered=new qe$1(!0);_portalHost;_contentElement;_content;animationDuration=`500ms`;preserveContent=!1;set position(t){this._positionIndex=t,this._computePositionAnimationState()}constructor(){if(this._dir){let t=b(i1);this._dirChangeSubscription=this._dir.change.subscribe(e=>{this._computePositionAnimationState(e),t.markForCheck()})}}ngOnInit(){this._bindTransitionEvents(),this._position===`center`&&(this._setActiveClass(!0),Op(()=>this._onCentering.emit(this._elementRef.nativeElement.clientHeight),{injector:this._injector})),this._initialized=!0}ngOnDestroy(){clearTimeout(this._fallbackTimer),this._eventCleanups?.forEach(t=>t()),this._dirChangeSubscription.unsubscribe()}_bindTransitionEvents(){this._ngZone.runOutsideAngular(()=>{let t=this._elementRef.nativeElement,e=n=>{n.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.remove(`mat-tab-body-animating`),n.type===`transitionend`&&this._transitionDone())};this._eventCleanups=[this._renderer.listen(t,`transitionstart`,n=>{n.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.add(`mat-tab-body-animating`),this._transitionStarted())}),this._renderer.listen(t,`transitionend`,e),this._renderer.listen(t,`transitioncancel`,e)]})}_transitionStarted(){clearTimeout(this._fallbackTimer);let t=this._position===`center`;this._beforeCentering.emit(t),t&&this._onCentering.emit(this._elementRef.nativeElement.clientHeight)}_transitionDone(){this._position===`center`?this._onCentered.emit():this._previousPosition===`center`&&this._afterLeavingCenter.emit()}_setActiveClass(t){this._elementRef.nativeElement.classList.toggle(`mat-mdc-tab-body-active`,t)}_getLayoutDirection(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_isCenterPosition(){return this._positionIndex===0}_computePositionAnimationState(t=this._getLayoutDirection()){this._previousPosition=this._position,this._positionIndex<0?this._position=t==`ltr`?`left`:`right`:this._positionIndex>0?this._position=t==`ltr`?`right`:`left`:this._position=`center`,this._animationsDisabled()?this._simulateTransitionEvents():this._initialized&&(this._position===`center`||this._previousPosition===`center`)&&(clearTimeout(this._fallbackTimer),this._fallbackTimer=this._ngZone.runOutsideAngular(()=>setTimeout(()=>this._simulateTransitionEvents(),100)))}_simulateTransitionEvents(){this._transitionStarted(),Op(()=>this._transitionDone(),{injector:this._injector})}_animationsDisabled(){return this._diAnimationsDisabled||this.animationDuration===`0ms`||this.animationDuration===`0s`}static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){let t=[`content`];function e(n,o){}return iw({type:a,selectors:[[`mat-tab-body`]],viewQuery:function(o,h){if(o&1&&mg(ze,5)(t,5),o&2){let y;zw(y=Qw())&&(h._portalHost=y.first),zw(y=Qw())&&(h._contentElement=y.first)}},hostAttrs:[1,`mat-mdc-tab-body`],hostVars:1,hostBindings:function(o,h){o&2&&tg(`inert`,h._position===`center`?null:``)},inputs:{_content:[0,`content`,`_content`],animationDuration:`animationDuration`,preserveContent:`preserveContent`,position:`position`},outputs:{_onCentering:`_onCentering`,_beforeCentering:`_beforeCentering`,_onCentered:`_onCentered`},decls:3,vars:6,consts:[[`content`,``],[`cdkScrollable`,``,1,`mat-mdc-tab-body-content`],[`matTabBodyHost`,``]],template:function(o,h){o&1&&(Li(0,`div`,1,0),qh(2,e,0,0,`ng-template`,2),vl()),o&2&&wg(`mat-tab-body-content-left`,h._position===`left`)(`mat-tab-body-content-right`,h._position===`right`)(`mat-tab-body-content-can-animate`,h._position===`center`||h._previousPosition===`center`)},dependencies:[ze,Ut],styles:[`.mat-mdc-tab-body {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: block;
  overflow: hidden;
  outline: 0;
  flex-basis: 100%;
}
.mat-mdc-tab-body.mat-mdc-tab-body-active {
  position: relative;
  overflow-x: hidden;
  overflow-y: auto;
  z-index: 1;
  flex-grow: 1;
}
.mat-mdc-tab-group.mat-mdc-tab-group-dynamic-height .mat-mdc-tab-body.mat-mdc-tab-body-active {
  overflow-y: hidden;
}

.mat-mdc-tab-body-content {
  height: 100%;
  overflow: auto;
  transform: none;
  visibility: hidden;
}
.mat-tab-body-animating > .mat-mdc-tab-body-content, .mat-mdc-tab-body-active > .mat-mdc-tab-body-content {
  visibility: visible;
}
.mat-tab-body-animating > .mat-mdc-tab-body-content {
  min-height: 1px;
}
.mat-mdc-tab-group-dynamic-height .mat-mdc-tab-body-content {
  overflow: hidden;
}

.mat-tab-body-content-can-animate {
  transition: transform var(--%NS%mat-tab-body-animation-duration) 1ms cubic-bezier(0.35, 0, 0.25, 1);
}
.mat-mdc-tab-body-wrapper._mat-animation-noopable .mat-tab-body-content-can-animate {
  transition: none;
}

.mat-tab-body-content-left {
  transform: translate3d(-100%, 0, 0);
}

.mat-tab-body-content-right {
  transform: translate3d(100%, 0, 0);
}
`],encapsulation:2,changeDetection:1})})()}return a})();var We=(()=>{class a{_elementRef=b(Lr);_changeDetectorRef=b(i1);_ngZone=b(fe);_tabsSubscription=H.EMPTY;_tabLabelSubscription=H.EMPTY;_tabBodySubscription=H.EMPTY;_diAnimationsDisabled=pi();_bodyAnimationDuration;_headerAnimationDuration;_allTabs;_tabBodies;_tabBodyWrapper;_tabHeader;_tabs=new vi;_indexToSelect=0;_lastFocusedTabIndex=null;_tabBodyWrapperHeight=0;color;get fitInkBarToContent(){return this._fitInkBarToContent}set fitInkBarToContent(t){this._fitInkBarToContent=t,this._changeDetectorRef.markForCheck()}_fitInkBarToContent=!1;stretchTabs=!0;alignTabs=null;dynamicHeight=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(t){this._indexToSelect=isNaN(t)?null:t}_selectedIndex=null;headerPosition=`above`;get animationDuration(){return this._animationDuration}set animationDuration(t){this._animationDuration=t,t&&typeof t==`object`?(this._bodyAnimationDuration=Mt(t.body),this._headerAnimationDuration=Mt(t.header)):this._headerAnimationDuration=this._bodyAnimationDuration=Mt(t)}_animationDuration;get contentTabIndex(){return this._contentTabIndex}set contentTabIndex(t){this._contentTabIndex=isNaN(t)?null:t}_contentTabIndex=null;disablePagination=!1;disableRipple=!1;preserveContent=!1;get backgroundColor(){return this._backgroundColor}set backgroundColor(t){let e=this._elementRef.nativeElement.classList;e.remove(`mat-tabs-with-background`,`mat-background-${this.backgroundColor}`),t&&e.add(`mat-tabs-with-background`,`mat-background-${t}`),this._backgroundColor=t}_backgroundColor;ariaLabel;ariaLabelledby;selectedIndexChange=new qe$1;focusChange=new qe$1;animationDone=new qe$1;selectedTabChange=new qe$1(!0);_groupId;_isServer=!b(m).isBrowser;constructor(){let t=b(sa,{optional:!0});this._groupId=b(pe).getId(`mat-tab-group-`),this.animationDuration=t&&t.animationDuration?t.animationDuration:`500ms`,this.disablePagination=t&&t.disablePagination!=null?t.disablePagination:!1,this.dynamicHeight=t&&t.dynamicHeight!=null?t.dynamicHeight:!1,t?.contentTabIndex!=null&&(this.contentTabIndex=t.contentTabIndex),this.preserveContent=!!t?.preserveContent,this.fitInkBarToContent=t&&t.fitInkBarToContent!=null?t.fitInkBarToContent:!1,this.stretchTabs=t&&t.stretchTabs!=null?t.stretchTabs:!0,this.alignTabs=t&&t.alignTabs!=null?t.alignTabs:null}ngAfterContentChecked(){let t=this._indexToSelect=this._clampTabIndex(this._indexToSelect);if(this._selectedIndex!=t){let e=this._selectedIndex==null;if(!e){this.selectedTabChange.emit(this._createChangeEvent(t));let n=this._tabBodyWrapper.nativeElement;n.style.minHeight=n.clientHeight+`px`}Promise.resolve().then(()=>{this._tabs.forEach((n,o)=>n.isActive=o===t),e||(this.selectedIndexChange.emit(t),this._tabBodyWrapper.nativeElement.style.minHeight=``)})}this._tabs.forEach((e,n)=>{e.position=n-t,this._selectedIndex!=null&&e.position==0&&!e.origin&&(e.origin=t-this._selectedIndex)}),this._selectedIndex!==t&&(this._selectedIndex=t,this._lastFocusedTabIndex=null,this._changeDetectorRef.markForCheck())}ngAfterContentInit(){this._subscribeToAllTabChanges(),this._subscribeToTabLabels(),this._tabsSubscription=this._tabs.changes.subscribe(()=>{let t=this._clampTabIndex(this._indexToSelect);if(t===this._selectedIndex){let e=this._tabs.toArray(),n;for(let o=0;o<e.length;o++)if(e[o].isActive){this._indexToSelect=this._selectedIndex=o,this._lastFocusedTabIndex=null,n=e[o];break}!n&&e[t]&&Promise.resolve().then(()=>{e[t].isActive=!0,this.selectedTabChange.emit(this._createChangeEvent(t))})}this._changeDetectorRef.markForCheck()})}ngAfterViewInit(){this._tabBodySubscription=this._tabBodies.changes.subscribe(()=>this._bodyCentered(!0))}_subscribeToAllTabChanges(){this._allTabs.changes.pipe(bu(this._allTabs)).subscribe(t=>{this._tabs.reset(t.filter(e=>e._closestTabGroup===this||!e._closestTabGroup)),this._tabs.notifyOnChanges()})}ngOnDestroy(){this._tabs.destroy(),this._tabsSubscription.unsubscribe(),this._tabLabelSubscription.unsubscribe(),this._tabBodySubscription.unsubscribe()}realignInkBar(){this._tabHeader&&this._tabHeader._alignInkBarToSelectedTab()}updatePagination(){this._tabHeader&&this._tabHeader.updatePagination()}focusTab(t){let e=this._tabHeader;e&&(e.focusIndex=t)}_focusChanged(t){this._lastFocusedTabIndex=t,this.focusChange.emit(this._createChangeEvent(t))}_createChangeEvent(t){let e=new Nt;return e.index=t,this._tabs&&this._tabs.length&&(e.tab=this._tabs.toArray()[t]),e}_subscribeToTabLabels(){this._tabLabelSubscription&&this._tabLabelSubscription.unsubscribe(),this._tabLabelSubscription=Um(...this._tabs.map(t=>t._stateChanges)).subscribe(()=>this._changeDetectorRef.markForCheck())}_clampTabIndex(t){return Math.min(this._tabs.length-1,Math.max(t||0,0))}_getTabLabelId(t,e){return t.id||`${this._groupId}-label-${e}`}_getTabContentId(t){return`${this._groupId}-content-${t}`}_setTabBodyWrapperHeight(t){if(!this.dynamicHeight||!this._tabBodyWrapperHeight){this._tabBodyWrapperHeight=t;return}let e=this._tabBodyWrapper.nativeElement;e.style.height=this._tabBodyWrapperHeight+`px`,this._tabBodyWrapper.nativeElement.offsetHeight&&(e.style.height=t+`px`)}_removeTabBodyWrapperHeight(){let t=this._tabBodyWrapper.nativeElement;this._tabBodyWrapperHeight=t.clientHeight,t.style.height=``,this._ngZone.run(()=>this.animationDone.emit())}_handleClick(t,e,n){e.focusIndex=n,t.disabled||(this.selectedIndex=n)}_getTabIndex(t){return t===(this._lastFocusedTabIndex??this.selectedIndex)?0:-1}_tabFocusChanged(t,e){t&&t!==`mouse`&&t!==`touch`&&(this._tabHeader.focusIndex=e)}_bodyCentered(t){t&&this._tabBodies?.forEach((e,n)=>e._setActiveClass(n===this._selectedIndex))}_bodyAnimationsDisabled(){return this._diAnimationsDisabled||this._bodyAnimationDuration===`0`||this._bodyAnimationDuration===`0ms`}static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){let t=[`tabBodyWrapper`],e=[`tabHeader`],n=[`*`];function o(l,u){}function h(l,u){if(l&1&&qh(0,o,0,0,`ng-template`,12),l&2){let r=$w().$implicit;ng(`cdkPortalOutlet`,r.templateLabel)}}function y(l,u){if(l&1&&vb(0),l&2){let r=$w().$implicit;Sg(r.textLabel)}}function x(l,u){if(l&1){let r=Bw();Li(0,`div`,7,2),fg(`click`,function(){let _=dd(r),k=_.$implicit,yt=_.$index,Ye=$w(),Ze=Yw(1);return fd(Ye._handleClick(k,Ze,yt))})(`cdkFocusChange`,function(_){let k=dd(r).$index,yt=$w();return fd(yt._tabFocusChanged(_,k))}),rg(2,`span`,8)(3,`div`,9),Li(4,`span`,10)(5,`span`,11),xw(6,h,1,1,null,12)(7,y,1,1),vl()()()}if(l&2){let r=u.$implicit,g=u.$index,_=Yw(1),k=$w();ab(r.labelClass),wg(`mdc-tab--active`,k.selectedIndex===g),ng(`id`,k._getTabLabelId(r,g))(`disabled`,r.disabled)(`fitInkBarToContent`,k.fitInkBarToContent),tg(`tabIndex`,k._getTabIndex(g))(`aria-posinset`,g+1)(`aria-setsize`,k._tabs.length)(`aria-controls`,k._getTabContentId(g))(`aria-selected`,k.selectedIndex===g)(`aria-label`,r.ariaLabel||null)(`aria-labelledby`,!r.ariaLabel&&r.ariaLabelledby?r.ariaLabelledby:null),CI(3),ng(`matRippleTrigger`,_)(`matRippleDisabled`,r.disabled||k.disableRipple),CI(3),Rw(r.templateLabel?6:7)}}function C(l,u){l&1&&qw(0)}function b(l,u){if(l&1){let r=Bw();Li(0,`mat-tab-body`,13),fg(`_onCentered`,function(){dd(r);let _=$w();return fd(_._removeTabBodyWrapperHeight())})(`_onCentering`,function(_){dd(r);let k=$w();return fd(k._setTabBodyWrapperHeight(_))})(`_beforeCentering`,function(_){dd(r);let k=$w();return fd(k._bodyCentered(_))}),vl()}if(l&2){let r=u.$implicit,g=u.$index,_=$w();ab(r.bodyClass),ng(`id`,_._getTabContentId(g))(`content`,r.content)(`position`,r.position)(`animationDuration`,_._bodyAnimationDuration)(`preserveContent`,_.preserveContent),tg(`tabindex`,_.contentTabIndex!=null&&_.selectedIndex===g?_.contentTabIndex:null)(`aria-labelledby`,_._getTabLabelId(r,g))(`aria-hidden`,_.selectedIndex!==g)}}return iw({type:a,selectors:[[`mat-tab-group`]],contentQueries:function(u,r,g){if(u&1&&gg(g,Et,5),u&2){let _;zw(_=Qw())&&(r._allTabs=_)}},viewQuery:function(u,r){if(u&1&&mg(t,5)(e,5)(Lt,5),u&2){let g;zw(g=Qw())&&(r._tabBodyWrapper=g.first),zw(g=Qw())&&(r._tabHeader=g.first),zw(g=Qw())&&(r._tabBodies=g)}},hostAttrs:[1,`mat-mdc-tab-group`],hostVars:13,hostBindings:function(u,r){u&2&&(tg(`mat-align-tabs`,r.alignTabs),ab(`mat-`+(r.color||`primary`)),Dg(`--%NS%mat-tab-body-animation-duration`,r._bodyAnimationDuration)(`--%NS%mat-tab-header-animation-duration`,r._headerAnimationDuration),wg(`mat-mdc-tab-group-dynamic-height`,r.dynamicHeight)(`mat-mdc-tab-group-inverted-header`,r.headerPosition===`below`)(`mat-mdc-tab-group-stretch-tabs`,r.stretchTabs))},inputs:{color:`color`,fitInkBarToContent:[2,`fitInkBarToContent`,`fitInkBarToContent`,a1],stretchTabs:[2,`mat-stretch-tabs`,`stretchTabs`,a1],alignTabs:[0,`mat-align-tabs`,`alignTabs`],dynamicHeight:[2,`dynamicHeight`,`dynamicHeight`,a1],selectedIndex:[2,`selectedIndex`,`selectedIndex`,c1],headerPosition:`headerPosition`,animationDuration:`animationDuration`,contentTabIndex:[2,`contentTabIndex`,`contentTabIndex`,c1],disablePagination:[2,`disablePagination`,`disablePagination`,a1],disableRipple:[2,`disableRipple`,`disableRipple`,a1],preserveContent:[2,`preserveContent`,`preserveContent`,a1],backgroundColor:`backgroundColor`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`]},outputs:{selectedIndexChange:`selectedIndexChange`,focusChange:`focusChange`,animationDone:`animationDone`,selectedTabChange:`selectedTabChange`},exportAs:[`matTabGroup`],features:[Mb([{provide:Ge,useExisting:a}])],ngContentSelectors:n,decls:9,vars:8,consts:[[`tabHeader`,``],[`tabBodyWrapper`,``],[`tabNode`,``],[3,`indexFocused`,`selectFocusedIndex`,`selectedIndex`,`disableRipple`,`disablePagination`,`aria-label`,`aria-labelledby`],[`role`,`tab`,`matTabLabelWrapper`,``,`cdkMonitorElementFocus`,``,1,`mdc-tab`,`mat-mdc-tab`,`mat-focus-indicator`,3,`id`,`mdc-tab--active`,`class`,`disabled`,`fitInkBarToContent`],[1,`mat-mdc-tab-body-wrapper`],[`role`,`tabpanel`,3,`id`,`class`,`content`,`position`,`animationDuration`,`preserveContent`],[`role`,`tab`,`matTabLabelWrapper`,``,`cdkMonitorElementFocus`,``,1,`mdc-tab`,`mat-mdc-tab`,`mat-focus-indicator`,3,`click`,`cdkFocusChange`,`id`,`disabled`,`fitInkBarToContent`],[1,`mdc-tab__ripple`],[`mat-ripple`,``,1,`mat-mdc-tab-ripple`,3,`matRippleTrigger`,`matRippleDisabled`],[1,`mdc-tab__content`],[1,`mdc-tab__text-label`],[3,`cdkPortalOutlet`],[`role`,`tabpanel`,3,`_onCentered`,`_onCentering`,`_beforeCentering`,`id`,`content`,`position`,`animationDuration`,`preserveContent`]],template:function(u,r){u&1&&(Ww(),Li(0,`mat-tab-header`,3,0),fg(`indexFocused`,function(_){return r._focusChanged(_)})(`selectFocusedIndex`,function(_){return r.selectedIndex=_}),Lw(2,x,8,17,`div`,4,kw),vl(),xw(4,C,1,0),Li(5,`div`,5,1),Lw(7,b,1,10,`mat-tab-body`,6,kw),vl()),u&2&&(ng(`selectedIndex`,r.selectedIndex||0)(`disableRipple`,r.disableRipple)(`disablePagination`,r.disablePagination),eg(`aria-label`,r.ariaLabel)(`aria-labelledby`,r.ariaLabelledby),CI(2),Pw(r._tabs),CI(2),Rw(r._isServer?4:-1),CI(),wg(`_mat-animation-noopable`,r._bodyAnimationsDisabled()),CI(2),Pw(r._tabs))},dependencies:[ra,$e,It,$t,mi,Lt],styles:[`.mdc-tab {
  min-width: 90px;
  padding: 0 24px;
  display: flex;
  flex: 1 0 auto;
  justify-content: center;
  box-sizing: border-box;
  border: none;
  outline: none;
  text-align: center;
  white-space: nowrap;
  cursor: pointer;
  z-index: 1;
  touch-action: manipulation;
}

.mdc-tab__content {
  display: flex;
  align-items: center;
  justify-content: center;
  height: inherit;
  pointer-events: none;
}

.mdc-tab__text-label {
  transition: 150ms color linear;
  display: inline-block;
  line-height: 1;
  z-index: 2;
}

.mdc-tab--active .mdc-tab__text-label {
  transition-delay: 100ms;
}

._mat-animation-noopable .mdc-tab__text-label {
  transition: none;
}

.mdc-tab-indicator {
  display: flex;
  position: absolute;
  top: 0;
  left: 0;
  justify-content: center;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.mdc-tab-indicator__content {
  transition: var(--%NS%mat-tab-header-animation-duration, 250ms) transform cubic-bezier(0.4, 0, 0.2, 1);
  transform-origin: left;
  opacity: 0;
}

.mdc-tab-indicator__content--underline {
  align-self: flex-end;
  box-sizing: border-box;
  width: 100%;
  border-top-style: solid;
}

.mdc-tab-indicator--active .mdc-tab-indicator__content {
  opacity: 1;
}

._mat-animation-noopable .mdc-tab-indicator__content, .mdc-tab-indicator--no-transition .mdc-tab-indicator__content {
  transition: none;
}

.mat-mdc-tab-ripple.mat-mdc-tab-ripple {
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  pointer-events: none;
}

.mat-mdc-tab {
  -webkit-tap-highlight-color: transparent;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-decoration: none;
  background: none;
  height: var(--%NS%mat-tab-container-height, 48px);
  font-family: var(--%NS%mat-tab-label-text-font, var(--%NS%mat-sys-title-small-font));
  font-size: var(--%NS%mat-tab-label-text-size, var(--%NS%mat-sys-title-small-size));
  letter-spacing: var(--%NS%mat-tab-label-text-tracking, var(--%NS%mat-sys-title-small-tracking));
  line-height: var(--%NS%mat-tab-label-text-line-height, var(--%NS%mat-sys-title-small-line-height));
  font-weight: var(--%NS%mat-tab-label-text-weight, var(--%NS%mat-sys-title-small-weight));
}
.mat-mdc-tab.mdc-tab {
  flex-grow: 0;
}
.mat-mdc-tab .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-active-indicator-color, var(--%NS%mat-sys-primary));
  border-top-width: var(--%NS%mat-tab-active-indicator-height, 2px);
  border-radius: var(--%NS%mat-tab-active-indicator-shape, 0);
}
.mat-mdc-tab:hover .mdc-tab__text-label {
  color: var(--%NS%mat-tab-inactive-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab:focus .mdc-tab__text-label {
  color: var(--%NS%mat-tab-inactive-focus-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active .mdc-tab__text-label {
  color: var(--%NS%mat-tab-active-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active .mdc-tab__ripple::before,
.mat-mdc-tab.mdc-tab--active .mat-ripple-element {
  background-color: var(--%NS%mat-tab-active-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--%NS%active:hover .mdc-tab__text-label {
  color: var(--%NS%mat-tab-active-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--%NS%active:hover .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-active-hover-indicator-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-tab.mdc-tab--%NS%active:focus .mdc-tab__text-label {
  color: var(--%NS%mat-tab-active-focus-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--%NS%active:focus .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-active-focus-indicator-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-tab.mat-mdc-tab-disabled {
  opacity: 0.4;
  pointer-events: none;
}
.mat-mdc-tab.mat-mdc-tab-disabled .mdc-tab__content {
  pointer-events: none;
}
.mat-mdc-tab.mat-mdc-tab-disabled .mdc-tab__ripple::before,
.mat-mdc-tab.mat-mdc-tab-disabled .mat-ripple-element {
  background-color: var(--%NS%mat-tab-disabled-ripple-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-tab .mdc-tab__ripple::before {
  content: "";
  display: block;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  opacity: 0;
  pointer-events: none;
  background-color: var(--%NS%mat-tab-inactive-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab .mdc-tab__text-label {
  color: var(--%NS%mat-tab-inactive-label-text-color, var(--%NS%mat-sys-on-surface));
  display: inline-flex;
  align-items: center;
}
.mat-mdc-tab .mdc-tab__content {
  position: relative;
  pointer-events: auto;
}
.mat-mdc-tab:hover .mdc-tab__ripple::before {
  opacity: 0.04;
}
.mat-mdc-tab.cdk-program-focused .mdc-tab__ripple::before, .mat-mdc-tab.cdk-keyboard-focused .mdc-tab__ripple::before {
  opacity: 0.12;
}
.mat-mdc-tab .mat-ripple-element {
  opacity: 0.12;
  background-color: var(--%NS%mat-tab-inactive-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab-group.mat-mdc-tab-group-stretch-tabs > .mat-mdc-tab-header .mat-mdc-tab {
  flex-grow: 1;
}

.mat-mdc-tab-group {
  display: flex;
  flex-direction: column;
  max-width: 100%;
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination {
  background-color: var(--%NS%mat-tab-background-color);
}
.mat-mdc-tab-group.mat-tabs-with-background.mat-primary > .mat-mdc-tab-header .mat-mdc-tab .mdc-tab__text-label {
  color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background.mat-primary > .mat-mdc-tab-header .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-header .mat-mdc-tab:not(.mdc-tab--active) .mdc-tab__text-label {
  color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-header .mat-mdc-tab:not(.mdc-tab--active) .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-focus-indicator::before, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-focus-indicator::before {
  border-color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-ripple-element, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mdc-tab__ripple::before, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-ripple-element, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mdc-tab__ripple::before {
  background-color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-mdc-tab-header-pagination-chevron, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron {
  color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-mdc-tab-group-inverted-header {
  flex-direction: column-reverse;
}
.mat-mdc-tab-group.mat-mdc-tab-group-inverted-header .mdc-tab-indicator__content--underline {
  align-self: flex-start;
}

.mat-mdc-tab-body-wrapper {
  position: relative;
  overflow: hidden;
  display: flex;
  transition: height 500ms cubic-bezier(0.35, 0, 0.25, 1);
}
.mat-mdc-tab-body-wrapper._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
`],encapsulation:2,changeDetection:1})})()}return a})();var Nt=class{index;tab};var la=(a,m)=>m.data?.src;function da(a,m){a&1&&vb(0,` YouTube `)}function ca(a,m){a&1&&vb(0,` Video `)}function ma(a,m){if(a&1&&(Li(0,`span`,5),xw(1,da,1,0)(2,ca,1,0),vl()),a&2){let t=$w().$implicit,e=$w();CI(),Rw(t.type===e.GalleryItemTypes.Youtube?1:2)}}function ba(a,m){if(a&1&&(Li(0,`div`,1),rg(1,`img`,4),xw(2,ma,3,1,`span`,5),vl()),a&2){let t=m.$implicit,e=m.$index,n=$w();ng(`lightbox`,e)(`gallery`,n.galleryId()),CI(),ng(`src`,t.type===n.GalleryItemTypes.Image?t.data?.src:t.data?.thumb??`assets/image/default-video-thumbnail.png`)(`matTooltip`,t.data?.args?.title),CI(),Rw(t.type!==n.GalleryItemTypes.Image?2:-1)}}function pa(a,m){a&1&&(Li(0,`p`,2),vb(1,` No media available for this journey. `),vl())}function ua(a,m){if(a&1&&(Dl(0),Li(1,`div`,6)(2,`p`,7),vb(3),vl()(),Ki()),a&2){let t=m.$implicit;CI(3),Sg(t?.args?.title)}}var Qe=(()=>{class a{constructor(){this.GalleryItemTypes=R,this.galleryId=Xj(`myLightbox`),this.images=Xj(new l),this.videos=Xj([]),this.galleryImageDef=t1.required(Hi),this.gallery=b(te),this.items=e1([]),this.galleryConfig={loadingStrategy:`lazy`}}ngOnInit(){this.items.set(this.getGalleryItems()),this.gallery.ref(this.galleryId(),r({imageTemplate:this.galleryImageDef().templateRef},this.galleryConfig)).load(this.items())}getGalleryItems(){let t=new Array;return this.getImageItems()?.map(e=>t.push(e)),this.getVideoItems()?.map(e=>t.push(e)),t}getImageItems(){return this.images()?.images.map(t=>({type:R.Image,data:{src:t.url,thumb:t.url,args:{title:t.title,isThumbnail:t.isThumbnail}}}))}getVideoItems(){return this.videos()?.map(t=>this.isItYoutubeVideoId(t)?this.newYoutubeItem(t):this.newVideoItem(t))}isItYoutubeVideoId(t){return!t.includes(`.`)&&!t.includes(`/`)}newYoutubeItem(t){return{type:R.Youtube,data:{src:`https://www.youtube.com/embed/${t}`,thumb:`https://img.youtube.com/vi/${t}/0.jpg`,params:{loop:1,playlist:t,rel:0,controls:1}}}}newVideoItem(t){return{type:R.Iframe,data:{src:t,thumb:`assets/image/default-video-thumbnail.png`}}}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=iw({type:a,selectors:[[`app-media-gallery`]],viewQuery:function(e,n){e&1&&vg(n.galleryImageDef,Hi,5),e&2&&Zw()},inputs:{galleryId:[1,`galleryId`],images:[1,`images`],videos:[1,`videos`],items:[1,`items`]},outputs:{items:`itemsChange`},decls:5,vars:1,consts:[[1,`flex`,`flex-wrap`,`grow`,`mt-2`,`me-0`,`gap-2`,`justify-center`],[1,`mb-1`,`text-center`,`rounded-lg`,`overflow-hidden`,`shadow-lg`,`border`,`border-gray-300`,3,`lightbox`,`gallery`],[1,`text-gray-500`,`italic`],[4,`galleryImageDef`],[`height`,`200`,`width`,`200`,`alt`,`media`,`loading`,`lazy`,1,`journey-image-thumbnail`,3,`src`,`matTooltip`],[1,`video-tag`],[1,`h-full`,`w-full`,`text-end`,`flex`,`flex-col`,`justify-end`],[1,`text-center`]],template:function(e,n){e&1&&(Li(0,`div`,0),Lw(1,ba,3,5,`div`,1,la,!1,pa,2,0,`p`,2),vl(),qh(4,ua,4,1,`ng-container`,3)),e&2&&(CI(),Pw(n.items()))},dependencies:[er,Hi,Jn,Ht,ct],styles:[`.journey-image-thumbnail[_ngcontent-%COMP%]{object-fit:fill}.mb-1.text-center.rounded-lg.overflow-hidden.shadow-lg.border.border-gray-300[_ngcontent-%COMP%]{position:relative}.video-tag[_ngcontent-%COMP%]{position:absolute;bottom:8px;right:8px;background:#ffffffb3;color:#4b5563;padding:4px 10px;border-radius:12px;font-size:11px;font-weight:500;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}`]})}}return a})();function ha(a,m){if(a&1&&(Li(0,`span`,4),vb(1),vl()),a&2){let t=m.$implicit;CI(),Tl(` `,t,` `)}}var Je=(()=>{class a{constructor(){this.journey=Xj.required()}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=iw({type:a,selectors:[[`app-view-journey-basic-details`]],inputs:{journey:[1,`journey`]},decls:6,vars:3,consts:[[1,`mt-4`],[1,`min-h-[50vh]`],[3,`title`,`markdownText`,`journeyDate`],[1,`mt-4`,`flex`,`flex-wrap`,`gap-2`],[1,`badge`,`rounded-full`,`border`,`border-primary`,`text-primary`,`px-3`,`py-1`,`shadow-sm`]],template:function(e,n){e&1&&(Li(0,`div`,0)(1,`div`,1),rg(2,`app-display-markdown-component`,2),vl(),Li(3,`div`,3),Lw(4,ha,2,1,`span`,4,kw),vl()()),e&2&&(CI(2),ng(`title`,n.journey().geoDetails?.title??``)(`markdownText`,n.journey().description)(`journeyDate`,n.journey().journeyDate),CI(2),Pw(n.journey().tags))},dependencies:[mi$1,he],encapsulation:2})}}return a})();function _a(a,m){a&1&&(Li(0,`mat-icon`,6),vb(1,`check_circle`),vl())}function ga(a,m){a&1&&(Li(0,`mat-icon`,7),vb(1,`remove_circle`),vl())}function fa(a,m){if(a&1){let t=Bw();Li(0,`button`,10),fg(`click`,function(){dd(t);let n=$w();return fd(n.editJourney())}),Li(1,`mat-icon`),vb(2,`edit`),vl(),Li(3,`span`),vb(4,`Edit journey`),vl()()}}var qe=(()=>{class a{constructor(){this.router=b(de),this.journey=Xj.required()}editJourney(){this.router.navigate([`/journey`,this.journey().id,`edit`]).then()}viewInTimeline(){this.router.navigate([`/timeline`],{queryParams:{id:this.journey().id,autoplay:`true`}}).then()}async shareJourney(){let t=this.journey(),e={title:t.name,text:`Explore my journey: ${t.name}`,url:window.location.href};if(navigator.share){await navigator.share(e);return}await navigator.clipboard.writeText(e.url)}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=iw({type:a,selectors:[[`app-view-journey-header`]],inputs:{journey:[1,`journey`]},decls:26,vars:7,consts:[[`journeyActionsMenu`,`matMenu`],[1,`flex`,`flex-col`,`md:flex-row`,`items-center`,`gap-4`],[1,`text-sm`,`text-primary`,`border-2`,`border-gradient-primary`,`badge`,`rounded-md`,`px-2`,`py-1`],[1,`journey-date`],[1,`flex`,`flex-row`,`items-center`,`gap-1`],[1,`text-lg`,`font-semibold`,`text-center`],[`matTooltip`,`Published`,1,`text-success!`,`!overflow-visible`],[`matTooltip`,`Not Published`,1,`text-warning!`,`!overflow-visible`],[`mat-icon-button`,``,`aria-label`,`Journey actions`,`matTooltip`,`Journey actions`,3,`matMenuTriggerFor`],[`mat-menu-item`,``,3,`click`,4,`appHasWriteAccess`],[`mat-menu-item`,``,3,`click`]],template:function(e,n){if(e&1&&(Li(0,`h4`,1)(1,`span`,2)(2,`span`,3),vb(3),Ob(4,`date`),vl()(),Li(5,`span`,4)(6,`span`,5),vb(7),vl(),xw(8,_a,2,0,`mat-icon`,6)(9,ga,2,0,`mat-icon`,7),Li(10,`button`,8)(11,`mat-icon`),vb(12,`more_vert`),vl()()()(),Li(13,`mat-menu`,null,0),qh(15,fa,5,0,`button`,9),Li(16,`button`,10),fg(`click`,function(){return n.viewInTimeline()}),Li(17,`mat-icon`),vb(18,`play_circle`),vl(),Li(19,`span`),vb(20,`Relive in timeline`),vl()(),Li(21,`button`,10),fg(`click`,function(){return n.shareJourney()}),Li(22,`mat-icon`),vb(23,`share`),vl(),Li(24,`span`),vb(25,`Share journey`),vl()()()),e&2){let o=Yw(14);CI(3),Sg(Pb(4,4,n.journey().journeyDate,`dd.MM.yyyy`)),CI(4),Sg(n.journey().name),CI(),Rw(n.journey().isPublished?8:9),CI(2),ng(`matMenuTriggerFor`,o)}},dependencies:[ct,C,bt,at,Pn,Tt,Rt,P,G,Pt$1,oi],encapsulation:2})}}return a})();var va=()=>[];function ya(a,m){a&1&&(Li(0,`mat-icon`),vb(1,`map`),vl(),Li(2,`span`,13),vb(3,`Geo`),vl())}function xa(a,m){if(a&1&&(Li(0,`span`,14)(1,`mat-icon`,16),vb(2),vl(),vb(3),vl()),a&2){let t=$w(2);tg(`aria-label`,`Category: `+t.geoDetails?.category);let e=$w().getIconConfigByCategory(t.geoDetails?.category);CI(2),Tl(` `,e?.iconName,` `),CI(),Tl(` `,e?.label,` `)}}function Ca(a,m){if(a&1&&(Li(0,`h6`,15),vb(1),vl()),a&2){let t=$w(2);CI(),Tl(` `,t.geoDetails?.title,` `)}}function ka(a,m){if(a&1&&(Li(0,`div`,8),xw(1,xa,4,3,`span`,14),xw(2,Ca,2,1,`h6`,15),vl()),a&2){let t=$w();CI(),Rw(t.geoDetails?.category?1:-1),CI(),Rw(t.geoDetails?.title?2:-1)}}function Ta(a,m){a&1&&(Li(0,`mat-icon`),vb(1,`bookmark_heart`),vl(),Li(2,`span`,13),vb(3,`Memories`),vl())}function wa(a,m){a&1&&(Li(0,`mat-icon`),vb(1,`photo_library`),vl(),Li(2,`span`,13),vb(3,`Images`),vl())}function Ia(a,m){a&1&&(Li(0,`mat-icon`),vb(1,`video_library`),vl(),Li(2,`span`,13),vb(3,`Videos`),vl())}function Sa(a,m){if(a&1&&(Li(0,`section`,0)(1,`div`,1)(2,`div`,2),rg(3,`app-view-journey-header`,3),vl()(),Li(4,`div`,4)(5,`mat-tab-group`,5)(6,`mat-tab`),qh(7,ya,4,0,`ng-template`,6),Li(8,`div`,7),xw(9,ka,3,2,`div`,8),Li(10,`div`,9),rg(11,`app-world-map`,10),vl()()(),Li(12,`mat-tab`),qh(13,Ta,4,0,`ng-template`,6),Li(14,`div`,7),rg(15,`app-view-journey-basic-details`,3),vl()(),Li(16,`mat-tab`),qh(17,wa,4,0,`ng-template`,6),Li(18,`div`,7),rg(19,`app-media-gallery`,11),vl()(),Li(20,`mat-tab`),qh(21,Ia,4,0,`ng-template`,6),Li(22,`div`,7),rg(23,`app-media-gallery`,12),vl()()()()()),a&2){let t=m,e=$w();CI(3),ng(`journey`,t),CI(6),Rw(t.geoDetails?.category||t.geoDetails?.title?9:-1),CI(2),ng(`geoJsonData`,t.geoDetails?.geoJson||t.geoDetails?.location)(`iconType`,t.geoDetails?.category??e.DEFAULT_CATEGORY),CI(4),ng(`journey`,t),CI(4),ng(`images`,e.getImages(t))(`videos`,Nb(8,va)),CI(4),ng(`videos`,e.getVideos(t))}}var ii=(()=>{class a{constructor(){this.route=b(Y),this.journeyService=b(L),this.journey=F(this.journeyService.getJourneyById(this.route.snapshot.params.id),{initialValue:null}),this.DEFAULT_CATEGORY=b$1,this.getIconConfigByCategory=$o}getImages(t){return t.imagesDetails??new l}getVideos(t){let e=new Array;return t.videosDetails?.videos?.map(n=>e.push(n.videoId)),e}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=iw({type:a,selectors:[[`app-view-journey`]],decls:1,vars:1,consts:[[1,`mt-6`,`mb-4`],[1,`grid`,`grid-cols-1`,`gap-4`,`items-center`],[1,`col-span-1`],[3,`journey`],[1,`mt-6`],[`mat-stretch-tabs`,`true`,`mat-align-tabs`,`start`,1,`shadow-md`,`rounded-lg`],[`mat-tab-label`,``],[1,`p-4`],[1,`flex`,`flex-row`,`items-center`,`justify-center`,`gap-2`,`mb-3`],[1,`relative`,`h-[50vh]`,`md:h-[80vh]`,`rounded-lg`,`overflow-hidden`],[3,`geoJsonData`,`iconType`],[`galleryId`,`imageGallery`,3,`images`,`videos`],[`galleryId`,`videoGallery`,3,`videos`],[1,`ml-1`],[1,`inline-flex`,`items-center`,`gap-1.5`,`shrink-0`,`px-3`,`py-1`,`rounded-full`,`bg-primary/10`,`dark:bg-primary/20`,`border`,`border-primary/25`,`dark:border-primary/30`,`text-primary`,`text-xs`,`font-semibold`,`tracking-wide`,`select-none`],[1,`text-base`,`font-bold`,`gradient-text`,`m-0`,`truncate`],[1,`journey-card__icon--sm`,`shrink-0`,`opacity-80`]],template:function(e,n){if(e&1&&xw(0,Sa,24,9,`section`,0),e&2){let o;Rw((o=n.journey())?0:-1,o)}},dependencies:[We,Et,at,Pt,aF,Qe,Je,At,qe],encapsulation:2})}}return a})();export{ii as ViewJourneyComponent};