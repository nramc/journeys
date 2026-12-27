import{a as Zi,i as Rt,n as Dt,r as Et,t as At}from"./chunk-B21r_H2P.js";import{a as ma,i as fn,r as Sa,t as Cn}from"./chunk-BzCDS7i9.js";import{t as he}from"./chunk-Vv6b3jhn.js";import{n as dt,r as et,t as At$1}from"./chunk-B7NWrcGg.js";import{$n as Ab,A as On$1,Ai as fg,Ar as Li,B as on,Bi as kr,Bn as x,Br as Og,Di as fD,E as Ge$1,Fa as r,Fn as st,G as zt,Gi as mc,Gr as Pw,H as ut,Ia as s,Ii as i1,K as f,Kn as oi,Kr as Qw,Li as it$1,M as Qt,Mi as gg,Mn as me,Mr as Lr,N as Tn$1,Nn as pe,Nr as Lw,Oi as fd,On as de,Or as Ks,Pa as zw,Pn as pi,Pr as Mb,Q as d,Qi as oe,Qn as $w,Qr as Sg,Ri as iw,Rn as wi,Rr as Ne,Sa as wm,T as C,Ti as e1,U as wn,V as qt,Vi as kw,W as xn$1,Wi as lw,Wn as _r,Xi as ng,Xr as S,Yr as Rw,Zi as nv,Zr as Sb,Zt as mi,_a as vi,_r as He,aa as rg,ai as Uh,ar as Cu,b as at$1,bi as bu,cn as St,ct as P,da as uD,di as Yi,dr as Dv,ea as qe,ei as Sr,fa as ug,gi as ab,gr as H,ha as vb,hi as a1,ii as Tu,in as $t,jn as m,jt as A,ka as xw,ki as fe,la as tg,li as Ww,lt as Pt,mr as Gh,mt as T,ni as Tl,nr as CI,oa as sg,on as Pn$1,or as Db,pi as Yw,pn as Ge,pr as Fb,qi as mg,qn as qr,qr as Rg,r as de$1,ra as qw,si as Vh,sn as Rt$2,sr as Dg,st as K$1,ta as qh,tr as Bw,ui as Xj,ut as Rt$1,va as vl,vi as b,vn as Qe,wi as dd,wr as K,x as bt,xa as wg,xi as c1,yi as bb,yn as R}from"./main-HA62TJIM.js";import{c as m$1,t as L}from"./chunk-B_DYdLw_.js";import{t as C$1}from"./chunk-eG-SKohw.js";import{n as ze,t as De}from"./chunk-VU93hXC_.js";import{c as st$1,i as ft,n as On$2,s as ne,t as Ge$2}from"./chunk-BbA84HEZ.js";import{t as $t$1}from"./chunk-DIzNH5tu.js";import{t as l}from"./chunk-B6sOcMTx.js";var tt=(()=>{class t{_elementRef=b(Lr);focus(){this._elementRef.nativeElement.focus()}static ɵfac=function(n){return new(n||t)};static ɵdir=lw({type:t,selectors:[[``,`cdkStepHeader`,``]],hostAttrs:[`role`,`tab`]})}return t})();var nt=(()=>{class t{template=b(Sr);static ɵfac=function(n){return new(n||t)};static ɵdir=lw({type:t,selectors:[[``,`cdkStepLabel`,``]]})}return t})();var Y={NUMBER:`number`,EDIT:`edit`,DONE:`done`,ERROR:`error`};var Dn=new S(`STEPPER_GLOBAL_OPTIONS`);var Je=(()=>{class t{_stepperOptions;_stepper=b(xe);_displayDefaultIndicatorType;stepLabel;_childForms;content;stepControl;get interacted(){return this._interacted()}set interacted(e){this._interacted.set(e)}_interacted=He(!1);interactedStream=new qe;label;errorMessage;ariaLabel;ariaLabelledby;get state(){return this._state()}set state(e){this._state.set(e)}_state=He(void 0);get editable(){return this._editable()}set editable(e){this._editable.set(e)}_editable=He(!0);optional=!1;get completed(){let e=this._completedOverride(),n=this._interacted();return e??(n&&(!this.stepControl||En(this.stepControl)))}set completed(e){this._completedOverride.set(e)}_completedOverride=He(null);index=He(-1);isSelected=it$1(()=>this._stepper.selectedIndex===this.index());indicatorType=it$1(()=>{let e=this.isSelected(),n=this.completed,a=this._state()??Y.NUMBER,i=this._editable();return this._showError()&&this.hasError&&!e?Y.ERROR:this._displayDefaultIndicatorType?!n||e?Y.NUMBER:i?Y.EDIT:Y.DONE:n&&!e?Y.DONE:n&&e?a:i&&e?Y.EDIT:a});isNavigable=it$1(()=>{let e=this.isSelected();return this.completed||e||!this._stepper.linear});get hasError(){return this._customError()??this._getDefaultError()}set hasError(e){this._customError.set(e)}_customError=He(null);_getDefaultError(){return this.interacted&&!!this.stepControl&&gn(this.stepControl)}constructor(){let e=b(Dn,{optional:!0});this._stepperOptions=e||{},this._displayDefaultIndicatorType=this._stepperOptions.displayDefaultIndicatorType!==!1}select(){this._stepper.selected=this}reset(){this._interacted.set(!1),this._completedOverride()!=null&&this._completedOverride.set(!1),this._customError()!=null&&this._customError.set(!1),this.stepControl&&(this._childForms?.forEach(e=>e.resetForm?.()),Nn(this.stepControl))}ngOnChanges(){this._stepper._stateChanged()}_markAsInteracted(){this._interacted()||(this._interacted.set(!0),this.interactedStream.emit(this))}_showError(){return this._stepperOptions.showError??this._customError()!=null}static ɵfac=function(n){return new(n||t)};static ɵcmp=(function(){let e=[`*`];function n(a,i){a&1&&qw(0)}return iw({type:t,selectors:[[`cdk-step`]],contentQueries:function(i,c,x){if(i&1&&gg(x,nt,5)(x,C,5),i&2){let O;zw(O=Qw())&&(c.stepLabel=O.first),zw(O=Qw())&&(c._childForms=O)}},viewQuery:function(i,c){if(i&1&&mg(Sr,7),i&2){let x;zw(x=Qw())&&(c.content=x.first)}},inputs:{stepControl:`stepControl`,label:`label`,errorMessage:`errorMessage`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],state:`state`,editable:[2,`editable`,`editable`,a1],optional:[2,`optional`,`optional`,a1],completed:[2,`completed`,`completed`,a1],hasError:[2,`hasError`,`hasError`,a1]},outputs:{interactedStream:`interacted`},exportAs:[`cdkStep`],features:[nv],ngContentSelectors:e,decls:1,vars:0,template:function(i,c){i&1&&(Ww(),Gh(0,n,1,0,`ng-template`))},encapsulation:2})})()}return t})();var xe=(()=>{class t{_dir=b(Qe,{optional:!0});_changeDetectorRef=b(i1);_elementRef=b(Lr);_destroyed=new K;_keyManager;_steps;steps=new vi;_stepHeader;_sortedHeaders=new vi;get linear(){return this._linear()}set linear(e){this._linear.set(e)}_linear=He(!1);get selectedIndex(){return this._selectedIndex()}set selectedIndex(e){this._steps?(this._isValidIndex(e),this.selectedIndex!==e&&(this.selected?._markAsInteracted(),!this._anyControlsInvalidOrPending(e)&&(e>=this.selectedIndex||this.steps.toArray()[e].editable)&&this._updateSelectedItemIndex(e))):this._selectedIndex.set(e)}_selectedIndex=He(0);get selected(){return this.steps?this.steps.toArray()[this.selectedIndex]:void 0}set selected(e){this.selectedIndex=e&&this.steps?this.steps.toArray().indexOf(e):-1}selectionChange=new qe;selectedIndexChange=new qe;_groupId=b(pe).getId(`cdk-stepper-`);get orientation(){return this._orientation}set orientation(e){this._orientation=e,this._keyManager&&this._keyManager.withVerticalOrientation(e===`vertical`)}_orientation=`horizontal`;ngAfterContentInit(){this._steps.changes.pipe(bu(this._steps),Cu(this._destroyed)).subscribe(e=>{this.steps.reset(e.filter(n=>n._stepper===this)),this.steps.forEach((n,a)=>n.index.set(a)),this.steps.notifyOnChanges()})}ngAfterViewInit(){if(this._stepHeader.changes.pipe(bu(this._stepHeader),Cu(this._destroyed)).subscribe(e=>{this._sortedHeaders.reset(e.toArray().sort((n,a)=>n._elementRef.nativeElement.compareDocumentPosition(a._elementRef.nativeElement)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1)),this._sortedHeaders.notifyOnChanges()}),this._keyManager=new me(this._sortedHeaders).withWrap().withHomeAndEnd().withVerticalOrientation(this._orientation===`vertical`),this._keyManager.updateActiveItem(this.selectedIndex),(this._dir?this._dir.change:wm()).pipe(bu(this._layoutDirection()),Cu(this._destroyed)).subscribe(e=>this._keyManager?.withHorizontalOrientation(e)),this._keyManager.updateActiveItem(this.selectedIndex),this.steps.changes.subscribe(()=>{this.selected||this._selectedIndex.set(Math.max(this.selectedIndex-1,0))}),this._isValidIndex(this.selectedIndex)||this._selectedIndex.set(0),this.linear&&this.selectedIndex>0){let e=this.steps.toArray().slice(0,this._selectedIndex());for(let n of e)n._markAsInteracted()}}ngOnDestroy(){this._keyManager?.destroy(),this.steps.destroy(),this._sortedHeaders.destroy(),this._destroyed.next(),this._destroyed.complete()}next(){this.selectedIndex=Math.min(this._selectedIndex()+1,this.steps.length-1)}previous(){this.selectedIndex=Math.max(this._selectedIndex()-1,0)}reset(){this._updateSelectedItemIndex(0),this.steps.forEach(e=>e.reset()),this._stateChanged()}_getStepLabelId(e){return`${this._groupId}-label-${e}`}_getStepContentId(e){return`${this._groupId}-content-${e}`}_stateChanged(){this._changeDetectorRef.markForCheck()}_getAnimationDirection(e){let n=e-this._selectedIndex();return n<0?this._layoutDirection()===`rtl`?`next`:`previous`:n>0?this._layoutDirection()===`rtl`?`previous`:`next`:`current`}_getFocusIndex(){return this._keyManager?this._keyManager.activeItemIndex:this._selectedIndex()}_updateSelectedItemIndex(e){let n=this.steps.toArray(),a=this._selectedIndex();this.selectionChange.emit({selectedIndex:e,previouslySelectedIndex:a,selectedStep:n[e],previouslySelectedStep:n[a]}),this._keyManager&&(this._containsFocus()?this._keyManager.setActiveItem(e):this._keyManager.updateActiveItem(e)),this._selectedIndex.set(e),this.selectedIndexChange.emit(e),this._stateChanged()}_onKeydown(e){let n=Ge(e),a=e.keyCode,i=this._keyManager;i?.activeItemIndex!=null&&!n&&(a===32||a===13)?(this.selectedIndex=i.activeItemIndex,e.preventDefault()):i?.setFocusOrigin(`keyboard`).onKeydown(e)}_anyControlsInvalidOrPending(e){return this.linear&&e>=0?this.steps.toArray().slice(0,e).some(n=>{let a=n.stepControl;return(a?gn(a)||Tn(a)||!n.interacted:!n.completed)&&!n.optional&&!n._completedOverride()}):!1}_layoutDirection(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_containsFocus(){let e=this._elementRef.nativeElement,n=de();return e===n||e.contains(n)}_isValidIndex(e){return e>-1&&(!this.steps||e<this.steps.length)}static ɵfac=function(n){return new(n||t)};static ɵdir=lw({type:t,selectors:[[``,`cdkStepper`,``]],contentQueries:function(n,a,i){if(n&1&&gg(i,Je,5)(i,tt,5),n&2){let c;zw(c=Qw())&&(a._steps=c),zw(c=Qw())&&(a._stepHeader=c)}},inputs:{linear:[2,`linear`,`linear`,a1],selectedIndex:[2,`selectedIndex`,`selectedIndex`,c1],selected:`selected`,orientation:`orientation`},outputs:{selectionChange:`selectionChange`,selectedIndexChange:`selectedIndexChange`},exportAs:[`cdkStepper`]})}return t})();function $e(t){return typeof t==`function`}function En(t){return $e(t)?t().valid():t.valid}function gn(t){return $e(t)?t().invalid():t.invalid}function Tn(t){return $e(t)?t().pending():t.pending}function Nn(t){$e(t)?t().reset():t.reset()}var vn=(()=>{class t{_stepper=b(xe);type=`submit`;static ɵfac=function(n){return new(n||t)};static ɵdir=lw({type:t,selectors:[[`button`,`cdkStepperNext`,``]],hostVars:1,hostBindings:function(n,a){n&1&&fg(`click`,function(){return a._stepper.next()}),n&2&&ug(`type`,a.type)},inputs:{type:`type`}})}return t})();var at=(()=>{class t extends nt{static ɵfac=(()=>{let e;return function(a){return(e||(e=Dv(t)))(a||t)}})();static ɵdir=lw({type:t,selectors:[[``,`matStepLabel`,``]],features:[Uh]})}return t})();var zn=(()=>{class t{changes=new K;optionalLabel=`Optional`;completedLabel=`Completed`;editableLabel=`Editable`;static ɵfac=function(n){return new(n||t)};static ɵprov=kr({token:t,factory:t.ɵfac})}return t})();var it=(()=>{class t extends tt{_intl=b(zn);_focusMonitor=b(st);_intlSubscription;state;label;errorMessage;iconOverrides;index;selected=!1;active=!1;optional=!1;disableRipple=!1;color;constructor(){super();let e=b(x);e.load(St),e.load(R);let n=b(i1);this._intlSubscription=this._intl.changes.subscribe(()=>n.markForCheck())}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0)}ngOnDestroy(){this._intlSubscription.unsubscribe(),this._focusMonitor.stopMonitoring(this._elementRef)}focus(e,n){e?this._focusMonitor.focusVia(this._elementRef,e,n):this._elementRef.nativeElement.focus(n)}_stringLabel(){return this.label instanceof at?null:this.label}_templateLabel(){return this.label instanceof at?this.label:null}_getHostElement(){return this._elementRef.nativeElement}_getDefaultTextForState(e){return e==`number`?`${this.index+1}`:e==`edit`?`create`:e==`error`?`warning`:e}_hasEmptyLabel(){return!this._stringLabel()&&!this._templateLabel()&&!this._hasOptionalLabel()&&!this._hasErrorLabel()}_hasOptionalLabel(){return this.optional&&this.state!==`error`}_hasErrorLabel(){return this.state===`error`}static ɵfac=function(n){return new(n||t)};static ɵcmp=(function(){let e=(f,S,p)=>({index:f,active:S,optional:p});function n(f,S){if(f&1&&sg(0,2),f&2){let p=$w();ng(`ngTemplateOutlet`,p.iconOverrides[p.state])(`ngTemplateOutletContext`,Ab(2,e,p.index,p.active,p.optional))}}function a(f,S){if(f&1&&(Li(0,`span`,7),vb(1),vl()),f&2){let p=$w(2);CI(),Sg(p._getDefaultTextForState(p.state))}}function i(f,S){if(f&1&&(Li(0,`span`,8),vb(1),vl()),f&2){let p=$w(3);CI(),Sg(p._intl.completedLabel)}}function c(f,S){if(f&1&&(Li(0,`span`,8),vb(1),vl()),f&2){let p=$w(3);CI(),Sg(p._intl.editableLabel)}}function x(f,S){if(f&1&&(xw(0,i,2,1,`span`,8)(1,c,2,1,`span`,8),Li(2,`mat-icon`,7),vb(3),vl()),f&2){let p=$w(2);Rw(p.state===`done`?0:p.state===`edit`?1:-1),CI(3),Sg(p._getDefaultTextForState(p.state))}}function O(f,S){if(f&1&&xw(0,a,2,1,`span`,7)(1,x,4,2),f&2){let X=$w();Rw(X.state===`number`?0:1)}}function A(f,S){f&1&&(Li(0,`div`,4),sg(1,9),vl()),f&2&&(CI(),ng(`ngTemplateOutlet`,S.template))}function qe(f,S){if(f&1&&(Li(0,`div`,4),vb(1),vl()),f&2){let p=$w();CI(),Sg(p.label)}}function Ge(f,S){if(f&1&&(Li(0,`div`,5),vb(1),vl()),f&2){let p=$w();CI(),Sg(p._intl.optionalLabel)}}function Ue(f,S){if(f&1&&(Li(0,`div`,6),vb(1),vl()),f&2){let p=$w();CI(),Sg(p.errorMessage)}}return iw({type:t,selectors:[[`mat-step-header`]],hostAttrs:[`role`,``,1,`mat-step-header`],hostVars:4,hostBindings:function(S,p){S&2&&(ab(`mat-`+(p.color||`primary`)),wg(`mat-step-header-empty-label`,p._hasEmptyLabel()))},inputs:{state:`state`,label:`label`,errorMessage:`errorMessage`,iconOverrides:`iconOverrides`,index:`index`,selected:`selected`,active:`active`,optional:`optional`,disableRipple:`disableRipple`,color:`color`},features:[Uh],decls:10,vars:17,consts:[[`matRipple`,``,1,`mat-step-header-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`],[1,`mat-step-icon-content`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[1,`mat-step-label`],[1,`mat-step-text-label`],[1,`mat-step-optional`],[1,`mat-step-sub-label-error`],[`aria-hidden`,`true`],[1,`cdk-visually-hidden`],[3,`ngTemplateOutlet`]],template:function(S,p){if(S&1&&(rg(0,`div`,0),Li(1,`div`)(2,`div`,1),xw(3,n,1,6,`ng-container`,2)(4,O,2,1),vl()(),Li(5,`div`,3),xw(6,A,2,1,`div`,4)(7,qe,2,1,`div`,4),xw(8,Ge,2,1,`div`,5),xw(9,Ue,2,1,`div`,6),vl()),S&2){let X;ng(`matRippleTrigger`,p._getHostElement())(`matRippleDisabled`,p.disableRipple),CI(),ab(bb(`mat-step-icon-state-`,p.state,` mat-step-icon`)),wg(`mat-step-icon-selected`,p.selected),CI(2),Rw(p.iconOverrides&&p.iconOverrides[p.state]?3:4),CI(2),wg(`mat-step-label-active`,p.active)(`mat-step-label-selected`,p.selected)(`mat-step-label-error`,p.state==`error`),CI(),Rw((X=p._templateLabel())?6:p._stringLabel()?7:-1,X),CI(2),Rw(p._hasOptionalLabel()?8:-1),CI(),Rw(p._hasErrorLabel()?9:-1)}},dependencies:[$t,qr,at$1],styles:[`.mat-step-header {
  overflow: hidden;
  outline: none;
  cursor: pointer;
  position: relative;
  box-sizing: content-box;
  -webkit-tap-highlight-color: transparent;
}
.mat-step-header:focus-visible .mat-focus-indicator::before {
  content: "";
}
.mat-step-header:hover[aria-disabled=true] {
  cursor: default;
}
.mat-step-header:hover:not([aria-disabled]), .mat-step-header:hover[aria-disabled=false] {
  background-color: var(--%NS%mat-stepper-header-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
  border-radius: var(--%NS%mat-stepper-header-hover-state-layer-shape, var(--%NS%mat-sys-corner-medium));
}
.mat-step-header:hover:not([aria-disabled]) .mat-step-header-ripple::before, .mat-step-header:hover[aria-disabled=false] .mat-step-header-ripple::before {
  border-radius: var(--%NS%mat-stepper-header-hover-state-layer-shape, var(--%NS%mat-sys-corner-medium));
}
.mat-step-header.cdk-keyboard-focused, .mat-step-header.cdk-program-focused {
  background-color: var(--%NS%mat-stepper-header-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
  border-radius: var(--%NS%mat-stepper-header-focus-state-layer-shape, var(--%NS%mat-sys-corner-medium));
}
.mat-step-header.cdk-keyboard-focused .mat-step-header-ripple::before, .mat-step-header.cdk-program-focused .mat-step-header-ripple::before {
  border-radius: var(--%NS%mat-stepper-header-focus-state-layer-shape, var(--%NS%mat-sys-corner-medium));
}
@media (hover: none) {
  .mat-step-header:hover {
    background: none;
  }
}
@media (forced-colors: active) {
  .mat-step-header {
    outline: solid 1px;
  }
  .mat-step-header[aria-selected=true] .mat-step-label {
    text-decoration: underline;
  }
  .mat-step-header[aria-disabled=true] {
    outline-color: GrayText;
  }
  .mat-step-header[aria-disabled=true] .mat-step-label,
  .mat-step-header[aria-disabled=true] .mat-step-icon,
  .mat-step-header[aria-disabled=true] .mat-step-optional {
    color: GrayText;
  }
}

.mat-step-optional {
  font-size: 12px;
  color: var(--%NS%mat-stepper-header-optional-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}

.mat-step-sub-label-error {
  font-size: 12px;
  font-weight: normal;
}

.mat-step-icon {
  border-radius: var(--%NS%mat-stepper-header-icon-shape, var(--%NS%mat-sys-corner-full));
  height: 24px;
  width: 24px;
  flex-shrink: 0;
  position: relative;
  color: var(--%NS%mat-stepper-header-icon-foreground-color, var(--%NS%mat-sys-surface));
  background-color: var(--%NS%mat-stepper-header-icon-background-color, var(--%NS%mat-sys-on-surface-variant));
}

.mat-step-icon-content {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
}

.mat-step-icon .mat-icon {
  font-size: 16px;
  height: 16px;
  width: 16px;
}

.mat-step-icon-state-error {
  background-color: var(--%NS%mat-stepper-header-error-state-icon-background-color, transparent);
  color: var(--%NS%mat-stepper-header-error-state-icon-foreground-color, var(--%NS%mat-sys-error));
}
.mat-step-icon-state-error .mat-icon {
  font-size: 24px;
  height: 24px;
  width: 24px;
}

.mat-step-label {
  display: inline-block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 50px;
  vertical-align: middle;
  font-family: var(--%NS%mat-stepper-header-label-text-font, var(--%NS%mat-sys-title-small-font));
  font-size: var(--%NS%mat-stepper-header-label-text-size, var(--%NS%mat-sys-title-small-size));
  font-weight: var(--%NS%mat-stepper-header-label-text-weight, var(--%NS%mat-sys-title-small-weight));
  color: var(--%NS%mat-stepper-header-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-step-label.mat-step-label-active {
  color: var(--%NS%mat-stepper-header-selected-state-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-step-label.mat-step-label-error {
  color: var(--%NS%mat-stepper-header-error-state-label-text-color, var(--%NS%mat-sys-error));
  font-size: var(--%NS%mat-stepper-header-error-state-label-text-size, var(--%NS%mat-sys-title-small-size));
}
.mat-step-label.mat-step-label-selected {
  font-size: var(--%NS%mat-stepper-header-selected-state-label-text-size, var(--%NS%mat-sys-title-small-size));
  font-weight: var(--%NS%mat-stepper-header-selected-state-label-text-weight, var(--%NS%mat-sys-title-small-weight));
}
.mat-step-header-empty-label .mat-step-label {
  min-width: 0;
}

.mat-step-text-label {
  text-overflow: ellipsis;
  overflow: hidden;
}

.mat-step-header .mat-step-header-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}

.mat-step-icon-selected {
  background-color: var(--%NS%mat-stepper-header-selected-state-icon-background-color, var(--%NS%mat-sys-primary));
  color: var(--%NS%mat-stepper-header-selected-state-icon-foreground-color, var(--%NS%mat-sys-on-primary));
}

.mat-step-icon-state-done {
  background-color: var(--%NS%mat-stepper-header-done-state-icon-background-color, var(--%NS%mat-sys-primary));
  color: var(--%NS%mat-stepper-header-done-state-icon-foreground-color, var(--%NS%mat-sys-on-primary));
}

.mat-step-icon-state-edit {
  background-color: var(--%NS%mat-stepper-header-edit-state-icon-background-color, var(--%NS%mat-sys-primary));
  color: var(--%NS%mat-stepper-header-edit-state-icon-foreground-color, var(--%NS%mat-sys-on-primary));
}
`],encapsulation:2})})()}return t})();var On=(()=>{class t{templateRef=b(Sr);name;static ɵfac=function(n){return new(n||t)};static ɵdir=lw({type:t,selectors:[[`ng-template`,`matStepperIcon`,``]],inputs:{name:[0,`matStepperIcon`,`name`]}})}return t})();var Ln=(()=>{class t{_template=b(Sr);static ɵfac=function(n){return new(n||t)};static ɵdir=lw({type:t,selectors:[[`ng-template`,`matStepContent`,``]]})}return t})();var Fn=(()=>{class t extends Je{_errorStateMatcher=b(f,{skipSelf:!0});_viewContainerRef=b(Yi);_isSelected=H.EMPTY;stepLabel=void 0;color;_lazyContent;_portal;ngAfterContentInit(){this._isSelected=this._stepper.steps.changes.pipe(Tu(()=>this._stepper.selectionChange.pipe(Ne(e=>e.selectedStep===this),bu(this._stepper.selected===this)))).subscribe(e=>{e&&this._lazyContent&&!this._portal&&(this._portal=new A(this._lazyContent._template,this._viewContainerRef))})}ngOnDestroy(){this._isSelected.unsubscribe()}isErrorState(e,n){let a=this._errorStateMatcher.isErrorState(e,n),i=!!(e&&e.invalid&&this.interacted);return a||i}isSignalErrorState(e){let n=this._errorStateMatcher.isSignalErrorState?.(e)??!1,a=!!(e&&e().invalid()&&this.interacted);return n||a}static ɵfac=(()=>{let e;return function(a){return(e||(e=Dv(t)))(a||t)}})();static ɵcmp=(function(){let e=[`*`];function n(i,c){}function a(i,c){if(i&1&&(qw(0),qh(1,n,0,0,`ng-template`,0)),i&2){let x=$w();CI(),ng(`cdkPortalOutlet`,x._portal)}}return iw({type:t,selectors:[[`mat-step`]],contentQueries:function(c,x,O){if(c&1&&gg(O,at,5)(O,Ln,5),c&2){let A;zw(A=Qw())&&(x.stepLabel=A.first),zw(A=Qw())&&(x._lazyContent=A.first)}},hostAttrs:[`hidden`,``],inputs:{color:`color`},exportAs:[`matStep`],features:[Mb([{provide:f,useExisting:t},{provide:Je,useExisting:t}]),Uh],ngContentSelectors:e,decls:1,vars:0,consts:[[3,`cdkPortalOutlet`]],template:function(c,x){c&1&&(Ww(),qh(0,a,2,1,`ng-template`))},dependencies:[mi],encapsulation:2})})()}return t})();var Pn=(()=>{class t extends xe{_ngZone=b(fe);_renderer=b(mc);_animationsDisabled=pi();_cleanupTransition;_isAnimating=He(!1);_stepHeader=void 0;_animatedContainers;_steps=void 0;steps=new vi;_icons;animationDone=new qe;disableRipple=!1;color;labelPosition=`end`;headerPosition=`top`;ariaLabel=null;headerPrefix=Xj(null);_iconOverrides={};get animationDuration(){return this._animationDuration}set animationDuration(e){/^[0-9]+(?:\.[0-9]+)?$/.test(e)?this._animationDuration=e+`ms`:/^[0-9]+(?:\.[0-9]+)?(?:ms|s)$/.test(e)?this._animationDuration=e:this._animationDuration=``}_animationDuration=``;_isServer=!b(m).isBrowser;constructor(){super();let n=b(Lr).nativeElement.nodeName.toLowerCase();this.orientation=n===`mat-vertical-stepper`?`vertical`:`horizontal`}ngAfterContentInit(){super.ngAfterContentInit(),this._icons.forEach(({name:e,templateRef:n})=>this._iconOverrides[e]=n),this.steps.changes.pipe(Cu(this._destroyed)).subscribe(()=>this._stateChanged()),this.selectedIndexChange.pipe(Cu(this._destroyed)).subscribe(()=>{let e=this._getAnimationDuration();e===`0ms`||e===`0s`?this._onAnimationDone():this._isAnimating.set(!0)}),this._ngZone.runOutsideAngular(()=>{this._animationsDisabled||setTimeout(()=>{this._elementRef.nativeElement.classList.add(`mat-stepper-animations-enabled`),this._cleanupTransition=this._renderer.listen(this._elementRef.nativeElement,`transitionend`,this._handleTransitionend)},200)})}ngAfterViewInit(){if(super.ngAfterViewInit(),typeof queueMicrotask==`function`){let e=!1;this._animatedContainers.changes.pipe(bu(null),Cu(this._destroyed)).subscribe(()=>queueMicrotask(()=>{e||(e=!0,this.animationDone.emit()),this._stateChanged()}))}}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTransition?.()}_getAnimationDuration(){return this._animationsDisabled?`0ms`:this.animationDuration?this.animationDuration:this.orientation===`horizontal`?`500ms`:`225ms`}_handleTransitionend=e=>{let n=e.target;if(!n)return;let a=this.orientation===`horizontal`&&e.propertyName===`transform`&&n.classList.contains(`mat-horizontal-stepper-content-current`),i=this.orientation===`vertical`&&e.propertyName===`grid-template-rows`&&n.classList.contains(`mat-vertical-content-container-active`);(a||i)&&this._animatedContainers.find(x=>x.nativeElement===n)&&this._onAnimationDone()};_onAnimationDone(){this._isAnimating.set(!1),this.animationDone.emit()}static ɵfac=function(n){return new(n||t)};static ɵcmp=(function(){let e=[`animatedContainer`],n=[`*`],a=m=>({steps:m}),i=m=>({step:m});function c(m,v){m&1&&qw(0)}function x(m,v){if(m&1&&(Li(0,`div`,5),sg(1,9)(2,6),vl()),m&2){let r=$w(2),d=Yw(6);CI(),ng(`ngTemplateOutlet`,r.headerPrefix()),CI(),ng(`ngTemplateOutlet`,d)(`ngTemplateOutletContext`,Sb(3,a,r.steps))}}function O(m,v){if(m&1&&sg(0,6),m&2){let r=$w(2),d=Yw(6);ng(`ngTemplateOutlet`,d)(`ngTemplateOutletContext`,Sb(2,a,r.steps))}}function A(m,v){if(m&1&&(Li(0,`div`,10,2),sg(2,9),vl()),m&2){let r=v.$implicit,d=v.$index,w=$w(2);ab(`mat-horizontal-stepper-content-`+w._getAnimationDirection(d)),ng(`id`,w._getStepContentId(d)),tg(`aria-labelledby`,w._getStepLabelId(d))(`inert`,w.selectedIndex===d?null:``),CI(2),ng(`ngTemplateOutlet`,r.content)}}function qe(m,v){if(m&1&&(Li(0,`div`,3),xw(1,x,3,5,`div`,5)(2,O,1,4,`ng-container`,6),Li(3,`div`,7),Lw(4,A,3,6,`div`,8,kw),vl()()),m&2){let r=$w();CI(),Rw(r.headerPrefix()?1:2),CI(3),Pw(r.steps)}}function Ge(m,v){if(m&1&&sg(0,9),m&2){let r=$w(2);ng(`ngTemplateOutlet`,r.headerPrefix())}}function Ue(m,v){if(m&1&&(Li(0,`div`,11),sg(1,6),Li(2,`div`,12,2)(4,`div`,13)(5,`div`,14),sg(6,9),vl()()()()),m&2){let r=v.$implicit,d=v.$index,w=v.$index,me=v.$count,ue=$w(2),Mn=Yw(4);CI(),ng(`ngTemplateOutlet`,Mn)(`ngTemplateOutletContext`,Sb(11,i,r)),CI(),wg(`mat-stepper-vertical-line`,w!==me-1)(`mat-vertical-content-container-active`,ue.selectedIndex===d),tg(`inert`,ue.selectedIndex===d?null:``)(`aria-label`,ue.ariaLabel),CI(2),ng(`id`,ue._getStepContentId(d)),tg(`aria-labelledby`,ue._getStepLabelId(d)),CI(2),ng(`ngTemplateOutlet`,r.content)}}function f(m,v){if(m&1&&(Li(0,`div`,4),xw(1,Ge,1,1,`ng-container`,9),Lw(2,Ue,7,13,`div`,11,kw),vl()),m&2){let r=$w();CI(),Rw(r.headerPrefix()?1:-1),CI(),Pw(r.steps)}}function S(m,v){if(m&1){let r=Bw();Li(0,`mat-step-header`,15),fg(`click`,function(){let w=dd(r).step;return fd(w.select())})(`keydown`,function(w){dd(r);let me=$w();return fd(me._onKeydown(w))}),vl()}if(m&2){let r=v.step,d=$w();wg(`mat-horizontal-stepper-header`,d.orientation===`horizontal`)(`mat-vertical-stepper-header`,d.orientation===`vertical`),ng(`tabIndex`,d._getFocusIndex()===r.index()?0:-1)(`id`,d._getStepLabelId(r.index()))(`index`,r.index())(`state`,r.indicatorType())(`label`,r.stepLabel||r.label)(`selected`,r.isSelected())(`active`,r.isNavigable())(`optional`,r.optional)(`errorMessage`,r.errorMessage)(`iconOverrides`,d._iconOverrides)(`disableRipple`,d.disableRipple||!r.isNavigable())(`color`,r.color||d.color),tg(`role`,d.orientation===`horizontal`?`tab`:`button`)(`aria-posinset`,d.orientation===`horizontal`?r.index()+1:null)(`aria-setsize`,d.orientation===`horizontal`?d.steps.length:null)(`aria-selected`,d.orientation===`horizontal`?r.isSelected():null)(`aria-current`,d.orientation===`vertical`&&r.isSelected()?`step`:null)(`aria-expanded`,d.orientation===`vertical`?r.isSelected():null)(`aria-controls`,d._getStepContentId(r.index()))(`aria-label`,r.ariaLabel||null)(`aria-labelledby`,!r.ariaLabel&&r.ariaLabelledby?r.ariaLabelledby:null)(`aria-disabled`,r.isNavigable()?null:!0)}}function p(m,v){m&1&&rg(0,`div`,17)}function X(m,v){if(m&1&&(sg(0,6),xw(1,p,1,0,`div`,17)),m&2){let r=v.$implicit,d=v.$index,w=v.$count;$w(2);let me=Yw(4);ng(`ngTemplateOutlet`,me)(`ngTemplateOutletContext`,Sb(3,i,r)),CI(),Rw(d!==w-1?1:-1)}}function Cn(m,v){if(m&1&&(Li(0,`div`,16),Lw(1,X,2,5,null,null,kw),vl()),m&2){let r=v.steps,d=$w();tg(`aria-label`,d.ariaLabel),CI(),Pw(r)}}return iw({type:t,selectors:[[`mat-stepper`],[`mat-vertical-stepper`],[`mat-horizontal-stepper`],[``,`matStepper`,``]],contentQueries:function(v,r,d){if(v&1&&gg(d,Fn,5)(d,On,5),v&2){let w;zw(w=Qw())&&(r._steps=w),zw(w=Qw())&&(r._icons=w)}},viewQuery:function(v,r){if(v&1&&mg(it,5)(e,5),v&2){let d;zw(d=Qw())&&(r._stepHeader=d),zw(d=Qw())&&(r._animatedContainers=d)}},hostVars:14,hostBindings:function(v,r){v&2&&(Dg(`--%NS%mat-stepper-animation-duration`,r._getAnimationDuration()),wg(`mat-stepper-horizontal`,r.orientation===`horizontal`)(`mat-stepper-vertical`,r.orientation===`vertical`)(`mat-stepper-label-position-end`,r.orientation===`horizontal`&&r.labelPosition==`end`)(`mat-stepper-label-position-bottom`,r.orientation===`horizontal`&&r.labelPosition==`bottom`)(`mat-stepper-header-position-bottom`,r.headerPosition===`bottom`)(`mat-stepper-animating`,r._isAnimating()))},inputs:{disableRipple:`disableRipple`,color:`color`,labelPosition:`labelPosition`,headerPosition:`headerPosition`,ariaLabel:[0,`aria-label`,`ariaLabel`],headerPrefix:[1,`headerPrefix`],animationDuration:`animationDuration`},outputs:{animationDone:`animationDone`},exportAs:[`matStepper`,`matVerticalStepper`,`matHorizontalStepper`],features:[Mb([{provide:xe,useExisting:t}]),Uh],ngContentSelectors:n,decls:7,vars:2,consts:[[`stepTemplate`,``],[`horizontalStepsTemplate`,``],[`animatedContainer`,``],[1,`mat-horizontal-stepper-wrapper`],[1,`mat-vertical-stepper-wrapper`],[1,`mat-horizontal-stepper-header-wrapper`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[1,`mat-horizontal-content-container`],[`role`,`tabpanel`,1,`mat-horizontal-stepper-content`,3,`id`,`class`],[3,`ngTemplateOutlet`],[`role`,`tabpanel`,1,`mat-horizontal-stepper-content`,3,`id`],[1,`mat-step`],[1,`mat-vertical-content-container`],[`role`,`region`,1,`mat-vertical-stepper-content`,3,`id`],[1,`mat-vertical-content`],[3,`click`,`keydown`,`tabIndex`,`id`,`index`,`state`,`label`,`selected`,`active`,`optional`,`errorMessage`,`iconOverrides`,`disableRipple`,`color`],[`aria-orientation`,`horizontal`,`role`,`tablist`,1,`mat-horizontal-stepper-header-container`],[1,`mat-stepper-horizontal-line`]],template:function(v,r){if(v&1&&(Ww(),xw(0,c,1,0),xw(1,qe,6,1,`div`,3)(2,f,4,1,`div`,4),qh(3,S,1,26,`ng-template`,null,0,Fb)(5,Cn,3,1,`ng-template`,null,1,Fb)),v&2){let d;Rw(r._isServer?0:-1),CI(),Rw((d=r.orientation)===`horizontal`?1:d===`vertical`?2:-1)}},dependencies:[qr,it],styles:[`.mat-stepper-vertical,
.mat-stepper-horizontal {
  display: block;
  font-family: var(--%NS%mat-stepper-container-text-font, var(--%NS%mat-sys-body-medium-font));
  background: var(--%NS%mat-stepper-container-color, var(--%NS%mat-sys-surface));
}

.mat-horizontal-stepper-header-wrapper {
  align-items: center;
  display: flex;
}

.mat-horizontal-stepper-header-container {
  white-space: nowrap;
  display: flex;
  align-items: center;
  flex-grow: 1;
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header-container {
  align-items: flex-start;
}
.mat-stepper-header-position-bottom .mat-horizontal-stepper-header-container {
  order: 1;
}

.mat-stepper-horizontal-line {
  border-top-width: 1px;
  border-top-style: solid;
  flex: auto;
  height: 0;
  margin: 0 -16px;
  min-width: 32px;
  border-top-color: var(--%NS%mat-stepper-line-color, var(--%NS%mat-sys-outline));
}
.mat-stepper-label-position-bottom .mat-stepper-horizontal-line {
  margin: 0;
  min-width: 0;
  position: relative;
  top: calc(calc((var(--%NS%mat-stepper-header-height, 72px) - 24px) / 2) + 12px);
}

.mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::before, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::before, .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::after, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::after {
  border-top-width: 1px;
  border-top-style: solid;
  content: "";
  display: inline-block;
  height: 0;
  position: absolute;
  width: calc(50% - 20px);
}

.mat-horizontal-stepper-header {
  display: flex;
  overflow: hidden;
  align-items: center;
  padding: 0 24px;
  height: var(--%NS%mat-stepper-header-height, 72px);
}
.mat-horizontal-stepper-header .mat-step-icon {
  margin-right: 8px;
  flex: none;
}
[dir=rtl] .mat-horizontal-stepper-header .mat-step-icon {
  margin-right: 0;
  margin-left: 8px;
}
.mat-horizontal-stepper-header.mat-step-header-empty-label .mat-step-icon {
  margin: 0;
}
.mat-horizontal-stepper-header::before, .mat-horizontal-stepper-header::after {
  border-top-color: var(--%NS%mat-stepper-line-color, var(--%NS%mat-sys-outline));
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header {
  padding: calc((var(--%NS%mat-stepper-header-height, 72px) - 24px) / 2) 24px;
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header::before, .mat-stepper-label-position-bottom .mat-horizontal-stepper-header::after {
  top: calc(calc((var(--%NS%mat-stepper-header-height, 72px) - 24px) / 2) + 12px);
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header {
  box-sizing: border-box;
  flex-direction: column;
  height: auto;
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::after, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::after {
  right: 0;
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::before, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::before {
  left: 0;
}
[dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:last-child::before, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:first-child::after {
  display: none;
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header .mat-step-icon {
  margin-right: 0;
  margin-left: 0;
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header .mat-step-label {
  padding: 16px 0 0 0;
  text-align: center;
  width: 100%;
}

.mat-vertical-stepper-header {
  display: flex;
  align-items: center;
  height: 24px;
  padding: calc((var(--%NS%mat-stepper-header-height, 72px) - 24px) / 2) 24px;
}
.mat-vertical-stepper-header .mat-step-icon {
  margin-right: 12px;
}
[dir=rtl] .mat-vertical-stepper-header .mat-step-icon {
  margin-right: 0;
  margin-left: 12px;
}

.mat-horizontal-stepper-wrapper {
  display: flex;
  flex-direction: column;
}

.mat-horizontal-stepper-content {
  visibility: hidden;
  overflow: hidden;
  outline: 0;
  height: 0;
}
.mat-stepper-animations-enabled .mat-horizontal-stepper-content {
  transition: transform var(--%NS%mat-stepper-animation-duration, 0) cubic-bezier(0.35, 0, 0.25, 1);
}
.mat-horizontal-stepper-content.mat-horizontal-stepper-content-previous {
  transform: translate3d(-100%, 0, 0);
}
.mat-horizontal-stepper-content.mat-horizontal-stepper-content-next {
  transform: translate3d(100%, 0, 0);
}
.mat-horizontal-stepper-content.mat-horizontal-stepper-content-current {
  visibility: visible;
  transform: none;
  height: auto;
}
.mat-stepper-horizontal:not(.mat-stepper-animating) .mat-horizontal-stepper-content.mat-horizontal-stepper-content-current {
  overflow: visible;
}

.mat-horizontal-content-container {
  overflow: hidden;
  padding: 0 24px 24px 24px;
}
@media (forced-colors: active) {
  .mat-horizontal-content-container {
    outline: solid 1px;
  }
}
.mat-stepper-header-position-bottom .mat-horizontal-content-container {
  padding: 24px 24px 0 24px;
}

.mat-vertical-content-container {
  display: grid;
  grid-template-rows: minmax(0, 0fr);
  grid-template-columns: 100%;
  margin-left: 36px;
  border: 0;
  position: relative;
}
.mat-stepper-animations-enabled .mat-vertical-content-container {
  transition: grid-template-rows var(--%NS%mat-stepper-animation-duration, 0) cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-vertical-content-container.mat-vertical-content-container-active {
  grid-template-rows: minmax(0, 1fr);
}
.mat-step:last-child .mat-vertical-content-container {
  border: none;
}
@media (forced-colors: active) {
  .mat-vertical-content-container {
    outline: solid 1px;
  }
}
[dir=rtl] .mat-vertical-content-container {
  margin-left: 0;
  margin-right: 36px;
}
@supports not (grid-template-rows: minmax(0, 0fr)) {
  .mat-vertical-content-container {
    height: 0;
  }
  .mat-vertical-content-container.mat-vertical-content-container-active {
    height: auto;
  }
}

.mat-stepper-vertical-line::before {
  content: "";
  position: absolute;
  left: 0;
  border-left-width: 1px;
  border-left-style: solid;
  border-left-color: var(--%NS%mat-stepper-line-color, var(--%NS%mat-sys-outline));
  top: calc(8px - calc((var(--%NS%mat-stepper-header-height, 72px) - 24px) / 2));
  bottom: calc(8px - calc((var(--%NS%mat-stepper-header-height, 72px) - 24px) / 2));
}
[dir=rtl] .mat-stepper-vertical-line::before {
  left: auto;
  right: 0;
}

.mat-vertical-stepper-content {
  overflow: hidden;
  outline: 0;
  visibility: hidden;
}
.mat-stepper-animations-enabled .mat-vertical-stepper-content {
  transition: visibility var(--%NS%mat-stepper-animation-duration, 0) linear;
}
.mat-vertical-content-container-active > .mat-vertical-stepper-content {
  visibility: visible;
}

.mat-vertical-content {
  padding: 0 24px 24px 24px;
}
`],encapsulation:2})})()}return t})();var bn=(()=>{class t extends vn{static ɵfac=(()=>{let e;return function(a){return(e||(e=Dv(t)))(a||t)}})();static ɵdir=lw({type:t,selectors:[[`button`,`matStepperNext`,``]],hostAttrs:[1,`mat-stepper-next`],hostVars:1,hostBindings:function(n,a){n&2&&ug(`type`,a.type)},features:[Uh]})}return t})();var _n=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵmod=Vh({type:t});static ɵinj=Ks({providers:[f],imports:[Pn,it,wi]})}return t})();var F;(function(t){t[t.NEW=0]=`NEW`,t[t.VIEW=1]=`VIEW`,t[t.EDIT=2]=`EDIT`})(F||(F={}));function Hn(t,D){if(t&1){let e=Bw();Li(0,`mat-chip-row`,8),fg(`removed`,function(){let a=dd(e).$implicit,i=$w();return fd(i.removeTag(a))}),Li(1,`span`),vb(2),vl(),Li(3,`button`,9),fg(`click`,function(){let a=dd(e).$implicit,i=$w();return fd(i.removeTag(a))}),Li(4,`mat-icon`),vb(5,`cancel`),vl()()()}if(t&2){let e=D.$implicit,n=$w();ng(`highlighted`,!0)(`editable`,!n.disabled())(`removable`,!n.disabled()),CI(2),Sg(e),CI(),ng(`disabled`,n.disabled())}}var yn=(()=>{class t{constructor(){this.separatorKeysCodes=[13,188,32],this.tags=e1([]),this.disabled=Xj(!1)}addTag(e){let n=(e.value||``).toLowerCase().trim();n&&this.tags.update(a=>[...a,n]),e.chipInput.clear()}removeTag(e){this.tags.update(n=>n.filter(a=>a!==e))}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=iw({type:t,selectors:[[`app-tags-input`]],inputs:{tags:[1,`tags`],disabled:[1,`disabled`]},outputs:{tags:`tagsChange`},decls:13,vars:4,consts:[[`chipGrid`,``],[1,`w-full`],[`appearance`,`outline`,1,`w-full`],[`for`,`favoriteTagsInput`,1,`sr-only`],[`aria-hidden`,`true`],[`matInput`,``,`id`,`favoriteTagsInput`,`placeholder`,`Favorite Tags`,1,`w-full`,`rounded-md`,`focus:ring-indigo-500`,`focus:border-indigo-500`,3,`matChipInputTokenEnd`,`disabled`,`matChipInputFor`,`matChipInputSeparatorKeyCodes`,`matChipInputAddOnBlur`],[`aria-label`,`Tags`,1,`flex`,`flex-wrap`,`gap-2`],[1,`bg-indigo-100`,`text-indigo-700`,`border`,`rounded-full`,`px-4`,`py-2`,`shadow-sm`,`flex`,`items-center`,3,`highlighted`,`editable`,`removable`],[1,`bg-indigo-100`,`text-indigo-700`,`border`,`rounded-full`,`px-4`,`py-2`,`shadow-sm`,`flex`,`items-center`,3,`removed`,`highlighted`,`editable`,`removable`],[`matChipRemove`,``,1,`ml-2`,`text-red-500`,`hover:text-red-700`,3,`click`,`disabled`]],template:function(n,a){if(n&1&&(Li(0,`div`)(1,`div`,1)(2,`mat-form-field`,2)(3,`label`,3),vb(4,`Favorite Tags`),vl(),Li(5,`mat-label`,4),vb(6,`Favorite Tags`),vl(),Li(7,`input`,5),fg(`matChipInputTokenEnd`,function(c){return a.addTag(c)}),vl()()(),Li(8,`div`,1)(9,`mat-chip-grid`,6,0),Lw(11,Hn,6,5,`mat-chip-row`,7,kw),vl()()()),n&2){let i=Yw(10);CI(7),ng(`disabled`,a.disabled())(`matChipInputFor`,i)(`matChipInputSeparatorKeyCodes`,a.separatorKeysCodes)(`matChipInputAddOnBlur`,!0),CI(4),Pw(a.tags())}},dependencies:[Rt,Et,Dt,At,Zi,bt,at$1,On$2,Ge$2,ne,De,ze,Tn$1],encapsulation:2})}}return t})();var xn=(()=>{class t{constructor(){this.httpClient=b(_r),this.authService=b(d)}enhance(e){let n=this.authService.getCurrentUserContext();return this.httpClient.post(l.journeyApi+`/ai/enhance-narration`,e,{headers:{Authorization:`Bearer ${n.accessToken}`,"Content-Type":`application/json`}})}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵprov=oe({token:t,factory:t.ɵfac,providedIn:`root`})}}return t})();function Qn(t,D){if(t&1){let e=Bw();Li(0,`button`,14),fg(`click`,function(){let a=dd(e).$implicit,i=$w(2);return fd(i.enhanceNarration(a))}),vb(1),vl()}if(t&2){let e=D.$implicit;CI(),Tl(` `,e,` `)}}function Jn(t,D){if(t&1){let e=Bw();Li(0,`mat-button-toggle-group`,9),uD(),Og(`ngModelChange`,function(a){dd(e);let i=$w();return Db(i.markdownStyle,a)||(i.markdownStyle=a),fd(a)}),Li(1,`mat-button-toggle`,10),vb(2,`Edit`),vl(),Li(3,`mat-button-toggle`,11),vb(4,`Preview`),vl()(),Li(5,`button`,12),vb(6,` Enhance `),Li(7,`mat-icon`),vb(8,`auto_awesome`),vl()(),Li(9,`mat-menu`,null,1),Lw(11,Qn,2,1,`button`,13,kw),vl()}if(t&2){let e=Yw(10),n=$w();Rg(`ngModel`,n.markdownStyle),fD(),CI(5),ng(`matMenuTriggerFor`,e)(`disabled`,n.disabled()),CI(6),Pw(n.tones)}}function $n(t,D){t&1&&(Li(0,`div`),vb(1,`Memories is required.`),vl())}function qn(t,D){t&1&&(Li(0,`div`),vb(1,`Memories must be at least 10 characters long.`),vl())}function Gn(t,D){t&1&&(Li(0,`div`),vb(1,`Memories must be at most 5000 characters long.`),vl())}var Sn=(()=>{class t{constructor(){this.tones=[`🌍 Adventurous`,`❤️ Romantic`,`💡 Inspirational`,`🎨 Poetic`,`😄 Funny`,`🧘 Minimalistic`],this.narrationEnhancerService=b(xn),this.markdownStyle=e1(`Source`),this.disabled=Xj(!1),this.title=Xj(``),this.narration=e1(``)}enhanceNarration(e){console.log(e),this.narrationEnhancerService.enhance({narration:this.narration(),tone:e}).subscribe({next:n=>this.narration.set(n.narration)})}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=iw({type:t,selectors:[[`app-narration`]],inputs:{markdownStyle:[1,`markdownStyle`],disabled:[1,`disabled`],title:[1,`title`],narration:[1,`narration`]},outputs:{markdownStyle:`markdownStyleChange`,narration:`narrationChange`},decls:13,vars:10,consts:[[`description`,`ngModel`],[`toneMenu`,`matMenu`],[1,`flex`,`gap-2`,`flex-col`],[1,`inline-flex`,`gap-2`,`align-middle`,`content-center`,`items-center`],[`for`,`description`,1,`text-sm`,`font-semibold`],[`rows`,`15`,`id`,`description`,`name`,`description`,`placeholder`,`Detailed information about the Journey`,`required`,``,`minlength`,`10`,`maxlength`,`5000`,1,`w-full`,`p-4`,`border`,`rounded-md`,`focus:outline-hidden`,`focus:ring`,`focus:ring-indigo-500`,`dark:bg-gray-800`,3,`ngModelChange`,`ngModel`,`hidden`],[1,`h-96`,`overflow-auto`,3,`hidden`],[3,`title`,`markdownText`],[1,`text-red-500`,`text-sm`,`mt-2`,3,`hidden`],[`name`,`markdownStyle`,`aria-label`,`Markdown Style`,`hideSingleSelectionIndicator`,`true`,3,`ngModelChange`,`ngModel`],[`value`,`Source`,1,`text-sm`],[`value`,`Preview`,1,`text-sm`],[`mat-raised-button`,``,`type`,`button`,3,`matMenuTriggerFor`,`disabled`],[`mat-menu-item`,``],[`mat-menu-item`,``,3,`click`]],template:function(n,a){if(n&1){let i=Bw();Li(0,`div`,2)(1,`div`,3)(2,`label`,4),vb(3,`Memories`),vl(),xw(4,Jn,13,3),vl(),Li(5,`textarea`,5,0),uD(),Og(`ngModelChange`,function(x){return dd(i),Db(a.narration,x)||(a.narration=x),fd(x)}),vl(),Li(7,`div`,6),rg(8,`app-display-markdown-component`,7),vl(),Li(9,`div`,8),xw(10,$n,2,0,`div`),xw(11,qn,2,0,`div`),xw(12,Gn,2,0,`div`),vl()()}if(n&2){let i=Yw(6);CI(4),Rw(a.disabled()?-1:4),CI(),Rg(`ngModel`,a.narration),ng(`hidden`,a.markdownStyle()===`Preview`),fD(),CI(2),ng(`hidden`,a.markdownStyle()===`Source`),CI(),ng(`title`,a.title())(`markdownText`,a.narration()),CI(),ng(`hidden`,i.valid||i.pristine),CI(),Rw(i.errors?.required?10:-1),CI(),Rw(i.errors?.minlength?11:-1),CI(),Rw(i.errors?.maxlength?12:-1)}},dependencies:[he,Tn$1,Ge$1,On$1,ut,qt,zt,on,At$1,dt,et,Rt$1,P,K$1,Pt,Pn$1,Rt$2,bt,at$1],encapsulation:2})}}return t})();function Un(t,D){t&1&&(Li(0,`div`),vb(1,`Name is required.`),vl())}function Kn(t,D){t&1&&(Li(0,`div`),vb(1,`Name must be at least 5 characters long.`),vl())}function Zn(t,D){t&1&&(Li(0,`div`),vb(1,`Name must be at most 50 characters long.`),vl())}function Yn(t,D){t&1&&(Li(0,`div`),vb(1,`Journey Date is required.`),vl())}function Xn(t,D){if(t&1){let e=Bw();Li(0,`button`,20),fg(`click`,function(){dd(e);let a=$w(2);return fd(a.enableEditMode())}),vb(1,` Edit `),vl()}if(t&2){let e=$w(2);ng(`hidden`,e.mode()!==e.OperationMode.VIEW)}}function ea(t,D){if(t&1){let e=Bw();Li(0,`form`,5,0),fg(`ngSubmit`,function(){dd(e);let a=Yw(1),i=$w();return fd(i.save(a))}),Li(2,`div`,6)(3,`div`)(4,`mat-form-field`,7)(5,`mat-label`),vb(6,`Journey Name`),vl(),Li(7,`input`,8,1),uD(),Og(`ngModelChange`,function(a){dd(e);let i=$w();return Db(i.journey().name,a)||(i.journey().name=a),fd(a)}),vl(),Li(9,`mat-error`,9),xw(10,Un,2,0,`div`),xw(11,Kn,2,0,`div`),xw(12,Zn,2,0,`div`),vl()()(),Li(13,`div`)(14,`mat-form-field`,7)(15,`mat-label`),vb(16,`Journey Date`),vl(),Li(17,`input`,10,2),uD(),fg(`dateChange`,function(a){dd(e);let i=$w();return fd(i.journeyDateChangeEvent(a))}),Og(`ngModelChange`,function(a){dd(e);let i=$w();return Db(i.journeyDateTimestamp,a)||(i.journeyDateTimestamp=a),fd(a)}),vl(),rg(19,`mat-datepicker-toggle`,11)(20,`mat-datepicker`,null,3),Li(22,`mat-error`,9),xw(23,Yn,2,0,`div`),vl()()()(),Li(24,`div`,12)(25,`app-tags-input`,13),Og(`tagsChange`,function(a){dd(e);let i=$w();return Db(i.journey().tags,a)||(i.journey().tags=a),fd(a)}),vl()(),Li(26,`div`,12)(27,`app-narration`,14),Og(`narrationChange`,function(a){dd(e);let i=$w();return Db(i.journey().description,a)||(i.journey().description=a),fd(a)}),vl()(),Li(28,`div`,15)(29,`button`,16),vb(30,` Create `),vl(),qh(31,Xn,2,1,`button`,17),Li(32,`button`,18),vb(33,` Save `),vl(),Li(34,`button`,19),vb(35,` Next `),vl()()()}if(t&2){let e=Yw(1),n=Yw(8),a=Yw(18),i=Yw(21),c=$w();CI(7),Rg(`ngModel`,c.journey().name),ng(`readOnly`,c.isReadOnly()),fD(),CI(2),ng(`hidden`,n.valid||n.pristine),CI(),Rw(n.errors?.required?10:-1),CI(),Rw(n.errors?.minlength?11:-1),CI(),Rw(n.errors?.maxlength?12:-1),CI(5),ng(`matDatepicker`,i),Rg(`ngModel`,c.journeyDateTimestamp),ng(`readOnly`,c.isReadOnly()),fD(),CI(2),ng(`for`,i),CI(3),ng(`hidden`,a.valid||a.pristine),CI(),Rw(a.errors?.required?23:-1),CI(2),Rg(`tags`,c.journey().tags),ng(`disabled`,c.isReadOnly()),CI(2),ng(`title`,c.journey().name),Rg(`narration`,c.journey().description),ng(`disabled`,c.isReadOnly())(`markdownStyle`,c.isReadOnly()?`Preview`:`Source`),CI(2),ng(`disabled`,!e.form.valid)(`hidden`,c.mode()!==c.OperationMode.NEW),CI(3),ng(`disabled`,!e.form.valid)(`hidden`,c.mode()!==c.OperationMode.EDIT),CI(2),ng(`disabled`,c.journey().id===``)}}var Wi=(()=>{class t{constructor(){this.OperationMode=F,this.journeyService=b(L),this.notificationService=b($t$1),this.router=b(de$1),this.datePipe=b(oi),this.mode=e1(F.VIEW),this.isReadOnly=it$1(()=>this.mode()==F.VIEW),this.journey=e1(new m$1),this.journeyDateTimestamp=He(/* @__PURE__ */ new Date),T(this.journey).subscribe(e=>this.journeyDateTimestamp.set(new Date(e.journeyDate)))}onError(e,n){this.notificationService.showError(e),console.error(n)}onUpdateSuccess(e){this.journey.set(e),this.mode()===F.NEW&&this.router.navigate([`/journey`,this.journey().id,`edit`],{state:{mode:F.VIEW}}).then(),this.mode.set(F.VIEW),this.notificationService.showSuccess(`Journey details saved successfully.`)}save(e){e.valid&&(this.mode()==F.NEW?this.createJourney():this.updateJourney())}createJourney(){this.journeyService.createJourney(this.journey()).subscribe({next:e=>this.onUpdateSuccess(e),error:e=>this.onError(`Unexpected error while saving data`,e)})}updateJourney(){this.journeyService.saveJourneyBasicDetails(this.journey()).subscribe({next:e=>this.onUpdateSuccess(e),error:e=>this.onError(`Unexpected error while saving data`,e)})}enableEditMode(){this.mode.set(F.EDIT)}journeyDateChangeEvent(e){this.journey.update(n=>s(r({},n),{journeyDate:this.datePipe.transform(e.value,`yyyy-MM-dd`)}))}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=iw({type:t,selectors:[[`app-edit-journey-memories-details`]],inputs:{mode:[1,`mode`],journey:[1,`journey`]},outputs:{mode:`modeChange`,journey:`journeyChange`},features:[Mb([oi])],decls:1,vars:1,consts:[[`journeyForm`,`ngForm`],[`name`,`ngModel`],[`journeyDate`,`ngModel`],[`picker`,``],[1,`content-wrapper`,`flex`,`flex-col`,`gap-2`],[1,`content-wrapper`,`flex`,`flex-col`,`gap-2`,3,`ngSubmit`],[1,`grid`,`grid-cols-1`,`md:grid-cols-2`,`gap-4`],[`appearance`,`outline`,1,`w-full`],[`matInput`,``,`type`,`text`,`id`,`name`,`name`,`name`,`placeholder`,`Name your Journey`,`maxlength`,`50`,`minlength`,`5`,`required`,``,1,`mt-1`,`w-full`,`rounded-md`,`focus:ring-indigo-500`,`focus:border-indigo-500`,3,`ngModelChange`,`ngModel`,`readOnly`],[3,`hidden`],[`matInput`,``,`required`,``,`placeholder`,`dd/mm/yyyy`,`name`,`journeyDate`,3,`dateChange`,`ngModelChange`,`matDatepicker`,`ngModel`,`readOnly`],[`matIconSuffix`,``,3,`for`],[1,`w-full`],[3,`tagsChange`,`tags`,`disabled`],[3,`narrationChange`,`title`,`narration`,`disabled`,`markdownStyle`],[1,`flex`,`flex-wrap`,`justify-center`,`gap-2`,`mt-4`],[`mat-raised-button`,``,`type`,`submit`,1,`px-6`,`py-2`,3,`disabled`,`hidden`],[`mat-stroked-button`,``,`type`,`button`,`class`,`px-6 py-2`,3,`hidden`,`click`,4,`appHasWriteAccess`],[`mat-flat-button`,``,`type`,`submit`,1,`px-6`,`py-2`,3,`disabled`,`hidden`],[`mat-stroked-button`,``,`type`,`button`,`matStepperNext`,``,1,`px-6`,`py-2`,3,`disabled`],[`mat-stroked-button`,``,`type`,`button`,1,`px-6`,`py-2`,3,`click`,`hidden`]],template:function(n,a){n&1&&xw(0,ea,36,23,`form`,4),n&2&&Rw(a.journey()?0:-1)},dependencies:[Tn$1,xn$1,Ge$1,On$1,wn,ut,qt,zt,on,Qt,At$1,Rt,_n,bn,yn,Sn,De,ze,Ge$2,ne,st$1,ft,On$2,Cn,fn,ma,Sa,Pn$1,Rt$2,C$1],encapsulation:2})}}return t})();export{Wi as a,bn as c,Pn as i,Fn as n,_n as o,Ln as r,at as s,F as t};