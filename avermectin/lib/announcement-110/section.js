/* announcement-110 */
(function () {
  if (window.jQuery) jQuery.readyException = function (e) { console.warn('[announcement-110]', e); };
  try {
/* ---- inline script 1 ---- */
window.dataLayer=window.dataLayer||[];dataLayer.push({ecommerce:null});dataLayer.push({"event":"view_item","ecommerce":{"currency":"USD","value":89.98,"items":[{"item_id":"plan_MAVXlC7O4maQO","item_name":"The Doggy Fountain™","price":89.98,"quantity":1,"item_variant":"Wireless / 7L Capacity"}]}});
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 2 ---- */
(function(){var re=/^(?:https?:)?\/\/checkout\.selene-pets\.com(?=[\/?#]|$)/;function fix(u){if(typeof u!=='string'&&!(u&&u.href))return null;u=String(u&&u.href||u);if(!re.test(u))return null;var r=u.replace(re,'');return r&&r.charAt(0)==='/'?r:'/'+r}document.addEventListener('click',function(e){var el=e.target&&e.target.closest&&e.target.closest('[href],[data-link]');if(!el)return;var t=fix(el.getAttribute('href'))||fix(el.getAttribute('data-link'));if(t){e.preventDefault();e.stopPropagation();location.href=t;}},true);function sweep(){var n=document.querySelectorAll('[href*="checkout.selene-pets.com"],[data-link*="checkout.selene-pets.com"],form[action*="checkout.selene-pets.com"]');for(var i=0;i<n.length;i++){var h=fix(n[i].getAttribute('href'));if(h)n[i].setAttribute('href',h);var d=fix(n[i].getAttribute('data-link'));if(d)n[i].setAttribute('data-link',d);var a=fix(n[i].getAttribute('action'));if(a)n[i].setAttribute('action',a);}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',sweep);else sweep();var w=window.open;window.open=function(u){var t=fix(u);if(t)arguments[0]=t;return w.apply(window,arguments)};try{if(window.navigation&&navigation.addEventListener)navigation.addEventListener('navigate',function(e){var t=fix(e.destination&&e.destination.url);if(t&&e.cancelable){e.preventDefault();location.href=t;}});}catch(x){}})();
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- constants.js_bdc9c748.js ---- */
const ON_CHANGE_DEBOUNCE_TIMER = 300;

const PUB_SUB_EVENTS = {
  cartUpdate: 'cart-update',
  quantityUpdate: 'quantity-update',
  optionValueSelectionChange: 'option-value-selection-change',
  variantChange: 'variant-change',
  cartError: 'cart-error',
};
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- pubsub.js_5d1018a7.js ---- */
let subscribers={};function subscribe(eventName,callback){return subscribers[eventName]===void 0&&(subscribers[eventName]=[]),subscribers[eventName]=[...subscribers[eventName],callback],function(){subscribers[eventName]=subscribers[eventName].filter(cb=>cb!==callback)}}function publish(eventName,data){if(subscribers[eventName]){const promises=subscribers[eventName].map(callback=>callback(data));return Promise.all(promises)}else return Promise.resolve()}
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- global.js_bcc19e8b.js ---- */
function getFocusableElements(container){return Array.from(container.querySelectorAll("summary, a[href], button:enabled, [tabindex]:not([tabindex^='-']), [draggable], area, input:not([type=hidden]):enabled, select:enabled, textarea:enabled, object, iframe"))}class SectionId{static#separator="__";static parseId(qualifiedSectionId){return qualifiedSectionId.split(SectionId.#separator)[0]}static parseSectionName(qualifiedSectionId){return qualifiedSectionId.split(SectionId.#separator)[1]}static getIdForSection(sectionId,sectionName){return`${sectionId}${SectionId.#separator}${sectionName}`}}class HTMLUpdateUtility{static viewTransition(oldNode,newContent,preProcessCallbacks=[],postProcessCallbacks=[]){preProcessCallbacks?.forEach(callback=>callback(newContent));const newNodeWrapper=document.createElement("div");HTMLUpdateUtility.setInnerHTML(newNodeWrapper,newContent.outerHTML);const newNode=newNodeWrapper.firstChild,uniqueKey=Date.now();oldNode.querySelectorAll("[id], [form]").forEach(element=>{element.id&&(element.id=`${element.id}-${uniqueKey}`),element.form&&element.setAttribute("form",`${element.form.getAttribute("id")}-${uniqueKey}`)}),oldNode.parentNode.insertBefore(newNode,oldNode),oldNode.style.display="none",postProcessCallbacks?.forEach(callback=>callback(newNode)),setTimeout(()=>oldNode.remove(),500)}static setInnerHTML(element,html){element.innerHTML=html,element.querySelectorAll("script").forEach(oldScriptTag=>{const newScriptTag=document.createElement("script");Array.from(oldScriptTag.attributes).forEach(attribute=>{newScriptTag.setAttribute(attribute.name,attribute.value)}),newScriptTag.appendChild(document.createTextNode(oldScriptTag.innerHTML)),oldScriptTag.parentNode.replaceChild(newScriptTag,oldScriptTag)})}}document.querySelectorAll('[id^="Details-"] summary').forEach(summary=>{summary.setAttribute("role","button"),summary.setAttribute("aria-expanded",summary.parentNode.hasAttribute("open")),summary.nextElementSibling.getAttribute("id")&&summary.setAttribute("aria-controls",summary.nextElementSibling.id),summary.addEventListener("click",event=>{event.currentTarget.setAttribute("aria-expanded",!event.currentTarget.closest("details").hasAttribute("open"))}),!summary.closest("header-drawer, menu-drawer")&&summary.parentElement.addEventListener("keyup",onKeyUpEscape)});const trapFocusHandlers={};function trapFocus(container,elementToFocus=container){var elements=getFocusableElements(container),first=elements[0],last=elements[elements.length-1];removeTrapFocus(),trapFocusHandlers.focusin=event=>{event.target!==container&&event.target!==last&&event.target!==first||document.addEventListener("keydown",trapFocusHandlers.keydown)},trapFocusHandlers.focusout=function(){document.removeEventListener("keydown",trapFocusHandlers.keydown)},trapFocusHandlers.keydown=function(event){event.code.toUpperCase()==="TAB"&&(event.target===last&&!event.shiftKey&&(event.preventDefault(),first.focus()),(event.target===container||event.target===first)&&event.shiftKey&&(event.preventDefault(),last.focus()))},document.addEventListener("focusout",trapFocusHandlers.focusout),document.addEventListener("focusin",trapFocusHandlers.focusin),elementToFocus.focus(),elementToFocus.tagName==="INPUT"&&["search","text","email","url"].includes(elementToFocus.type)&&elementToFocus.value&&elementToFocus.setSelectionRange(0,elementToFocus.value.length)}try{document.querySelector(":focus-visible")}catch{focusVisiblePolyfill()}function focusVisiblePolyfill(){const navKeys=["ARROWUP","ARROWDOWN","ARROWLEFT","ARROWRIGHT","TAB","ENTER","SPACE","ESCAPE","HOME","END","PAGEUP","PAGEDOWN"];let currentFocusedElement=null,mouseClick=null;window.addEventListener("keydown",event=>{navKeys.includes(event.code.toUpperCase())&&(mouseClick=!1)}),window.addEventListener("mousedown",event=>{mouseClick=!0}),window.addEventListener("focus",()=>{currentFocusedElement&&currentFocusedElement.classList.remove("announcement-110__focused"),!mouseClick&&(currentFocusedElement=document.activeElement,currentFocusedElement.classList.add("announcement-110__focused"))},!0)}function pauseAllMedia(){document.querySelectorAll(".js-youtube").forEach(video=>{video.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}',"*")}),document.querySelectorAll(".js-vimeo").forEach(video=>{video.contentWindow.postMessage('{"method":"pause"}',"*")}),document.querySelectorAll("video").forEach(video=>video.pause()),document.querySelectorAll("product-model").forEach(model=>{model.modelViewerUI&&model.modelViewerUI.pause()})}function removeTrapFocus(elementToFocus=null){document.removeEventListener("focusin",trapFocusHandlers.focusin),document.removeEventListener("focusout",trapFocusHandlers.focusout),document.removeEventListener("keydown",trapFocusHandlers.keydown),elementToFocus&&elementToFocus.focus()}function onKeyUpEscape(event){if(event.code.toUpperCase()!=="ESCAPE")return;const openDetailsElement=event.target.closest("details[open]");if(!openDetailsElement)return;const summaryElement=openDetailsElement.querySelector("summary");openDetailsElement.removeAttribute("open"),summaryElement.setAttribute("aria-expanded",!1),summaryElement.focus()}class QuantityInput extends HTMLElement{constructor(){super(),this.input=this.querySelector("input"),this.input.addEventListener("change",this.onInputChange.bind(this)),this.querySelectorAll("button").forEach(button=>button.addEventListener("click",this.onButtonClick.bind(this)))}quantityUpdateUnsubscriber=void 0;connectedCallback(){this.validateQtyRules(),this.quantityUpdateUnsubscriber=subscribe(PUB_SUB_EVENTS.quantityUpdate,this.validateQtyRules.bind(this))}disconnectedCallback(){this.quantityUpdateUnsubscriber&&this.quantityUpdateUnsubscriber()}onInputChange(event){this.validateQtyRules()}onButtonClick(event){event.preventDefault();const previousValue=this.input.value;event.target.name==="plus"?parseInt(this.input.dataset.min)>parseInt(this.input.step)&&this.input.value==0?this.input.value=this.input.dataset.min:this.input.stepUp():this.input.stepDown(),previousValue!==this.input.value&&this.input.dispatchEvent(new CustomEvent("change",{bubbles:!0,detail:{buttonType:event.target.name}})),this.input.dataset.min===previousValue&&event.target.name==="minus"&&(this.input.value=parseInt(this.input.min))}validateQtyRules(){const value=parseInt(this.input.value);if(this.input.min&&this.querySelector(".quantity__button[name='minus']").classList.toggle("announcement-110__disabled",parseInt(value)<=parseInt(this.input.min)),this.input.max){const max=parseInt(this.input.max);this.querySelector(".quantity__button[name='plus']").classList.toggle("announcement-110__disabled",value>=max)}}}customElements.define("quantity-input",QuantityInput);function debounce(fn,wait){let t;return(...args)=>{clearTimeout(t),t=setTimeout(()=>fn.apply(this,args),wait)}}function throttle(fn,delay){let lastCall=0;return function(...args){const now=new Date().getTime();if(!(now-lastCall<delay))return lastCall=now,fn(...args)}}function fetchConfig(type="json"){return{method:"POST",headers:{"Content-Type":"application/json",Accept:`application/${type}`}}}typeof window.Shopify>"u"&&(window.Shopify={}),Shopify.bind=function(fn,scope){return function(){return fn.apply(scope,arguments)}},Shopify.setSelectorByValue=function(selector,value){for(var i=0,count=selector.options.length;i<count;i++){var option=selector.options[i];if(value==option.value||value==option.innerHTML)return selector.selectedIndex=i,i}},Shopify.addListener=function(target,eventName,callback){target.addEventListener?target.addEventListener(eventName,callback,!1):target.attachEvent("on"+eventName,callback)},Shopify.postLink=function(path,options){options=options||{};var method=options.method||"post",params=options.parameters||{},form=document.createElement("form");form.setAttribute("method",method),form.setAttribute("action",path);for(var key in params){var hiddenField=document.createElement("input");hiddenField.setAttribute("type","hidden"),hiddenField.setAttribute("name",key),hiddenField.setAttribute("value",params[key]),form.appendChild(hiddenField)}document.body.appendChild(form),form.submit(),document.body.removeChild(form)},Shopify.CountryProvinceSelector=function(country_domid,province_domid,options){this.countryEl=document.getElementById(country_domid),this.provinceEl=document.getElementById(province_domid),this.provinceContainer=document.getElementById(options.hideElement||province_domid),Shopify.addListener(this.countryEl,"change",Shopify.bind(this.countryHandler,this)),this.initCountry(),this.initProvince()},Shopify.CountryProvinceSelector.prototype={initCountry:function(){var value=this.countryEl.getAttribute("data-default");Shopify.setSelectorByValue(this.countryEl,value),this.countryHandler()},initProvince:function(){var value=this.provinceEl.getAttribute("data-default");value&&this.provinceEl.options.length>0&&Shopify.setSelectorByValue(this.provinceEl,value)},countryHandler:function(e){var opt=this.countryEl.options[this.countryEl.selectedIndex],raw=opt.getAttribute("data-provinces"),provinces=JSON.parse(raw);if(this.clearOptions(this.provinceEl),provinces&&provinces.length==0)this.provinceContainer.style.display="none";else{for(var i=0;i<provinces.length;i++){var opt=document.createElement("option");opt.value=provinces[i][0],opt.innerHTML=provinces[i][1],this.provinceEl.appendChild(opt)}this.provinceContainer.style.display=""}},clearOptions:function(selector){for(;selector.firstChild;)selector.removeChild(selector.firstChild)},setOptions:function(selector,values){for(var i=0,count=values.length;i<values.length;i++){var opt=document.createElement("option");opt.value=values[i],opt.innerHTML=values[i],selector.appendChild(opt)}}};class MenuDrawer extends HTMLElement{constructor(){super(),this.mainDetailsToggle=this.querySelector("details"),this.addEventListener("keyup",this.onKeyUp.bind(this)),this.addEventListener("focusout",this.onFocusOut.bind(this)),this.bindEvents()}bindEvents(){this.querySelectorAll("summary").forEach(summary=>summary.addEventListener("click",this.onSummaryClick.bind(this))),this.querySelectorAll("button:not(.localization-selector):not(.country-selector__close-button):not(.country-filter__reset-button)").forEach(button=>button.addEventListener("click",this.onCloseButtonClick.bind(this)))}onKeyUp(event){if(event.code.toUpperCase()!=="ESCAPE")return;const openDetailsElement=event.target.closest("details[open]");openDetailsElement&&(openDetailsElement===this.mainDetailsToggle?this.closeMenuDrawer(event,this.mainDetailsToggle.querySelector("summary")):this.closeSubmenu(openDetailsElement))}onSummaryClick(event){const summaryElement=event.currentTarget,detailsElement=summaryElement.parentNode,parentMenuElement=detailsElement.closest(".has-submenu"),isOpen=detailsElement.hasAttribute("open"),reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)");function addTrapFocus(){trapFocus(summaryElement.nextElementSibling,detailsElement.querySelector("button")),summaryElement.nextElementSibling.removeEventListener("transitionend",addTrapFocus)}detailsElement===this.mainDetailsToggle?(isOpen&&event.preventDefault(),isOpen?this.closeMenuDrawer(event,summaryElement):this.openMenuDrawer(summaryElement),window.matchMedia("(max-width: 990px)")&&document.documentElement.style.setProperty("--viewport-height",`${window.innerHeight}px`)):setTimeout(()=>{detailsElement.classList.add("announcement-110__menu-opening"),summaryElement.setAttribute("aria-expanded",!0),parentMenuElement&&parentMenuElement.classList.add("announcement-110__submenu-open"),!reducedMotion||reducedMotion.matches?addTrapFocus():summaryElement.nextElementSibling.addEventListener("transitionend",addTrapFocus)},100)}openMenuDrawer(summaryElement){setTimeout(()=>{this.mainDetailsToggle.classList.add("announcement-110__menu-opening")}),summaryElement.setAttribute("aria-expanded",!0),trapFocus(this.mainDetailsToggle,summaryElement),document.body.classList.add(`overflow-hidden-${this.dataset.breakpoint}`)}closeMenuDrawer(event,elementToFocus=!1){event!==void 0&&(this.mainDetailsToggle.classList.remove("announcement-110__menu-opening"),this.mainDetailsToggle.querySelectorAll("details").forEach(details=>{details.removeAttribute("open"),details.classList.remove("announcement-110__menu-opening")}),this.mainDetailsToggle.querySelectorAll(".announcement-110__submenu-open").forEach(submenu=>{submenu.classList.remove("announcement-110__submenu-open")}),document.body.classList.remove(`overflow-hidden-${this.dataset.breakpoint}`),removeTrapFocus(elementToFocus),this.closeAnimation(this.mainDetailsToggle),event instanceof KeyboardEvent&&elementToFocus?.setAttribute("aria-expanded",!1))}onFocusOut(){setTimeout(()=>{this.mainDetailsToggle.hasAttribute("open")&&!this.mainDetailsToggle.contains(document.activeElement)&&this.closeMenuDrawer()})}onCloseButtonClick(event){const detailsElement=event.currentTarget.closest("details");this.closeSubmenu(detailsElement)}closeSubmenu(detailsElement){const parentMenuElement=detailsElement.closest(".announcement-110__submenu-open");parentMenuElement&&parentMenuElement.classList.remove("announcement-110__submenu-open"),detailsElement.classList.remove("announcement-110__menu-opening"),detailsElement.querySelector("summary").setAttribute("aria-expanded",!1),removeTrapFocus(detailsElement.querySelector("summary")),this.closeAnimation(detailsElement)}closeAnimation(detailsElement){let animationStart;const handleAnimation=time=>{animationStart===void 0&&(animationStart=time),time-animationStart<400?window.requestAnimationFrame(handleAnimation):(detailsElement.removeAttribute("open"),detailsElement.closest("details[open]")&&trapFocus(detailsElement.closest("details[open]"),detailsElement.querySelector("summary")))};window.requestAnimationFrame(handleAnimation)}}customElements.define("menu-drawer",MenuDrawer);class HeaderDrawer extends MenuDrawer{constructor(){super()}openMenuDrawer(summaryElement){this.header=this.header||document.querySelector(".section-header"),this.borderOffset=this.borderOffset||this.closest(".header-wrapper").classList.contains("header-wrapper--border-bottom")?1:0,document.documentElement.style.setProperty("--header-bottom-position",`${parseInt(this.header.getBoundingClientRect().bottom-this.borderOffset)}px`),this.header.classList.add("announcement-110__menu-open"),setTimeout(()=>{this.mainDetailsToggle.classList.add("announcement-110__menu-opening")}),summaryElement.setAttribute("aria-expanded",!0),window.addEventListener("resize",this.onResize),trapFocus(this.mainDetailsToggle,summaryElement),document.body.classList.add(`overflow-hidden-${this.dataset.breakpoint}`)}closeMenuDrawer(event,elementToFocus){elementToFocus&&(super.closeMenuDrawer(event,elementToFocus),this.header.classList.remove("announcement-110__menu-open"),window.removeEventListener("resize",this.onResize))}onResize=()=>{this.header&&document.documentElement.style.setProperty("--header-bottom-position",`${parseInt(this.header.getBoundingClientRect().bottom-this.borderOffset)}px`),document.documentElement.style.setProperty("--viewport-height",`${window.innerHeight}px`)}}customElements.define("header-drawer",HeaderDrawer);class ModalDialog extends HTMLElement{constructor(){super(),this.querySelector('[id^="ModalClose-"]').addEventListener("click",this.hide.bind(this,!1)),this.addEventListener("keyup",event=>{event.code.toUpperCase()==="ESCAPE"&&this.hide()}),this.classList.contains("media-modal")?this.addEventListener("pointerup",event=>{event.pointerType==="mouse"&&!event.target.closest("deferred-media, product-model")&&this.hide()}):this.addEventListener("click",event=>{event.target===this&&this.hide()})}connectedCallback(){this.moved||(this.moved=!0,this.dataset.section=this.closest(".announcement-110__shopify-section").id.replace("shopify-section-",""),document.body.appendChild(this))}show(opener){this.openedBy=opener;const popup=this.querySelector(".template-popup");document.body.classList.add("announcement-110__overflow-hidden"),this.setAttribute("open",""),popup&&popup.loadContent(),trapFocus(this,this.querySelector('[role="dialog"]')),window.pauseAllMedia()}hide(){document.body.classList.remove("announcement-110__overflow-hidden"),document.body.dispatchEvent(new CustomEvent("modalClosed")),this.removeAttribute("open"),removeTrapFocus(this.openedBy),window.pauseAllMedia()}}customElements.define("modal-dialog",ModalDialog);class ModalOpener extends HTMLElement{constructor(){super();const button=this.querySelector("button");button&&button.addEventListener("click",()=>{const modal=document.querySelector(this.getAttribute("data-modal"));modal&&modal.show(button)})}}customElements.define("modal-opener",ModalOpener);class DeferredMedia extends HTMLElement{constructor(){super();const poster=this.querySelector('[id^="Deferred-Poster-"]');poster&&poster.addEventListener("click",this.loadContent.bind(this))}loadContent(focus=!0){if(window.pauseAllMedia(),!this.getAttribute("loaded")){const content=document.createElement("div");content.appendChild(this.querySelector("template").content.firstElementChild.cloneNode(!0)),this.setAttribute("loaded",!0);const deferredElement=this.appendChild(content.querySelector("video, model-viewer, iframe"));focus&&deferredElement.focus(),deferredElement.nodeName=="VIDEO"&&deferredElement.getAttribute("autoplay")&&deferredElement.play();const formerStyle=deferredElement.getAttribute("style");deferredElement.setAttribute("style","display: block;"),window.setTimeout(()=>{deferredElement.setAttribute("style",formerStyle)},0)}}}customElements.define("deferred-media",DeferredMedia);class SliderComponent extends HTMLElement{constructor(){if(super(),this.slider=this.querySelector('[id^="Slider-"]'),this.sliderItems=this.querySelectorAll('[id^="Slide-"]'),this.enableSliderLooping=!1,this.currentPageElement=this.querySelector(".slider-counter--current"),this.pageTotalElement=this.querySelector(".slider-counter--total"),this.prevButton=this.querySelector('button[name="previous"]'),this.nextButton=this.querySelector('button[name="next"]'),!this.slider||!this.nextButton)return;this.initPages(),new ResizeObserver(entries=>this.initPages()).observe(this.slider),this.slider.addEventListener("scroll",this.update.bind(this)),this.prevButton.addEventListener("click",this.onButtonClick.bind(this)),this.nextButton.addEventListener("click",this.onButtonClick.bind(this))}initPages(){this.sliderItemsToShow=Array.from(this.sliderItems).filter(element=>element.clientWidth>0),!(this.sliderItemsToShow.length<2)&&(this.sliderItemOffset=this.sliderItemsToShow[1].offsetLeft-this.sliderItemsToShow[0].offsetLeft,this.slidesPerPage=Math.floor((this.slider.clientWidth-this.sliderItemsToShow[0].offsetLeft)/this.sliderItemOffset),this.totalPages=this.sliderItemsToShow.length-this.slidesPerPage+1,this.update())}resetPages(){this.sliderItems=this.querySelectorAll('[id^="Slide-"]'),this.initPages()}update(){if(!this.slider||!this.nextButton)return;const previousPage=this.currentPage;this.currentPage=Math.round(this.slider.scrollLeft/this.sliderItemOffset)+1,this.currentPageElement&&this.pageTotalElement&&(this.currentPageElement.textContent=this.currentPage,this.pageTotalElement.textContent=this.totalPages),this.currentPage!=previousPage&&this.dispatchEvent(new CustomEvent("slideChanged",{detail:{currentPage:this.currentPage,currentElement:this.sliderItemsToShow[this.currentPage-1]}})),!this.enableSliderLooping&&(this.isSlideVisible(this.sliderItemsToShow[0])&&this.slider.scrollLeft===0?this.prevButton.setAttribute("disabled","disabled"):this.prevButton.removeAttribute("disabled"),this.isSlideVisible(this.sliderItemsToShow[this.sliderItemsToShow.length-1])?this.nextButton.setAttribute("disabled","disabled"):this.nextButton.removeAttribute("disabled"))}isSlideVisible(element,offset=0){const lastVisibleSlide=this.slider.clientWidth+this.slider.scrollLeft-offset;return element.offsetLeft+element.clientWidth<=lastVisibleSlide&&element.offsetLeft>=this.slider.scrollLeft}onButtonClick(event){event.preventDefault();const step=event.currentTarget.dataset.step||1;this.slideScrollPosition=event.currentTarget.name==="next"?this.slider.scrollLeft+step*this.sliderItemOffset:this.slider.scrollLeft-step*this.sliderItemOffset,this.setSlidePosition(this.slideScrollPosition)}setSlidePosition(position){this.slider.scrollTo({left:position})}}customElements.define("slider-component",SliderComponent);class VariantSelects extends HTMLElement{constructor(){super()}connectedCallback(){this.addEventListener("change",event=>{const target=this.getInputForEventTarget(event.target);this.updateSelectionMetadata(event),publish(PUB_SUB_EVENTS.optionValueSelectionChange,{data:{event,target,selectedOptionValues:this.selectedOptionValues}})})}updateSelectionMetadata({target}){const{value,tagName}=target;if(tagName==="SELECT"&&target.selectedOptions.length){Array.from(target.options).find(option=>option.getAttribute("selected")).removeAttribute("selected"),target.selectedOptions[0].setAttribute("selected","selected");const swatchValue=target.selectedOptions[0].dataset.optionSwatchValue,selectedDropdownSwatchValue=target.closest(".product-form__input").querySelector("[data-selected-value] > .swatch");if(!selectedDropdownSwatchValue)return;swatchValue?(selectedDropdownSwatchValue.style.setProperty("--swatch--background",swatchValue),selectedDropdownSwatchValue.classList.remove("announcement-110__swatch-unavailable")):(selectedDropdownSwatchValue.style.setProperty("--swatch--background","unset"),selectedDropdownSwatchValue.classList.add("announcement-110__swatch-unavailable")),selectedDropdownSwatchValue.style.setProperty("--swatch-focal-point",target.selectedOptions[0].dataset.optionSwatchFocalPoint||"unset")}else if(tagName==="INPUT"&&target.type==="radio"){const selectedSwatchValue=target.closest(".product-form__input").querySelector("[data-selected-value]");selectedSwatchValue&&(selectedSwatchValue.innerHTML=value)}}getInputForEventTarget(target){return target.tagName==="SELECT"?target.selectedOptions[0]:target}get selectedOptionValues(){return Array.from(this.querySelectorAll("select option[selected], fieldset input:checked")).map(({dataset})=>dataset.optionValueId)}}customElements.define("variant-selects",VariantSelects);class ProductRecommendations extends HTMLElement{observer=void 0;constructor(){super()}connectedCallback(){this.initializeRecommendations(this.dataset.productId)}initializeRecommendations(productId){this.observer?.unobserve(this),this.observer=new IntersectionObserver((entries,observer)=>{entries[0].isIntersecting&&(observer.unobserve(this),this.loadRecommendations(productId))},{rootMargin:"0px 0px 400px 0px"}),this.observer.observe(this)}loadRecommendations(productId){fetch(`${this.dataset.url}&product_id=${productId}&section_id=${this.dataset.sectionId}`).then(response=>response.text()).then(text=>{const html=document.createElement("div");html.innerHTML=text;const recommendations=html.querySelector("product-recommendations");recommendations?.innerHTML.trim().length&&(this.innerHTML=recommendations.innerHTML),!this.querySelector("slideshow-component")&&this.classList.contains("complementary-products")&&this.remove(),html.querySelector(".grid__item")&&this.classList.add("announcement-110__product-recommendations-loaded")}).catch(e=>{console.error(e)})}}customElements.define("product-recommendations",ProductRecommendations);class AccountIcon extends HTMLElement{constructor(){super(),this.icon=this.querySelector(".icon")}connectedCallback(){document.addEventListener("storefront:signincompleted",this.handleStorefrontSignInCompleted.bind(this))}handleStorefrontSignInCompleted(event){event?.detail?.avatar&&this.icon?.replaceWith(event.detail.avatar.cloneNode())}}customElements.define("account-icon",AccountIcon);class CartPerformance{static#metric_prefix="cart-performance";static createStartingMarker(benchmarkName){const metricName=`${CartPerformance.#metric_prefix}:${benchmarkName}`;return performance.mark(`${metricName}:start`)}static measureFromEvent(benchmarkName,event){const metricName=`${CartPerformance.#metric_prefix}:${benchmarkName}`,startMarker=performance.mark(`${metricName}:start`,{startTime:event.timeStamp}),endMarker=performance.mark(`${metricName}:end`);performance.measure(benchmarkName,`${metricName}:start`,`${metricName}:end`)}static measureFromMarker(benchmarkName,startMarker){const metricName=`${CartPerformance.#metric_prefix}:${benchmarkName}`,endMarker=performance.mark(`${metricName}:end`);performance.measure(benchmarkName,startMarker.name,`${metricName}:end`)}static measure(benchmarkName,callback){const metricName=`${CartPerformance.#metric_prefix}:${benchmarkName}`,startMarker=performance.mark(`${metricName}:start`);callback();const endMarker=performance.mark(`${metricName}:end`);performance.measure(benchmarkName,`${metricName}:start`,`${metricName}:end`)}}class SmoothScroll{constructor(){this.init()}init(){window.location.hash&&setTimeout(()=>{this.scrollToElement(window.location.hash)},100),document.addEventListener("click",e=>{const link=e.target.closest('a[href^="#"]');if(link&&link.getAttribute("href")!=="#"){e.preventDefault();const targetId=link.getAttribute("href");this.scrollToElement(targetId),history.pushState&&history.pushState(null,null,targetId)}}),window.addEventListener("popstate",()=>{window.location.hash&&this.scrollToElement(window.location.hash)})}scrollToElement(targetId){const targetElement=document.querySelector(targetId);if(targetElement){const headerOffset=this.getHeaderOffset(),offsetPosition=targetElement.getBoundingClientRect().top+window.pageYOffset-headerOffset;window.scrollTo({top:offsetPosition,behavior:"smooth"})}}getHeaderOffset(){const header=document.querySelector('header.site-header, .header, [data-section-type="header"]');return header&&(getComputedStyle(header).position==="fixed"||getComputedStyle(header).position==="sticky")?header.offsetHeight+20:20}static scrollTo(elementId){new SmoothScroll().scrollToElement(`#${elementId}`)}}document.addEventListener("DOMContentLoaded",()=>{new SmoothScroll}),window.SmoothScroll=SmoothScroll;
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- details-disclosure.js_7f3c16ed.js ---- */
class DetailsDisclosure extends HTMLElement{constructor(){super();this.mainDetailsToggle=this.querySelector('details');this.content=this.mainDetailsToggle.querySelector('summary').nextElementSibling;this.mainDetailsToggle.addEventListener('focusout',this.onFocusOut.bind(this));this.mainDetailsToggle.addEventListener('toggle',this.onToggle.bind(this))}
onFocusOut(){setTimeout(()=>{if(!this.contains(document.activeElement))this.close();})}
onToggle(){if(!this.animations)this.animations=this.content.getAnimations();if(this.mainDetailsToggle.hasAttribute('open')){this.animations.forEach((animation)=>animation.play())}else{this.animations.forEach((animation)=>animation.cancel())}}
close(){this.mainDetailsToggle.removeAttribute('open');this.mainDetailsToggle.querySelector('summary').setAttribute('aria-expanded',!1)}}
customElements.define('details-disclosure',DetailsDisclosure);class HeaderMenu extends DetailsDisclosure{constructor(){super();this.header=document.querySelector('.header-wrapper')}
onToggle(){if(!this.header)return;this.header.preventHide=this.mainDetailsToggle.open;if(document.documentElement.style.getPropertyValue('--header-bottom-position-desktop')!=='')return;document.documentElement.style.setProperty('--header-bottom-position-desktop',`${Math.floor(this.header.getBoundingClientRect().bottom)}px`)}}
customElements.define('header-menu',HeaderMenu)
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- details-modal.js_c3e5a350.js ---- */
class DetailsModal extends HTMLElement{constructor(){super(),this.detailsContainer=this.querySelector("details"),this.summaryToggle=this.querySelector("summary"),this.detailsContainer.addEventListener("keyup",event=>event.code.toUpperCase()==="ESCAPE"&&this.close()),this.summaryToggle.addEventListener("click",this.onSummaryClick.bind(this)),this.querySelector('button[type="button"]').addEventListener("click",this.close.bind(this)),this.summaryToggle.setAttribute("role","button")}isOpen(){return this.detailsContainer.hasAttribute("open")}onSummaryClick(event){event.preventDefault(),event.target.closest("details").hasAttribute("open")?this.close():this.open(event)}onBodyClick(event){(!this.contains(event.target)||event.target.classList.contains("modal-overlay"))&&this.close(!1)}open(event){this.onBodyClickEvent=this.onBodyClickEvent||this.onBodyClick.bind(this),event.target.closest("details").setAttribute("open",!0),document.body.addEventListener("click",this.onBodyClickEvent),document.body.classList.add("announcement-110__overflow-hidden"),trapFocus(this.detailsContainer.querySelector('[tabindex="-1"]'),this.detailsContainer.querySelector('input:not([type="hidden"])'))}close(focusToggle=!0){removeTrapFocus(focusToggle?this.summaryToggle:null),this.detailsContainer.removeAttribute("open"),document.body.removeEventListener("click",this.onBodyClickEvent),document.body.classList.remove("announcement-110__overflow-hidden")}}customElements.define("details-modal",DetailsModal);
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- search-form.js_af6e38af.js ---- */
class SearchForm extends HTMLElement{constructor(){super();this.input=this.querySelector('input[type="search"]');this.resetButton=this.querySelector('button[type="reset"]');if(this.input){this.input.form.addEventListener('reset',this.onFormReset.bind(this));this.input.addEventListener('input',debounce((event)=>{this.onChange(event)},300).bind(this))}}
toggleResetButton(){const resetIsHidden=this.resetButton.classList.contains('announcement-110__hidden');if(this.input.value.length>0&&resetIsHidden){this.resetButton.classList.remove('announcement-110__hidden')}else if(this.input.value.length===0&&!resetIsHidden){this.resetButton.classList.add('announcement-110__hidden')}}
onChange(){this.toggleResetButton()}
shouldResetForm(){return!document.querySelector('[aria-selected="true"] a')}
onFormReset(event){event.preventDefault();if(this.shouldResetForm()){this.input.value='';this.input.focus();this.toggleResetButton()}}}
customElements.define('search-form',SearchForm)
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 9 ---- */
var Shopify = window.Shopify = window.Shopify || {};
Shopify.shop = "df6jaw-2q.myshopify.com";
Shopify.locale = "en";
Shopify.currency = {"active":"USD","rate":"1.0"};
Shopify.country = "US";
Shopify.theme = {"name":"New - elixir-1-3-0 || OPTIMIZED 2.0","id":128720273490,"schema_name":"Elixir","schema_version":"1.4","theme_store_id":null,"role":"main"};
Shopify.theme.handle = "null";
Shopify.theme.style = {"id":null,"handle":null};
Shopify.cdnHost = "selenepets.whop.site/cdn";
Shopify.routes = Shopify.routes || {};
Shopify.routes.root = "/";
Shopify.shopJsCdnBaseUrl = "/_assets";
Shopify.SignInWithShop = Shopify.SignInWithShop || {};
Shopify.SignInWithShop.User = Shopify.SignInWithShop.User || {};
Shopify.SignInWithShop.User.recognized = false;
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 10 ---- */

  window.Shopify = window.Shopify || {};
  window.Shopify.SignInWithShop = window.Shopify.SignInWithShop || {};
  window.Shopify.SignInWithShop.assetMetrics = { sampleRate: 0.25 };
  window.Shopify.SignInWithShop.eligible = true;
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 11 ---- */

  window.Shopify = window.Shopify || {};
  if (!window.Shopify.featureAssets) window.Shopify.featureAssets = {};
  window.Shopify.featureAssets['shop-js'] = {"avatar":["modules/v2/loader.avatar.en.esm.js"],"checkout-modal":["modules/v2/loader.checkout-modal.en.esm.js"],"init-customer-accounts-sign-up":["modules/v2/loader.init-customer-accounts-sign-up.en.esm.js"],"init-customer-accounts":["modules/v2/loader.init-customer-accounts.en.esm.js"],"init-fed-cm":["modules/v2/loader.init-fed-cm.en.esm.js"],"init-shop-cart-sync":["modules/v2/loader.init-shop-cart-sync.en.esm.js"],"init-shop-email-lookup-coordinator":["modules/v2/loader.init-shop-email-lookup-coordinator.en.esm.js"],"init-shop-for-new-customer-accounts":["modules/v2/loader.init-shop-for-new-customer-accounts.en.esm.js"],"init-shop-user-recognition":["modules/v2/loader.init-shop-user-recognition.en.esm.js"],"init-windoid":["modules/v2/loader.init-windoid.en.esm.js"],"lead-capture":["modules/v2/loader.lead-capture.en.esm.js"],"listener":["modules/v2/loader.listener.en.esm.js"],"pay-button":["modules/v2/loader.pay-button.en.esm.js"],"payment-terms":["modules/v2/loader.payment-terms.en.esm.js"],"shop-button":["modules/v2/loader.shop-button.en.esm.js"],"shop-cart-sync":["modules/v2/loader.shop-cart-sync.en.esm.js"],"shop-cash-offers":["modules/v2/loader.shop-cash-offers.en.esm.js"],"shop-follow-button":["modules/v2/loader.shop-follow-button.en.esm.js"],"shop-login-button":["modules/v2/loader.shop-login-button.en.esm.js"],"shop-login":["modules/v2/loader.shop-login.en.esm.js"],"shop-toast-manager":["modules/v2/loader.shop-toast-manager.en.esm.js"],"shop-user-recognition":["modules/v2/loader.shop-user-recognition.en.esm.js"]};
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 12 ---- */
(function() {
  var isLoaded = false;
  function asyncLoad() {
    if (isLoaded) return;
    isLoaded = true;
    var urls = ["/_assets/_noop.js"];
    for (var i = 0; i < urls.length; i++) {
      var s = document.createElement('script');
      s.type = 'text/javascript';
      s.async = true;
      s.src = urls[i];
      var x = document.getElementsByTagName('script')[0];
      x.parentNode.insertBefore(s, x);
    }
  };
  if(window.attachEvent) {
    window.attachEvent('onload', asyncLoad);
  } else {
    window.addEventListener('load', asyncLoad, false);
  }
})();
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 13 ---- */

  window.Shopify = window.Shopify || {};
  window.Shopify.MCP = window.Shopify.MCP || {};
  window.Shopify.MCP.enabled = true;
  window.Shopify.MCP.shop = "df6jaw-2q.myshopify.com";
  window.Shopify.MCP.mcpEndpoint = "\/api\/mcp";
  window.Shopify.MCP.tools = [{"name":"search_shop_policies_and_faqs","description":"Used to get facts about the stores policies, products, or services.\nSome examples of questions you can ask are:\n  - What is your return policy?\n  - What is your shipping policy?\n  - What is your phone number?\n  - What are your hours of operation?\"\nSet policy_types to also get the store's written policies (full text and URL).\n","inputSchema":{"$schema":"https:\/\/json-schema.org\/draft\/2020-12\/schema","type":"object","properties":{"query":{"type":"string","description":"A natural language query."},"context":{"type":"string","description":"Additional information about the request such as user demographics, mood, location, or other relevant details that could help in tailoring the response appropriately."},"policy_types":{"type":"array","items":{"type":"string","enum":["refund","shipping","privacy","terms_of_service","terms_of_sale","subscription","legal_notice","contact"]},"description":"Policy kinds to fetch, chosen from the user's question — e.g. [\"refund\"] for returns\/exchanges\/damaged items, [\"contact\"] for phone\/hours\/address. Include every kind the question touches. Omit it to get only FAQ answers."}},"required":["query"]}}];
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 14 ---- */
var Shopify = window.Shopify = window.Shopify ||{};Shopify.PaymentButton=Shopify.PaymentButton||{isStorefrontPortableWallets:!0,init:function(){window.Shopify.PaymentButton.init=function(){};var t=document.createElement("script");t.src="/_assets/_noop.js",t.type="module",document.head.appendChild(t)}};
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 15 ---- */

  function portableWalletsHideBuyerConsent(e){var t=document.getElementById("shopify-buyer-consent"),n=document.getElementById("shopify-subscription-policy-button");t&&n&&(t.classList.add("announcement-110__hidden"),t.setAttribute("aria-hidden","true"),n.removeEventListener("click",e))}function portableWalletsShowBuyerConsent(e){var t=document.getElementById("shopify-buyer-consent"),n=document.getElementById("shopify-subscription-policy-button");t&&n&&(t.classList.remove("announcement-110__hidden"),t.removeAttribute("aria-hidden"),n.addEventListener("click",e))}window.Shopify?.PaymentButton&&(window.Shopify.PaymentButton.hideBuyerConsent=portableWalletsHideBuyerConsent,window.Shopify.PaymentButton.showBuyerConsent=portableWalletsShowBuyerConsent);
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- sel-2-scroll-target.js_ccc5d133.js ---- */
(function(){"use strict";var FALLBACKS=["#sel-2-product-selector","[data-sel-2-product-selector]"],EXTRA_GAP=56;function normalizeId(raw){return String(raw||"").trim().replace(/^#/,"")}function resolveTarget(raw){var value=String(raw||"").trim();if(!value||value==="#")return null;if(value.charAt(0)==="#"||value.charAt(0)==="."||value.charAt(0)==="[")try{var bySelector=document.querySelector(value);if(bySelector)return bySelector}catch(err){}var id=normalizeId(value);if(id){var byId=document.getElementById(id);if(byId)return byId}var i;for(i=0;i<FALLBACKS.length;i+=1){var fallback=document.querySelector(FALLBACKS[i]);if(fallback)return fallback}return null}function getStickyOffset(){var sticky=document.querySelector(".sel-2-header--sticky, [data-sel-2-header].sel-2-header--sticky");return sticky?Math.ceil(sticky.getBoundingClientRect().height)+EXTRA_GAP:window.matchMedia("(max-width: 749px)").matches?72+EXTRA_GAP:88+EXTRA_GAP}function scrollToWithOffset(target){var offset=getStickyOffset(),top=target.getBoundingClientRect().top+window.pageYOffset-offset;window.scrollTo({top:Math.max(0,top),behavior:"smooth"}),target.style.scrollMarginTop=offset+"px"}document.addEventListener("click",function(e){var link=e.target.closest('body.sel-2-main-layout #MainContent a[data-scroll-target], body.sel-2-main-layout #MainContent a[class*="__cta"][href^="#"]');if(link){var raw=link.getAttribute("data-scroll-target")||link.getAttribute("href")||"";if(!(!raw||raw==="#"||raw.indexOf("http")===0)&&!(raw.charAt(0)!=="#"&&raw.charAt(0)!=="."&&raw.indexOf("sel-2-")!==0)){var target=resolveTarget(raw);target&&(e.preventDefault(),e.stopPropagation(),scrollToWithOffset(target))}}},!0)})();
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- typography-settings.js_d93c9002.js ---- */
document.addEventListener('DOMContentLoaded',function(){applyTypographySettings();applyColorSettings()});function applyTypographySettings(){let headingFont=document.documentElement.style.getPropertyValue('--font-heading-family')||"'Inter', sans-serif";let bodyFont=document.documentElement.style.getPropertyValue('--font-body-family')||"'Inter', sans-serif";headingFont=cleanFontFamily(headingFont);bodyFont=cleanFontFamily(bodyFont);const headingScale=parseInt(document.documentElement.getAttribute('data-heading-scale')||100)/100;const bodyScale=parseInt(document.documentElement.getAttribute('data-body-scale')||100)/100;const headingLetterSpacing=document.documentElement.getAttribute('data-heading-letter-spacing')||'-0.3';const bodyLetterSpacing=document.documentElement.getAttribute('data-body-letter-spacing')||'-0.3';const buttonTextCase=document.documentElement.getAttribute('data-button-text-case')||'uppercase';const fontWeightRegular=document.documentElement.getAttribute('data-font-weight-regular')||'400';const fontWeightSemibold=document.documentElement.getAttribute('data-font-weight-semibold')||'600';const fontWeightBold=document.documentElement.getAttribute('data-font-weight-bold')||'700';document.documentElement.style.setProperty('--font-body',bodyFont);document.documentElement.style.setProperty('--font-heading',headingFont);const headingLetterSpacingValue=`${headingLetterSpacing}px`;const bodyLetterSpacingValue=`${bodyLetterSpacing}px`;document.documentElement.style.setProperty('--letter-spacing-heading',headingLetterSpacingValue);document.documentElement.style.setProperty('--letter-spacing-body',bodyLetterSpacingValue);document.documentElement.style.setProperty('--font-weight-regular',fontWeightRegular);document.documentElement.style.setProperty('--font-weight-semibold',fontWeightSemibold);document.documentElement.style.setProperty('--font-weight-bold',fontWeightBold);const fontSizeBases={h1:{min:32,max:48},h2:{min:28,max:40},h3:{min:24,max:32},h4:{min:20,max:24},h5:{min:18,max:20},h6:{min:16,max:18},bodyLarge:{min:18,max:20},body:{min:16,max:16},bodySmall:{min:14,max:14},caption:{min:12,max:12}};Object.keys(fontSizeBases).forEach(key=>{if(key.startsWith('h')){const base=fontSizeBases[key];const minSize=Math.round(base.min*headingScale);const maxSize=Math.round(base.max*headingScale);document.documentElement.style.setProperty(`--min-font-size-${key}`,`${minSize}px`);document.documentElement.style.setProperty(`--max-font-size-${key}`,`${maxSize}px`);document.documentElement.style.setProperty(`--font-size-${key}`,`calc(${minSize}px + (${maxSize} - ${minSize}) * ((100vw - 375px) / (1440 - 375)))`)}});['bodyLarge','body','bodySmall','caption'].forEach(key=>{const base=fontSizeBases[key];const minSize=Math.round(base.min*bodyScale);const maxSize=Math.round(base.max*bodyScale);const cssKey=key.replace(/([A-Z])/g,'-$1').toLowerCase();document.documentElement.style.setProperty(`--font-size-${cssKey}`,`${minSize}px`)});document.documentElement.style.setProperty('--button-text-transform',buttonTextCase);document.body.classList.add('announcement-110__typography-settings-applied');applyFontWeightOverrides()}
function cleanFontFamily(fontFamily){return fontFamily.replace(/_n\d+/g,'')}
function applyFontWeightOverrides(){const existingStyle=document.getElementById('font-weight-overrides');if(existingStyle){existingStyle.remove()}
const style=document.createElement('style');style.id='font-weight-overrides';style.textContent=`
    /* Regular weight elements */
    body, p, div, input, textarea, select {
      font-weight: var(--font-weight-regular) !important;
    }
    
    /* Semi-bold elements */
    h3, h4, h5, h6, th, .semi-bold {
      font-weight: var(--font-weight-semibold) !important;
    }
    
    /* Bold elements */
    h1, h2, strong, b, .bold, .heading, .btn--primary, .btn--secondary {
      font-weight: var(--font-weight-bold) !important;
    }
  `;document.head.appendChild(style)}
function applyColorSettings(){const textColor=document.documentElement.getAttribute('data-global-text-color')||'#000000';const mainAccent=document.documentElement.getAttribute('data-global-main-accent')||'#ef4a65';const lightAccent=document.documentElement.getAttribute('data-global-light-accent')||'#ffeaee';document.documentElement.style.setProperty('--color-text',textColor);document.documentElement.style.setProperty('--color-main-accent',mainAccent);document.documentElement.style.setProperty('--color-light-accent',lightAccent);document.body.classList.add('announcement-110__global-colors-applied')}
function updateTypographySetting(settingName,value){document.documentElement.setAttribute(`data-${settingName}`,value);applyTypographySettings()}
function updateColorSetting(settingName,value){document.documentElement.setAttribute(`data-${settingName}`,value);applyColorSettings()}
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 18 ---- */

  // Set theme settings data attributes on the root element
  document.documentElement.setAttribute('data-heading-scale', '100');
  document.documentElement.setAttribute('data-body-scale', '100');
  document.documentElement.setAttribute('data-heading-letter-spacing', '-0.2');
  document.documentElement.setAttribute('data-body-letter-spacing', '-0.3');
  document.documentElement.setAttribute('data-button-text-case', '');
  document.documentElement.setAttribute('data-button-radius', '10');
  document.documentElement.setAttribute('data-apply-button-radius-to-all', 'true');
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 19 ---- */

document.addEventListener('DOMContentLoaded', function() {
  // Get theme settings
  const enableBoxShadow = true;
  const shadowIntensity = 2;
  const enableGradient = false;
  const enableGradientShine = true;
  
  // If neither effect is enabled, exit early
  if (!enableBoxShadow && !enableGradient) {
    return;
  }
  
  // Debug logging
  console.log('Enhanced Button Effects:', {
    enableBoxShadow: enableBoxShadow,
    shadowIntensity: shadowIntensity,
    enableGradient: enableGradient,
    enableGradientShine: enableGradientShine
  });
  
  // Define button selectors that should receive enhanced effects
  const buttonSelectors = [
    '.button-global-style',
    '.use-global-button-styling',
    '.button',
    '.btn',
    'button[type="submit"]',
    'input[type="submit"]',
    '.product-form__submit',
    '.shop-add-to-cart-button',
    '.cart__checkout-button',
    '.contact-button',
    '.contact__button button',
    '.button--primary',
    '.claim-button',
    '.newsletter-form__button',
    '.field__button',
    '.theme-button',
    '.guarantee-section__cta',
    '.custom-hero__button'
  ];
  
  // Function to apply effects to buttons
  function applyButtonEffects() {
    buttonSelectors.forEach(selector => {
      const buttons = document.querySelectorAll(selector);
              buttons.forEach(button => {
         // Skip buttons that explicitly opt out or cart remove buttons
         // Cart remove buttons should remain simple and subtle
          if (button.classList.contains('button-section-override') || 
             button.classList.contains('no-enhanced-effects') ||
             button.classList.contains('cart-remove-button') ||
             button.classList.contains('button--tertiary') ||
             button.classList.contains('disable-global-button-styling')) {
            return;
          }
        
        // Apply box shadow effect if enabled
        if (enableBoxShadow) {
          button.classList.add('announcement-110__button-box-shadow');
          button.classList.add(`intensity-${shadowIntensity}`);
          // console.log('Applied box shadow effect to:', button, 'with intensity:', shadowIntensity);
        }
        
        // Apply gradient effect if enabled
        if (enableGradient) {
          button.classList.add('announcement-110__button-gradient-effect');
          
          // Apply shine effect conditionally
          if (enableGradientShine) {
            button.classList.add('announcement-110__gradient-shine-enabled');
          } else {
            button.classList.remove('announcement-110__gradient-shine-enabled');
          }
          // console.log('Applied gradient effect to:', button, 'with shine:', enableGradientShine);
        }
      });
    });
  }
  
  // Apply effects immediately
  applyButtonEffects();
  
  // Re-apply effects when new content is loaded (for AJAX/dynamic content)
  const observer = new MutationObserver(function(mutations) {
    let shouldReapply = false;
    mutations.forEach(function(mutation) {
      mutation.addedNodes.forEach(function(node) {
        if (node.nodeType === 1) { // Element node
          // Check if the added node contains buttons
          if (node.querySelector && buttonSelectors.some(selector => node.querySelector(selector))) {
            shouldReapply = true;
          }
          // Check if the added node itself is a button
          if (buttonSelectors.some(selector => node.matches && node.matches(selector))) {
            shouldReapply = true;
          }
        }
      });
    });
    
    if (shouldReapply) {
      setTimeout(applyButtonEffects, 50); // Small delay to ensure DOM is ready
    }
  });
  
  // Start observing
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
});
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- localization-form.js_0c2d661e.js ---- */
customElements.get("localization-form")||customElements.define("localization-form",class extends HTMLElement{constructor(){super(),this.mql=window.matchMedia("(min-width: 750px)"),this.header=document.querySelector(".header-wrapper"),this.elements={input:this.querySelector('input[name="locale_code"], input[name="country_code"]'),button:this.querySelector("button.localization-form__select"),panel:this.querySelector(".disclosure__list-wrapper"),search:this.querySelector('input[name="country_filter"]'),closeButton:this.querySelector(".country-selector__close-button"),resetButton:this.querySelector(".country-filter__reset-button"),searchIcon:this.querySelector(".country-filter__search-icon"),liveRegion:this.querySelector("#sr-country-search-results")},this.addEventListener("keyup",this.onContainerKeyUp.bind(this)),this.addEventListener("keydown",this.onContainerKeyDown.bind(this)),this.addEventListener("focusout",this.closeSelector.bind(this)),this.elements.button.addEventListener("click",this.openSelector.bind(this)),this.elements.search&&(this.elements.search.addEventListener("keyup",this.filterCountries.bind(this)),this.elements.search.addEventListener("focus",this.onSearchFocus.bind(this)),this.elements.search.addEventListener("blur",this.onSearchBlur.bind(this)),this.elements.search.addEventListener("keydown",this.onSearchKeyDown.bind(this))),this.elements.closeButton&&this.elements.closeButton.addEventListener("click",this.hidePanel.bind(this)),this.elements.resetButton&&(this.elements.resetButton.addEventListener("click",this.resetFilter.bind(this)),this.elements.resetButton.addEventListener("mousedown",event=>event.preventDefault())),this.querySelectorAll("a").forEach(item=>item.addEventListener("click",this.onItemClick.bind(this)))}hidePanel(){this.elements.button.setAttribute("aria-expanded","false"),this.elements.panel.setAttribute("hidden",!0),this.elements.search&&(this.elements.search.value="",this.filterCountries(),this.elements.search.setAttribute("aria-activedescendant","")),document.body.classList.remove("announcement-110__overflow-hidden-mobile"),document.querySelector(".menu-drawer").classList.remove("announcement-110__country-selector-open"),this.header.preventHide=!1}onContainerKeyDown(event){const focusableItems=Array.from(this.querySelectorAll("a")).filter(item=>!item.parentElement.classList.contains("announcement-110__hidden"));let focusedItemIndex=focusableItems.findIndex(item=>item===document.activeElement),itemToFocus;switch(event.code.toUpperCase()){case"ARROWUP":event.preventDefault(),itemToFocus=focusedItemIndex>0?focusableItems[focusedItemIndex-1]:focusableItems[focusableItems.length-1],itemToFocus.focus();break;case"ARROWDOWN":event.preventDefault(),itemToFocus=focusedItemIndex<focusableItems.length-1?focusableItems[focusedItemIndex+1]:focusableItems[0],itemToFocus.focus();break}this.elements.search&&setTimeout(()=>{focusedItemIndex=focusableItems.findIndex(item=>item===document.activeElement),focusedItemIndex>-1?this.elements.search.setAttribute("aria-activedescendant",focusableItems[focusedItemIndex].id):this.elements.search.setAttribute("aria-activedescendant","")})}onContainerKeyUp(event){switch(event.preventDefault(),event.code.toUpperCase()){case"ESCAPE":if(this.elements.button.getAttribute("aria-expanded")=="false")return;this.hidePanel(),event.stopPropagation(),this.elements.button.focus();break;case"SPACE":if(this.elements.button.getAttribute("aria-expanded")=="true")return;this.openSelector();break}}onItemClick(event){event.preventDefault();const form=this.querySelector("form");this.elements.input.value=event.currentTarget.dataset.value,form&&form.submit()}openSelector(){this.elements.button.focus(),this.elements.panel.toggleAttribute("hidden"),this.elements.button.setAttribute("aria-expanded",(this.elements.button.getAttribute("aria-expanded")==="false").toString()),document.body.classList.contains("overflow-hidden-tablet")||document.body.classList.add("announcement-110__overflow-hidden-mobile"),this.elements.search&&this.mql.matches&&this.elements.search.focus(),this.hasAttribute("data-prevent-hide")&&(this.header.preventHide=!0),document.querySelector(".menu-drawer").classList.add("announcement-110__country-selector-open")}closeSelector(event){(event.target.classList.contains("country-selector__overlay")||!this.contains(event.target)||!this.contains(event.relatedTarget))&&this.hidePanel()}normalizeString(str){return str.normalize("NFD").replace(/\p{Diacritic}/gu,"").toLowerCase()}filterCountries(){const searchValue=this.normalizeString(this.elements.search.value),popularCountries=this.querySelector(".popular-countries"),allCountries=this.querySelectorAll("a");let visibleCountries=allCountries.length;this.elements.resetButton.classList.toggle("announcement-110__hidden",!searchValue),popularCountries&&popularCountries.classList.toggle("announcement-110__hidden",searchValue),allCountries.forEach(item=>{this.normalizeString(item.querySelector(".country").textContent).indexOf(searchValue)>-1?(item.parentElement.classList.remove("announcement-110__hidden"),visibleCountries++):(item.parentElement.classList.add("announcement-110__hidden"),visibleCountries--)}),this.elements.liveRegion&&(this.elements.liveRegion.innerHTML=window.accessibilityStrings.countrySelectorSearchCount.replace("[count]",visibleCountries)),this.querySelector(".country-selector").scrollTop=0,this.querySelector(".country-selector__list").scrollTop=0}resetFilter(event){event.stopPropagation(),this.elements.search.value="",this.filterCountries(),this.elements.search.focus()}onSearchFocus(){this.elements.searchIcon.classList.add("announcement-110__country-filter-search-icon-hidden")}onSearchBlur(){this.elements.search.value||this.elements.searchIcon.classList.remove("announcement-110__country-filter-search-icon-hidden")}onSearchKeyDown(event){event.code.toUpperCase()==="ENTER"&&event.preventDefault()}});
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- cart-function.js_7d4e3b45.js ---- */
if(Shopify.designMode){let validateLicense2=function(licenseKey,shop){if(!licenseKey||licenseKey==="null"||licenseKey==="undefined"||licenseKey===""){showInvalidLicense2("No license key provided");return}const licenseStorageKey=`licenseInfo_${shop}`,storedLicenseData=localStorage.getItem(licenseStorageKey),licenseInfo=storedLicenseData?JSON.parse(storedLicenseData):null;if(licenseInfo&&licenseInfo.key===licenseKey&&licenseInfo.status==="active"&&licenseInfo.validatedAt){const lastValidated=new Date(licenseInfo.validatedAt);if((new Date-lastValidated)/(1e3*60*60)<24){const existingOverlay=document.getElementById("license-error-overlay");existingOverlay&&existingOverlay.remove(),document.body.style.overflow="auto";return}}showLoadingState2("Validating license..."),fetch(`https://elixir-api-ypyufwpzza-uc.a.run.app/api/licenses?action=verify&licenseKey=${encodeURIComponent(licenseKey)}&shop=${encodeURIComponent(shop)}`,{method:"GET",headers:{"Content-Type":"application/json"}}).then(response=>response.json()).then(data=>{if(removeLoadingState2(),data.status==="success"&&data.isValid){localStorage.setItem(licenseStorageKey,JSON.stringify({key:licenseKey,status:"active",data:data.data,validatedAt:new Date().toISOString()}));const existingOverlay=document.getElementById("license-error-overlay");existingOverlay&&existingOverlay.remove(),document.body.style.overflow="auto"}else localStorage.removeItem(licenseStorageKey),showInvalidLicense2(data.message||"Invalid license key provided")}).catch(error=>{if(removeLoadingState2(),console.error("License validation error:",error),licenseInfo&&licenseInfo.validatedAt){const lastValidated=new Date(licenseInfo.validatedAt);if((new Date-lastValidated)/(1e3*60*60)<24){showCachedLicenseWarning2();return}}showInvalidLicense2("License check failed. Please try again later.")})},showCachedLicenseWarning2=function(){const notification=document.createElement("div");notification.id="license-cache-notification",notification.style.position="fixed",notification.style.top="20px",notification.style.right="20px",notification.style.background="#f39c12",notification.style.color="white",notification.style.padding="10px 15px",notification.style.borderRadius="4px",notification.style.fontSize="14px",notification.style.zIndex="1001",notification.style.fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif",notification.textContent="Using cached license data (server unavailable)",document.body.appendChild(notification),setTimeout(()=>{notification.parentNode&&notification.remove()},5e3)},showLoadingState2=function(message="Loading..."){const loadingOverlay=document.createElement("div");loadingOverlay.id="license-loading-overlay",loadingOverlay.style.position="fixed",loadingOverlay.style.top="0",loadingOverlay.style.left="0",loadingOverlay.style.width="100%",loadingOverlay.style.height="100%",loadingOverlay.style.backgroundColor="rgba(0,0,0,0.5)",loadingOverlay.style.zIndex="1000",loadingOverlay.style.display="flex",loadingOverlay.style.justifyContent="center",loadingOverlay.style.alignItems="center",loadingOverlay.style.flexDirection="column";const spinner=document.createElement("div");spinner.style.border="4px solid #f3f3f3",spinner.style.borderTop="4px solid #3498db",spinner.style.borderRadius="50%",spinner.style.width="40px",spinner.style.height="40px",spinner.style.animation="spin 1s linear infinite",spinner.style.marginBottom="15px";const messageDiv=document.createElement("div");messageDiv.style.color="white",messageDiv.style.fontSize="16px",messageDiv.style.fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif",messageDiv.textContent=message;const style=document.createElement("style");style.textContent=`
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `,document.head.appendChild(style),loadingOverlay.appendChild(spinner),loadingOverlay.appendChild(messageDiv),document.body.appendChild(loadingOverlay),document.body.style.overflow="hidden"},removeLoadingState2=function(){const loadingOverlay=document.getElementById("license-loading-overlay");loadingOverlay&&loadingOverlay.remove()},showInvalidLicense2=function(message){removeLoadingState2();const existingOverlay=document.getElementById("license-error-overlay");existingOverlay&&existingOverlay.remove();const overlay=document.createElement("div");overlay.id="license-error-overlay",overlay.style.position="fixed",overlay.style.top="0",overlay.style.left="0",overlay.style.width="100vw",overlay.style.height="100vh",overlay.style.backgroundColor="#ffffff",overlay.style.zIndex="999999",overlay.style.display="flex",overlay.style.justifyContent="center",overlay.style.alignItems="center",overlay.style.flexDirection="column",overlay.style.textAlign="center",overlay.style.pointerEvents="auto",overlay.style.fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif";const heading=document.createElement("h1");heading.textContent="\u{1F6AB} License Required",heading.style.color="#e74c3c",heading.style.fontSize="28px",heading.style.marginBottom="20px";const messageP=document.createElement("p");messageP.innerHTML=`${message}.<br><br>Please enter a valid license key in <strong>Theme Settings \u2192 License</strong> to unlock access.`,messageP.style.color="#333",messageP.style.fontSize="18px",messageP.style.lineHeight="1.6",messageP.style.maxWidth="600px",overlay.appendChild(heading),overlay.appendChild(messageP),document.body.appendChild(overlay),document.body.style.overflow="hidden",overlay.addEventListener("click",e=>{e.preventDefault(),e.stopPropagation()})};var validateLicense=validateLicense2,showCachedLicenseWarning=showCachedLicenseWarning2,showLoadingState=showLoadingState2,removeLoadingState=removeLoadingState2,showInvalidLicense=showInvalidLicense2;validateLicense2(Shopify.license_key,Shopify.shop)}
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 22 ---- */

        if (Shopify.designMode) {
          document.documentElement.classList.add('announcement-110__shopify-design-mode');
        }
        var free_shipping_price = 9000;
  
  
        // free gift variables
        var relyOnProductId = ""
        var freeGift1 = "0"
        var freeGift2 = "0"
        var freeGift3 = "0"
        var freeGift4 = "0"
        var freeGift5 = "0"
        var freeGift6 = "0"
        var freeGift7 = "0"
        var freeGift8 = "0"
        var freeGift9 = "0"
        var freeGift10 = "0"
  
        var freeGiftProductIds = [freeGift1, freeGift2, freeGift3, freeGift4, freeGift5, freeGift6, freeGift7, freeGift8, freeGift9, freeGift10].filter((gift) => gift != '0')
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- custom.js_316a3dd9.js ---- */
$(document).ready(function(){const amountFreeProduct=document.querySelector("[data-treshold-product]")?document.querySelector("[data-treshold-product]").getAttribute("data-treshold-product"):null;var cart_total=$(".gb-totals-total-value").first().text();amountFreeProduct>0&&show_progress_bar&&(setTimeout(function(){var cart_total2=$(".gb-totals-total-value").first().text();cart_total2>=amountFreeProduct?$(".cart-item").hasClass("gb-find-remove-product")?console.log("Free product already in cart"):(console.log("Adding free product"),$(".gb-free-product-trigger").trigger("click")):(console.log("Removing free product - under threshold"),$(".gb-remove-product").trigger("click"))},3e3),$("body").on("click",".gb-sumbit-free",function(){setTimeout(function(){cart_total>=amountFreeProduct?$(".cart-item").hasClass("gb-find-remove-product")||$(".gb-free-product-trigger").trigger("click"):$(".gb-remove-product").trigger("click")},3e3)})),$("body").on("click",".gb-shipping-protection-button label.switch",async e=>{if(e.target.tagName=="INPUT")return;const curElem=document.querySelector(".gb-shipping-protection-button label.switch"),curInputElem=document.querySelector(".gb-shipping-protection-button label.switch input"),spinAnim=document.querySelector(".gb-shipping-protection-button .spin-animation"),checkElem=document.querySelector(".gb-shipping-protection-button .complete-check");if(curElem.classList.contains("announcement-110__unchecked")&&!curInputElem.checked){if(spinAnim.style.display=="block"||curInputElem.checked)return;const form=document.querySelector("form.shipping-protection-form"),formData=new FormData(form);if(!formData.get("id")){console.error("There is no shipping protection product selected. Please select the shipping product in the global theme settings");return}spinAnim.style.display="block";try{(await fetch(routes.cart_add_url,{method:"POST",body:formData,headers:{Accept:"application/json","X-Requested-With":"XMLHttpRequest"}})).ok&&(spinAnim.style.display="none",checkElem.style.display="block")}catch(err){console.error("error at shipping protection form submission",err)}fetch(routes.cart_url+"?view=drawer").then(response=>response.text()).then(html=>{const cartDrawer=document.querySelector("#CartDrawer"),newCartDrawer=parser.parseFromString(html,"text/html").querySelector("#CartDrawer");cartDrawer&&newCartDrawer&&updateCartDrawer(cartDrawer,newCartDrawer,!0,()=>{curElem.classList.remove("announcement-110__unchecked"),curElem.classList.add("announcement-110__checked"),curInputElem.checked=!0})}).catch(_err=>{curElem.classList.remove("announcement-110__unchecked"),curElem.classList.add("announcement-110__checked"),curInputElem.checked=!0})}else if(curElem.classList.contains("announcement-110__checked")&&curInputElem.checked){checkElem.style.display="none";const cartDrawer=document.querySelector("#CartDrawer"),removeButton=cartDrawer.querySelector(`cart-remove-button[data-id="${shippingProductId}"]`),shippingItemIndex=removeButton?.dataset.index;if(!removeButton||!shippingItemIndex)return;const cartItems=cartDrawer.querySelector("cart-items")||cartDrawer.querySelector("cart-drawer-items"),event=new CustomEvent("remove-shipping-protection",{detail:null});cartItems.updateQuantity(shippingItemIndex,0,event,"","",()=>{curElem.classList.remove("announcement-110__checked"),curElem.classList.add("announcement-110__unchecked"),curInputElem.removeAttribute("checked")})}}),$("body").on("change",".gb-change-variant_id",function(){var id_change=$(this).find(":selected").attr("data-variant-id");if(!id_change){console.error("No data-variant-id found on selected option");return}$(this).closest(".gb-get-main-freq-pro").find(".product-variant-id").val(id_change)})}),document.addEventListener("change",function(e){if(e.target.matches(".cart-drawer .gbfrequently-bought-with-main-whole .select__select")){const parentBlock=e.target.closest(".gb-get-main-freq-pro");if(!parentBlock){console.log("Error: Could not find parent block");return}const allValues=Array.from(parentBlock.querySelectorAll(".select__select")).map(sel=>sel.value).join(" / "),variantSelect=parentBlock.querySelector('[name="variants"]');if(!variantSelect){console.log("Error: Could not find variant selector");return}const matchedOption=Array.from(variantSelect.options).find(option=>option.text.includes(allValues)),idInput=parentBlock.querySelector('[name="id"]');if(!idInput){console.log("Error: Could not find id input field");return}matchedOption?(console.log("Matched variant option value:",matchedOption.value),idInput.value=matchedOption.value,console.log("Set ID input value to:",idInput.value)):console.log("No matching variant found for:",allValues)}}),document.addEventListener("submit",function(e){if(e.target.action&&e.target.action.includes("/cart/add")){const idInput=e.target.querySelector('[name="id"]');if(!idInput||!idInput.value)return console.log("Preventing submission - missing id parameter"),e.preventDefault(),!1}}),$(document).ready(function(){$(".cart-item .quantity__button, .cart-item .quantity__input").on("click change input",function(){const cartItem=$(this).closest(".cart-item"),variantId=$(this).closest(".quantity-input").find(".quantity__input").data("quantity-variant-id");if($(this).closest("form").length>0){let idInput=$(this).closest("form").find('input[name="id"]');idInput.length===0&&variantId?(console.log("Adding missing ID input to cart form"),$("<input>").attr({type:"hidden",name:"id",value:variantId}).appendTo($(this).closest("form"))):idInput.length>0&&variantId&&idInput.val(variantId)}}),$("#CartDrawer-Checkout").on("click",function(e){const form=$("#CartDrawer-Form");if(form.length===0)return;const cartItems=form.find(".cart-item");if(cartItems.length===0)return console.log("No items in cart, preventing checkout"),e.preventDefault(),!1;console.log("Cart checkout with",cartItems.length,"items")}),$(document).on("keydown",".quantity__input",function(e){(e.key==="Enter"||e.keyCode===13)&&(e.preventDefault(),$(this).trigger("blur"))})}),$(document).ready(function(){$(".gbfrequently-bought-with-main-whole button, .gbfrequently-bought-with-main-whole .gb-sumbit-free, .gb-free-product-trigger, .gb-product-shipping-protection-product-tirgger, .gb-product-sticky-add-to-cart-form").on("click",function(e){const parentBlock=$(this).closest(".gb-get-main-freq-pro, form");if(!parentBlock){console.error("Could not find parent block for frequently bought product");return}let productId=null;const idInput=parentBlock.find('input[name="id"]');if(idInput.length>0&&idInput.val())productId=idInput.val();else if(parentBlock.find(".gb-change-variant_id").length>0){const selectedOption=parentBlock.find(".gb-change-variant_id option:selected");selectedOption.length>0&&(productId=selectedOption.data("variant-id"))}else parentBlock.find(".product-variant-id").length>0?productId=parentBlock.find(".product-variant-id").val():$(this).data("variant-id")&&(productId=$(this).data("variant-id"));if(console.log("Frequently bought product add to cart - ID:",productId),this.classList.contains("gb-free-product-trigger")&&!show_progress_bar)return;if(!productId)return console.error("Missing product ID for frequently bought product"),e.preventDefault(),!1;idInput.length===0?(console.log("Adding missing ID input to frequently bought product form"),$("<input>").attr({type:"hidden",name:"id",value:productId}).appendTo(parentBlock)):idInput.val(productId);let quantityInput=parentBlock.find('input[name="quantity"]');quantityInput.length===0?(console.log("Adding default quantity input to frequently bought product form"),$("<input>").attr({type:"hidden",name:"quantity",value:1}).appendTo(parentBlock)):(!quantityInput.val()||quantityInput.val()<1)&&quantityInput.val(1)})});
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- loop-widget.js_f7534dcf.js ---- */
"use strict";const APP_ID="5284869",CREATE_BUNDLE_TRANSACTION_API="https://api-service.loopwork.co/bundleTransaction",FILTER_BUNDLE_SP_API="https://apiv2.loopwork.co/bundleStorefront/filterBundleSellingPlanIds",GET_PRODUCT_BUNDLE_DATA_API="https://apiv2.loopwork.co/bundleStorefront/getChildVariants?id=",PRODUCT_QUANTITY_SELECTOR=".quantity__input",GET_PREPAID_SELLING_PLAN_DATA_URL="https://api.loopwork.co/api/merchant/sellingPlanGroups/sellingPlansWithDetails?shopifyIds=",productDataClass="loopProductQuickJson",loopSubscriptionContainerId="loop-subscription-container",oneTimePurchaseOptionClass="loop-one-time-purchase-option",subscriptionGroupClass="loop-subscription-group",purchaseOptionName="loop_purchase_option",sellingPlanSelectorClass="loop-selling-plan-selector",useCompareAtPrice=!0,myShopifyDomain=window.Shopify.shop,baseUrl=`${APP_ID==="5186329"?"https://staging-cdn.loopwork.co":"https://cdn.loopwork.co"}/${myShopifyDomain}`;async function initLoopWidget(productId){try{log(`start application: ${productId}`);const productData=getLoopProductData(productId);setupLoopDomListeners(productId),initializeWindowLoopProps();const loopSellingPlanGroups=getLoopSellingPlanGroups(productData?.selling_plan_groups);productData.selling_plan_groups=loopSellingPlanGroups;const loopProductVariants=getLoopProductVariants(productData.variants,loopSellingPlanGroups);productData.variants=loopProductVariants,window.loopProps[productId]={product:productData},generateLoopWidgetVariantSPMaps(productId),await fetchStoreJson(productId),await setLoopUIProperties(Shopify.shop),await processLoopBundleProduct(productId),await getLoopBundleSpgs(productId),showSellingPlanFieldsetLoop(productId),showLoopPurchaseOptionsLabel(productId),initializeLoopUI(productData),listenLoopCustomEvent(),hideDifferentVariantSellingPlansLoop(productData),displayLoopWidget(productId),observeFormChangesLoop(productData)}catch(error){logError(error)}}function widgetLogger(message,...additionalData){console.log("%cLoop Widget: "+message,"background-color: #7D41FF; color: #FFFFFF; padding: 2px;",...additionalData)}function setupLoopDomListeners(productId){log(`setup dom listeners for ${productId}`);const parentContainer=getLoopSubscriptionContainer(productId),oneTimeOptions=parentContainer.querySelectorAll(`.${oneTimePurchaseOptionClass}`),sellingPlanGroupOptions=parentContainer.querySelectorAll(`.${subscriptionGroupClass}`),purchaseOptions=parentContainer.querySelectorAll(`input[name=${purchaseOptionName}]`),deliveryOptions=parentContainer.querySelectorAll(`.${sellingPlanSelectorClass}`);for(const option of oneTimeOptions)option.addEventListener("click",clickOnSellingPlanGroupContainerLoop);for(const option of sellingPlanGroupOptions)option.addEventListener("click",clickOnSellingPlanGroupContainerLoop);for(const option of purchaseOptions)option.addEventListener("click",changeInSellingPlanGroupLoop);for(const option of deliveryOptions)option.addEventListener("change",changeInDeliveryOptionLoop);log(`setup dom listeners complete for ${productId}`)}function initializeWindowLoopProps(){window.loopProps||(window.loopProps={})}function getLoopSellingPlanGroups(sellingPlanGroups){return Array.isArray(sellingPlanGroups)?sellingPlanGroups.filter(s=>s.app_id===APP_ID):[]}function getLoopProductVariants(variants,loopSellingPlanGroups){const loopSpgSet=new Set(loopSellingPlanGroups.map(s=>s.id));return variants.map(v=>({...v,selling_plan_allocations:v.selling_plan_allocations.filter(s=>loopSpgSet.has(s.selling_plan_group_id))}))}const isCacheExpired=timestamp=>!timestamp||Date.now()-timestamp>36e5;function generateLoopWidgetVariantSPMaps(productId){const variantToSellingPlanGroups={},variantToSellingPlans={},sellingPlanGroupToSellingPlans={};window.loopProps[productId].product.variants.forEach(variant=>{variantToSellingPlanGroups[variant.id]=[],variantToSellingPlans[variant.id]={},variant.selling_plan_allocations.forEach(allocation=>{variantToSellingPlanGroups[variant.id].includes(allocation.selling_plan_group_id)||variantToSellingPlanGroups[variant.id].push(allocation.selling_plan_group_id),variantToSellingPlans[variant.id][allocation.selling_plan_group_id]||(variantToSellingPlans[variant.id][allocation.selling_plan_group_id]=[]),variantToSellingPlans[variant.id][allocation.selling_plan_group_id].push(allocation.selling_plan_id),sellingPlanGroupToSellingPlans[allocation.selling_plan_group_id]||(sellingPlanGroupToSellingPlans[allocation.selling_plan_group_id]=[]),sellingPlanGroupToSellingPlans[allocation.selling_plan_group_id].includes(allocation.selling_plan_id)||sellingPlanGroupToSellingPlans[allocation.selling_plan_group_id].push(allocation.selling_plan_id)})}),window.loopProps[productId].variantToSellingPlanGroups=variantToSellingPlanGroups,window.loopProps[productId].variantToSellingPlans=variantToSellingPlans,window.loopProps[productId].sellingPlanGroupToSellingPlans=sellingPlanGroupToSellingPlans}function loopWidgetHasCommonElements(arr1,arr2){const set1=new Set(arr1);return arr2.some(elem=>set1.has(elem))}function getCommonElements(arr1=[],arr2=[]){const set1=new Set(arr1);return arr2.filter(elem=>set1.has(elem))}function getStoreDefaultPlanFromPrepaidV2(plans){return Object.entries(plans).filter(([key,value])=>value.isDefault===!0).map(([key,value])=>Number(key))}function getStoreDefaultSellingPlanShopifyIds(productId){return window.loopProps[productId].storeJson.hasPrepaid&&window.loopProps[productId].prepaidSellingPlans?getStoreDefaultPlanFromPrepaidV2(window.loopProps[productId].prepaidSellingPlans):window.loopProps[productId].storeJson.storeDefaultSellingPlanShopifyIds??[]}function selectDefaultPlanForAllGroups(productId,selectedVariantId){const variantSellingPlanGroups=window.loopProps[productId].variantToSellingPlans[selectedVariantId],storeDefaultSellingPlanShopifyIds=getStoreDefaultSellingPlanShopifyIds(productId);for(const groupId in variantSellingPlanGroups){const groupSpIds=variantSellingPlanGroups[groupId];if(groupSpIds.length){const defaultSellingPlanShopifyId=getCommonElements(storeDefaultSellingPlanShopifyIds,groupSpIds)?.[0];changeDropdownValueBySelectId(`loop-select-${selectedVariantId}-${groupId}`,defaultSellingPlanShopifyId),window.loopProps[productId]?.sellingPlanId&&window.loopProps[productId]?.sellingPlanGroupId===groupId&&changeInDeliveryOptionLoopV2(productId,defaultSellingPlanShopifyId)}}}function changeDropdownValueBySelectId(selectId,value){if(!value||!selectId)return;const selectElement=document.getElementById(selectId);selectElement&&(selectElement.value=`${value}`)}const fetchWithCacheControl=async(url,key)=>{const lastFetch=localStorage.getItem(`loop_cdn_timestamp_${key}`);return isCacheExpired(lastFetch)?(localStorage.setItem(`loop_cdn_timestamp_${key}`,Date.now()),fetch(url,{method:"GET",cache:"reload",mode:"cors",credentials:"same-origin",headers:{Accept:"application/json"}})):fetch(url,{method:"GET",cache:"default",mode:"cors",credentials:"same-origin",headers:{Accept:"application/json"}})};async function fetchStoreJson(productId){try{const storesRes=await fetchWithCacheControl(`${baseUrl}/store.json`,"store");if(!storesRes)throw new Error("Cannot connect to Loop widget CDN");const storeJson=await storesRes.json();if(!storeJson)throw new Error("Cannot fetch store data");window.loopProps[productId].storeJson={...storeJson}}catch{window.loopProps[productId].storeJson=null}}async function setLoopUIProperties(shopifyDomain){const loopUIProps=await fetchLoopUIProperties(shopifyDomain);window.loopPropsUI={...loopUIProps}}async function fetchLoopUIProperties(shopifyDomain){log(`fetch loop subscription UI props: ${shopifyDomain}`);const endpoint=`https://d217z8zw4dqir.cloudfront.net/${shopifyDomain}.json`;return await(await fetch(endpoint)).json()??{}}function showSellingPlanFieldsetLoop(productId){const loopSubscriptionWidget=getLoopSubscriptionContainer(productId).querySelector("#loop-selling-plan-fieldset");loopSubscriptionWidget&&loopSubscriptionWidget.classList.remove("announcement-110__loop-display-none","loop-display-none-by-variant")}function showLoopPurchaseOptionsLabel(productId){const elements=getLoopSubscriptionContainer(productId).querySelectorAll(".loop-purchase-options-label");if(elements)for(const e of elements)e.classList.remove("announcement-110__loop-display-none","loop-display-none-by-variant")}function getLoopVariantId(productId){return window.loopProps[productId].selectedVariantId||getVariantIdFromURLLoop(window.loopProps[productId].variants)||getFirstAvailableVariantVariantIdLoop(productId)}function initializeLoopUI(productData){let variantId=getVariantIdFromURLLoop(productData.variants);variantId||(variantId=getFirstAvailableVariantVariantIdLoop(productData.id)),loopInit({productId:productData.id,product:productData,variantId})}function getVariantIdFromURLLoop(variants){const currentPageUrl=document.URL,variantIdFromUrl=new URL(currentPageUrl).searchParams.get("variant")||"";return new Set(variants?.map(v=>v.id)).has(Number(variantIdFromUrl))?variantIdFromUrl:null}function getFirstAvailableVariantVariantIdLoop(productId){return getLoopProductData(productId)?.variants.find(v2=>v2.available)?.id}function displayLoopWidget(productId){const loopWidget=getLoopSubscriptionContainer(productId);loopWidget&&loopWidget.classList.remove("announcement-110__loop-display-none")}function observeFormChangesLoop(productData){document.querySelectorAll("form").forEach(form=>{const variantElement=form.querySelector('[name="id"]'),loopVariantElement=form.querySelector('[name="loop_variant_id"]');loopVariantElement&&variantElement?.value&&(loopVariantElement.value=variantElement.value);const variantIdSet=new Set(productData?.variants?.map(v=>v.id));if(variantElement?.value&&variantIdSet.has(Number(variantElement?.value))){const config={attributes:!0,childList:!0,subtree:!0},callback=(mutationsList,observer2)=>{const variantId=variantElement?.value??"",loopVariantElementId=loopVariantElement?.value??"";variantId&&loopVariantElement&&variantId!==loopVariantElementId&&(loopVariantElement.value=variantId,loopVariantChanged({loopProduct:productData,variantId}))};new MutationObserver(callback).observe(form,config)}})}const loopPriceSelectors=[".price:not(.price--on-sale) .price__regular .price-item--regular",".price.price--on-sale .price__sale .price-item--sale",".product-single__prices .product__price:not(.product__price--compare)",".product-pricing .product--price .price--main .money","[data-zp-product-discount-price]",".product-single__header .product__price",".modal_price .current_price",".product-area__col--price .current-price.theme-money",'[data-product-type="price"][data-pf-type="ProductPrice"]',".product__price .fs-heading-4-base[data-price]","#product-price .money[data-product-price]","#ProductPrice",".product-single__price",".price:not(.price--on-sale) span.price-item--regular",".product-price .price .money:not(.original)",".price-box #price .price",".product__price span[data-product-price]",".product-form--price-wrapper .product-form--price",".product-page--pricing--variant-price #price-field",".price-reviews .product-price"],arrToInstanceCountObjLoop=arr=>arr.reduce((obj,e)=>(obj[e]=(obj[e]||0)+1,obj),{});function findSelectedVariantLoop(productId,variantId){const product=getProductFromLoopProps(productId)||getLoopProductData(productId),selectedVariantId=determineSelectedVariantIdLoop(variantId,productId,product);return findVariantByIdLoop(product,selectedVariantId)}function getProductFromLoopProps(productId){return window.loopProps?.[productId]?.product}function determineSelectedVariantIdLoop(variantId,productId,product){return variantId||(window.loopProps?.[productId]?.selectedVariantId?window.loopProps[productId].selectedVariantId:product.variants?.[0]?.id)}function findVariantByIdLoop(product,variantId){return product.variants?.find(variant=>Number(variant.id)===Number(variantId))}function defaultSelectFirstSellingPlanLoop(variant,productId){const loopPurchaseOptions=getLoopSubscriptionContainer(productId).querySelectorAll("input[name=loop_purchase_option]")||[];let isFirstOption=!0;const{selling_plan_allocations}=variant,spgIds=selling_plan_allocations?.map(spg=>spg.selling_plan_group_id)||[];loopPurchaseOptions.forEach(element=>{Number(element.dataset.variantId)===Number(variant.id)&&(window.loopProps[productId].previousSPGId&&spgIds.includes(window.loopProps[productId].previousSPGId)?element.dataset.id==window.loopProps[productId].previousSPGId:isFirstOption)&&(isFirstOption=!1,element.checked=!0,setTimeout(()=>{if(loopIsTouchDevice()){const{dataset}=element;changeInSellingPlanGroupLoopMobile(dataset.id,dataset.name,dataset.productId)}element.click()},300))})}function hideLoopPurchaseOptionsLabel(productId){const elements=getLoopSubscriptionContainer(productId).querySelectorAll(".loop-purchase-options-label");if(elements)for(const e of elements)e.classList.add("announcement-110__loop-display-none","loop-display-none-by-variant")}function addLoopPurchaseOptionLabelText(productId){let elements=getLoopSubscriptionContainer(productId).querySelectorAll(".loop-purchase-options-label");elements&&elements.forEach(element=>{element&&(element.innerHTML=`${window.loopPropsUI.loopPurchaseOptionslabel||"Purchase Options"}`)})}function addLoopOneTimePurchaseOptionLabelText(productId){let elements=getLoopSubscriptionContainer(productId).querySelectorAll(".loop-one-time-purchase-option-label");elements&&elements.forEach(element=>{element&&(element.innerHTML=`${window.loopPropsUI.loopOneTimePurchaselabel||"One time Purchase"}`)})}function showOneTimePurchaseOptionAtBottomLoop(productId){const loopContainer=getLoopSubscriptionContainer(productId),elementAtTop=loopContainer.querySelector("#loop-one-time-purchase-option-at-top"),elementAtBottom=loopContainer.querySelector("#loop-one-time-purchase-option-at-bottom");elementAtTop&&elementAtBottom&&elementAtTop.innerHTML&&(elementAtBottom.innerHTML=elementAtTop.innerHTML,elementAtTop.innerHTML=""),loopContainer.querySelectorAll(".loop-subscription-group").forEach(element=>{element.classList.remove("loop-subscription-group-border-top"),element.classList.add("announcement-110__loop-subscription-group-border-bottom")})}function hideEachLabelForPriceLoop(){[".loop-subscription-group-price-quantity",".loop-one-time-purchase-option-price-quantity"].forEach(selector=>{document.querySelectorAll(selector).forEach(element=>{element.classList.add("announcement-110__loop-display-none")})})}function displayLoopTooltip(productId){const loopContainer=getLoopSubscriptionContainer(productId),tooltipElement=loopContainer.querySelector("#loop-tooltip");if(!tooltipElement)return;tooltipElement.classList.remove("announcement-110__loop-display-none"),updateLoopTooltipContent(loopContainer,"#loop-tooltip-label",window.loopPropsUI.subscriptionPopupLabel),updateLoopTooltipContent(loopContainer,"#loop-tooltip-description",window.loopPropsUI.subscriptionPopupDescription);const label=loopContainer.querySelector("#loop-tooltip-label"),description=loopContainer.querySelector("#loop-tooltip-description");label&&description&&(label.style.fill=window.getComputedStyle(description).color)}function updateLoopTooltipContent(container,selector,content){const element=container.querySelector(selector);element&&content&&(element.innerHTML=content)}function hideLoopTooltip(productId){const element=getLoopSubscriptionContainer(productId).querySelector("#loop-tooltip");element&&element.classList.add("announcement-110__loop-display-none")}function addExtraLoopStyles(){if(window&&window.loopPropsUI&&window.loopPropsUI.style){let classList={purchase_option_label:[".loop-purchase-options-label"],widget_feildset:[".loop-selling-plan-fieldset"],selling_plan_group_container:[".loop-one-time-purchase-option",".loop-subscription-group"],selling_plan_group_label:[".loop-one-time-purchase-option-label",".loop-subscription-group-label"],selling_plan_label:[".loop-selling-plan-selector-label"],selling_plan_selector:[".loop-selling-plan-selector"],selling_plan_price_label:[".loop-one-time-purchase-option-price-amount",".loop-subscription-group-price-amount"],selling_plan_price_subtitle_label:[".loop-one-time-purchase-option-price-quantity",".loop-subscription-group-price-quantity"],selling_plan_description_label:[".loop-selling-plan-selector-description"],selling_plan_discount_badge_style:[".loop-subscription-group-discount-badge"],subscription_details_label:[".loop-tooltip-label"],subscription_details_popup:[".loop-tooltiptext",".loop-container-arrow",".loop-tooltip-description"],selling_plan_group_selected:[".announcement-110__loop-selected-selling-plan-group"],selling_plan_group_radio:[".loop-subscription-group-radio",".loop-one-time-purchase-option-radio"]};const getProperties=({id,data})=>{if(data){let keys=Object.keys(data),properties="";return keys.forEach(key=>{let value=data[key];properties=` ${properties} ${key}: ${value} !important;`}),properties}else return""},getClassName=({id,data})=>classList[id]||[];let extraClasses="";const{style}=window.loopPropsUI;style.map(st=>{getClassName(st).map(className=>{extraClasses=extraClasses+`
                 ${className} {
                     ${getProperties(st)}
                 }
             `})});let loopStyles=document.querySelectorAll(".loop-style");loopStyles&&loopStyles.forEach(element=>{element.innerHTML=`${element.innerHTML}
                 ${extraClasses}
             `})}if(window&&window.loopPropsUI&&window.loopPropsUI.cssClassess){let loopStyles=document.querySelectorAll(".loop-style");loopStyles&&loopStyles.forEach(element=>{element.innerHTML=`${element.innerHTML}
                 ${window.loopPropsUI.cssClassess}
             `})}}function hideLoopSellingPlanFieldset(productId){const loopSubscriptionWidget=getLoopSubscriptionContainer(productId).querySelector("#loop-selling-plan-fieldset");loopSubscriptionWidget&&loopSubscriptionWidget.classList.add("announcement-110__loop-display-none","loop-display-none-by-variant")}function applyLoopSettings({productId}){let product=window.loopProps[productId].product;const variant=findSelectedVariantLoop(productId);if(window&&window.loopPropsUI&&window.loopPropsUI.displayLoopPurchaseOptionLabel===!1&&hideLoopPurchaseOptionsLabel(productId),window&&window.loopPropsUI&&window.loopPropsUI.loopPurchaseOptionslabel&&addLoopPurchaseOptionLabelText(productId),window&&window.loopPropsUI&&window.loopPropsUI.loopOneTimePurchaselabel&&addLoopOneTimePurchaseOptionLabelText(productId),window&&window.loopPropsUI&&window.loopPropsUI.displayOneTimePurchaseOptionAtBottom&&(showOneTimePurchaseOptionAtBottomLoop(productId),getLoopSubscriptionContainer(productId).querySelectorAll(".loop-one-time-purchase-option").forEach(option=>{option.addEventListener("click",clickOnSellingPlanGroupContainerLoop)}),getLoopSubscriptionContainer(productId).querySelectorAll("input[name=loop_purchase_option]").forEach(option=>{option.addEventListener("click",changeInSellingPlanGroupLoop)})),window&&window.loopPropsUI&&window.loopPropsUI.displayEachLabelForPrice===!1&&hideEachLabelForPriceLoop(),window&&window.loopPropsUI&&window.loopPropsUI.hidePlanSelectorIfOnlyOne){const{availableSellingPlanAllocations=[]}=window.loopProps[productId];let ids=[];availableSellingPlanAllocations.map(a=>{ids.push(a.selling_plan_group_id)});let idCount=arrToInstanceCountObjLoop(ids);Object.keys(idCount).forEach(key=>{if(idCount[key]===1){let id=`#loop-selling-plan-container-${variant.id}-${key}`,parentElement=document.querySelector(id);if(parentElement){let label=parentElement.querySelector(".loop-selling-plan-selector-label"),labelPlan=parentElement.querySelector(`#loop-selling-plan-first-delivery-options-${variant.id}-${key}`),planSelector=parentElement.querySelector(".loop-selling-plan-selector");label&&label.classList.add("announcement-110__loop-display-none"),labelPlan&&labelPlan.classList.add("announcement-110__loop-display-none"),planSelector&&planSelector.classList.add("announcement-110__loop-display-none")}}})}if(window&&window.loopPropsUI&&window.loopPropsUI.showPlanSelectorAsTextIfOnlyOnePlan&&!window.loopPropsUI.hidePlanSelectorIfOnlyOne){const{availableSellingPlanAllocations=[]}=window.loopProps[productId];let ids=[];availableSellingPlanAllocations.map(a=>{ids.push(a.selling_plan_group_id)});let idCount=arrToInstanceCountObjLoop(ids);Object.keys(idCount).forEach(key=>{if(idCount[key]===1){let id=`#loop-selling-plan-first-delivery-options-${variant.id}-${key}`,element=document.querySelector(id);element&&element.classList&&element.classList.remove("announcement-110__loop-display-none"),id=`#loop-select-${variant.id}-${key}`,element=document.querySelector(id),element&&element.classList.add("announcement-110__loop-display-none")}})}if(window&&window.loopPropsUI&&window.loopPropsUI.hideWholeWidgetIfOnlyOnePlan&&product.requires_selling_plan&&variant.selling_plan_allocations&&variant.selling_plan_allocations.length===1&&(hideLoopSellingPlanFieldset(productId),hideLoopPurchaseOptionsLabel(productId)),window&&window.loopPropsUI&&window.loopPropsUI.hideRadioButtonIfOnlyOnePlan&&product.requires_selling_plan){const{availableSellingPlanAllocations}=window.loopProps[productId];let ids=[];availableSellingPlanAllocations.map(a=>{ids.push(a.selling_plan_group_id)});let idCount=arrToInstanceCountObjLoop(ids),onlyOneSellingPlanGroup=!1;if(Object.keys(idCount).length===1?onlyOneSellingPlanGroup=!0:onlyOneSellingPlanGroup=!1,onlyOneSellingPlanGroup){let loopSubscriptionGroupRadio=getLoopSubscriptionContainer(productId).querySelectorAll(".loop-subscription-group-radio");loopSubscriptionGroupRadio&&loopSubscriptionGroupRadio.forEach(element=>{element.classList.add("announcement-110__loop-display-none")});let elements=getLoopSubscriptionContainer(productId).querySelectorAll(".loop-subscription-group-selling-plans-container");elements&&elements.forEach(element=>{element.classList.add("announcement-110__loop-left-margin-0")})}}if(addExtraLoopStyles(),window&&window.loopPropsUI&&window.loopPropsUI.displaySubscriptionPopup&&variant&&variant.selling_plan_allocations&&variant.selling_plan_allocations.length?displayLoopTooltip(productId):hideLoopTooltip(productId),product&&product.requires_selling_plan&&Array.isArray(variant.selling_plan_allocations)&&variant.selling_plan_allocations.length){let parentId=`#loop-product-variant-${variant.id}`,parentElement=getLoopSubscriptionContainer(productId).querySelector(parentId);if(window&&window.loopPropsUI&&window.loopPropsUI.displayOneTimePurchaseOptionAtBottom){let elements=parentElement.querySelectorAll(".loop-subscription-group");if(elements&&elements.length){let last=elements[elements.length-1];last.style.borderBottom="0",last.classList.remove("announcement-110__loop-subscription-group-border-bottom")}}else{let elements=parentElement.querySelectorAll(".loop-subscription-group");if(elements&&elements.length){let first=elements[0];first.style.borderTop="0",first.classList.remove("loop-subscription-group-border-top")}}}if(window&&window.loopPropsUI&&window.loopPropsUI.displayDiscountBadge)displayLoopDiscountBadge({productId});else{let loopSubscriptionDiscountBadge=document.querySelectorAll(".loop-subscription-group-discount-badge");loopSubscriptionDiscountBadge&&loopSubscriptionDiscountBadge.forEach(element=>{element&&element.classList.add("announcement-110__loop-display-none")})}if(window&&window.loopPropsUI&&window.loopPropsUI.translationData){let translationData=window.loopPropsUI.translationData||{},mapElements={widget_price_label_text:[".loop-one-time-purchase-option-price-quantity",".loop-subscription-group-price-quantity"]};Object.keys(mapElements).forEach(key=>{translationData&&translationData[key]&&mapElements[key].map(id=>{let elements=document.querySelectorAll(id);elements&&elements.forEach(element=>{element.innerText=translationData[key]})})})}}function clickOnSellingPlanGroupContainerLoop(event){const container=event.target.closest(".loop-subscription-group")||event.target.closest(".loop-one-time-purchase-option");if(!container)return;const radio=container.querySelector('input[type="radio"]'),selectedPlanGroupId=window.loopProps[radio.dataset.productId]?.sellingPlanGroupId;radio?.dataset?.id!==selectedPlanGroupId&&radio.click()}function loopVariantChanged({loopProduct,variantId}){loopInit({productId:loopProduct.id,product:JSON.parse(JSON.stringify(loopProduct)),variantId})}function checkVariantsSellingPlanAllocationLoop(variant,productId){variant?.selling_plan_allocations?.length>0?(showSellingPlanFieldsetLoop(productId),showLoopPurchaseOptionsLabel(productId)):(hideLoopSellingPlanFieldset(productId),hideLoopPurchaseOptionsLabel(productId))}function defaultSelectOneTimePurchaseOptionLoop(variant,productId){const onetimeCheckRadioLoop=getLoopSubscriptionContainer(productId).querySelector(`#loop-one-time-purchase-${productId}`);if(onetimeCheckRadioLoop){if(onetimeCheckRadioLoop.checked=!0,onetimeCheckRadioLoop.click(),loopIsTouchDevice()){const{dataset}=onetimeCheckRadioLoop;changeInSellingPlanGroupLoopMobile(dataset.id,dataset.name,dataset.productId)}}else defaultSelectFirstSellingPlanLoop(variant,productId)}function loopInit({productId,product,variantId}){updateLoopProperties({product,productId,variantId});const selectedVariant=findSelectedVariantLoop(productId,variantId);toggleVariantDisplayLoop(product,selectedVariant.id),checkVariantsSellingPlanAllocationLoop(selectedVariant,productId),applyLoopSettings({productId}),applyDefaultSelectionBasedOnLoopSettings(selectedVariant,productId),hideLoopBundleSPG(productId)}function toggleVariantDisplayLoop(product,selectedVariantId){product.variants.forEach(variant=>{const displayStyle=variant.id===selectedVariantId?"block":"none";document.querySelector(`#loop-product-variant-${variant.id}`).style.display=displayStyle})}function applyDefaultSelectionBasedOnLoopSettings(selectedVariant,productId){window.loopPropsUI?.byDefaultChooseSubscriptionOption?(defaultSelectFirstSellingPlanLoop(selectedVariant,productId),selectDefaultPlanForAllGroups(productId,selectedVariant.id)):defaultSelectOneTimePurchaseOptionLoop(selectedVariant,productId),isProductBundle(productId)&&handleBundleWidgetVisibility(productId)}function updateSelectDropDownDefaultValuesLoop({productId,variant,sellingPlanGroupId}){const sellingPlanGroups=window.loopProps[productId].product.selling_plan_groups;!Array.isArray(sellingPlanGroups)||!sellingPlanGroups.length||sellingPlanGroups.forEach(spg=>{resetSelectDropdownLoop(variant.id,spg.id)})}function resetSelectDropdownLoop(variantId,sellingPlanGroupId){const selectTag=document.getElementById(`loop-select-${variantId}-${sellingPlanGroupId}`);selectTag&&(selectTag.options[0].selected=!0)}function changeInSellingPlanGroupLoopMobile(sellingPlanGroupId,sellingPlanGroupName,productId){window.loopProps[productId].previousSPG||(window.loopProps[productId].previousSPGId=sellingPlanGroupId);const variant=findSelectedVariantLoop(productId,window.loopProps[productId].selectedVariantId);let sellingPlans=variant.selling_plan_allocations.filter(spa=>spa.selling_plan_group_id===sellingPlanGroupId)||[],sellingPlan=sellingPlans&&sellingPlans.length?sellingPlans[0]:{},sellingPlanId=sellingPlan.selling_plan_id;updateLoopProperties({productId,variantId:variant.id,sellingPlanGroupId,sellingPlanGroupName,sellingPlanId,sellingPlan}),updateSelectDropDownDefaultValuesLoop({productId,variant,sellingPlanGroupId}),updatePriceInParentElementsLoop({productId}),updateLoopSellingPlanDescriptionUI({productId}),displayLoopDiscountBadge({productId}),updateCartButtonTextLoop({productId}),updatePriceInUILoop({productId}),updatePrepaidPriceInUILoop({productId}),applyLoopBundleDiscount(productId),checkAllowCheckoutIfBundle(productId);let elements=getLoopSubscriptionContainer(productId).querySelectorAll(".announcement-110__loop-selected-selling-plan-group");if(elements&&elements.forEach(element=>{element&&element.classList.remove("announcement-110__loop-selected-selling-plan-group")}),sellingPlanGroupId==="loop-one-time-purchase"){let elements2=getLoopSubscriptionContainer(productId).querySelectorAll(".loop-one-time-purchase-option");elements2&&elements2.forEach(element=>{element.classList.add("announcement-110__loop-selected-selling-plan-group")})}else{let elementId=`#loop-${variant.id}-${sellingPlanGroupId}`,element=getLoopSubscriptionContainer(productId).querySelector(elementId);element&&element.classList.add("announcement-110__loop-selected-selling-plan-group")}selectDefaultPlanForAllGroups(productId,variant.id)}function changeInSellingPlanGroupLoop(option){let sellingPlanGroupId=option.target.dataset.id,sellingPlanGroupName=option.target.dataset.name,productId=option.target.dataset.productId;window.loopProps[productId].previousSPG||(window.loopProps[productId].previousSPGId=sellingPlanGroupId);const variant=findSelectedVariantLoop(productId,window.loopProps[productId].selectedVariantId);let sellingPlans=variant.selling_plan_allocations.filter(spa=>spa.selling_plan_group_id===sellingPlanGroupId)||[],sellingPlan=sellingPlans&&sellingPlans.length?sellingPlans[0]:{},sellingPlanId=sellingPlan.selling_plan_id;updateLoopProperties({productId,variantId:variant.id,sellingPlanGroupId,sellingPlanGroupName,sellingPlanId,sellingPlan}),updateSelectDropDownDefaultValuesLoop({productId,variant,sellingPlanGroupId:option.target.dataset.id}),updatePriceInParentElementsLoop({productId}),updateLoopSellingPlanDescriptionUI({productId}),displayLoopDiscountBadge({productId}),updateCartButtonTextLoop({productId}),updatePriceInUILoop({productId}),updatePrepaidPriceInUILoop({productId}),applyLoopBundleDiscount(productId),checkAllowCheckoutIfBundle(productId);let elements=getLoopSubscriptionContainer(productId).querySelectorAll(".announcement-110__loop-selected-selling-plan-group");if(elements&&elements.forEach(element=>{element&&element.classList.remove("announcement-110__loop-selected-selling-plan-group")}),sellingPlanGroupId==="loop-one-time-purchase"){let elements2=getLoopSubscriptionContainer(productId).querySelectorAll(".loop-one-time-purchase-option");elements2&&elements2.forEach(element=>{element.classList.add("announcement-110__loop-selected-selling-plan-group")})}else{let elementId=`#loop-${variant.id}-${sellingPlanGroupId}`,element=getLoopSubscriptionContainer(productId).querySelector(elementId);element&&element.classList.add("announcement-110__loop-selected-selling-plan-group")}selectDefaultPlanForAllGroups(productId,variant.id)}function changeInDeliveryOptionLoop(option){let sellingPlanId=option.target.value,productId=option.target.dataset.productId;updateLoopProperties({productId,sellingPlanId}),updatePriceInParentElementsLoop({productId}),updateLoopSellingPlanDescriptionUI({productId}),displayLoopDiscountBadge({productId}),updatePriceInUILoop({productId}),updatePrepaidPriceInUILoop({productId}),applyLoopBundleDiscount(productId),checkAllowCheckoutIfBundle(productId)}function changeInDeliveryOptionLoopV2(productId,sellingPlanId){updateLoopProperties({productId,sellingPlanId}),updatePriceInParentElementsLoop({productId}),updateLoopSellingPlanDescriptionUI({productId}),displayLoopDiscountBadge({productId}),updatePriceInUILoop({productId}),updatePrepaidPriceInUILoop({productId}),applyLoopBundleDiscount(productId),checkAllowCheckoutIfBundle(productId)}function displayLoopDiscountBadge({productId}){const prepaidPlansData=window.loopProps[productId]?.prepaidSellingPlans||{},variant=findSelectedVariantLoop(productId),{selling_plan_groups}=window.loopProps[productId].product;window&&window.loopProps&&window.loopPropsUI.displayDiscountBadge?selling_plan_groups.map(spg=>{const{selling_plans}=spg,firstSp=selling_plans[0];let deliveryFreq=prepaidPlansData[firstSp.id]?.deliveriesPerBillingCycle||1,discountList=[];selling_plans.map(sp=>{const delFreq=prepaidPlansData[sp.id]?.deliveriesPerBillingCycle||1,{price_adjustments}=sp;let priceAdj=price_adjustments.length?price_adjustments[0]:{};discountList.push({value:priceAdj.value/delFreq,value_type:priceAdj.value_type,amount:priceAdj.value_type==="fixed_amount"?priceAdj.value:priceAdj.value_type==="price"?Number(variant.price)-Number(priceAdj.value/delFreq):Number(variant.price)*priceAdj.value/100})});let selectedDiscount=discountList.reduce((prev,current)=>prev.amount>current.amount?prev:current);if(deliveryFreq>1){const variantFirstSellingPlan=variant.selling_plan_allocations.find(sp=>sp.selling_plan_group_id===spg.id);let ssp=selling_plans.find(sp=>sp.id===Number(variantFirstSellingPlan.selling_plan_id))||{};selectedDiscount=ssp.price_adjustments[0],deliveryFreq=prepaidPlansData[ssp.id]?.deliveriesPerBillingCycle||1}let id=`#loop-discount-badge-${variant.id}-${spg.id}`,element=getLoopSubscriptionContainer(productId).querySelector(id);if(window.loopProps[productId]&&spg.id===window.loopProps[productId].sellingPlanGroupId){let ssp=selling_plans.find(sp=>sp.id===Number(window.loopProps[productId].sellingPlanId))||{};selectedDiscount=ssp.price_adjustments[0],deliveryFreq=prepaidPlansData[ssp.id]?.deliveriesPerBillingCycle||1}if(element){let discountText="";if(selectedDiscount&&selectedDiscount.value_type==="fixed_amount")discountText=loopFormatMoney(selectedDiscount.value,!0);else if(selectedDiscount&&selectedDiscount.value_type==="percentage")discountText=`${selectedDiscount.value}%`;else if(selectedDiscount&&selectedDiscount.value_type==="price")if(deliveryFreq>1){const dic=(Number(variant.price)-Number(selectedDiscount.value/deliveryFreq))/Number(variant.price)*100;discountText=`${Math.round(dic>0?dic:0)}%`}else discountText=loopFormatMoney(Number(variant.price)-Number(selectedDiscount.value/deliveryFreq)>0?Number(variant.price)-Number(selectedDiscount.value/deliveryFreq):0,!0);let text=window?.loopPropsUI?.discountBadgeText||" ",matchText="{{discount_value}}",discountLabelText=text.replace("{discount_value}",discountText);element.innerHTML=`${discountLabelText}`,!selectedDiscount?.value&&!Number(selectedDiscount?.value)||selectedDiscount&&selectedDiscount.value_type==="price"&&Math.round(Number(variant.price)-Number(selectedDiscount.value/deliveryFreq))<=0?element.classList.add("announcement-110__loop-display-none"):element.classList.remove("announcement-110__loop-display-none")}}):selling_plan_groups.map(spg=>{let id=`#loop-discount-badge-${variant.id}-${spg.id}`,element=document.querySelector(id);element&&element.classList.add("announcement-110__loop-display-none")})}function calculateCurrentSellingPlanLoop({productId,availableSellingPlanAllocations}){const loopProductProps=window.loopProps[productId],{sellingPlanId,sellingPlanGroupId}=loopProductProps;return availableSellingPlanAllocations.find(sellingPlan=>sellingPlan.selling_plan_group_id!==sellingPlanGroupId?!1:sellingPlanId?Number(sellingPlan.selling_plan_id)===Number(sellingPlanId):!0)||{}}function updateLoopProperties({product,productId,variantId,sellingPlanGroupId,sellingPlanGroupName,sellingPlanId}){let loopProperties=getLoopSubscriptionContainer(productId).querySelector("#loop-selling-plan-fieldset");variantId&&(Number(variantId)!==Number(loopProperties.dataset.selectedVariantId)&&(loopProperties.dataset.sellingPlanGroupId="",loopProperties.dataset.sellingPlanGroupName="",loopProperties.dataset.sellingPlanId=""),loopProperties.dataset.selectedVariantId=variantId),sellingPlanGroupId&&(loopProperties.dataset.sellingPlanGroupId=sellingPlanGroupId),sellingPlanGroupName&&(loopProperties.dataset.sellingPlanGroupName=sellingPlanGroupName),product&&(loopProperties.dataset.product=JSON.stringify(product)),sellingPlanId?loopProperties.dataset.sellingPlanId=sellingPlanId:sellingPlanGroupId==="loop-one-time-purchase"&&(loopProperties.dataset.sellingPlanId="",loopProperties.dataset.sellingPlan={},loopProperties.dataset.sellingPlan={}),window.loopProps||(window.loopProps={},window.loopProps[productId]={product,productId});const productBundleData=window.loopProps[productId].productBundleData,previousSPGId=window.loopProps[productId].previousSPGId,bundleSPGS=window.loopProps[productId].bundleSPGS,storefrontExcludedSPGS=window.loopProps[productId].storefrontExcludedSPGS,nonBundleSPGS=window.loopProps[productId].nonBundleSPGS,prepaidSellingPlans=window.loopProps[productId].prepaidSellingPlans,productData=window.loopProps[productId].product,storeJson=window.loopProps[productId].storeJson,variantToSellingPlanGroups=window.loopProps[productId].variantToSellingPlanGroups,variantToSellingPlans=window.loopProps[productId].variantToSellingPlans,sellingPlanGroupToSellingPlans=window.loopProps[productId].sellingPlanGroupToSellingPlans;window.loopProps[productId]={...loopProperties.dataset,productId},window.loopProps[productId].productBundleData=productBundleData,window.loopProps[productId].previousSPGId=previousSPGId,window.loopProps[productId].prepaidSellingPlans=prepaidSellingPlans,window.loopProps[productId].product=productData,window.loopProps[productId].bundleSPGS=bundleSPGS,window.loopProps[productId].storefrontExcludedSPGS=storefrontExcludedSPGS,window.loopProps[productId].nonBundleSPGS=nonBundleSPGS,window.loopProps[productId].storeJson=storeJson,window.loopProps[productId].variantToSellingPlanGroups=variantToSellingPlanGroups,window.loopProps[productId].variantToSellingPlans=variantToSellingPlans,window.loopProps[productId].sellingPlanGroupToSellingPlans=sellingPlanGroupToSellingPlans;let variant=findSelectedVariantLoop(productId),availableSellingPlanAllocations=variant&&Array.isArray(variant.selling_plan_allocations)?variant.selling_plan_allocations:[];window.loopProps[productId].availableSellingPlanAllocations=availableSellingPlanAllocations,window.loopProps[productId].variant=variant;let sellingPlan=calculateCurrentSellingPlanLoop({availableSellingPlanAllocations,productId}),selectedSellingPlanId=sellingPlan.selling_plan_id||"";window.loopProps[productId].sellingPlan=sellingPlan;let sellingPlanAllocation=availableSellingPlanAllocations.find(aspa=>{if(selectedSellingPlanId&&Number(aspa.selling_plan_id)===Number(selectedSellingPlanId))return!0});window.loopProps[productId].sellingPlanAllocation=sellingPlanAllocation;const{selling_plan_groups}=window.loopProps[productId].product;window.loopProps[productId].sellingPlanDefination={},window.loopProps[productId].sellingPlanPriceAdjustments=[],selling_plan_groups&&Array.isArray(selling_plan_groups)&&selling_plan_groups.map(spg=>{if(spg.id===window.loopProps[productId].sellingPlanGroupId){const{selling_plans}=spg;selling_plans.map(sp=>{sp.id===Number(window.loopProps[productId].sellingPlanId)&&(window.loopProps[productId].sellingPlanDefination=sp,window.loopProps[productId].sellingPlanPriceAdjustments=sp.price_adjustments)})}});let sellingPlanRadio=getLoopSubscriptionContainer(productId).querySelector('[name="selling_plan"]');sellingPlanRadio&&(sellingPlanRadio.value=selectedSellingPlanId),document.querySelectorAll(`form[data-loop-product-id="${productId}"]`).forEach(form=>{const existingInputs=form.querySelectorAll('input[name="selling_plan"]');existingInputs.length&&existingInputs.forEach(existingInput=>{existingInput.remove()});const hiddenInput=document.createElement("input");hiddenInput.type="hidden",hiddenInput.name="selling_plan",hiddenInput.value=selectedSellingPlanId,form.appendChild(hiddenInput)})}function updateCartButtonTextLoop({productId}){const parentElement=document.querySelector(`[data-loop-product-id="${productId}"]`)||document,isOneTimeOrder=determineOneTimeOrderLoop(productId),addToCartButton=getAddToCartButtonLoop(parentElement);if(!addToCartButton)return;const buttonText=getButtonTextLoop(isOneTimeOrder,productId);updateButtonInnerHTMLLoop(addToCartButton,buttonText)}function determineOneTimeOrderLoop(productId){const sellingPlanGroupId=window?.loopProps[productId]?.sellingPlanGroupId;return!sellingPlanGroupId||sellingPlanGroupId==="loop-one-time-purchase"}function getAddToCartButtonLoop(parentElement){const selectors=["button[type='submit'][name='add']","button[type='button'][name='add']"];let addToCartBtn=null;return selectors.map(selector=>{addToCartBtn||(addToCartBtn=parentElement.querySelector(selector)),addToCartBtn||(addToCartBtn=document.querySelector(selector))}),addToCartBtn}function getButtonTextLoop(isOneTimeOrder,productId){return window.loopProps[productId].variant.available?isOneTimeOrder?window?.loopPropsUI?.translationData?.widget_add_to_cart_button_for_one_time_purchase||"Add to cart":window?.loopPropsUI?.translationData?.widget_add_to_cart_button_for_subscription||"Add subscription to cart":window?.loopPropsUI?.translationData?.widget_out_of_stock_text||"Out of Stock"}function updateButtonInnerHTMLLoop(button,text){button.firstElementChild?button.firstElementChild.innerHTML=text:button.innerHTML=text}function loopFormatMoney(price,removeEach){if(Shopify.locale&&Shopify.country&&Shopify.currency.active)return loopFormatPriceNew(price,Shopify.locale,Shopify.country,Shopify.currency.active);const moneyFormat=document.querySelector("#loop-price-money-format").innerText,moneyWithoutCurrency=document.querySelector("#loop-price-money_without_currency-format").innerText;let formattedPrice=loopFormatPrice(price,moneyFormat,moneyWithoutCurrency);return removeEach&&(formattedPrice=formattedPrice.replace("each","")),formattedPrice.trim()}function loopFormatPriceNew(value,locale,countryCode,currencyCode){const decimalValue=value/100;return new Intl.NumberFormat(`${locale}-${countryCode}`,{style:"currency",currency:`${currencyCode}`}).format(decimalValue)}function loopFormatPrice(price,moneyFormat,moneyWithoutCurrency){const priceValue=price/100;if(moneyFormat.includes("0.00"))return moneyFormat.replace("0.00",priceValue.toFixed(2));if(moneyFormat.includes("0,00"))return moneyFormat.replace("0,00",priceValue.toFixed(2).replace(".",","));if(moneyFormat.includes("0")){const wholeNumberValue=Number(moneyWithoutCurrency.replace("0",priceValue)).toFixed(0);return moneyFormat.replace("0",wholeNumberValue)}return moneyFormat}function getSavedPriceLabel(priceAdjustments){if(!Array.isArray(priceAdjustments)||!priceAdjustments.length)return"";const pa=priceAdjustments[0];return pa.value_type==="percentage"?`Save ${pa.value}%`:`Save ${loopFormatMoney(pa.value,!0)}`}function updateLoopSellingPlanDescriptionUI({productId}){const variant=findSelectedVariantLoop(productId),loopPropsProduct=window.loopProps?.[productId];if(!loopPropsProduct?.sellingPlanGroupId)return;const descriptionValue=loopPropsProduct?.sellingPlanDefination?.description||"",descriptionElement=document.querySelector(`#loop-selling-plan-description-${variant.id}-${loopPropsProduct.sellingPlanGroupId}`);updateLoopSellingPlanDescriptionElement(descriptionElement,descriptionValue)}function updateLoopSellingPlanDescriptionElement(descriptionElement,descriptionValue){descriptionElement&&(descriptionElement.innerHTML=descriptionValue,descriptionValue?descriptionElement.classList.remove("announcement-110__loop-display-none"):descriptionElement.classList.add("announcement-110__loop-display-none"))}function updatePriceInParentElementsLoop({productId}){const currentPath=getCurrentPathLoop();if(window?.loopProps[productId]?.product?.handle!==currentPath)return;const variant=findSelectedVariantLoop(productId),price=determinePriceLoop(productId,variant);loopPriceSelectors.push(`.loop-product-${productId}`)}function determinePriceLoop(productId,variant){const sellingPlanPrice=window?.loopProps[productId]?.sellingPlanAllocation?.price;return loopFormatMoney(sellingPlanPrice||variant.price,!0)}function updatePricesInUILoop(price){}function updatePriceInUILoop({productId}){let variant=findSelectedVariantLoop(productId,window.loopProps[productId].selectedVariantId),sellingPlan=window.loopProps&&window.loopProps[productId]?window.loopProps[productId].sellingPlan:{};const product=window.loopProps[productId]?.product||{},{selling_plan_groups}=product,{selling_plan_allocations}=variant;if(selling_plan_groups.map(spg=>{if(Array.isArray(spg.selling_plans)&&spg.selling_plans.length){let firstSellingPlan=spg.selling_plans[0],sellingPlanAllcotion=selling_plan_allocations.find(a=>Number(a.selling_plan_id)===Number(firstSellingPlan.id))||{};const{selling_plan_group_id,per_delivery_price}=sellingPlanAllcotion;let element=document.querySelector(`#loop-price-${variant.id}-${selling_plan_group_id}`);element&&(element.innerHTML=loopFormatMoney(per_delivery_price,!0))}}),sellingPlan&&sellingPlan.selling_plan_group_id){const{selling_plan_group_id,per_delivery_price}=sellingPlan;let element=document.querySelector(`#loop-price-${variant.id}-${selling_plan_group_id}`);element&&(element.innerHTML=loopFormatMoney(per_delivery_price,!0))}let loopOneTimePrice=getLoopSubscriptionContainer(productId).querySelector("#loop-price-one-time");loopOneTimePrice&&(loopOneTimePrice.innerHTML=loopFormatMoney(variant.price,!0))}function log(message){widgetLogger(message)}function logError(error){widgetLogger(error)}function initializeLoopData(productId){window.LoopSubscriptions||(window.LoopSubscriptions={}),window.LoopSubscriptions[productId]=getLoopProductData(productId)}function getLoopProductData(productId){const textData=document.querySelector(`.${productDataClass}-${productId}`).textContent;return JSON.parse(textData)}function getLoopSubscriptionContainer(productId){return document.querySelector(`#${loopSubscriptionContainerId}-${productId}`)}function getCurrentPathLoop(){const pathParts=window.location.pathname.split("/");return pathParts[pathParts.length-1]}function loopIsTouchDevice(){return"ontouchstart"in document.documentElement}async function getLoopBundleSpgs(productId){try{const spgs=loopProps[productId]?.product?.selling_plan_groups?.flatMap(spg=>spg?.selling_plans?.map(sp=>({selling_plan_group_id:spg.id,selling_plan_id:sp.id})))||[],shopifySellingPlanIdsToExcludeOnWidget=window.loopProps[productId].storeJson.shopifySellingPlanIdsToExcludeOnWidget??[],bundleShopifySellingPlanIds=window.loopProps[productId].storeJson.bundleShopifySellingPlanIds??[],sps=[...new Set([...bundleShopifySellingPlanIds])];let bundleSellingPlanGroupIds=[],nonBundleSellingPlanGroupIds=[],hideLoopStorefrontExcludedGroupIds=[];for(const spg of spgs)shopifySellingPlanIdsToExcludeOnWidget.includes(spg.selling_plan_id)?hideLoopStorefrontExcludedGroupIds.push(spg.selling_plan_group_id):sps.includes(spg.selling_plan_id)&&window.loopProps[productId]?.storeJson?.preferences?.hideBundleSellingPlansOnProductPage?bundleSellingPlanGroupIds.push(spg.selling_plan_group_id):nonBundleSellingPlanGroupIds.push(spg.selling_plan_group_id);if(window.loopProps[productId].bundleSPGS=[...new Set(bundleSellingPlanGroupIds)],window.loopProps[productId].nonBundleSPGS=[...new Set(nonBundleSellingPlanGroupIds)],window.loopProps[productId].storefrontExcludedSPGS=[...new Set(hideLoopStorefrontExcludedGroupIds)],hideLoopBundleSPG(productId),hideLoopStorefrontExcludedSPG(productId),window.loopProps[productId].storeJson.hasPrepaid){const spidsAsString=sps.join(","),prepaidUrl=`${GET_PREPAID_SELLING_PLAN_DATA_URL}${spidsAsString}`,prepaidData=(await(await fetch(prepaidUrl,{method:"GET",headers:{"Content-Type":"application/json"}})).json()).data;window.loopProps[productId].prepaidSellingPlans=prepaidData?.sellingPlans||null}}catch(error){widgetLogger("getLoopBundleSpgs",error)}}function hideLoopBundleSPG(productId){if(!isProductBundle(productId)){const loopProps2=window.loopProps[productId],loopContainer=getLoopSubscriptionContainer(productId);if(loopContainer){const bspgs=loopProps2.bundleSPGS;bspgs?.length&&loopProps2?.storeJson?.preferences?.hideBundleSellingPlansOnProductPage&&(bspgs.forEach(spgId=>{const bundlespg=loopContainer.querySelectorAll(`#loop-selling_plan_group-${spgId}`);bundlespg?.length&&bundlespg.forEach(spg=>{spg.classList.add("announcement-110__loop-display-none")})}),clickUpdatedSPGLoop(productId))}}}function hideLoopStorefrontExcludedSPG(productId){try{const loopProps2=window.loopProps[productId],loopContainer=getLoopSubscriptionContainer(productId);loopContainer&&(loopProps2.storefrontExcludedSPGS?.forEach(spgId=>{const bundlespg=loopContainer.querySelectorAll(`#loop-selling_plan_group-${spgId}`);bundlespg?.length&&bundlespg.forEach(spg=>{spg.classList.add("announcement-110__loop-display-none")})}),clickUpdatedSPGLoop(productId))}catch(error){widgetLogger("error",error)}}function clickUpdatedSPGLoop(productId){showSellingPlanFieldsetLoop(productId),window&&window.loopPropsUI&&window.loopPropsUI.displayLoopPurchaseOptionLabel?showLoopPurchaseOptionsLabel(productId):hideLoopPurchaseOptionsLabel(productId);const selectedVariantId=getLoopVariantId(productId),selectedVariant=window.loopProps[productId].product.variants.find(v=>v.id==selectedVariantId);let nonBundleSpgs=window.loopProps[productId].nonBundleSPGS??[];const bundleSpgs=window.loopProps[productId].bundleSPGS??[],variants=window.loopProps[productId].product.variants,variantIdFromUrl=getVariantIdFromURLLoop(variants)??getFirstAvailableVariantVariantIdLoop(productId),variantSpgs=(variants.find(v=>v.id==variantIdFromUrl)??variants[0]).selling_plan_allocations.map(spg=>spg.selling_plan_group_id);if(nonBundleSpgs=nonBundleSpgs.filter(spg=>variantSpgs.includes(spg)),isProductBundle(productId))if(bundleSpgs.length!==0&&window.loopPropsUI.byDefaultChooseSubscriptionOption){showLoopWidget(productId);const firstAvailableBundleSpg=bundleSpgs[0];getLoopSubscriptionContainer(productId).querySelectorAll(`#loop-selling_plan_group-${firstAvailableBundleSpg}`).forEach(node=>{node.querySelectorAll(`#loop-allocation-${firstAvailableBundleSpg}`).forEach(ele=>{ele.querySelectorAll(`#loop-${selectedVariantId}-${firstAvailableBundleSpg}`).forEach(targetNode=>{targetNode.click()})})})}else setTimeout(()=>defaultSelectOneTimePurchaseOptionLoop(selectedVariant,productId),500);else if(nonBundleSpgs.length!==0&&window.loopPropsUI.byDefaultChooseSubscriptionOption){showLoopWidget(productId);const firstAvailableNonBundleSpg=nonBundleSpgs[0];getLoopSubscriptionContainer(productId).querySelectorAll(`#loop-selling_plan_group-${firstAvailableNonBundleSpg}`).forEach(node=>{node.querySelectorAll(`#loop-allocation-${firstAvailableNonBundleSpg}`).forEach(ele=>{ele.querySelectorAll(`#loop-${selectedVariantId}-${firstAvailableNonBundleSpg}`).forEach(targetNode=>{targetNode.click()})})})}else nonBundleSpgs.length===0&&hideLoopWidget(productId),setTimeout(()=>defaultSelectOneTimePurchaseOptionLoop(selectedVariant,productId),500)}function showLoopWidget(productId){const loopWidgetContainer=document.getElementById(`loop-subscription-container-${productId}`);loopWidgetContainer&&(loopWidgetContainer.style.display="block")}function hideLoopWidget(productId){const loopWidgetContainer=document.getElementById(`loop-subscription-container-${productId}`);loopWidgetContainer&&(loopWidgetContainer.style.display="none")}function isProductBundle(productId){const storeJson=window.loopProps[productId].storeJson;return!!(storeJson&&storeJson.hasPresetBundles&&storeJson.presetBundleShopifyProductIds.includes(Number(productId)))}async function getBundleDataByProductId(productId){const storeJson=window.loopProps[productId].storeJson;if(isProductBundle(productId)){const presetUrl=`${baseUrl}/presetBundles/${productId}.json`,productBundleData=await(await fetchWithCacheControl(presetUrl,"preset")).json();return window.loopProps[productId].productBundleData={...productBundleData},productBundleData}else{if(!storeJson){widgetLogger("storeJson is not defined");return}if(!storeJson.hasPresetBundles){widgetLogger("No preset bundles");return}if(!storeJson.presetBundleShopifyProductIds.includes(productId)){widgetLogger("Product is not a preset bundle");return}}}function handleBundleWidgetVisibility(productId){if(window.loopProps[productId].productBundleData.purchaseType==="SUBSCRIPTION"){hideOneTimePurchaseOptionLoop(productId);const selectedVariantId=getLoopVariantId(productId),selectedVariant=window.loopProps[productId].product.variants.find(v=>v.id==selectedVariantId);defaultSelectFirstSellingPlanLoop(selectedVariant,productId)}else window.loopProps[productId].productBundleData.purchaseType==="ONETIME"&&(hideLoopSellingPlanFieldset(productId),hideLoopPurchaseOptionsLabel(productId),defaultSelectOneTimePurchaseOptionLoop(null,productId))}async function processLoopBundleProduct(productId){try{const productBundleData=await getBundleDataByProductId(productId);productBundleData&&(overrideAddToCartButtonLoop(productId,productBundleData.variants),handleBundleWidgetVisibility(productId),applyLoopBundleDiscount(productId),checkAllowCheckoutIfBundle(productId))}catch(error){widgetLogger("processLoopBundleProduct",error)}}function checkAllowCheckoutIfBundle(productId){enableAddToCartBtnLoop(productId);const selectedVariantId=window.loopProps[productId].selectedVariantId;if(isProductBundle(productId)&&selectedVariantId){const selectedVariant=getLoopWidgetBundleVariantInfo(productId,selectedVariantId),allowCheckout=selectedVariant.mappedProductVariants.length>0,outOfStock=selectedVariant?.outOfStock;if(outOfStock){const buttonText=window?.loopPropsUI?.translationData?.widget_out_of_stock_text||"Out of Stock",parentElement=document.querySelector(`[data-loop-product-id="${productId}"]`)||document,addToCartButton=getAddToCartButtonLoop(parentElement);addToCartButton&&setTimeout(()=>{updateButtonInnerHTMLLoop(addToCartButton,buttonText)},500)}(!allowCheckout||outOfStock)&&disableAddToCartBtnLoop(productId)}}function getBundleVariantDiscountInfo(productId,selectedVariantId,selectedSellingPlanId){const bundleVariant=getLoopWidgetBundleVariantInfo(productId,selectedVariantId);return selectedSellingPlanId?bundleVariant.mappedDiscounts.find(d=>d.purchaseType==="SUBSCRIPTION"):bundleVariant.mappedDiscounts.find(d=>d.purchaseType!=="SUBSCRIPTION")}function applyLoopBundleDiscount(productId){if(!isProductBundle(productId))return;let variant=findSelectedVariantLoop(productId,window.loopProps[productId].selectedVariantId),selectedVariantId=window.loopProps[productId].selectedVariantId;const bundleVariantInfo=getLoopWidgetBundleVariantInfo(productId,selectedVariantId);if(!bundleVariantInfo?.mappedDiscounts?.length)return;const conversionRate=window.Shopify.currency.rate;let sellingPlan=window.loopProps&&window.loopProps[productId]?window.loopProps[productId].sellingPlan:{};const product=window.loopProps[productId]?.product||{},{selling_plan_groups}=product,{selling_plan_allocations}=variant;if(selling_plan_groups.map(spg=>{if(Array.isArray(spg.selling_plans)&&spg.selling_plans.length){let firstSellingPlan=spg.selling_plans[0],sellingPlanAllocation=selling_plan_allocations.find(a=>Number(a.selling_plan_id)===Number(firstSellingPlan.id))||{};const{selling_plan_group_id,price,compare_at_price}=sellingPlanAllocation,originaPrice=compare_at_price||variant.price;let element=document.querySelector(`#loop-price-${variant.id}-${selling_plan_group_id}`),elementOriginal=document.querySelector(`#loop-price-original-${variant.id}-${selling_plan_group_id}`);if(elementOriginal&&(elementOriginal.innerHTML=loopFormatMoney(originaPrice,!0),elementOriginal.classList.remove("announcement-110__loop-display-none"),elementOriginal.style.textDecorationLine="line-through"),element){const bundlePrice=bundleVariantInfo.sellingPlanPrices[firstSellingPlan.id]*100*conversionRate;element.innerHTML=loopFormatMoney(bundlePrice,!0);let totalDiscount=Math.round((originaPrice-bundlePrice)/originaPrice*100);const discountEle=document.querySelector(`#loop-discount-badge-${variant.id}-${selling_plan_group_id}`);let discountText=`${totalDiscount>0?totalDiscount:0}%`,discountLabelText=(window?.loopPropsUI?.discountBadgeText||" ").replace("{discount_value}",discountText);discountEle.innerHTML=`${discountLabelText}`,totalDiscount>0&&window.loopPropsUI.displayDiscountBadge?discountEle.classList.remove("announcement-110__loop-display-none"):discountEle.classList.add("announcement-110__loop-display-none")}elementOriginal&&element?.innerHTML==elementOriginal?.innerHTML&&elementOriginal.classList.add("announcement-110__loop-display-none")}}),sellingPlan&&sellingPlan.selling_plan_group_id){const{selling_plan_group_id,price,compare_at_price}=sellingPlan,originaPrice=compare_at_price||variant.price;let element=document.querySelector(`#loop-price-${variant.id}-${selling_plan_group_id}`),elementOriginal=document.querySelector(`#loop-price-original-${variant.id}-${selling_plan_group_id}`);if(elementOriginal&&(elementOriginal.innerHTML=loopFormatMoney(originaPrice,!0),elementOriginal.classList.remove("announcement-110__loop-display-none"),elementOriginal.style.textDecorationLine="line-through"),element){const bundlePrice=bundleVariantInfo.sellingPlanPrices[sellingPlan.selling_plan_id]*100*conversionRate;element.innerHTML=loopFormatMoney(bundlePrice,!0);let totalDiscount=Math.round((originaPrice-bundlePrice)/originaPrice*100);const discountEle=document.querySelector(`#loop-discount-badge-${variant.id}-${selling_plan_group_id}`);let discountText=`${totalDiscount>0?totalDiscount:0}%`,discountLabelText=(window?.loopPropsUI?.discountBadgeText||" ").replace("{discount_value}",discountText);discountEle.innerHTML=`${discountLabelText}`,totalDiscount>0&&window.loopPropsUI.displayDiscountBadge?discountEle.classList.remove("announcement-110__loop-display-none"):discountEle.classList.add("announcement-110__loop-display-none")}elementOriginal&&element?.innerHTML==elementOriginal?.innerHTML&&elementOriginal.classList.add("announcement-110__loop-display-none")}const originaPriceOnetime=variant.compare_at_price||variant.price,bundlePriceOnetimeDiscounted=bundleVariantInfo.oneTimePrice;let loopOneTimePrice=getLoopSubscriptionContainer(productId).querySelector("#loop-price-one-time"),loopOneTimePriceOriginal=getLoopSubscriptionContainer(productId).querySelector("#loop-price-one-time-original"),bundlePriceOnetime=originaPriceOnetime;if(loopOneTimePrice&&(bundlePriceOnetimeDiscounted&&(bundlePriceOnetime=bundlePriceOnetimeDiscounted*100*conversionRate),loopOneTimePrice.innerHTML=loopFormatMoney(bundlePriceOnetime,!0)),loopOneTimePriceOriginal){let val=originaPriceOnetime;if(loopOneTimePriceOriginal.innerHTML=loopFormatMoney(val,!0),loopOneTimePriceOriginal.classList.remove("announcement-110__loop-display-none"),loopOneTimePriceOriginal.style.textDecorationLine="line-through",bundlePriceOnetimeDiscounted){let totalDiscount=Math.round((originaPriceOnetime-bundlePriceOnetimeDiscounted*100*conversionRate)/originaPriceOnetime*100);const discountEle=document.querySelector("#loop-discount-badge-onetime");let discountText=`${totalDiscount>0?totalDiscount:0}%`,discountLabelText=(window?.loopPropsUI?.discountBadgeText||" ").replace("{discount_value}",discountText);discountEle.innerHTML=`${discountLabelText}`,totalDiscount>0}}loopOneTimePrice&&loopOneTimePriceOriginal&&loopOneTimePrice.innerHTML==loopOneTimePriceOriginal.innerHTML&&loopOneTimePriceOriginal.classList.add("announcement-110__loop-display-none")}function listenLoopCustomEvent(){document.addEventListener("loopPresetAddToCartSuccessEvent",function(event){const productId=event.detail.productId,response=event.detail.response;window.location.href="/cart",widgetLogger(`Loop Product ${productId} added to cart. Response:`,response)})}function removeAllEventListenersLoop(element){const clone=element.cloneNode(!0);return element.parentNode.replaceChild(clone,element),clone}function overrideAddToCartButtonLoop(productId){document.querySelectorAll(`[data-loop-product-id="${productId}"]`).forEach(form=>{let submitButtons=form.querySelectorAll("button[type=submit]");submitButtons.length===0&&(submitButtons=form.querySelectorAll("button")),submitButtons.forEach(btn=>{btn=removeAllEventListenersLoop(btn),btn.addEventListener("click",event=>{const quantity=document.querySelector(PRODUCT_QUANTITY_SELECTOR);loopHandleAddToCart(event,productId,quantity?.value)})})})}function hideOneTimePurchaseOptionLoop(productId){document.querySelectorAll(`form[data-loop-product-id="${productId}"]`).forEach(form=>{form.querySelectorAll(".loop-one-time-purchase-option").forEach(option=>{option.classList.add("announcement-110__loop-display-none")})})}function disableAddToCartBtnLoop(productId){document.querySelectorAll(`[data-loop-product-id="${productId}"]`).forEach(form=>{form.querySelectorAll("button").forEach(btn=>{btn.disabled=!0})})}function enableAddToCartBtnLoop(productId){document.querySelectorAll(`[data-loop-product-id="${productId}"]`).forEach(form=>{form.querySelectorAll("button").forEach(btn=>{btn.disabled=!1})})}function getSelectedSellingPlanLoop(productId){let sp=null;return document.querySelectorAll(`form[data-loop-product-id="${productId}"]`).forEach(form=>{const existingInput=form.querySelector('input[name="selling_plan"]');existingInput?.value&&(sp=Number(existingInput.value))}),sp}function getLoopWidgetProductBundleData(productId){return window.loopProps[productId]?.productBundleData??{}}function getLoopWidgetBundleVariantInfo(productId,variantId){return getLoopWidgetProductBundleData(productId)?.variants?.find(v=>v.shopifyId===Number(variantId))}async function loopWidgetCreateBundleTransaction(productId,payload){try{const authorization=window.loopProps[productId].storeJson.sentinalAuthToken;return(await(await fetch(`${window.loopProps[productId].storeJson.apiUrl.bundleTransaction}`,{method:"POST",headers:{"Content-Type":"application/json",authorization},body:JSON.stringify(payload)})).json()).data.transactionId}catch(error){throw widgetLogger("loopWidgetCreateBundleTransaction",error),error}}function loopWidgetCreateBundleTransactionPayload(productId,quantity,selectedSellingPlanId){const selectedVariantId=getLoopWidgetVariantId(productId),bundleVariant=getLoopWidgetBundleVariantInfo(productId,selectedVariantId);if(!bundleVariant)return{payload:null,bundleVariantDiscount:null};const discount=selectedSellingPlanId?bundleVariant.mappedDiscounts.find(d=>d.purchaseType==="SUBSCRIPTION"):bundleVariant.mappedDiscounts.find(d=>d.purchaseType!=="SUBSCRIPTION");return discount?{payload:{presetProductShopifyId:Number(productId),presetDiscountId:discount.id,presetVariantShopifyId:Number(selectedVariantId),totalQuantity:Number(quantity),sellingPlanShopifyId:Number(selectedSellingPlanId)},bundleVariantDiscount:discount}:{payload:null,bundleVariantDiscount:null}}async function handleBundleTransactionLoopWidget(productId,quantity,selectedSellingPlanId){try{const{payload,bundleVariantDiscount}=loopWidgetCreateBundleTransactionPayload(productId,quantity,selectedSellingPlanId);if(!payload)return{bundleTransactionId:null,bundleVariantDiscount:null};const bundleTransactionId=await loopWidgetCreateBundleTransaction(productId,payload);return bundleTransactionId||enableAddToCartBtnLoop(productId),{bundleTransactionId,bundleVariantDiscount}}catch(error){return enableAddToCartBtnLoop(productId),widgetLogger("handleBundleTransactionLoopWidget",error),{bundleTransactionId:null,bundleVariantDiscount:null}}}async function getLoopWidgetBundleDiscountAttributes(){try{const url=`https://${window.Shopify.cdnHost.split("/cdn")[0]}/cart.json`,res=await(await fetch(url)).json(),loopBundleDiscountAttributes=res.attributes?._loopBundleDiscountAttributes?JSON.parse(res.attributes._loopBundleDiscountAttributes):{},bundleIdsInCart=new Set(res.items.map(item=>item.properties?._bundleId||item.properties?._loopBundleTxnId).filter(Boolean));return Object.keys(loopBundleDiscountAttributes).filter(key=>bundleIdsInCart.has(key)).reduce((obj,key)=>(obj[key]=loopBundleDiscountAttributes[key],obj),{})}catch(error){return widgetLogger("getLoopWidgetBundleDiscountAttributes",error),{}}}async function loopWidgetCreateAddToCartPayload(productId,bundleTransactionId,bundleVariantDiscount,selectedSellingPlanId,selectedBundleVariantId,quantity,productBundleData){const formData={items:[],attributes:{_loopBundleDiscountAttributes:{}}},oldAttr=await getLoopWidgetBundleDiscountAttributes(),currentDiscountAttribute={[bundleTransactionId]:{discountType:bundleVariantDiscount.type,discountValue:bundleVariantDiscount.value,discountComputedValue:bundleVariantDiscount?selectedSellingPlanId?bundleVariantDiscount.sellingPlanComputedDiscounts[selectedSellingPlanId]*(window.loopProps[productId].storeJson?.preferences?.presetDummySkuEnabled?1:quantity):bundleVariantDiscount.oneTimeDiscount*(window.loopProps[productId].storeJson?.preferences?.presetDummySkuEnabled?1:quantity):0}};formData.attributes._loopBundleDiscountAttributes=JSON.stringify({...oldAttr,...currentDiscountAttribute});const selectedBundleVariantProducts=getLoopWidgetBundleVariantInfo(productId,selectedBundleVariantId)?.mappedProductVariants??[];if(window.loopProps[productId].storeJson?.preferences?.presetDummySkuEnabled){const obj={id:selectedBundleVariantId,quantity,selling_plan:selectedSellingPlanId,properties:{_loopBundleTxnId:bundleTransactionId,_isPresetBundleProduct:!0,...window.loopProps[productId].storeJson.preferences.showBundleName?{bundleName:productBundleData.name??""}:{_bundleName:productBundleData.name??""}}};formData.items.push(obj)}else selectedBundleVariantProducts.length&&selectedBundleVariantProducts.forEach(childProduct=>{const obj={id:childProduct.shopifyId,quantity:childProduct.quantity*quantity,selling_plan:selectedSellingPlanId,properties:{_bundleId:bundleTransactionId,_isPresetBundleProduct:!0,...window.loopProps[productId].storeJson.preferences.showBundleName?{bundleName:productBundleData.name??""}:{_bundleName:productBundleData.name??""}}};formData.items.push(obj)});return formData}async function shopifyAddToCartByLoopWidget(payload,productId){const endpoint=`${window.Shopify.routes.root}cart/add.js`;try{const data=await(await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)})).json();await dispatchLoopWidgetEvent(productId,"loopPresetAddToCartSuccessEvent",data)}catch(error){widgetLogger("shopifyAddToCartByLoopWidget",error),enableAddToCartBtnLoop(productId)}}function getLoopWidgetVariantId(productId){return Number(window.loopProps[productId].selectedVariantId)}async function loopHandleAddToCart(event,productId,quantity=1){event.preventDefault(),event.stopPropagation(),disableAddToCartBtnLoop(productId);const bundleVariant=getLoopWidgetBundleVariantInfo(productId,getLoopWidgetVariantId(productId));if(!bundleVariant||bundleVariant.outOfStock||bundleVariant.mappedProductVariants.length===0)return;const productBundleData=getLoopWidgetProductBundleData(productId),selectedSellingPlanId=getSelectedSellingPlanLoop(productId),{bundleTransactionId,bundleVariantDiscount}=await handleBundleTransactionLoopWidget(productId,quantity,selectedSellingPlanId);if(!bundleTransactionId)return;const payload=await loopWidgetCreateAddToCartPayload(productId,bundleTransactionId,bundleVariantDiscount,selectedSellingPlanId,getLoopWidgetVariantId(productId),quantity,productBundleData);await shopifyAddToCartByLoopWidget(payload,productId)}async function dispatchLoopWidgetEvent(productId,eventName,response){const addToCartEvent=new CustomEvent(eventName,{detail:{productId,response}});document.dispatchEvent(addToCartEvent)}function getFirstVariantPlanFromGroup(variantPlans,groupPlans){const variantIds=variantPlans.map(vp=>vp.selling_plan_id);let planToReturn=null;for(let i=0;i<groupPlans.length;i++){const vPlan=groupPlans[i];if(variantIds.includes(vPlan.id)){planToReturn=vPlan;break}}return planToReturn||(planToReturn=groupPlans[0]),planToReturn}function updatePrepaidPriceInUILoop({productId}){const prepaidSellingPlans=window.loopProps[productId].prepaidSellingPlans;if(!window.loopProps[productId]?.prepaidSellingPlans)return;let variant=findSelectedVariantLoop(productId,window.loopProps[productId].selectedVariantId),sellingPlan=window.loopProps&&window.loopProps[productId]?window.loopProps[productId].sellingPlan:{};const product=window.loopProps[productId]?.product||{},{selling_plan_groups}=product,{selling_plan_allocations}=variant;if(selling_plan_groups.map(spg=>{if(Array.isArray(spg.selling_plans)&&spg.selling_plans.length){let firstSellingPlan=getFirstVariantPlanFromGroup(selling_plan_allocations,spg.selling_plans);if(!prepaidSellingPlans[firstSellingPlan.id]||!prepaidSellingPlans[firstSellingPlan.id]?.isPrepaidV2)return;const deliveriesPerBillingCycle=prepaidSellingPlans[firstSellingPlan.id]?.deliveriesPerBillingCycle||1;let sellingPlanAllcotion=selling_plan_allocations.find(a=>Number(a.selling_plan_id)===Number(firstSellingPlan.id))||{};const{selling_plan_group_id,per_delivery_price}=sellingPlanAllcotion;let element=document.querySelector(`#loop-price-${variant.id}-${selling_plan_group_id}`);element&&(element.innerHTML=loopFormatMoney(per_delivery_price/deliveriesPerBillingCycle,!0))}}),sellingPlan&&sellingPlan.selling_plan_group_id){const{selling_plan_group_id,per_delivery_price}=sellingPlan;if(!prepaidSellingPlans[sellingPlan.selling_plan_id]||!prepaidSellingPlans[sellingPlan.selling_plan_id]?.isPrepaidV2)return;const deliveriesPerBillingCycle=prepaidSellingPlans[sellingPlan.selling_plan_id]?.deliveriesPerBillingCycle||1;let element=document.querySelector(`#loop-price-${variant.id}-${selling_plan_group_id}`);element&&(element.innerHTML=loopFormatMoney(per_delivery_price/deliveriesPerBillingCycle,!0))}}function hideDifferentVariantSellingPlansLoop(productData){productData.variants.forEach(variant=>{var sellingPlanIds=variant.selling_plan_allocations.map(allocation=>allocation.selling_plan_id.toString());variant.selling_plan_allocations.forEach(allocation=>{const selectEle=document.querySelector(`#loop-select-${variant.id}-${allocation.selling_plan_group_id}`);selectEle&&selectEle.querySelectorAll("option.loop-selling-plan-selector-option").forEach(function(option){sellingPlanIds.includes(option.value)||option.remove()})})})}
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 25 ---- */

(function () {
  var isFired = false;

  function isCheckoutChampTarget(el) {
    if (!el || !el.getAttribute) return false;

    var href = el.getAttribute('href') || '';
    var action = el.getAttribute('action') || '';
    var onclickStr = el.getAttribute('onclick') || '';
    var cta = el.getAttribute('data-cta') || '';
    var datasetJson = '';
    try {
      datasetJson = el.dataset ? JSON.stringify(el.dataset) : '';
    } catch (err) {
      datasetJson = '';
    }

    // Match storefront + checkout domains, and GTM data-cta used by CC CTAs
    return (
      cta === 'checkout' ||
      href.indexOf('selenepets.com') !== -1 ||
      href.indexOf('selene-pets.com') !== -1 ||
      action.indexOf('selenepets.com') !== -1 ||
      action.indexOf('selene-pets.com') !== -1 ||
      onclickStr.indexOf('selenepets.com') !== -1 ||
      onclickStr.indexOf('selene-pets.com') !== -1 ||
      datasetJson.indexOf('selenepets.com') !== -1 ||
      datasetJson.indexOf('selene-pets.com') !== -1
    );
  }

  // Uses capture phase (true) to run BEFORE other app scripts can block propagation
  document.addEventListener('click', function (e) {
    var el = e.target;
    var isCheckoutTarget = false;

    while (el && el !== document) {
      if (isCheckoutChampTarget(el)) {
        isCheckoutTarget = true;
        break;
      }
      el = el.parentElement;
    }

    // Fires dataLayer event with 1.5s lock to prevent rapid double-click duplicates
    if (isCheckoutTarget && !isFired) {
      isFired = true;

      setTimeout(function () {
        isFired = false;
      }, 1500);

      window.dataLayer = window.dataLayer || [];

      window.dataLayer.push({
        'event': 'cc_add_to_cart',
        'click_source': 'destination_interceptor'
      });
    }
  }, true);
})();
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 26 ---- */

  // Prevent duplicate initialization if both app embeds are enabled
  if (window.kachingBundlesAppEmbedLoaded) {
    console.warn('[Kaching Bundles] Multiple app embed blocks detected. Please disable one of them. Skipping duplicate initialization.');
  } else {
    window.kachingBundlesAppEmbedLoaded = true;
    window.kachingBundlesEnabled = true;
    window.kachingBundlesInitialized = false;

    // Allow calling kachingBundlesInitialize before the script is loaded
    (() => {
      let shouldInitialize = false;
      let realInitialize = null;

      window.kachingBundlesInitialize = () => {
        if (realInitialize) {
          realInitialize();
        } else {
          shouldInitialize = true;
        }
      };

      Object.defineProperty(window, '__kachingBundlesInitializeInternal', {
        set(fn) {
          realInitialize = fn;
          if (shouldInitialize) {
            shouldInitialize = false;
            fn();
          }
        },
        get() {
          return realInitialize;
        }
      });
    })();
  }
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 27 ---- */
(function(){var m=/(?:^|;\s*)sp_link_code=([A-Z0-9-]{2,40})(?:;|$)/.exec(document.cookie);if(!m)return;
var d=document,code=m[1],asked={};
function bar(){try{if(sessionStorage.getItem('sp_code_bar')===code)return}catch(e){}
var b=d.createElement('div'),t=d.createElement('span'),x=d.createElement('button');b.id='sp-code-bar';b.setAttribute('role','status');
b.style.cssText='position:relative;z-index:5;box-sizing:border-box;width:100%;padding:10px 44px;background:#e9f9ee;color:#1b6b34;font:600 14px/1.4 Arial,sans-serif;text-align:center;overflow-wrap:anywhere';
t.textContent='Code '+code+' saved. It is applied at checkout on eligible items.';
x.type='button';x.setAttribute('aria-label','Close');x.textContent='×';x.style.cssText='position:absolute;right:4px;top:50%;transform:translateY(-50%);width:36px;height:36px;min-width:0;padding:0;border:0;background:none;color:inherit;font:400 22px/1 Arial,sans-serif;cursor:pointer';
x.onclick=function(){b.remove();try{sessionStorage.setItem('sp_code_bar',code)}catch(e){}};b.appendChild(t);b.appendChild(x);d.body.insertBefore(b,d.body.firstChild)}
function ask(slug,base){var k=slug+'?'+base;return asked[k]=asked[k]||fetch('/api/funnel/quote',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({slug:slug,base:base,code:code})})
.then(function(r){return r.json()}).then(function(q){var p=q&&q.summary&&q.summary.promo;return p&&p.cents>0&&/%/.test(p.label)?p.label:''}).catch(function(){delete asked[k];return ''})}
function line(a){var n=null,run=0;
function go(){var u,slug='',base='',me=++run;try{u=new URL(a.getAttribute('href')||'',location.href);slug=u.pathname.slice(1);base=u.searchParams.get('products')||''}catch(e){}
(/^checkout-/.test(slug)&&base?ask(slug,base):Promise.resolve('')).then(function(label){if(me!==run)return;
if(!n){if(!label)return;n=d.createElement('div');n.className='sp-code-line';n.setAttribute('role','status');n.style.cssText='box-sizing:border-box;width:100%;margin:0 0 10px;padding:9px 12px;border:1px solid #b5e6c4;border-radius:8px;background:#e9f9ee;color:#1b6b34;font:600 14px/1.4 Arial,sans-serif;text-align:center;overflow-wrap:anywhere';
var at=a.closest('.sel-2-atc')||a;at.parentNode.insertBefore(n,at)}
n.textContent=label?'Code '+code+': '+label+' at checkout':'';n.style.display=label?'block':'none'})}
go();new MutationObserver(go).observe(a,{attributes:true,attributeFilter:['href']})}
function start(){bar();[].forEach.call(d.querySelectorAll('.sel-2-atc__btn'),line)}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',start);else start()})()
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 28 ---- */
(function(){try{var k="sp_seen:"+location.pathname;if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,"1");var go=function(){setTimeout(function(){try{fetch("/api/split-seen",{method:"POST",headers:{"content-type":"application/json"},credentials:"same-origin",keepalive:true,body:JSON.stringify({p:location.pathname})}).catch(function(){})}catch(e){}},0)};if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go()}catch(e){}})()
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 29 ---- */
(function(){var a={"app_id":"app_GQ7oB4I9XFSjtC","app_build_id":"apbu_d4Ksv16Ga1hzy"};if(!window.whop){!function(w,d,s,u,n,a,b){if(w[n])return;a=w[n]={q:[],t:+new Date,s:[],o:u,track:function(){a.q.push([+new Date].concat([].slice.call(arguments)))},setScope:function(){a.s=[].slice.call(arguments).filter(function(x){return typeof x==="string"});a.q.push([+new Date,"setScope"].concat(a.s))},scope:function(){var c=[].slice.call(arguments);return{track:function(){a.q.push([+new Date].concat([].slice.call(arguments)).concat([{__scope:c}]))}}}};b=d.createElement(s);b.async=1;b.src=u+"/s.js";d.getElementsByTagName(s)[0].parentNode.insertBefore(b,d.getElementsByTagName(s)[0])}(window,document,"script","https://t.whop.tw","whop");whop.c=a;whop.setScope("biz_JasmzBP5okOhT5");whop.track("page");}else if(window.whop.config){window.whop.config(a);}else{window.whop.c=Object.assign(window.whop.c||{},a);}})();
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- sel-2-header.js_e65d3ce7.js ---- */
(function(){function initSel2Header(root){if(!(!root||root.dataset.sel2HeaderReady==="1")){root.dataset.sel2HeaderReady="1";var toggle=root.querySelector("[data-sel-2-header-toggle]"),drawer=root.querySelector("[data-sel-2-header-drawer]");if(toggle&&drawer&&(toggle.addEventListener("click",function(){var open = window.open =root.classList.toggle("announcement-110__is-menu-open");toggle.setAttribute("aria-expanded",open?"true":"false"),document.documentElement.classList.toggle("announcement-110__sel-2-header-menu-open",open)}),drawer.querySelectorAll("a").forEach(function(link){link.addEventListener("click",function(){root.classList.remove("announcement-110__is-menu-open"),toggle.setAttribute("aria-expanded","false"),document.documentElement.classList.remove("announcement-110__sel-2-header-menu-open")})})),root.classList.contains("sel-2-header--sticky")){var onScroll=function(){root.classList.toggle("announcement-110__is-scrolled",window.scrollY>8)};onScroll(),window.addEventListener("scroll",onScroll,{passive:!0})}var fullNavMin=parseInt(root.getAttribute("data-sel-2-nav-full-min")||"1320",10);(!fullNavMin||fullNavMin<990)&&(fullNavMin=1320),window.addEventListener("resize",function(){window.matchMedia("(min-width: "+fullNavMin+"px)").matches&&(root.classList.remove("announcement-110__is-menu-open"),document.documentElement.classList.remove("announcement-110__sel-2-header-menu-open"),toggle&&toggle.setAttribute("aria-expanded","false"))})}}function boot(){document.querySelectorAll("[data-sel-2-header]").forEach(initSel2Header)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",boot):boot(),document.addEventListener("shopify:section:load",function(event){var root=event.target&&event.target.querySelector("[data-sel-2-header]");root&&initSel2Header(root)})})();
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 31 ---- */
(function(){var d=document,h=d.querySelector('header.sp-nav-hdr');if(!h)return;
var items=[].slice.call(h.querySelectorAll('[data-sp-nav-dd]')),hover=window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches,cur=null,byHover=false;
function set(it,open){var b=it.querySelector('.sp-nav-btn'),p=it.querySelector('.sp-nav-dd');b.classList.toggle('announcement-110__is-open',open);p.classList.toggle('announcement-110__open',open);b.setAttribute('aria-expanded',open?'true':'false')}
function show(it,hv){if(cur&&cur!==it)set(cur,false);cur=it;byHover=hv;set(it,true)}
function hide(){if(cur)set(cur,false);cur=null;byHover=false}
items.forEach(function(it){var b=it.querySelector('.sp-nav-btn');
it.addEventListener('mouseenter',function(){if(hover&&cur!==it)show(it,true)});
it.addEventListener('mouseleave',function(){if(hover&&cur===it)hide()});
b.addEventListener('click',function(){if(cur===it&&byHover){byHover=false;return}if(cur===it)hide();else show(it,false)});});
d.addEventListener('click',function(e){if(cur&&!cur.contains(e.target))hide()});
var dr=d.getElementById('sp-nav-drawer'),bd=d.querySelector('.sp-nav-backdrop'),mb=h.querySelector('.sp-nav-burger'),lg=d.querySelector('.sp-nav-dlogo'),br=h.querySelector('.sel-2-header__brand');
if(d.body){bd&&d.body.appendChild(bd);dr&&d.body.appendChild(dr)}
if(lg&&br&&!lg.firstChild){var c=br.cloneNode(true);c.removeAttribute('id');lg.appendChild(c)}
function isOpen(){return !!dr&&dr.classList.contains('announcement-110__open')}
function openM(){if(!dr)return;dr.classList.add('announcement-110__open');bd&&bd.classList.add('announcement-110__open');mb&&mb.setAttribute('aria-expanded','true');d.documentElement.classList.add('announcement-110__sp-nav-lock');var x=dr.querySelector('.sp-nav-x');x&&setTimeout(function(){x.focus()},50)}
function closeM(f){if(!isOpen())return;dr.classList.remove('announcement-110__open');bd&&bd.classList.remove('announcement-110__open');mb&&mb.setAttribute('aria-expanded','false');d.documentElement.classList.remove('announcement-110__sp-nav-lock');if(f&&mb)mb.focus()}
mb&&mb.addEventListener('click',openM);
[].forEach.call(d.querySelectorAll('[data-sp-nav-close]'),function(e){e.addEventListener('click',function(){closeM(true)})});
dr&&[].forEach.call(dr.querySelectorAll('a'),function(a){a.addEventListener('click',function(){closeM(false)})});
d.addEventListener('keydown',function(e){if(e.key!=='Escape'&&e.key!=='Esc'){if(e.key==='Tab'&&isOpen()){var f=[].slice.call(dr.querySelectorAll('a,button')),a=d.activeElement;if(!f.length)return;if(e.shiftKey&&a===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&a===f[f.length-1]){e.preventDefault();f[0].focus()}}return}
if(isOpen()){closeM(true);return}if(cur){var b=cur.querySelector('.sp-nav-btn');hide();b&&b.focus()}});
window.addEventListener('resize',function(){if(window.innerWidth>=990)closeM(false);else hide()});
})();
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- sel-2-video-slider.js_034e8102.js ---- */
(function(){"use strict";function qs(root,sel){return root.querySelector(sel)}function qsa(root,sel){return Array.prototype.slice.call(root.querySelectorAll(sel))}function toNumber(value,fallback){var n=parseFloat(value);return isNaN(n)?fallback:n}function normalizeId(value){var id=String(value||"").trim();return id?(id.charAt(0)==="#"&&(id=id.slice(1)),id):""}function mobileSlidesToShow(root){var slides=toNumber(root.getAttribute("data-slides-mobile"),1),teaser=toNumber(root.getAttribute("data-teaser-mobile"),.35);return Math.max(1,slides+teaser)}function Sel2VideoSlider(root){this.root=root,this.gliderEl=qs(root,"[data-sel-2-video-glider]"),this.dotsEl=qs(root,"[data-sel-2-video-dots]"),this.prevBtn=qs(root,"[data-sel-2-video-prev]"),this.nextBtn=qs(root,"[data-sel-2-video-next]"),this.slides=qsa(root,"[data-sel-2-video-slide]"),this.glider=null,this.showArrows=root.getAttribute("data-show-arrows")==="true",!(!this.gliderEl||!this.slides.length||typeof window.Glider!="function")&&(this.initGlider(),this.bindNav(),this.bindPlay(),this.bindCta(),this.updateNavVisibility())}Sel2VideoSlider.prototype.initGlider=function(){var root=this.root,slidesDesktop=toNumber(root.getAttribute("data-slides-desktop"),4),showDots=root.getAttribute("data-show-dots")==="true"&&this.dotsEl,self=this;this.glider=new window.Glider(this.gliderEl,{slidesToShow:mobileSlidesToShow(root),slidesToScroll:1,draggable:!0,dragVelocity:2.8,scrollLock:!0,scrollLockDelay:50,resizeLock:!0,duration:.18,easing:function(_x,t,b,c,d){return c*(t/d)+b},dots:showDots?this.dotsEl:void 0,responsive:[{breakpoint:750,settings:{slidesToShow:slidesDesktop,slidesToScroll:1,duration:.18}}]}),showDots?(this.dotsEl.classList.add("announcement-110__sel-2-video-slider-dots"),this.styleDots(),this.gliderEl.addEventListener("glider-refresh",function(){self.styleDots(),self.updateNavVisibility()}),this.gliderEl.addEventListener("glider-animated",function(){self.styleDots(),self.updateNavVisibility()})):(this.gliderEl.addEventListener("glider-refresh",function(){self.updateNavVisibility()}),this.gliderEl.addEventListener("glider-animated",function(){self.updateNavVisibility()})),this.gliderEl.addEventListener("scroll",function(){self.updateNavVisibility()})},Sel2VideoSlider.prototype.bindNav=function(){var self=this;this.showArrows&&(this.prevBtn&&this.prevBtn.addEventListener("click",function(e){e.preventDefault(),self.glider&&typeof self.glider.scrollItem=="function"&&self.glider.scrollItem("prev")}),this.nextBtn&&this.nextBtn.addEventListener("click",function(e){e.preventDefault(),self.glider&&typeof self.glider.scrollItem=="function"&&self.glider.scrollItem("next")}))},Sel2VideoSlider.prototype.updateNavVisibility=function(){if(!this.showArrows){this.prevBtn&&(this.prevBtn.hidden=!0),this.nextBtn&&(this.nextBtn.hidden=!0);return}if(this.gliderEl){var maxScroll=Math.max(0,this.gliderEl.scrollWidth-this.gliderEl.clientWidth),left=this.gliderEl.scrollLeft||0,atStart=left<=2,atEnd=maxScroll<=2||left>=maxScroll-2;this.prevBtn&&(this.prevBtn.hidden=atStart),this.nextBtn&&(this.nextBtn.hidden=atEnd)}},Sel2VideoSlider.prototype.styleDots=function(){this.dotsEl&&qsa(this.dotsEl,".glider-dot").forEach(function(dot){dot.classList.add("announcement-110__sel-2-video-slider-dot")})},Sel2VideoSlider.prototype.stopOtherVideos=function(exceptSlide){var self=this;this.slides.forEach(function(slide){slide!==exceptSlide&&self.restorePlayUi(slide)})},Sel2VideoSlider.prototype.restorePlayUi=function(slide){var player=qs(slide,"[data-sel-2-video-player]"),playBtn=qs(slide,"[data-sel-2-video-play]"),overlay=qs(slide,".sel-2-video-slide__overlay"),poster=qs(slide,".sel-2-video-slide__poster");player&&(player.innerHTML="",player.hidden=!0),slide.classList.remove("announcement-110__is-playing"),playBtn&&(playBtn.hidden=!1),overlay&&(overlay.hidden=!1),poster&&(poster.hidden=!1)},Sel2VideoSlider.prototype.playSlide=function(slide,btn){var player=qs(slide,"[data-sel-2-video-player]");if(!(!player||!btn)){this.stopOtherVideos(slide);var type=btn.getAttribute("data-video-type");player.innerHTML="",player.hidden=!1,slide.classList.add("announcement-110__is-playing"),btn.hidden=!0;var overlay=qs(slide,".sel-2-video-slide__overlay"),poster=qs(slide,".sel-2-video-slide__poster");overlay&&(overlay.hidden=!0),poster&&(poster.hidden=!0);var self=this;if(type==="shopify"){var tpl=qs(slide,"[data-sel-2-video-template]");if(!tpl)return;player.appendChild(tpl.content.cloneNode(!0));var vid=qs(player,"video");if(!vid)return;vid.addEventListener("ended",function(){self.restorePlayUi(slide)});var p=vid.play&&vid.play();p&&p.catch&&p.catch(function(){});return}if(type==="embed"){var url=btn.getAttribute("data-embed-url");if(!url)return;var iframe=document.createElement("iframe");iframe.src=url,iframe.title="Customer story video",iframe.allow="autoplay; encrypted-media; picture-in-picture",iframe.allowFullscreen=!0,iframe.setAttribute("playsinline",""),iframe.className="sel-2-video-slide__iframe",player.appendChild(iframe);return}if(type==="file"){var src=btn.getAttribute("data-video-src");if(!src)return;var fileVid=document.createElement("video");fileVid.src=src,fileVid.controls=!0,fileVid.playsInline=!0,fileVid.autoplay=!0,fileVid.className="sel-2-video-slide__video",fileVid.addEventListener("ended",function(){self.restorePlayUi(slide)}),player.appendChild(fileVid);var playPromise=fileVid.play();playPromise&&playPromise.catch&&playPromise.catch(function(){})}}},Sel2VideoSlider.prototype.bindPlay=function(){var self=this;this.root.addEventListener("click",function(e){var btn=e.target.closest("[data-sel-2-video-play]");if(!(!btn||!self.root.contains(btn)||btn.disabled)&&!(self.gliderEl&&self.gliderEl.classList.contains("drag"))){e.preventDefault();var slide=btn.closest("[data-sel-2-video-slide]");slide&&self.playSlide(slide,btn)}})},Sel2VideoSlider.prototype.bindCta=function(){var cta=qs(this.root,"[data-sel-2-video-cta]");cta&&cta.addEventListener("click",function(e){var targetId=normalizeId(cta.getAttribute("data-scroll-target"));if(targetId){var target=document.getElementById(targetId);target&&(e.preventDefault(),target.scrollIntoView({behavior:"smooth",block:"start"}))}})};function initAll(scope){qsa(scope||document,"[data-sel-2-video-slider]").forEach(function(root){root.getAttribute("data-sel-2-video-slider-ready")!=="true"&&qs(root,"[data-sel-2-video-glider]")&&typeof window.Glider=="function"&&(root.setAttribute("data-sel-2-video-slider-ready","true"),new Sel2VideoSlider(root))})}function boot(){initAll()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",boot):boot(),window.addEventListener("load",function(){initAll()}),document.addEventListener("shopify:section:load",function(event){var section=event.target||document;qsa(section,"[data-sel-2-video-slider]").forEach(function(root){root.removeAttribute("data-sel-2-video-slider-ready")}),initAll(section)})})();
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- sel-2-problem-spotlight.js_d7c3a3e2.js ---- */
(function(){"use strict";var MQ=window.matchMedia("(min-width: 900px)");function parsePct(value,fallback){var n=parseFloat(value);return isNaN(n)?fallback:Math.max(0,Math.min(100,n))}function draw(root){var container=root.querySelector("[data-sel-2-problem-connectors]"),media=root.querySelector("[data-sel-2-problem-media]"),items=root.querySelectorAll("[data-sel-2-problem-item]");if(!(!container||!media)&&(container.innerHTML="",!(!MQ.matches||!root.classList.contains("sel-2-problem-spotlight--connectors")))){var stage=root.querySelector("[data-sel-2-problem-stage]")||container,stageRect=stage.getBoundingClientRect(),mediaEl=media.querySelector(".sel-2-problem-spotlight__media-img--desktop")||media.querySelector(".sel-2-problem-spotlight__media-placeholder")||media.querySelector("img")||media,mediaRect=mediaEl.getBoundingClientRect(),stroke=root.getAttribute("data-connector-color")||getComputedStyle(root).getPropertyValue("--sel-2-ps-line").trim()||"#007BFF",strokeWidth=parseFloat(root.getAttribute("data-connector-stroke"));(isNaN(strokeWidth)||strokeWidth<=0)&&(strokeWidth=1);var dotRadius=parseFloat(root.getAttribute("data-connector-dot"));isNaN(dotRadius)&&(dotRadius=4);var svgNS="http://www.w3.org/2000/svg",svg=document.createElementNS(svgNS,"svg");svg.setAttribute("class","sel-2-problem-spotlight__connectors-svg"),svg.setAttribute("width",String(Math.max(1,stageRect.width))),svg.setAttribute("height",String(Math.max(1,stageRect.height))),svg.setAttribute("viewBox","0 0 "+Math.max(1,stageRect.width)+" "+Math.max(1,stageRect.height)),svg.setAttribute("aria-hidden","true"),Array.prototype.forEach.call(items,function(item){var icon=item.querySelector(".sel-2-problem-spotlight__feature-icon")||item,iconRect=icon.getBoundingClientRect(),startX=iconRect.left-stageRect.left-8,startY=iconRect.top+iconRect.height/2-stageRect.top,tx=parsePct(item.getAttribute("data-target-x"),28),ty=parsePct(item.getAttribute("data-target-y"),50),endX=mediaRect.left-stageRect.left+mediaRect.width*tx/100,endY=mediaRect.top-stageRect.top+mediaRect.height*ty/100;endX>=startX-12&&(endX=Math.max(12,startX-48));var path=document.createElementNS(svgNS,"path");if(path.setAttribute("d","M "+startX.toFixed(1)+" "+startY.toFixed(1)+" L "+endX.toFixed(1)+" "+startY.toFixed(1)+" L "+endX.toFixed(1)+" "+endY.toFixed(1)),path.setAttribute("class","sel-2-problem-spotlight__line"),path.setAttribute("fill","none"),path.setAttribute("stroke",stroke),path.setAttribute("stroke-width",String(strokeWidth)),path.setAttribute("stroke-linecap","round"),path.setAttribute("stroke-linejoin","round"),svg.appendChild(path),dotRadius>0){var dot=document.createElementNS(svgNS,"circle");dot.setAttribute("cx",endX.toFixed(1)),dot.setAttribute("cy",endY.toFixed(1)),dot.setAttribute("r",String(dotRadius)),dot.setAttribute("class","sel-2-problem-spotlight__line-dot"),dot.setAttribute("fill",stroke),svg.appendChild(dot)}}),container.appendChild(svg)}}function bind(root){var raf=0;function schedule(){raf&&cancelAnimationFrame(raf),raf=requestAnimationFrame(function(){draw(root)})}if(schedule(),window.addEventListener("resize",schedule),Array.prototype.forEach.call(root.querySelectorAll("img"),function(img){img.complete||img.addEventListener("load",schedule)}),typeof ResizeObserver=="function"){var ro=new ResizeObserver(schedule);ro.observe(root);var media=root.querySelector("[data-sel-2-problem-media]");media&&ro.observe(media);var content=root.querySelector("[data-sel-2-problem-content]");content&&ro.observe(content)}MQ.addEventListener?MQ.addEventListener("change",schedule):MQ.addListener&&MQ.addListener(schedule)}function init(){var roots=document.querySelectorAll("[data-sel-2-problem-spotlight]");Array.prototype.forEach.call(roots,function(root){root.getAttribute("data-sel-2-problem-ready")||(root.setAttribute("data-sel-2-problem-ready","true"),bind(root))})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",init):init(),document.addEventListener("shopify:section:load",init)})();
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 34 ---- */

  (function () {
    var root = document.getElementById('sel-2-hydration-split-template--16723437944914__sel_2_hydration_split');
    if (!root) return;
    var cta = root.querySelector('[data-sel-2-hydration-cta][data-scroll-target]');
    if (!cta) return;
    cta.addEventListener('click', function (e) {
      var id = (cta.getAttribute('data-scroll-target') || '').trim();
      if (!id) return;
      var target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  })();
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- sel-2-systems-callouts.js_963f82e7.js ---- */
(function(){"use strict";var MQ=window.matchMedia("(min-width: 900px)");function parsePct(value,fallback){var n=parseFloat(value);return isNaN(n)?fallback:Math.max(0,Math.min(100,n))}function parseNum(value,fallback){var n=parseFloat(value);return isNaN(n)?fallback:n}function draw(root){var container=root.querySelector("[data-sel-2-systems-connectors]"),media=root.querySelector("[data-sel-2-systems-media]"),items=root.querySelectorAll("[data-sel-2-systems-card]");if(!(!container||!media)&&(container.innerHTML="",!(!MQ.matches||!root.classList.contains("sel-2-systems-callouts--connectors")))){var stage=root.querySelector("[data-sel-2-systems-stage]")||container.parentElement,stageRect=stage.getBoundingClientRect(),mediaEl=media.querySelector(".sel-2-systems-callouts__img--desktop")||media.querySelector(".sel-2-systems-callouts__placeholder")||media.querySelector("img")||media,mediaRect=mediaEl.getBoundingClientRect(),stroke=root.getAttribute("data-connector-color")||"#007BFF",strokeWidth=parseNum(root.getAttribute("data-connector-stroke"),1);strokeWidth<=0&&(strokeWidth=1);var dotRadius=parseNum(root.getAttribute("data-connector-dot"),4),svgNS="http://www.w3.org/2000/svg",svg=document.createElementNS(svgNS,"svg");svg.setAttribute("class","sel-2-systems-callouts__connectors-svg"),svg.setAttribute("width",String(Math.max(1,stageRect.width))),svg.setAttribute("height",String(Math.max(1,stageRect.height))),svg.setAttribute("viewBox","0 0 "+Math.max(1,stageRect.width)+" "+Math.max(1,stageRect.height)),svg.setAttribute("aria-hidden","true"),Array.prototype.forEach.call(items,function(item){var cardRect=item.getBoundingClientRect(),endPct=parsePct(item.getAttribute("data-end-x"),50),endX=cardRect.left-stageRect.left+cardRect.width*endPct/100,endY=cardRect.top-stageRect.top+4,tx=parsePct(item.getAttribute("data-target-x"),50),ty=parsePct(item.getAttribute("data-target-y"),35),startX=mediaRect.left-stageRect.left+mediaRect.width*tx/100,startY=mediaRect.top-stageRect.top+mediaRect.height*ty/100,showPoint=item.getAttribute("data-show-point")!=="false",elbowY=endY-12;elbowY<=startY+8&&(elbowY=startY+Math.max(24,(endY-startY)*.55));var path=document.createElementNS(svgNS,"path");path.setAttribute("d","M "+startX.toFixed(1)+" "+startY.toFixed(1)+" L "+startX.toFixed(1)+" "+elbowY.toFixed(1)+" L "+endX.toFixed(1)+" "+elbowY.toFixed(1)+" L "+endX.toFixed(1)+" "+endY.toFixed(1)),path.setAttribute("class","sel-2-systems-callouts__line"),path.setAttribute("fill","none"),path.setAttribute("stroke",stroke),path.setAttribute("stroke-width",String(strokeWidth)),path.setAttribute("stroke-linecap","round"),path.setAttribute("stroke-linejoin","round"),svg.appendChild(path),showPoint&&dotRadius>0&&[{x:startX,y:startY},{x:endX,y:endY}].forEach(function(pt){var dot=document.createElementNS(svgNS,"circle");dot.setAttribute("class","sel-2-systems-callouts__line-dot"),dot.setAttribute("cx",pt.x.toFixed(1)),dot.setAttribute("cy",pt.y.toFixed(1)),dot.setAttribute("r",String(dotRadius)),dot.setAttribute("fill",stroke),svg.appendChild(dot)})}),container.appendChild(svg)}}function updateProgress(root){var track=root.querySelector("[data-sel-2-systems-track]"),fill=root.querySelector("[data-sel-2-systems-progress-fill]");if(!(!track||!fill)){var max=track.scrollWidth-track.clientWidth;if(max<=0){fill.style.width="100%";return}fill.style.width=Math.round(track.scrollLeft/max*100)+"%"}}function bind(root){var raf=0;function schedule(){raf&&cancelAnimationFrame(raf),raf=requestAnimationFrame(function(){draw(root),updateProgress(root)})}schedule(),window.addEventListener("resize",schedule),Array.prototype.forEach.call(root.querySelectorAll("img"),function(img){img.complete||img.addEventListener("load",schedule)});var track=root.querySelector("[data-sel-2-systems-track]");if(track&&track.addEventListener("scroll",function(){updateProgress(root)},{passive:!0}),typeof ResizeObserver=="function"){var ro=new ResizeObserver(schedule);ro.observe(root);var media=root.querySelector("[data-sel-2-systems-media]");media&&ro.observe(media),track&&ro.observe(track)}MQ.addEventListener?MQ.addEventListener("change",schedule):MQ.addListener&&MQ.addListener(schedule)}function init(){var roots=document.querySelectorAll("[data-sel-2-systems-callouts]");Array.prototype.forEach.call(roots,function(root){root.getAttribute("data-sel-2-systems-ready")||(root.setAttribute("data-sel-2-systems-ready","true"),bind(root))})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",init):init(),document.addEventListener("shopify:section:load",init)})();
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 36 ---- */

  (function () {
    var root = document.getElementById('sel-2-vet-cards-template--16723437944914__sel_2_vet_cards');
    if (!root) return;
    var cta = root.querySelector('[data-sel-2-vet-cards-cta][data-scroll-target]');
    if (!cta) return;
    cta.addEventListener('click', function (e) {
      var id = (cta.getAttribute('data-scroll-target') || '').trim();
      if (!id) return;
      var target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  })();
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- sel-2-hydration-timeline.js_e1d51529.js ---- */
(function(){"use strict";function qs(root,sel){return root.querySelector(sel)}function qsa(root,sel){return Array.prototype.slice.call(root.querySelectorAll(sel))}function toNumber(value,fallback){var n=parseFloat(value);return isNaN(n)?fallback:n}function Sel2HydrationTimeline(root){this.root=root,this.steps=qsa(root,"[data-sel-2-ht-step]"),this.slides=qsa(root,"[data-sel-2-ht-slide]"),this.thumbs=qsa(root,"[data-sel-2-ht-thumbs]"),this.autoplayBtn=qs(root,"[data-sel-2-ht-autoplay-toggle]"),this.prevBtn=qs(root,"[data-sel-2-ht-prev]"),this.nextBtn=qs(root,"[data-sel-2-ht-next]"),this.index=0,this.timer=null,this.userPaused=!1,this.interval=Math.max(2e3,toNumber(root.getAttribute("data-autoplay-ms"),5e3)),this.autoplay=root.getAttribute("data-autoplay")!=="false",!(!this.steps.length||!this.slides.length)&&(this.bind(),this.setActive(0,!1),this.syncAutoplayButton(),this.autoplay&&!this.userPaused&&this.start())}Sel2HydrationTimeline.prototype.bind=function(){var self=this;this.steps.forEach(function(step,i){step.addEventListener("click",function(){self.setActive(i,!0),self.restart()}),step.addEventListener("keydown",function(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),self.setActive(i,!0),self.restart())})}),this.autoplayBtn&&this.autoplayBtn.addEventListener("click",function(e){e.preventDefault(),e.stopPropagation(),self.toggleAutoplay()}),this.prevBtn&&this.prevBtn.addEventListener("click",function(e){e.preventDefault(),e.stopPropagation(),self.setActive(self.index-1,!0),self.restart()}),this.nextBtn&&this.nextBtn.addEventListener("click",function(e){e.preventDefault(),e.stopPropagation(),self.setActive(self.index+1,!0),self.restart()}),qsa(this.root,"[data-sel-2-ht-mute]").forEach(function(btn){btn.addEventListener("click",function(e){e.stopPropagation(),self.toggleMute(btn)})}),qsa(this.root,"[data-sel-2-ht-play]").forEach(function(btn){btn.addEventListener("click",function(e){e.stopPropagation(),self.toggleVideoPlay(btn)})}),document.addEventListener("visibilitychange",function(){document.hidden?self.stop():self.autoplay&&!self.userPaused&&self.start()})},Sel2HydrationTimeline.prototype.toggleAutoplay=function(){this.userPaused=!this.userPaused,this.userPaused?this.stop():this.autoplay&&this.start(),this.syncAutoplayButton()},Sel2HydrationTimeline.prototype.syncAutoplayButton=function(){if(this.autoplayBtn){var playing=this.autoplay&&!this.userPaused;this.autoplayBtn.classList.toggle("announcement-110__is-playing",playing),this.autoplayBtn.setAttribute("aria-pressed",playing?"true":"false"),this.autoplayBtn.setAttribute("aria-label",playing?"Pause timeline":"Play timeline")}},Sel2HydrationTimeline.prototype.setActive=function(index,userInitiated){var count=Math.min(this.steps.length,this.slides.length);count&&(this.index=(index%count+count)%count,this.steps.forEach(function(step,i){var active=i===this.index;step.classList.toggle("announcement-110__is-active",active),step.setAttribute("aria-current",active?"true":"false"),step.setAttribute("aria-selected",active?"true":"false"),step.tabIndex=active?0:-1},this),this.slides.forEach(function(slide,i){var active=i===this.index;slide.classList.toggle("announcement-110__is-active",active),slide.setAttribute("aria-hidden",active?"false":"true"),this.syncMedia(slide,active,userInitiated)},this),this.thumbs.forEach(function(thumbSet,i){var active=i===this.index;thumbSet.classList.toggle("announcement-110__is-active",active),thumbSet.setAttribute("aria-hidden",active?"false":"true")},this))},Sel2HydrationTimeline.prototype.syncMedia=function(slide,active,userInitiated){var video=qs(slide,"video");if(video)if(active){if(userInitiated||this.autoplay&&!this.userPaused){var playPromise=video.play();playPromise&&typeof playPromise.catch=="function"&&playPromise.catch(function(){})}this.updateVideoPlayButton(slide,!video.paused)}else video.pause(),isNaN(video.duration)||(video.currentTime=0),this.updateVideoPlayButton(slide,!1)},Sel2HydrationTimeline.prototype.updateVideoPlayButton=function(slide,playing){var btn=qs(slide,"[data-sel-2-ht-play]");btn&&(btn.setAttribute("aria-pressed",playing?"true":"false"),btn.classList.toggle("announcement-110__is-playing",playing),btn.setAttribute("aria-label",playing?"Pause video":"Play video"))},Sel2HydrationTimeline.prototype.toggleMute=function(btn){var slide=btn.closest("[data-sel-2-ht-slide]"),video=slide?qs(slide,"video"):null;video&&(video.muted=!video.muted,btn.setAttribute("aria-pressed",video.muted?"true":"false"),btn.classList.toggle("announcement-110__is-muted",video.muted),btn.setAttribute("aria-label",video.muted?"Unmute":"Mute"))},Sel2HydrationTimeline.prototype.toggleVideoPlay=function(btn){var slide=btn.closest("[data-sel-2-ht-slide]"),video=slide?qs(slide,"video"):null;if(video)if(video.paused){var playPromise=video.play();playPromise&&typeof playPromise.catch=="function"&&playPromise.catch(function(){}),this.updateVideoPlayButton(slide,!0)}else video.pause(),this.updateVideoPlayButton(slide,!1)},Sel2HydrationTimeline.prototype.next=function(){this.setActive(this.index+1,!1)},Sel2HydrationTimeline.prototype.start=function(){var self=this;this.stop(),!(!this.autoplay||this.userPaused)&&(this.timer=window.setInterval(function(){self.next()},this.interval))},Sel2HydrationTimeline.prototype.stop=function(){this.timer&&(window.clearInterval(this.timer),this.timer=null)},Sel2HydrationTimeline.prototype.restart=function(){this.stop(),this.autoplay&&!this.userPaused&&this.start()};function initAll(){qsa(document,"[data-sel-2-hydration-timeline]").forEach(function(root){root.getAttribute("data-sel-2-ht-ready")!=="1"&&(root.setAttribute("data-sel-2-ht-ready","1"),new Sel2HydrationTimeline(root))})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",initAll):initAll(),document.addEventListener("shopify:section:load",initAll)})();
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- sel-2-product-gallery.js_8087e018.js ---- */
(function(){"use strict";var galleries=[],FADE_MS=280;function normalizeAltHandle(value){return String(value||"").toLowerCase().replace(/[^a-z0-9-]+/g,"-").replace(/-+/g,"-").replace(/^-+|-+$/g,"")}function isSharedGalleryMedia(media){return media?media.shared===!0||media.shared==="true"?!0:String(media.alt||"").trim()==="":!1}function mediaMatchesHandle(media,handle){if(!handle)return!1;var altHandle=normalizeAltHandle(media&&media.alt);if(!altHandle)return!1;if(altHandle===handle)return!0;if(altHandle.indexOf(handle)===0){var next=altHandle.charAt(handle.length);return next===""||next==="-"}var idx=altHandle.indexOf(handle);if(idx===-1)return!1;var beforeOk=idx===0||altHandle.charAt(idx-1)==="-",afterIdx=idx+handle.length,afterOk=afterIdx===altHandle.length||altHandle.charAt(afterIdx)==="-";return beforeOk&&afterOk}function isHiddenGalleryMedia(media){var alt=String(media&&media.alt||"").toLowerCase();return alt.indexOf("hidden")!==-1&&alt.indexOf("temp-hidden")===-1}function withoutHiddenMedia(mediaList){return(mediaList||[]).filter(function(m){return!isHiddenGalleryMedia(m)})}function filterMediaByHandle(mediaList,handle){var visible=withoutHiddenMedia(mediaList);if(!handle)return[];var exact=[],shared=[];return visible.forEach(function(m){if(isSharedGalleryMedia(m)){shared.push(m);return}mediaMatchesHandle(m,handle)&&exact.push(m)}),exact.concat(shared)}function hydrateImg(img,options){if(!(!img||img.getAttribute("data-hydrated")==="1")){var src=img.getAttribute("data-src"),srcset=img.getAttribute("data-srcset");if(!src&&!srcset&&img.getAttribute("src")){img.setAttribute("data-hydrated","1");return}if(srcset&&(img.srcset=srcset),src&&(img.src=src),options&&options.eager){img.loading="eager";try{img.fetchPriority="high"}catch(e){}}img.setAttribute("data-hydrated","1")}}function whenIdle(fn,timeout){typeof window.requestIdleCallback=="function"?window.requestIdleCallback(fn,{timeout:timeout||1200}):window.setTimeout(fn,timeout||200)}function mediaFromEl(el){return{id:el.getAttribute("data-media-id"),alt:el.getAttribute("data-media-alt")||"",shared:el.getAttribute("data-media-shared")==="true",src:el.getAttribute("data-media-src")||"",srcset:el.getAttribute("data-media-srcset")||"",thumb:el.getAttribute("data-media-thumb")||"",thumbSrcset:el.getAttribute("data-media-thumb-srcset")||""}}function SelGallery(root){this.root=root,this.main=root.querySelector(".sel-2-gallery__main"),this.gliderEl=root.querySelector("[data-sel-2-gallery-glider]"),this.thumbsWrap=root.querySelector("[data-sel-2-gallery-thumbs]"),this.thumbsTrack=root.querySelector("[data-sel-2-gallery-thumbs-track]"),this.prevBtn=root.querySelector("[data-sel-2-gallery-prev]"),this.nextBtn=root.querySelector("[data-sel-2-gallery-next]"),this.index=0,this.visible=[],this.glider=null,this._fadeBusy=!1,this._onSlideVisible=null,this._onAnimated=null,this.visibleThumbCount=4,this.filterOnVariantSelect=root.getAttribute("data-filter-on-variant-select")==="true",this.transition=root.getAttribute("data-transition")||"slide",this.transition!=="fade"&&this.transition!=="slide"&&(this.transition="slide"),this.fadeEnabled=this.transition==="fade",this.showArrows=root.getAttribute("data-show-arrows")==="true";var catalogEl=root.querySelector("[data-sel-2-gallery-catalog]");if(this.catalog=[],catalogEl)try{this.catalog=withoutHiddenMedia(JSON.parse(catalogEl.textContent)||[])}catch(e){console.error("[sel-2] gallery catalog parse failed",e),this.catalog=[]}this.syncVisibleFromDom(),this.initGlider(),this.bindNav(),this.bindThumbs(),this.updateNavVisibility(),this.slideThumbsToActive(!1),this.hydrateNearbySlides(0,{onlyCurrent:!0}),this.scheduleThumbHydration();var self=this;typeof ResizeObserver!="undefined"&&this.main?(this._ro=new ResizeObserver(function(){self.slideThumbsToActive(!1),self.glider&&self.glider.refresh&&self.glider.refresh(!0)}),this._ro.observe(this.main),this.thumbsWrap&&this._ro.observe(this.thumbsWrap)):window.addEventListener("resize",function(){self.slideThumbsToActive(!1)})}SelGallery.prototype.syncVisibleFromDom=function(){var slides=Array.prototype.slice.call(this.root.querySelectorAll("[data-sel-2-gallery-slide]"));if(slides.length){this.visible=slides.map(mediaFromEl);return}var thumbs=Array.prototype.slice.call(this.root.querySelectorAll("[data-sel-2-gallery-thumb]"));this.visible=thumbs.map(mediaFromEl)},SelGallery.prototype.isFadeMode=function(){return this.transition==="fade"||this.root.classList.contains("sel-2-gallery--fade")},SelGallery.prototype.clearGliderCache=function(el){if(el)try{delete el._glider}catch(e){el._glider=void 0}},SelGallery.prototype.unbindGliderEvents=function(){this.gliderEl&&(this._onSlideVisible&&(this.gliderEl.removeEventListener("glider-slide-visible",this._onSlideVisible),this._onSlideVisible=null),this._onAnimated&&(this.gliderEl.removeEventListener("glider-animated",this._onAnimated),this._onAnimated=null))},SelGallery.prototype.destroyGlider=function(){if(this.unbindGliderEvents(),this.glider&&typeof this.glider.destroy=="function")try{this.glider.destroy()}catch(e){}this.clearGliderCache(this.gliderEl),this.glider=null},SelGallery.prototype.initGlider=function(){if(!(!this.gliderEl||typeof window.Glider!="function")&&this.visible.length){this.clearGliderCache(this.gliderEl),this.unbindGliderEvents();var self=this,fade=this.isFadeMode();this.glider=new window.Glider(this.gliderEl,{slidesToShow:1,slidesToScroll:1,draggable:this.visible.length>1,dragVelocity:2.8,scrollLock:!0,scrollLockDelay:50,resizeLock:!0,duration:fade?.01:.18,easing:function(_x,t,b,c,d){return c*(t/d)+b}}),this._onSlideVisible=function(e){var i=e&&e.detail&&typeof e.detail.slide=="number"?e.detail.slide:null;if(i==null&&self.glider&&(i=self.glider.slide),typeof i=="number"){if(self.hydrateNearbySlides(i),i===self.index){self.updateNavVisibility();return}self.index=i,self.syncThumbActive(),self.updateNavVisibility(),self.slideThumbsToActive(!0)}},this._onAnimated=function(){self._fadeBusy=!1,self.main&&self.main.classList.remove("announcement-110__is-fading"),self.updateNavVisibility()},this.gliderEl.addEventListener("glider-slide-visible",this._onSlideVisible),this.gliderEl.addEventListener("glider-animated",this._onAnimated),requestAnimationFrame(function(){self.glider&&self.glider.refresh&&self.glider.refresh(!0),self.main&&self.main.classList.remove("announcement-110__is-fading"),self._fadeBusy=!1})}},SelGallery.prototype.bindNav=function(){var self=this;this.prevBtn&&this.prevBtn.addEventListener("click",function(e){e.preventDefault(),self.setActive(self.index-1)}),this.nextBtn&&this.nextBtn.addEventListener("click",function(e){e.preventDefault(),self.setActive(self.index+1)})},SelGallery.prototype.bindThumbs=function(){var self=this,thumbs=this.root.querySelectorAll("[data-sel-2-gallery-thumb]");Array.prototype.forEach.call(thumbs,function(btn,i){btn.onclick=function(){self.setActive(i)}})},SelGallery.prototype.updateNavVisibility=function(){if(!this.showArrows){this.prevBtn&&(this.prevBtn.hidden=!0),this.nextBtn&&(this.nextBtn.hidden=!0);return}var total=this.visible.length;if(total<=1){this.prevBtn&&(this.prevBtn.hidden=!0),this.nextBtn&&(this.nextBtn.hidden=!0);return}this.prevBtn&&(this.prevBtn.hidden=this.index<=0),this.nextBtn&&(this.nextBtn.hidden=this.index>=total-1)},SelGallery.prototype.syncThumbActive=function(){var thumbs=this.root.querySelectorAll("[data-sel-2-gallery-thumb]");Array.prototype.forEach.call(thumbs,function(t,n){var active=n===this.index;t.classList.toggle("announcement-110__is-active",active),t.setAttribute("aria-pressed",active?"true":"false")}.bind(this))},SelGallery.prototype.setActive=function(i){if(this.visible.length){var nextIndex;if(this.showArrows?nextIndex=Math.max(0,Math.min(i,this.visible.length-1)):nextIndex=(i%this.visible.length+this.visible.length)%this.visible.length,nextIndex===this.index){this.slideThumbsToActive(!0),this.updateNavVisibility();return}var self=this,go=function(){self.hydrateNearbySlides(nextIndex),self.index=nextIndex,self.syncThumbActive(),self.updateNavVisibility(),self.slideThumbsToActive(!0),self.glider&&typeof self.glider.scrollItem=="function"&&self.glider.scrollItem(nextIndex)};if(this.isFadeMode()&&this.main){if(this._fadeBusy)return;this._fadeBusy=!0,this.main.classList.add("announcement-110__is-fading"),window.setTimeout(function(){go(),window.setTimeout(function(){self.main&&self.main.classList.remove("announcement-110__is-fading"),self._fadeBusy=!1},FADE_MS)},FADE_MS);return}go()}},SelGallery.prototype.sizeThumbs=function(){if(!(!this.thumbsWrap||!this.thumbsTrack)){var thumbs=this.thumbsTrack.querySelectorAll("[data-sel-2-gallery-thumb]");if(thumbs.length){var wrapW=this.thumbsWrap.clientWidth,styles=window.getComputedStyle(this.thumbsTrack),gap=parseFloat(styles.columnGap||styles.gap)||16,visible=this.visibleThumbCount,width=(wrapW-(visible-1)*gap)/visible;Array.prototype.forEach.call(thumbs,function(thumb){thumb.style.flex="0 0 "+width+"px",thumb.style.width=width+"px",thumb.style.maxWidth=width+"px"})}}},SelGallery.prototype.slideThumbsToActive=function(smooth){if(!(!this.thumbsWrap||!this.thumbsTrack)){this.sizeThumbs();var thumbs=this.thumbsTrack.querySelectorAll("[data-sel-2-gallery-thumb]"),total=thumbs.length;if(total){smooth===!1?this.thumbsTrack.style.transition="none":this.thumbsTrack.style.transition="";var visible=this.visibleThumbCount;if(total<=visible){this.thumbsTrack.style.transform="translate3d(0, 0, 0)",smooth===!1&&(this.thumbsTrack.offsetWidth,this.thumbsTrack.style.transition="");return}var start=Math.max(0,Math.min(this.index-1,total-visible)),styles=window.getComputedStyle(this.thumbsTrack),gap=parseFloat(styles.columnGap||styles.gap)||16,step=thumbs[0].getBoundingClientRect().width+gap,offset=start*step;this.thumbsTrack.style.transform="translate3d("+-offset+"px, 0, 0)",smooth===!1&&(this.thumbsTrack.offsetWidth,this.thumbsTrack.style.transition="")}}},SelGallery.prototype.hydrateNearbySlides=function(atIndex,opts){if(this.gliderEl){opts=opts||{};var slides=this.gliderEl.querySelectorAll("[data-sel-2-gallery-slide]");if(slides.length)for(var i=typeof atIndex=="number"?atIndex:this.index||0,radius=opts.onlyCurrent?0:opts.radius!=null?opts.radius:1,start=Math.max(0,i-radius),end=Math.min(slides.length-1,i+radius),n=start;n<=end;n++){var img=slides[n]&&slides[n].querySelector("img.sel-2-gallery__main-img");if(img){if(img.getAttribute("src")&&!img.getAttribute("data-src")){img.setAttribute("data-hydrated","1");continue}hydrateImg(img,{eager:n===i})}}}},SelGallery.prototype.scheduleThumbHydration=function(){var self=this;whenIdle(function(){self.hydrateThumbs(),self.hydrateNearbySlides(self.index||0)},1500)},SelGallery.prototype.hydrateThumbs=function(){if(this.root){var imgs=this.root.querySelectorAll(".sel-2-gallery__thumb-img[data-src]");Array.prototype.forEach.call(imgs,function(img){hydrateImg(img)})}},SelGallery.prototype.createSlide=function(media,eager){var slide=document.createElement("div");slide.className="sel-2-gallery__slide",slide.setAttribute("data-sel-2-gallery-slide",""),slide.setAttribute("data-media-id",media.id||""),slide.setAttribute("data-media-src",media.src||""),slide.setAttribute("data-media-srcset",media.srcset||""),slide.setAttribute("data-media-alt",media.alt||""),slide.setAttribute("data-media-shared",media.shared===!0||media.shared==="true"?"true":"false"),slide.setAttribute("data-media-thumb",media.thumb||""),slide.setAttribute("data-media-thumb-srcset",media.thumbSrcset||"");var img=document.createElement("img");if(img.className="sel-2-gallery__main-img",img.alt=media.alt||"",img.sizes="(min-width: 900px) min(58vw, 720px), 92vw",img.decoding="async",img.width=1400,img.height=1400,eager){img.loading="eager";try{img.fetchPriority="high"}catch(e){}media.srcset&&(img.srcset=media.srcset),img.src=media.src||media.thumb||"",img.setAttribute("data-hydrated","1")}else{img.loading="lazy";try{img.fetchPriority="low"}catch(e2){}media.src&&img.setAttribute("data-src",media.src),media.srcset&&img.setAttribute("data-srcset",media.srcset)}return slide.appendChild(img),slide},SelGallery.prototype.renderSlides=function(list){if(this.main){this.destroyGlider(),this._fadeBusy=!1,this.main.classList.remove("announcement-110__is-fading");var wrap=document.createElement("div");wrap.className="sel-2-gallery__glider-wrap glider-contain";var track=document.createElement("div");track.className="glider sel-2-gallery__glider",track.setAttribute("data-sel-2-gallery-glider","");var self=this;(list||[]).forEach(function(media,i){track.appendChild(self.createSlide(media,i===0))}),wrap.appendChild(track);var keep=[];if(Array.prototype.forEach.call(this.main.children,function(child){child.classList&&child.classList.contains("sel-2-gallery__nav")&&keep.push(child)}),this.main.innerHTML="",this.main.appendChild(wrap),keep.forEach(function(btn){self.main.appendChild(btn)}),this.prevBtn=this.main.querySelector("[data-sel-2-gallery-prev]"),this.nextBtn=this.main.querySelector("[data-sel-2-gallery-next]"),this.gliderEl=track,this.visible=(list||[]).slice(),this.index=0,!this.visible.length){wrap.remove();var placeholder=document.createElement("div");placeholder.className="sel-2-gallery__main-media sel-2-gallery__main-media--placeholder",placeholder.innerHTML='<svg class="sel-2-gallery__placeholder" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect width="100" height="100" fill="#eee"/></svg>',this.main.insertBefore(placeholder,this.main.firstChild),this.gliderEl=null;return}this.initGlider(),this.glider&&typeof this.glider.scrollItem=="function"&&this.glider.scrollItem(0,!0),this.hydrateNearbySlides(0,{onlyCurrent:!0}),whenIdle(function(){self.hydrateNearbySlides(0)},800)}},SelGallery.prototype.renderThumbs=function(list){if(this.thumbsWrap){if(!list||!list.length){this.thumbsWrap.hidden=!0,this.thumbsWrap.innerHTML="",this.thumbsTrack=null;return}this.thumbsWrap.hidden=list.length<2;var track=document.createElement("div");track.className="sel-2-gallery__thumbs-track",track.setAttribute("role","list"),track.setAttribute("data-sel-2-gallery-thumbs-track","");var self=this;list.forEach(function(media,i){var btn=document.createElement("button");btn.type="button",btn.className="sel-2-gallery__thumb"+(i===0?" is-active":""),btn.setAttribute("role","listitem"),btn.setAttribute("data-sel-2-gallery-thumb",""),btn.setAttribute("data-media-id",media.id||""),btn.setAttribute("data-media-src",media.src||""),btn.setAttribute("data-media-srcset",media.srcset||""),btn.setAttribute("data-media-alt",media.alt||""),btn.setAttribute("data-media-shared",media.shared===!0||media.shared==="true"?"true":"false"),btn.setAttribute("data-media-thumb",media.thumb||""),btn.setAttribute("data-media-thumb-srcset",media.thumbSrcset||""),btn.setAttribute("aria-label","View image "+(i+1)),btn.setAttribute("aria-pressed",i===0?"true":"false");var img=document.createElement("img");img.className="sel-2-gallery__thumb-img",img.alt=media.alt||"",img.loading="lazy",img.decoding="async",img.sizes="(min-width: 900px) 180px, 28vw",img.width=800,img.height=800;try{img.fetchPriority="low"}catch(e){}media.thumb&&img.setAttribute("data-src",media.thumb),media.thumbSrcset&&img.setAttribute("data-srcset",media.thumbSrcset),btn.appendChild(img),btn.addEventListener("click",function(){self.setActive(i)}),track.appendChild(btn)}),this.thumbsWrap.innerHTML="",this.thumbsWrap.appendChild(track),this.thumbsTrack=track,this.slideThumbsToActive(!1),this.updateNavVisibility(),this.scheduleThumbHydration()}},SelGallery.prototype.applyFilter=function(state){if(!(!state||!this.filterOnVariantSelect)){var handle=state.variant_handle?String(state.variant_handle):"";if(handle){var next=filterMediaByHandle(this.catalog,handle);this.isVariantFiltered=!0,this.activeVariantHandle=handle,this.index=0,this.root.classList.add("announcement-110__sel-2-gallery-variant-filtered"),this.root.setAttribute("data-active-variant-handle",handle),this.renderSlides(next),this.renderThumbs(next);var self=this;requestAnimationFrame(function(){self.syncThumbActive(),self.updateNavVisibility(),self.slideThumbsToActive(!1),self.glider&&typeof self.glider.scrollItem=="function"&&self.glider.scrollItem(0,!0),self.hydrateNearbySlides(0,{onlyCurrent:!0})})}}};function initGalleries(scope){var roots=(scope||document).querySelectorAll("[data-sel-2-gallery]");Array.prototype.forEach.call(roots,function(root){root.dataset.selGalleryReady!=="true"&&typeof window.Glider=="function"&&(root.dataset.selGalleryReady="true",galleries.push(new SelGallery(root)))})}document.addEventListener("sel-2:variant-change",function(e){var state=e&&e.detail?e.detail:null;galleries.forEach(function(g){g.applyFilter(state)})});function boot(){initGalleries()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",boot):boot(),window.addEventListener("load",boot),setTimeout(boot,300),document.addEventListener("shopify:section:load",function(event){var section=event.target||document;Array.prototype.forEach.call(section.querySelectorAll("[data-sel-2-gallery]"),function(root){root.dataset.selGalleryReady="false"}),galleries=galleries.filter(function(g){return document.body.contains(g.root)}),initGalleries(section)})})();
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- sel-2-checkoutchamp-selector.js_03bc242e.js ---- */
(function(){"use strict";function parseJson(element){if(!element)return null;try{return JSON.parse(element.textContent)}catch(error){return console.error("[sel-2] Invalid selector JSON",error),null}}function formatMoney(cents){var value=Number(cents);if(!isFinite(value))return"";if(window.Shopify&&typeof window.Shopify.formatMoney=="function")try{var format=window.theme&&window.theme.moneyFormat||window.Shopify.money_format||"${{amount}}";return window.Shopify.formatMoney(value,format)}catch(error){}return"$"+(value/100).toFixed(2)}function getOptionValue(variant,position){return!variant||!position?"":String(variant["option"+position]||"").trim()}function toHandlePart(value){return String(value||"").toLowerCase().replace(/[^a-z0-9-]+/g,"-").replace(/-+/g,"-").replace(/^-+|-+$/g,"")}function buildVariantHandle(variant){return variant?variant.image_filter_handle?String(variant.image_filter_handle):["option1","option2","option3"].map(function(key){return toHandlePart(variant[key])}).filter(Boolean).join("-"):""}function normalizeModel(value){var model=String(value||"").toLowerCase();return model.indexOf("plug")!==-1||model.indexOf("non")!==-1?"non-wireless":model.indexOf("wireless")!==-1?"wireless":""}function normalizeSize(value){var size=String(value||"").toLowerCase();return size.indexOf("7")!==-1?"7l":size.indexOf("4")!==-1?"4l":""}function isPreferredGiftVariant(variant,bundlePosition){if(!variant||!bundlePosition)return!1;var value=getOptionValue(variant,bundlePosition).toLowerCase();return value.indexOf("with")!==-1&&(value.indexOf("gift")!==-1||value.indexOf("dental")!==-1)}function initializeSelector(wrapper){if(!wrapper||wrapper.hasAttribute("data-sel-2-cc-bound"))return;var selector=wrapper.querySelector("[data-sel-2-checkout-selector]"),variantsData=parseJson(wrapper.querySelector("#sel-2-product-variants-data")),checkoutConfig=parseJson(wrapper.querySelector("[data-sel-2-checkout-config]"));if(!selector||!variantsData||!Array.isArray(variantsData.variants)||!variantsData.variants.length)return;wrapper.setAttribute("data-sel-2-cc-bound","true");var variants=variantsData.variants,stylePosition=Number(variantsData.style_position)||1,sizePosition=Number(variantsData.size_position)||2,bundlePosition=Number(variantsData.bundle_position)||0,selectedStyle=selector.getAttribute("data-selected-style")||"",selectedSize=selector.getAttribute("data-selected-size")||"";function getSelectedValue(attribute){var active=selector.querySelector("["+attribute+"].announcement-110__is-active");return active&&active.getAttribute("data-option-value")||""}function syncStateFromDom(){selectedStyle=getSelectedValue("data-sel-2-cc-style")||selectedStyle,selectedSize=getSelectedValue("data-sel-2-cc-size")||selectedSize}function matchingVariants(style,size){return variants.filter(function(variant){return getOptionValue(variant,stylePosition)===String(style||"").trim()&&getOptionValue(variant,sizePosition)===String(size||"").trim()})}function findVariant(style,size){var matches=matchingVariants(style,size);if(!matches.length)return null;for(var index=0;index<matches.length;index+=1)if(isPreferredGiftVariant(matches[index],bundlePosition))return matches[index];return matches[0]}function selectedVariant(){return findVariant(selectedStyle,selectedSize)}function setText(selectorString,text){var element=selector.querySelector(selectorString);element&&(element.textContent=text||"")}function setOptionalText(selectorString,text){var element=selector.querySelector(selectorString);element&&(element.textContent=text||"",element.hidden=!text)}function updateOptionPrices(){var styleOptions=selector.querySelectorAll("[data-sel-2-cc-style]");Array.prototype.forEach.call(styleOptions,function(option){var style=option.getAttribute("data-option-value")||"",variant=findVariant(style,selectedSize),price=option.querySelector("[data-sel-2-cc-option-price]"),compare=option.querySelector("[data-sel-2-cc-option-compare]");if(price&&(price.textContent=variant?formatMoney(variant.price):""),compare){var compareText=variant&&Number(variant.compare_at_price)>Number(variant.price)?formatMoney(variant.compare_at_price):"";compare.textContent=compareText,compare.hidden=!compareText}})}function updateFountainImage(){var image=selector.querySelector("[data-sel-2-cc-fountain-image]");if(image){var images=checkoutConfig&&checkoutConfig.fountainImages?checkoutConfig.fountainImages:null;if(images){var isWireless=normalizeModel(selectedStyle)==="wireless",nextSrc=isWireless?images.wireless:images.plugin;nextSrc&&(image.src=nextSrc,image.removeAttribute("srcset"),image.alt="")}}}function updateIncludedAndSummary(variant){if(variant){var model=normalizeModel(selectedStyle)==="wireless"?"Wireless":"Non-Wireless",capacity=normalizeSize(selectedSize)==="7l"?"7L":"4L",price=Number(variant.price)||0,compare=Number(variant.compare_at_price)||0,giftsValue=typeof window.SP_SEL2_GIFTS=="number"&&isFinite(window.SP_SEL2_GIFTS)&&window.SP_SEL2_GIFTS>=0?window.SP_SEL2_GIFTS:5996,totalCompare=Math.max(compare||price,price)+giftsValue,savings=Math.max(totalCompare-price,0);setText("[data-sel-2-cc-fountain-title]",capacity+" "+model+" Fountain"),setText("[data-sel-2-cc-fountain-price]",formatMoney(price)),setOptionalText("[data-sel-2-cc-fountain-compare]",compare>price?formatMoney(compare):""),setText("[data-sel-2-cc-total-price]",formatMoney(price)),setText("[data-sel-2-cc-total-compare]",formatMoney(totalCompare)),setOptionalText("[data-sel-2-cc-save]",savings>0?"SAVE "+formatMoney(savings):""),updateFountainImage()}}function updateHeroPriceAndCta(variant){if(variant){var currentPrice=formatMoney(variant.price),comparePrice=Number(variant.compare_at_price)>Number(variant.price)?formatMoney(variant.compare_at_price):"",currentElements=wrapper.querySelectorAll("[data-sel-2-price-current]"),compareElements=wrapper.querySelectorAll("[data-sel-2-price-compare]");Array.prototype.forEach.call(currentElements,function(element){element.textContent=currentPrice,element.setAttribute("data-sel-2-price-cents",String(variant.price))}),Array.prototype.forEach.call(compareElements,function(element){element.textContent=comparePrice,element.hidden=!comparePrice,comparePrice&&element.removeAttribute("hidden")});var button=wrapper.querySelector("[data-sel-2-atc-btn]");if(button){var buttonPrice=button.querySelector("[data-sel-2-atc-price]");buttonPrice&&(buttonPrice.textContent=currentPrice,buttonPrice.setAttribute("data-sel-2-price-cents",String(variant.price)))}syncCheckoutButtonHref()}}function notifyGallery(variant){variant&&document.dispatchEvent(new CustomEvent("sel-2:variant-change",{detail:{force:!0,model:selectedStyle,size:selectedSize,bundle:getOptionValue(variant,bundlePosition),variant_handle:buildVariantHandle(variant)}}))}function updateSelection(options){options=options||{},syncStateFromDom();var variant=selectedVariant();updateOptionPrices(),updateIncludedAndSummary(variant),updateHeroPriceAndCta(variant),options.notifyGallery&&notifyGallery(variant)}function selectOption(option,groupAttribute){var options=selector.querySelectorAll("["+groupAttribute+"]");Array.prototype.forEach.call(options,function(item){item.classList.remove("announcement-110__is-active"),item.setAttribute("aria-pressed","false")}),option.classList.add("announcement-110__is-active"),option.setAttribute("aria-pressed","true"),updateSelection({notifyGallery:!0})}selector.addEventListener("click",function(event){var sizeOption=event.target.closest("[data-sel-2-cc-size]"),styleOption=event.target.closest("[data-sel-2-cc-style]"),guideTrigger=event.target.closest(".sel-2-cc-selector__guide-trigger");if(sizeOption&&selector.contains(sizeOption)){selectOption(sizeOption,"data-sel-2-cc-size");return}if(styleOption&&selector.contains(styleOption)){selectOption(styleOption,"data-sel-2-cc-style");return}if(guideTrigger&&selector.contains(guideTrigger)){var guide=guideTrigger.parentElement.querySelector(".sel-2-cc-selector__guide");if(!guide)return;var willOpen=guide.hidden,guides=selector.querySelectorAll(".sel-2-cc-selector__guide"),triggers=selector.querySelectorAll(".sel-2-cc-selector__guide-trigger");Array.prototype.forEach.call(guides,function(item){item.hidden=!0}),Array.prototype.forEach.call(triggers,function(item){item.setAttribute("aria-expanded","false")}),guide.hidden=!willOpen,guideTrigger.setAttribute("aria-expanded",willOpen?"true":"false")}}),document.addEventListener("click",function(event){if(!selector.contains(event.target)){var guides=selector.querySelectorAll(".sel-2-cc-selector__guide"),triggers=selector.querySelectorAll(".sel-2-cc-selector__guide-trigger");Array.prototype.forEach.call(guides,function(guide){guide.hidden=!0}),Array.prototype.forEach.call(triggers,function(trigger){trigger.setAttribute("aria-expanded","false")})}});function buildProductString(offer){if(!offer||!offer.offerId)return"";var product=String(offer.offerId);return offer.variantId&&(product+="."+String(offer.variantId)),product+":1"}function buildCheckoutUrl(){if(!checkoutConfig||!checkoutConfig.baseUrl)return"";var model=normalizeModel(selectedStyle),size=normalizeSize(selectedSize),mainOffer=checkoutConfig.mainOffers&&checkoutConfig.mainOffers[model+"|"+size];if(!mainOffer)return checkoutConfig.baseUrl;var products=[buildProductString(mainOffer)],gifts=checkoutConfig.gifts||{},replacement=gifts.replacementFilters&&gifts.replacementFilters[model];[replacement,gifts.dentalBoost,gifts.oneYearGuarantee,gifts.fiveYearWarranty].forEach(function(offer){var productString=buildProductString(offer);productString&&products.push(productString)});var checkoutUrl=new URL(checkoutConfig.baseUrl,window.location.origin);checkoutUrl.searchParams.set("products",products.join(";"));var currentParams=new URL(window.location.href).searchParams;return currentParams.forEach(function(value,key){var normalizedKey=String(key).toLowerCase();normalizedKey!=="id"&&normalizedKey!=="products"&&checkoutUrl.searchParams.append(key,value)}),checkoutUrl.toString()}function syncCheckoutButtonHref(){var ctaLink=wrapper.querySelector('a[data-sel-2-atc-btn][data-cta="checkout"]');if(ctaLink){var redirectUrl=checkoutConfig&&checkoutConfig.baseUrl?checkoutConfig.baseUrl:"#";try{var built=buildCheckoutUrl();built&&(redirectUrl=built)}catch(error){console.error("[sel-2] Error building CheckoutChamp URL:",error)}ctaLink.setAttribute("href",redirectUrl)}}var cta=wrapper.querySelector("[data-sel-2-atc-btn]");if(cta){var handleNativeCheckoutClick=function(event){var href=cta.getAttribute("href")||"";if(!href||href==="#"){event&&typeof event.preventDefault=="function"&&event.preventDefault();return}var loading=wrapper.querySelector("[data-sel-2-atc-loading]");loading&&(loading.classList.add("announcement-110__is-active"),loading.setAttribute("aria-hidden","false"))};cta._handleSel2Checkout&&(cta.removeEventListener("click",cta._handleSel2Checkout,!0),delete cta._handleSel2Checkout),cta.onclick=null,cta.removeAttribute("onclick"),cta.removeAttribute("aria-disabled"),cta.style.pointerEvents="",cta._handleSel2Checkout=handleNativeCheckoutClick,cta.addEventListener("click",handleNativeCheckoutClick,!0),syncCheckoutButtonHref()}function initializeCountdown(){if(selector.hasAttribute("data-sel-2-cc-countdown-bound"))return;selector.setAttribute("data-sel-2-cc-countdown-bound","true");var storageKey="sel2CheckoutTimerEndAt",duration=720*60*1e3,endAt=0;try{endAt=Number(localStorage.getItem(storageKey))||0}catch(error){endAt=0}if(endAt<=Date.now()){endAt=Date.now()+duration;try{localStorage.setItem(storageKey,String(endAt))}catch(error){}}function pad(value){return String(value).padStart(2,"0")}function tick(){var remaining=endAt-Date.now();if(remaining<=0){endAt=Date.now()+duration,remaining=duration;try{localStorage.setItem(storageKey,String(endAt))}catch(error){}}var totalSeconds=Math.floor(remaining/1e3);setText("[data-sel-2-cc-day]",pad(Math.floor(totalSeconds/86400))),setText("[data-sel-2-cc-hour]",pad(Math.floor(totalSeconds%86400/3600))),setText("[data-sel-2-cc-minute]",pad(Math.floor(totalSeconds%3600/60))),setText("[data-sel-2-cc-second]",pad(totalSeconds%60))}tick(),window.setInterval(tick,1e3)}initializeCountdown(),updateSelection({notifyGallery:!1})}function initializeSocialProof(){var elements=document.querySelectorAll("[data-sel-2-social-count]");if(elements.length){var storageKey="sel2DogParentsCounterV2",state;try{state=JSON.parse(localStorage.getItem(storageKey)||"null")}catch(error){state=null}var now=Date.now();(!state||!state.startedAt||now-state.startedAt>=864e5)&&(state={count:Math.floor(Math.random()*201)+400,startedAt:now,updatedAt:now});var elapsedSteps=Math.floor((now-state.updatedAt)/3e5);elapsedSteps>0&&(state.count+=elapsedSteps*3,state.updatedAt+=elapsedSteps*3e5);try{localStorage.setItem(storageKey,JSON.stringify(state))}catch(error){}Array.prototype.forEach.call(elements,function(element){element.textContent=String(state.count)})}}function formatUsShipDate(daysAhead){for(var formatter=new Intl.DateTimeFormat("en-CA",{timeZone:"America/New_York",year:"numeric",month:"2-digit",day:"2-digit"}),parts=formatter.formatToParts(new Date),year=0,month=0,day=0,i=0;i<parts.length;i+=1)parts[i].type==="year"&&(year=Number(parts[i].value)),parts[i].type==="month"&&(month=Number(parts[i].value)),parts[i].type==="day"&&(day=Number(parts[i].value));var ship=new Date(Date.UTC(year,month-1,day+(daysAhead||2)));return new Intl.DateTimeFormat("en-US",{timeZone:"UTC",weekday:"short",month:"short",day:"2-digit"}).format(ship)}function initializeShippingBars(){var dates=document.querySelectorAll("[data-sel-2-ship-date]");if(dates.length){var label=formatUsShipDate(2);Array.prototype.forEach.call(dates,function(element){element.textContent=label})}initializeShippingFlags()}function countryCodeToFlag(code){if(!code||typeof code!="string"||code.length!==2)return"\uD83C\uDDFA\uD83C\uDDF8";var upper=code.toUpperCase();return/^[A-Z]{2}$/.test(upper)?String.fromCodePoint(127397+upper.charCodeAt(0),127397+upper.charCodeAt(1)):"\uD83C\uDDFA\uD83C\uDDF8"}function applyShippingFlags(countryCode){var flags=document.querySelectorAll("[data-sel-2-ship-flag]");if(flags.length){var emoji=countryCodeToFlag(countryCode);Array.prototype.forEach.call(flags,function(element){element.textContent=emoji,element.setAttribute("aria-label",String(countryCode||"US").toUpperCase())})}}function resolveVisitorCountryCode(){var storageKey="sel2VisitorCountryCodeV1";try{var cached=sessionStorage.getItem(storageKey);if(cached&&/^[A-Za-z]{2}$/.test(cached))return Promise.resolve(cached.toUpperCase())}catch(error){}return fetch("/browsing_context_suggestions.json",{credentials:"same-origin",headers:{Accept:"application/json"}}).then(function(response){if(!response.ok)throw new Error("browsing context lookup failed");return response.json()}).then(function(data){var detected=data&&data.detected_values?data.detected_values:null,code=detected&&detected.country&&detected.country.handle||window.Shopify&&Shopify.country||"US";code=String(code||"US"),/^[A-Za-z]{2}$/.test(code)||(code="US"),code=code.toUpperCase();try{sessionStorage.setItem(storageKey,code)}catch(error){}return code}).catch(function(){try{if(window.Shopify&&typeof Shopify.country=="string"&&Shopify.country.length===2)return Shopify.country.toUpperCase()}catch(error){}return"US"})}function initializeShippingFlags(){var flags=document.querySelectorAll("[data-sel-2-ship-flag]");flags.length&&resolveVisitorCountryCode().then(applyShippingFlags)}function initialize(){var wrappers=document.querySelectorAll("[data-sel-2-product-selector]");Array.prototype.forEach.call(wrappers,initializeSelector),initializeSocialProof(),initializeShippingBars()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",initialize):initialize(),document.addEventListener("shopify:section:load",initialize)})();
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 40 ---- */
(function(){var f=function(price){var m=/(\d[\d.,\s]*\d|\d)/.exec(price);if(!m)return null;var raw=m[1].replace(/\s/g,"");var dec=/[.,](\d{2})$/.exec(raw);var mark=dec?raw.charAt(raw.length-3):".";var cents=dec?Number(raw.slice(0,-3).replace(/[.,]/g,""))*100+Number(dec[1]):Number(raw.replace(/[.,]/g,""))*100;if(!isFinite(cents)||cents<=0)return null;var d=Math.ceil(cents/365);var c=String(d%100);if(c.length<2)c="0"+c;return price.slice(0,m.index)+Math.floor(d/100)+mark+c+price.slice(m.index+m[1].length);};function run(){var p=document.querySelector("[data-sel-2-cc-total-price]"),o=document.querySelector("[data-sp-cro240w-day]");if(!p||!o)return;var u=function(){var t=f((p.textContent||"").trim());if(t&&o.textContent!==t)o.textContent=t;};u();new MutationObserver(u).observe(p,{childList:true,characterData:true,subtree:true});}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();})();
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 41 ---- */

  (function () {
    var note = document.getElementById('sel-2-sub-note-subscription_note_pDrMKw');
    if (!note || note.getAttribute('data-sel-2-sub-note-bound') === 'true') return;
    note.setAttribute('data-sel-2-sub-note-bound', 'true');

    var toggle = note.querySelector('[data-sel-2-sub-note-toggle]');
    var panel = note.querySelector('[data-sel-2-sub-note-panel]');
    if (!toggle || !panel) return;

    function setOpen(open) {
      note.classList.toggle('announcement-110__is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        panel.hidden = false;
        void panel.offsetHeight;
        panel.classList.add('announcement-110__is-open');
      } else {
        panel.classList.remove('announcement-110__is-open');
        window.setTimeout(function () {
          if (!note.classList.contains('announcement-110__is-open')) panel.hidden = true;
        }, 320);
      }
    }

    toggle.addEventListener('click', function (event) {
      event.preventDefault();
      setOpen(!note.classList.contains('announcement-110__is-open'));
    });
  })();
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 42 ---- */

  (function () {
    var root = document.getElementById('sel-2-faq-template--16723437944914__sel_2_faq');
    if (!root) return;
    var accordion = root.getAttribute('data-accordion') === 'true';
    if (!accordion) return;
    var items = root.querySelectorAll('[data-sel-2-faq-item]');
    items.forEach(function (item) {
      item.addEventListener('toggle', function () {
        if (!item.open) return;
        items.forEach(function (other) {
          if (other !== item && other.open) other.open = false;
        });
      });
    });
  })();
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 43 ---- */

  (function () {
    var root = document.getElementById('sel-2-upgrade-split-template--16723437944914__sel_2_upgrade_split');
    if (!root) return;
    var cta = root.querySelector('[data-sel-2-us-cta]');
    if (!cta) return;
    cta.addEventListener('click', function (e) {
      var raw = (cta.getAttribute('data-scroll-target') || '').trim();
      if (!raw) return;
      var target = null;
      var byId = raw.replace(/^#/, '');
      if (raw.indexOf('.') !== 0 && raw.indexOf('[') !== 0) {
        target = document.getElementById(byId);
      }
      if (!target) {
        var selector = raw;
        if (selector.charAt(0) !== '#' && selector.charAt(0) !== '.' && selector.charAt(0) !== '[') {
          selector = '.' + selector;
        }
        try {
          target = document.querySelector(selector);
        } catch (err) {
          target = null;
        }
      }
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  })();
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 44 ---- */
(function(){function cols(l){var t=getComputedStyle(l).gridTemplateColumns;return t&&t!=="none"?t.trim().split(/\s+/).length:1}function show(l){var k=cols(l),p=+l.getAttribute("data-taps")||0,n=k===1?3+p*6:(1+p)*2*k,c=l.children,i;for(i=0;i<c.length;i++)c[i].hidden=i>=n;var b=l.parentNode.querySelector("[data-sp-cro236-more]");if(b)b.hidden=n>=c.length}function all(){var ls=document.querySelectorAll("[data-sp-cro236-list]"),i;for(i=0;i<ls.length;i++){if(!ls[i].hasAttribute("data-taps"))ls[i].setAttribute("data-taps","0");show(ls[i])}}all();window.addEventListener("resize",all);document.addEventListener("click",function(e){var t=e.target&&e.target.closest?e.target:null;if(!t)return;var m=t.closest("[data-sp-cro236-more]");if(m){var l=m.parentNode.parentNode.querySelector("[data-sp-cro236-list]");if(l){l.setAttribute("data-taps",String((+l.getAttribute("data-taps")||0)+1));show(l)}return}var b=t.closest("[data-sp-cro236-useful]");if(!b)return;var f=b.getAttribute("aria-pressed")!=="true",nm=b.getAttribute("data-reviewer")||"",o=+b.getAttribute("data-review-order")||0;b.setAttribute("aria-pressed","true");var dl=window.dataLayer=window.dataLayer||[];dl.push({event:"review_useful",reviewer_name:nm,review_order:o});try{fetch("/api/review-useful",{method:"POST",keepalive:true,credentials:"same-origin",headers:{"content-type":"application/json"},body:JSON.stringify({s:b.getAttribute("data-review-set")||"",o:o,r:nm,f:f?1:0,p:location.pathname,w:window.innerWidth>=990?"d":"m"})}).catch(function(){})}catch(x){}});})();
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 45 ---- */

        window.shopUrl = location.origin;
        window.routes = {
          cart_add_url: '/cart/add',
          cart_change_url: '/cart/change',
          cart_update_url: '/cart/update',
          cart_url: '/cart',
          predictive_search_url: '/search/suggest',
        };
  
        window.cartStrings = {
          error: `There was an error while updating your cart. Please try again.`,
          quantityError: `You can only add [quantity] of this item to your cart.`,
        };
  
        window.variantStrings = {
          addToCart: `Add to cart`,
          soldOut: `Sold out`,
          unavailable: `Unavailable`,
          unavailable_with_option: `[value] - Unavailable`,
        };
  
        window.accessibilityStrings = {
          imageAvailable: `Image [index] is now available in gallery view`,
          shareSuccess: `Link copied to clipboard`,
          recipientFormExpanded: `Gift card recipient form expanded`,
          recipientFormCollapsed: `Gift card recipient form collapsed`,
          countrySelectorSearchCount: `[count] countries/regions found`,
        };
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- predictive-search.js_a6801505.js ---- */
class PredictiveSearch extends SearchForm{constructor(){super(),this.cachedResults={},this.predictiveSearchResults=this.querySelector("[data-predictive-search]"),this.allPredictiveSearchInstances=document.querySelectorAll("predictive-search"),this.isOpen=!1,this.abortController=new AbortController,this.searchTerm="",this.setupEventListeners()}setupEventListeners(){this.input.form.addEventListener("submit",this.onFormSubmit.bind(this)),this.input.addEventListener("focus",this.onFocus.bind(this)),this.addEventListener("focusout",this.onFocusOut.bind(this)),this.addEventListener("keyup",this.onKeyup.bind(this)),this.addEventListener("keydown",this.onKeydown.bind(this))}getQuery(){return this.input.value.trim()}onChange(){super.onChange();const newSearchTerm=this.getQuery();if((!this.searchTerm||!newSearchTerm.startsWith(this.searchTerm))&&this.querySelector("#predictive-search-results-groups-wrapper")?.remove(),this.updateSearchForTerm(this.searchTerm,newSearchTerm),this.searchTerm=newSearchTerm,!this.searchTerm.length){this.close(!0);return}this.getSearchResults(this.searchTerm)}onFormSubmit(event){(!this.getQuery().length||this.querySelector('[aria-selected="true"] a'))&&event.preventDefault()}onFormReset(event){super.onFormReset(event),super.shouldResetForm()&&(this.searchTerm="",this.abortController.abort(),this.abortController=new AbortController,this.closeResults(!0))}onFocus(){const currentSearchTerm=this.getQuery();currentSearchTerm.length&&(this.searchTerm!==currentSearchTerm?this.onChange():this.getAttribute("results")==="true"?this.open():this.getSearchResults(this.searchTerm))}onFocusOut(){setTimeout(()=>{this.contains(document.activeElement)||this.close()})}onKeyup(event){switch(this.getQuery().length||this.close(!0),event.preventDefault(),event.code){case"ArrowUp":this.switchOption("up");break;case"ArrowDown":this.switchOption("down");break;case"Enter":this.selectOption();break}}onKeydown(event){(event.code==="ArrowUp"||event.code==="ArrowDown")&&event.preventDefault()}updateSearchForTerm(previousTerm,newTerm){const searchForTextElement=this.querySelector("[data-predictive-search-search-for-text]"),currentButtonText=searchForTextElement?.innerText;if(currentButtonText){if(currentButtonText.match(new RegExp(previousTerm,"g")).length>1)return;const newButtonText=currentButtonText.replace(previousTerm,newTerm);searchForTextElement.innerText=newButtonText}}switchOption(direction){if(!this.getAttribute("open"))return;const moveUp=direction==="up",selectedElement=this.querySelector('[aria-selected="true"]'),allVisibleElements=Array.from(this.querySelectorAll("li, button.predictive-search__item")).filter(element=>element.offsetParent!==null);let activeElementIndex=0;if(moveUp&&!selectedElement)return;let selectedElementIndex=-1,i=0;for(;selectedElementIndex===-1&&i<=allVisibleElements.length;)allVisibleElements[i]===selectedElement&&(selectedElementIndex=i),i++;if(this.statusElement.textContent="",!moveUp&&selectedElement?activeElementIndex=selectedElementIndex===allVisibleElements.length-1?0:selectedElementIndex+1:moveUp&&(activeElementIndex=selectedElementIndex===0?allVisibleElements.length-1:selectedElementIndex-1),activeElementIndex===selectedElementIndex)return;const activeElement=allVisibleElements[activeElementIndex];activeElement.setAttribute("aria-selected",!0),selectedElement&&selectedElement.setAttribute("aria-selected",!1),this.input.setAttribute("aria-activedescendant",activeElement.id)}selectOption(){const selectedOption=this.querySelector('[aria-selected="true"] a, button[aria-selected="true"]');selectedOption&&selectedOption.click()}getSearchResults(searchTerm){const queryKey=searchTerm.replace(" ","-").toLowerCase();if(this.setLiveRegionLoadingState(),this.cachedResults[queryKey]){this.renderSearchResults(this.cachedResults[queryKey]);return}fetch(`${routes.predictive_search_url}?q=${encodeURIComponent(searchTerm)}&section_id=predictive-search`,{signal:this.abortController.signal}).then(response=>{if(!response.ok){var error=new Error(response.status);throw this.close(),error}return response.text()}).then(text=>{const resultsMarkup=new DOMParser().parseFromString(text,"text/html").querySelector("#shopify-section-predictive-search").innerHTML;this.allPredictiveSearchInstances.forEach(predictiveSearchInstance=>{predictiveSearchInstance.cachedResults[queryKey]=resultsMarkup}),this.renderSearchResults(resultsMarkup)}).catch(error=>{if(error?.code!==20)throw this.close(),error})}setLiveRegionLoadingState(){this.statusElement=this.statusElement||this.querySelector(".predictive-search-status"),this.loadingText=this.loadingText||this.getAttribute("data-loading-text"),this.setLiveRegionText(this.loadingText),this.setAttribute("loading",!0)}setLiveRegionText(statusText){this.statusElement.setAttribute("aria-hidden","false"),this.statusElement.textContent=statusText,setTimeout(()=>{this.statusElement.setAttribute("aria-hidden","true")},1e3)}renderSearchResults(resultsMarkup){this.predictiveSearchResults.innerHTML=resultsMarkup,this.setAttribute("results",!0),this.setLiveRegionResults(),this.open()}setLiveRegionResults(){this.removeAttribute("loading"),this.setLiveRegionText(this.querySelector("[data-predictive-search-live-region-count-value]").textContent)}getResultsMaxHeight(){return this.resultsMaxHeight=window.innerHeight-document.querySelector(".section-header")?.getBoundingClientRect().bottom,this.resultsMaxHeight}open(){this.predictiveSearchResults.style.maxHeight=this.resultsMaxHeight||`${this.getResultsMaxHeight()}px`,this.setAttribute("open",!0),this.input.setAttribute("aria-expanded",!0),this.isOpen=!0}close(clearSearchTerm=!1){this.closeResults(clearSearchTerm),this.isOpen=!1}closeResults(clearSearchTerm=!1){clearSearchTerm&&(this.input.value="",this.removeAttribute("results"));const selected=this.querySelector('[aria-selected="true"]');selected&&selected.setAttribute("aria-selected",!1),this.input.setAttribute("aria-activedescendant",""),this.removeAttribute("loading"),this.removeAttribute("open"),this.input.setAttribute("aria-expanded",!1),this.resultsMaxHeight=!1,this.predictiveSearchResults.removeAttribute("style")}}customElements.define("predictive-search",PredictiveSearch);
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- facets.js_a6cadb14.js ---- */
class FacetFiltersForm extends HTMLElement{constructor(){super(),this.onActiveFilterClick=this.onActiveFilterClick.bind(this),this.debouncedOnSubmit=debounce(event=>{this.onSubmitHandler(event)},800),this.querySelector("form").addEventListener("input",this.debouncedOnSubmit.bind(this));const facetWrapper=this.querySelector("#FacetsWrapperDesktop");facetWrapper&&facetWrapper.addEventListener("keyup",onKeyUpEscape)}static setListeners(){const onHistoryChange=event=>{const searchParams=event.state?event.state.searchParams:FacetFiltersForm.searchParamsInitial;searchParams!==FacetFiltersForm.searchParamsPrev&&FacetFiltersForm.renderPage(searchParams,null,!1)};window.addEventListener("popstate",onHistoryChange)}static toggleActiveFacets(disable=!0){document.querySelectorAll(".js-facet-remove").forEach(element=>{element.classList.toggle("announcement-110__disabled",disable)})}static renderPage(searchParams,event,updateURLHash=!0){FacetFiltersForm.searchParamsPrev=searchParams;const sections=FacetFiltersForm.getSections(),countContainer=document.getElementById("ProductCount"),countContainerDesktop=document.getElementById("ProductCountDesktop");document.querySelectorAll(".facets-container .loading__spinner, facet-filters-form .loading__spinner").forEach(spinner=>spinner.classList.remove("announcement-110__hidden")),document.getElementById("ProductGridContainer").querySelector(".collection").classList.add("announcement-110__loading"),countContainer&&countContainer.classList.add("announcement-110__loading"),countContainerDesktop&&countContainerDesktop.classList.add("announcement-110__loading"),sections.forEach(section=>{const url=`${window.location.pathname}?section_id=${section.section}&${searchParams}`,filterDataUrl=element=>element.url===url;FacetFiltersForm.filterData.some(filterDataUrl)?FacetFiltersForm.renderSectionFromCache(filterDataUrl,event):FacetFiltersForm.renderSectionFromFetch(url,event)}),updateURLHash&&FacetFiltersForm.updateURLHash(searchParams)}static renderSectionFromFetch(url,event){fetch(url).then(response=>response.text()).then(responseText=>{const html=responseText;FacetFiltersForm.filterData=[...FacetFiltersForm.filterData,{html,url}],FacetFiltersForm.renderFilters(html,event),FacetFiltersForm.renderProductGridContainer(html),FacetFiltersForm.renderProductCount(html),typeof initializeScrollAnimationTrigger=="function"&&initializeScrollAnimationTrigger(html.innerHTML)})}static renderSectionFromCache(filterDataUrl,event){const html=FacetFiltersForm.filterData.find(filterDataUrl).html;FacetFiltersForm.renderFilters(html,event),FacetFiltersForm.renderProductGridContainer(html),FacetFiltersForm.renderProductCount(html),typeof initializeScrollAnimationTrigger=="function"&&initializeScrollAnimationTrigger(html.innerHTML)}static renderProductGridContainer(html){document.getElementById("ProductGridContainer").innerHTML=new DOMParser().parseFromString(html,"text/html").getElementById("ProductGridContainer").innerHTML,document.getElementById("ProductGridContainer").querySelectorAll(".scroll-trigger").forEach(element=>{element.classList.add("announcement-110__scroll-trigger-cancel")})}static renderProductCount(html){const count=new DOMParser().parseFromString(html,"text/html").getElementById("ProductCount").innerHTML,container=document.getElementById("ProductCount"),containerDesktop=document.getElementById("ProductCountDesktop");container.innerHTML=count,container.classList.remove("announcement-110__loading"),containerDesktop&&(containerDesktop.innerHTML=count,containerDesktop.classList.remove("announcement-110__loading")),document.querySelectorAll(".facets-container .loading__spinner, facet-filters-form .loading__spinner").forEach(spinner=>spinner.classList.add("announcement-110__hidden"))}static renderFilters(html,event){const parsedHTML=new DOMParser().parseFromString(html,"text/html"),facetDetailsElementsFromFetch=parsedHTML.querySelectorAll("#FacetFiltersForm .js-filter, #FacetFiltersFormMobile .js-filter, #FacetFiltersPillsForm .js-filter"),facetDetailsElementsFromDom=document.querySelectorAll("#FacetFiltersForm .js-filter, #FacetFiltersFormMobile .js-filter, #FacetFiltersPillsForm .js-filter");Array.from(facetDetailsElementsFromDom).forEach(currentElement=>{Array.from(facetDetailsElementsFromFetch).some(({id})=>currentElement.id===id)||currentElement.remove()});const matchesId=element=>{const jsFilter=event?event.target.closest(".js-filter"):void 0;return jsFilter?element.id===jsFilter.id:!1},facetsToRender=Array.from(facetDetailsElementsFromFetch).filter(element=>!matchesId(element)),countsToRender=Array.from(facetDetailsElementsFromFetch).find(matchesId);if(facetsToRender.forEach((elementToRender,index)=>{if(document.getElementById(elementToRender.id))document.getElementById(elementToRender.id).innerHTML=elementToRender.innerHTML;else{if(index>0){const{className:previousElementClassName,id:previousElementId}=facetsToRender[index-1];if(elementToRender.className===previousElementClassName){document.getElementById(previousElementId).after(elementToRender);return}}elementToRender.parentElement&&document.querySelector(`#${elementToRender.parentElement.id} .js-filter`).before(elementToRender)}}),FacetFiltersForm.renderActiveFacets(parsedHTML),FacetFiltersForm.renderAdditionalElements(parsedHTML),countsToRender){const closestJSFilterID=event.target.closest(".js-filter").id;if(closestJSFilterID){FacetFiltersForm.renderCounts(countsToRender,event.target.closest(".js-filter")),FacetFiltersForm.renderMobileCounts(countsToRender,document.getElementById(closestJSFilterID));const newFacetDetailsElement=document.getElementById(closestJSFilterID),newElementSelector=newFacetDetailsElement.classList.contains("mobile-facets__details")?".mobile-facets__close-button":".facets__summary",newElementToActivate=newFacetDetailsElement.querySelector(newElementSelector),isTextInput=event.target.getAttribute("type")==="text";newElementToActivate&&!isTextInput&&newElementToActivate.focus()}}}static renderActiveFacets(html){[".active-facets-mobile",".active-facets-desktop"].forEach(selector=>{const activeFacetsElement=html.querySelector(selector);activeFacetsElement&&(document.querySelector(selector).innerHTML=activeFacetsElement.innerHTML)}),FacetFiltersForm.toggleActiveFacets(!1)}static renderAdditionalElements(html){[".mobile-facets__open",".mobile-facets__count",".sorting"].forEach(selector=>{html.querySelector(selector)&&(document.querySelector(selector).innerHTML=html.querySelector(selector).innerHTML)}),document.getElementById("FacetFiltersFormMobile").closest("menu-drawer").bindEvents()}static renderCounts(source,target){const targetSummary=target.querySelector(".facets__summary"),sourceSummary=source.querySelector(".facets__summary");sourceSummary&&targetSummary&&(targetSummary.outerHTML=sourceSummary.outerHTML);const targetHeaderElement=target.querySelector(".facets__header"),sourceHeaderElement=source.querySelector(".facets__header");sourceHeaderElement&&targetHeaderElement&&(targetHeaderElement.outerHTML=sourceHeaderElement.outerHTML);const targetWrapElement=target.querySelector(".facets-wrap"),sourceWrapElement=source.querySelector(".facets-wrap");sourceWrapElement&&targetWrapElement&&(target.querySelector("show-more-button .label-show-more.hidden")&&sourceWrapElement.querySelectorAll(".facets__item.hidden").forEach(hiddenItem=>hiddenItem.classList.replace("announcement-110__hidden","show-more-item")),targetWrapElement.outerHTML=sourceWrapElement.outerHTML)}static renderMobileCounts(source,target){const targetFacetsList=target.querySelector(".mobile-facets__list"),sourceFacetsList=source.querySelector(".mobile-facets__list");sourceFacetsList&&targetFacetsList&&(targetFacetsList.outerHTML=sourceFacetsList.outerHTML)}static updateURLHash(searchParams){history.pushState({searchParams},"",`${window.location.pathname}${searchParams&&"?".concat(searchParams)}`)}static getSections(){return[{section:document.getElementById("product-grid").dataset.id}]}createSearchParams(form){const formData=new FormData(form);return new URLSearchParams(formData).toString()}onSubmitForm(searchParams,event){FacetFiltersForm.renderPage(searchParams,event)}onSubmitHandler(event){event.preventDefault();const sortFilterForms=document.querySelectorAll("facet-filters-form form");if(event.srcElement.className=="mobile-facets__checkbox"){const searchParams=this.createSearchParams(event.target.closest("form"));this.onSubmitForm(searchParams,event)}else{const forms=[],isMobile=event.target.closest("form").id==="FacetFiltersFormMobile";sortFilterForms.forEach(form=>{isMobile?form.id==="FacetFiltersFormMobile"&&forms.push(this.createSearchParams(form)):(form.id==="FacetSortForm"||form.id==="FacetFiltersForm"||form.id==="FacetSortDrawerForm")&&forms.push(this.createSearchParams(form))}),this.onSubmitForm(forms.join("&"),event)}}onActiveFilterClick(event){event.preventDefault(),FacetFiltersForm.toggleActiveFacets();const url=event.currentTarget.href.indexOf("?")==-1?"":event.currentTarget.href.slice(event.currentTarget.href.indexOf("?")+1);FacetFiltersForm.renderPage(url)}}FacetFiltersForm.filterData=[],FacetFiltersForm.searchParamsInitial=window.location.search.slice(1),FacetFiltersForm.searchParamsPrev=window.location.search.slice(1),customElements.define("facet-filters-form",FacetFiltersForm),FacetFiltersForm.setListeners();class PriceRange extends HTMLElement{constructor(){super(),this.querySelectorAll("input").forEach(element=>{element.addEventListener("change",this.onRangeChange.bind(this)),element.addEventListener("keydown",this.onKeyDown.bind(this))}),this.setMinAndMaxValues()}onRangeChange(event){this.adjustToValidValues(event.currentTarget),this.setMinAndMaxValues()}onKeyDown(event){if(event.metaKey)return;const pattern=/[0-9]|\.|,|'| |Tab|Backspace|Enter|ArrowUp|ArrowDown|ArrowLeft|ArrowRight|Delete|Escape/;event.key.match(pattern)||event.preventDefault()}setMinAndMaxValues(){const inputs=this.querySelectorAll("input"),minInput=inputs[0],maxInput=inputs[1];maxInput.value&&minInput.setAttribute("data-max",maxInput.value),minInput.value&&maxInput.setAttribute("data-min",minInput.value),minInput.value===""&&maxInput.setAttribute("data-min",0),maxInput.value===""&&minInput.setAttribute("data-max",maxInput.getAttribute("data-max"))}adjustToValidValues(input){const value=Number(input.value),min=Number(input.getAttribute("data-min")),max=Number(input.getAttribute("data-max"));value<min&&(input.value=min),value>max&&(input.value=max)}}customElements.define("price-range",PriceRange);class FacetRemove extends HTMLElement{constructor(){super();const facetLink=this.querySelector("a");facetLink.setAttribute("role","button"),facetLink.addEventListener("click",this.closeFilter.bind(this)),facetLink.addEventListener("keyup",event=>{event.preventDefault(),event.code.toUpperCase()==="SPACE"&&this.closeFilter(event)})}closeFilter(event){event.preventDefault(),(this.closest("facet-filters-form")||document.querySelector("facet-filters-form")).onActiveFilterClick(event)}}customElements.define("facet-remove",FacetRemove);
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- swatch.js_empty.js ---- */
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 49 ---- */

        document.documentElement.className = document.documentElement.className.replace('no-js', 'js');
        if (Shopify.designMode) {
          document.documentElement.classList.add('announcement-110__shopify-design-mode');
        }
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- product-form.js_7fc662ab.js ---- */
customElements.get("product-form")||customElements.define("product-form",class extends HTMLElement{constructor(){super(),this.originalButtonText="",this.persistentTextActive=!1}connectedCallback(){setTimeout((()=>{if(this.form=this.querySelector("form"),!this.form)return;const t=this.variantIdInput;if(t&&(t.disabled=!1),this.form.addEventListener("submit",this.onSubmitHandler.bind(this)),this.cart=document.querySelector("cart-notification")||document.querySelector("cart-drawer"),this.submitButton=this.querySelector('[type="submit"]'),this.submitButton){if(this.submitButtonText=this.submitButton.querySelector(".button-text"),this.submitButtonText&&(this.originalButtonText=this.submitButtonText.textContent,this.submitButton.dataset.originalText=this.originalButtonText),"true"===this.submitButton.dataset.textOverride&&this.submitButtonText);else if(this.submitButton.classList.contains("has-persistent-text")&&this.submitButtonText){this.persistentTextActive=!0;const t=this.submitButton.dataset.persistentText;if(t)this.submitButtonText.textContent=t,localStorage.setItem("addToCartButtonText",t);else{const t=localStorage.getItem("addToCartButtonText");t&&(this.submitButtonText.textContent=t,this.submitButton.dataset.persistentText=t)}}(this.persistentTextActive||"true"===this.submitButton.dataset.textOverride)&&this.submitButtonText&&this.setupButtonTextObserver(),document.querySelector("cart-drawer")&&this.submitButton.setAttribute("aria-haspopup","dialog"),this.hideErrors="true"===this.dataset.hideErrors,document.addEventListener("variant:change",this.handleVariantChange.bind(this))}}),100)}setupButtonTextObserver(){if(!this.submitButtonText)return;const t={characterData:!0,childList:!0,subtree:!0};if(this.persistentTextActive){const e=this.submitButton.dataset.persistentText||localStorage.getItem("addToCartButtonText");if(!e)return;this.buttonTextObserver=new MutationObserver((t=>{this.submitButtonText.textContent!==e&&(this.submitButtonText.textContent=e)})),this.buttonTextObserver.observe(this.submitButtonText,t)}}handleVariantChange(t){this.submitButtonText&&setTimeout((()=>{if(this.persistentTextActive){const t=this.submitButton.dataset.persistentText||localStorage.getItem("addToCartButtonText");t&&(this.submitButtonText.textContent=t)}}),50)}onSubmitHandler(t){if(t.preventDefault(),"true"===this.submitButton.getAttribute("aria-disabled"))return;this.handleErrorMessage(),this.submitButton.setAttribute("aria-disabled",!0),this.submitButton.classList.add("announcement-110__loading"),this.querySelector(".loading__spinner").classList.remove("announcement-110__hidden");const e=fetchConfig("javascript");e.headers["X-Requested-With"]="XMLHttpRequest",delete e.headers["Content-Type"];const s=new FormData(this.form);this.cart&&(s.append("sections",this.cart.getSectionsToRender().map((t=>t.id))),s.append("sections_url",window.location.pathname),this.cart.setActiveElement(document.activeElement)),e.body=s,fetch(`${routes.cart_add_url}`,e).then((t=>t.json())).then((t=>{if(t.status){publish(PUB_SUB_EVENTS.cartError,{source:"product-form",productVariantId:s.get("id"),errors:t.errors||t.description,message:t.message}),this.handleErrorMessage(t.description);const e=this.submitButton.querySelector(".sold-out-message");if(!e)return;return this.submitButton.setAttribute("aria-disabled",!0),this.submitButtonText.classList.add("announcement-110__hidden"),e.classList.remove("announcement-110__hidden"),void(this.error=!0)}if(!this.cart)return void(window.location=window.routes.cart_url);const e=CartPerformance.createStartingMarker("add:wait-for-subscribers");this.error||publish(PUB_SUB_EVENTS.cartUpdate,{source:"product-form",productVariantId:s.get("id"),cartData:t}).then((()=>{CartPerformance.measureFromMarker("add:wait-for-subscribers",e)})),this.error=!1;const i=this.closest("quick-add-modal");i?(document.body.addEventListener("modalClosed",(()=>{setTimeout((()=>{CartPerformance.measure("add:paint-updated-sections",(()=>{this.cart.renderContents(t)}))}))}),{once:!0}),i.hide(!0)):CartPerformance.measure("add:paint-updated-sections",(()=>{this.cart.renderContents(t)}))})).catch((t=>{console.error(t)})).finally((()=>{if(this.submitButton.classList.remove("announcement-110__loading"),this.cart&&this.cart.classList.contains("is-empty")&&this.cart.classList.remove("is-empty"),this.error||this.submitButton.removeAttribute("aria-disabled"),this.querySelector(".loading__spinner").classList.add("announcement-110__hidden"),this.error||"true"!==this.submitButton.dataset.textOverride){if(!this.error&&this.persistentTextActive){const t=this.submitButton.dataset.persistentText||localStorage.getItem("addToCartButtonText");t&&this.submitButtonText&&(this.submitButtonText.textContent=t)}}else;CartPerformance.measureFromEvent("add:user-action",t)}))}handleErrorMessage(t=!1){this.hideErrors||(this.errorMessageWrapper=this.errorMessageWrapper||this.querySelector(".product-form__error-message-wrapper"),this.errorMessageWrapper&&(this.errorMessage=this.errorMessage||this.errorMessageWrapper.querySelector(".product-form__error-message"),this.errorMessageWrapper.toggleAttribute("hidden",!t),t&&(this.errorMessage.textContent=t)))}toggleSubmitButton(t=!0,e){if(t)this.submitButton.setAttribute("disabled","disabled"),e&&(this.submitButtonText.textContent=e);else{if(this.submitButton.removeAttribute("disabled"),"true"===this.submitButton.dataset.textOverride);else if(this.persistentTextActive){const t=this.submitButton.dataset.persistentText||localStorage.getItem("addToCartButtonText");if(t)return void(this.submitButtonText.textContent=t)}this.originalButtonText?this.submitButtonText.textContent=this.originalButtonText:this.submitButton.dataset.originalText?this.submitButtonText.textContent=this.submitButton.dataset.originalText:this.submitButtonText.textContent=window.variantStrings.addToCart}}disconnectedCallback(){this.buttonTextObserver&&this.buttonTextObserver.disconnect(),document.removeEventListener("variant:change",this.handleVariantChange)}get variantIdInput(){return this.form.querySelector("[name=id]")}});
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 51 ---- */
((o,c,u)=>{o[c]=o[c]||{},o[u]=o[u]||{},o[c].OCU=o[c].OCU||{api:o[u]}})(window,'Zipify','OCUApi');
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 52 ---- */

document.addEventListener('click', (e) => {
  const [target] = e.composedPath();
  if (!target?.href?.includes('/checkout')) return;
  Object.defineProperty(event, 'target', {writable: false, value: target});
  OCUApi.context.handleClick(e);                           
}, true);
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 53 ---- */

function mrkCheck() {
  const loop = setInterval(() => {
    const host = document.querySelector('#upCart')?.shadowRoot;
    console.log(host);
    const toggleSwitch = host.querySelector('.styles_ToggleSwitch__:not(.styles_ToggleSwitch--active__)');
    if (toggleSwitch) {
        toggleSwitch.click();
        clearInterval(loop);
    }
  }, 200);
}


const origFetch = window.fetch;

window.fetch = async (url, opts) => {
  const u = url.toString();

  const res = await origFetch(url, opts); // wait for request to finish

  if (u.includes("kaching_bundles")) {
    console.log("kaching bundles request completed:", u);
    mrkCheck()
  }

  return res;
};
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 54 ---- */

    
      
        window['__AR_WIDGET_REVIEW_BOX'] = 1;
      
      window['__AR_WIDGET_REVIEW_BOX_SETTING'] = {"accessory_text_font_size":12,"ask_a_question_mode":"new_section","auto_play_speed":5,"body_text_font_size":14,"border_radius":6,"box_shadow":"none","button_background":"rgba(40,41,61,1)","button_outline_color":"rgba(228,228,235,1)","button_text_color":"rgba(255,255,255,1)","card_background_color":"rgba(255,255,255,1)","card_border_color":"rgba(228,228,235,1)","columns_on_mobile":2,"custom_css":"","customer_avatar":"none","customer_name_format":"first_letter","date_format":"ll","default_questions_sorting":"newest_first","default_reviews_sorting":"by_media","enable_auto_play":true,"enable_infinite_loop":true,"font_family":"inherit","font_size":14,"heading_text_font_size":23,"hide_for_products_without_reviews":true,"layout":"grid","links_color":"rgba(40,41,61,1)","margin_bottom":20,"margin_top":20,"max_width":1200,"number_of_reviews_slider":8,"primary_text_color":"rgba(40,41,61,1)","qna_customer_name_format":"first_letter","qna_date_format":"ll","qna_show_customer_country_flag":true,"qna_show_positive_reactions_only":false,"qna_show_published_date":false,"qna_show_reaction_icon":true,"rating_icon_border_color":"rgba(40, 41, 61, 1)","rating_icon_empty_color":"rgba(217, 217, 217, 1)","rating_icon_filled_color":"rgba(40, 41, 61, 1)","rating_icon_shape":"default","rating_icon_size":14,"rating_icon_spacing":2,"reviews_per_loading_grid":12,"reviews_per_loading_list":5,"secondary_text_color":"rgba(143,144,166,1)","section_background":"rgba(255,255,255,1)","show_average_rating":true,"show_card_border":true,"show_button_write_a_review":true,"show_button_ask_a_question":false,"show_media_section":false,"show_positive_reactions_only":false,"show_published_date":false,"show_qna_section":false,"show_questions_search_box":false,"show_questions_sorting":false,"show_rating_distribution":true,"show_rating_icon_border":false,"show_reaction_icon":false,"show_review_media":true,"show_review_star":true,"show_reviewer_country_flag":true,"show_search_box":true,"show_sorting":true,"show_summary_section":true,"show_tabs":false,"show_title":true,"show_verified_badge":true,"slide_behavior":"one_item","verified_badge_color":"rgba(40, 41, 61, 1)","write_a_review_mode":"new_section","your_brand_color":"rgba(33,33,33,1)","use_star_rating_from_global_setting":true,"use_cta_from_global_setting":true};
      window['__AR_WIDGET_REVIEW_BOX_CONTENTS'] = [{"language_code":"en","content":{"qna_submit_label":"Submit Question","review_upload_max_attachments":"Maximum attachments: 5 items","review_thank_you_title":"Thank you!","review_rating_empty":"Please give us your rating","qna_email_placeholder":"Enter your mail","qna_email_required":"This field is required","review_name_required":"This field is required","review_sort_by_media":"Sort by media","qna_email_invalid":"Invalid email format","review_search_box_placeholder":"Search for reviews","qna_thank_you_title":"Thank you!","qna_cancel_label":"Cancel","review_name_placeholder":"Enter your name","review_helpful":"Was this helpful?","qna_section_title":"Write A Question","review_section_title":"Write A Review","qna_load_more":"Load more","qna_name_placeholder":"Enter your name","review_rating_label":"Rating","review_load_more":"Load more","summary_qna_submit_label":"Ask A Question","review_thank_you_content":"Thank you for being one of our success stories!","review_empty_title":"There are no customer reviews yet","qna_see_more":"See more","review_filter_clear":"Clear","review_empty":"There are no customer reviews yet.","review_submit_label":"Submit Review","review_shop_now":"Shop now","summary_section_title":"Customer Reviews","review_name_label":"Name","qna_empty_content":"Don’t hesitate to share your concerns with us.","qna_sort_by_date_newest":"Newest first","qna_thank_you_content":"Thank you for being one of our success stories!","qna_question_placeholder":"Write your question here","review_see_more":"See more","qna_sort_by_date":"Sort by date","summary_review_submit_label":"Write A Review","qna_sort_by_date_oldest":"Oldest first","review_sort_by_date":"Sort by date","review_filter_by":"Filter","qna_name_label":"Name","review_content_required":"This field is required","review_discount_content":"Take your Discount [discount_amount] coupon now","review_upload_max_photo_size":"Maximum upload photo size: 10MB","summary_review_singular_format":"[review_number] review","review_cancel_label":"Cancel","review_empty_content":"Be the first to share your thoughts with other customers.","qna_search_box_placeholder":"Search for questions","review_upload_max_video_size":"Maximum upload video size: 100MB","custom_question_required":"This field is required","review_email_label":"Email","qna_name_required":"This field is required","review_content_placeholder":"Share your thought about the product","review_upload_label":"Add Media","summary_discount_amount":"Get discount [discount_amount]","qna_helpful":"Was this helpful?","review_count":"Reviews ([reviews_count])","review_discount_expiry_date":"Expiry date: [expiry_date]","review_not_verified_purchase":"Rating","review_sort_by_content":"Sort by content","qna_question_count":"Questions ([questions_count])","qna_email_label":"Email","review_email_required":"This field is required","qna_question_required":"This field is required","qna_question_label":"Question","media_gallery_title":"All media","review_sort_by_rating":"Sort by rating","review_discount_suggestion":"Upload review with photos or videos to get [discount_amount] discount instantly!","summary_review_plural_format":"[review_number] reviews","review_upload_incorrect_format":"The file must be .jpg, .png, .gif, .mp4 or .mov","review_content_label":"Feedback","review_email_placeholder":"Enter your mail","review_verified_purchase":"Verified purchase","qna_empty_title":"There are no questions yet","review_email_invalid":"Invalid email format"}}];
      window['__AR_WIDGET_REVIEW_BOX_CONTENTS_LANG_UN_SUPPORT'] = [{"language_code":"en","content":{"custom_question_required":"This field is required","media_gallery_title":"All media","qna_cancel_label":"Cancel","qna_email_invalid":"Invalid email format","qna_email_label":"Email","qna_email_placeholder":"Enter your mail","qna_email_required":"This field is required","qna_empty_content":"Don’t hesitate to share your concerns with us.","qna_empty_title":"There are no questions yet","qna_helpful":"Was this helpful?","qna_load_more":"Load more","qna_name_label":"Name","qna_name_placeholder":"Enter your name","qna_name_required":"This field is required","qna_question_count":"Questions ([questions_count])","qna_question_label":"Question","qna_question_placeholder":"Write your question here","qna_question_required":"This field is required","qna_search_box_placeholder":"Search for questions","qna_section_title":"Write A Question","qna_see_more":"See more","qna_sort_by_date":"Sort by date","qna_sort_by_date_newest":"Newest first","qna_sort_by_date_oldest":"Oldest first","qna_submit_label":"Submit Question","qna_thank_you_content":"Thank you for being one of our success stories!","qna_thank_you_title":"Thank you!","review_cancel_label":"Cancel","review_content_label":"Feedback","review_content_placeholder":"Share your thought about the product","review_content_required":"This field is required","review_count":"Reviews ([reviews_count])","review_discount_content":"Take your Discount [discount_amount] coupon now","review_discount_expiry_date":"Expiry date: [expiry_date]","review_discount_suggestion":"Upload review with photos or videos to get [discount_amount] discount instantly!","review_email_invalid":"Invalid email format","review_email_label":"Email","review_email_placeholder":"Enter your mail","review_email_required":"This field is required","review_empty":"There are no customer reviews yet.","review_empty_content":"Be the first to share your thoughts with other customers.","review_empty_title":"There are no customer reviews yet","review_filter_by":"Filter","review_filter_clear":"Clear","review_helpful":"Was this helpful?","review_load_more":"Load more","review_name_label":"Name","review_name_placeholder":"Enter your name","review_name_required":"This field is required","review_not_verified_purchase":"Rating","review_rating_empty":"Please give us your rating","review_rating_label":"Rating","review_search_box_placeholder":"Search for reviews","review_section_title":"Write A Review","review_see_more":"See more","review_shop_now":"Shop now","review_sort_by_content":"Sort by content","review_sort_by_date":"Sort by date","review_sort_by_media":"Sort by media","review_sort_by_rating":"Sort by rating","review_submit_label":"Submit Review","review_thank_you_content":"Thank you for being one of our success stories!","review_thank_you_title":"Thank you!","review_upload_incorrect_format":"The file must be .jpg, .png, .gif, .mp4 or .mov","review_upload_label":"Add Media","review_upload_max_attachments":"Maximum attachments: 5 items","review_upload_max_photo_size":"Maximum upload photo size: 10MB","review_upload_max_video_size":"Maximum upload video size: 100MB","review_verified_purchase":"Verified purchase","summary_discount_amount":"Get discount [discount_amount]","summary_qna_submit_label":"Ask A Question","summary_review_plural_format":"[review_number] reviews","summary_review_singular_format":"[review_number] review","summary_review_submit_label":"Write A Review","summary_section_title":"Customer Reviews"}}];
      window['__AR_WIDGET_REVIEW_BOX_SUMMARY'] = {"can_upload_video":true,"is_qna_activated":false};
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 55 ---- */
window.__AR_loadJSWidget||(window.__AR_loadJSWidget=function(d,o){let s=document.querySelectorAll(d);if(s.length&&!window.__AR_CORE_SNIPPET){let t=(window.__AR_PUBLIC_PATH||"./")+o,n=function(){var e;document.querySelector('script[src="'+t+'"]')||((e=document.createElement("script")).src=t,e.type="text/javascript",e.defer=!0,document.body.appendChild(e))},e=!1;try{e="ar-product-qr"===new URLSearchParams(location.search).get("source")&&".alireviews-review-box"===d}catch(e){}if(e)n();else if(!window.__AR_WIDGET_REVIEW_OBJECT?.not_check_page_speed&&"IntersectionObserver"in window){let o=d.includes("alireviews-review-star-rating"),i=[],r=[],e=!1,c=function(){e||(e=!0,r.forEach(function(e){window.removeEventListener("scroll",e)}),i.forEach(function(e){e.disconnect()}),s.forEach(function(e){e.removeAttribute("style")}),n())};s.forEach(function(e){e.setAttribute("style","display: block !important;");function t(){c()}var n=new IntersectionObserver(function(e){e=e.length?e[0]:null;e&&e.isIntersecting&&c()},o&&window.innerWidth<=768?{rootMargin:"1000px 0px"}:{});n.observe(e),i.push(n);r.push(t),window.addEventListener("scroll",t,{passive:!0})})}else n()}}),(()=>{function e(){window.__AR_loadJSWidget(".alireviews-review-box","alireviews-box.min.js")}"loading"===document.readyState?document.addEventListener("DOMContentLoaded",e,{once:!0}):e()})()
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 56 ---- */

    window['__AR_WIDGET_REVIEW_STAR_RATING'] = 1;
    window['__AR_WIDGET_REVIEW_STAR_RATING_SETTING'] = {"abbreviate_the_review_number":false,"accessory_text_font_size":12,"body_text_font_size":14,"border_radius":6,"custom_css":"","font_family":"inherit","hidden_no_review_product_items":false,"hidden_no_review_product_page":false,"primary_text_color":"rgba(28,28,40,1)","rating_icon_border_color":"rgba(40, 41, 61, 1)","rating_icon_empty_color":"rgba(217, 217, 217, 1)","rating_icon_filled_color":"rgba(40, 41, 61, 1)","rating_icon_shape":"default","rating_icon_size":16,"rating_icon_spacing":2,"secondary_text_color":"rgba(143,144,166,1)","show_rating_icon_border":false,"show_star_rating_detail":true,"show_widget_when_no_reviews":true,"use_star_rating_from_global_setting":true};
    window['__AR_WIDGET_REVIEW_STAR_RATING_CONTENTS'] = [{"language_code":"en","content":{"base_on_review_singular_format":"Based on [review_number] review","base_on_review_plural_format":"Based on [review_number] reviews","see_all_customer_reviews":"See all customer reviews","no_review":"(no reviews yet)","average_review_singular_format":"[average_rating] ([review_number] review)","average_review_plural_format":"[average_rating] ([review_number] reviews)","average_review":"[average_rating] out of 5"}}];
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 57 ---- */
window.__AR_loadJSWidget||(window.__AR_loadJSWidget=function(d,o){let s=document.querySelectorAll(d);if(s.length&&!window.__AR_CORE_SNIPPET){let t=(window.__AR_PUBLIC_PATH||"./")+o,n=function(){var e;document.querySelector('script[src="'+t+'"]')||((e=document.createElement("script")).src=t,e.type="text/javascript",e.defer=!0,document.body.appendChild(e))},e=!1;try{e="ar-product-qr"===new URLSearchParams(location.search).get("source")&&".alireviews-review-box"===d}catch(e){}if(e)n();else if(!window.__AR_WIDGET_REVIEW_OBJECT?.not_check_page_speed&&"IntersectionObserver"in window){let o=d.includes("alireviews-review-star-rating"),i=[],r=[],e=!1,c=function(){e||(e=!0,r.forEach(function(e){window.removeEventListener("scroll",e)}),i.forEach(function(e){e.disconnect()}),s.forEach(function(e){e.removeAttribute("style")}),n())};s.forEach(function(e){e.setAttribute("style","display: block !important;");function t(){c()}var n=new IntersectionObserver(function(e){e=e.length?e[0]:null;e&&e.isIntersecting&&c()},o&&window.innerWidth<=768?{rootMargin:"1000px 0px"}:{});n.observe(e),i.push(n);r.push(t),window.addEventListener("scroll",t,{passive:!0})})}else n()}}),(()=>{function e(){window.__AR_loadJSWidget(".alireviews-review-star-rating, .alr-display-review-badge, .arv-collection, h1[itemprop='name'], h2[itemprop='name'], h3[itemprop='name'], h1[class='product-single__title'], h1[id='ProductHeading']","alireviews-star-rating.min.js")}"loading"===document.readyState?document.addEventListener("DOMContentLoaded",e,{once:!0}):e()})()
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 58 ---- */

    window['__AR_WIDGET_REVIEW_CAROUSEL'] = 1
    
      window['__AR_WIDGET_REVIEW_CAROUSEL_SETTING'] = {"heading_text_font_size":26,"body_text_font_size":16,"accessory_text_font_size":12,"title_color":"rgba(40, 41, 61, 1)","primary_text_color":"rgba(40, 41, 61, 1)","secondary_text_color":"rgba(143, 144, 166, 1)","font_family":"inherit","section_background_color":"rgba(255, 255, 255, 0)","section_margin_top":20,"section_margin_bottom":20,"card_background_color":"rgba(255, 255, 255, 1)","card_border_color":"rgba(204, 204, 204, 1)","card_shadow":"none","border_radius":4,"enable_autoplay":true,"show_published_date":true,"show_customer_name":true,"customer_name_format":"full_name","rating_icon_shape":"default","rating_icon_filled_color":"rgba(40, 41, 61, 1)","rating_icon_empty_color":"rgba(217, 217, 217, 1)","rating_icon_size":18,"is_show_title":true,"use_star_rating_from_global_setting":true,"rating_icon_spacing":2,"show_rating_icon_border":false,"rating_icon_border_color":"rgba(40, 41, 61, 1)"};
    
    
      window['__AR_WIDGET_REVIEW_CAROUSEL_CONTENTS'] =  [{"language_code":"en","content":{"review_title":"Customer Reviews","review_see_more":"See more"}}];
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 59 ---- */
window.__AR_loadJSWidget||(window.__AR_loadJSWidget=function(d,o){let s=document.querySelectorAll(d);if(s.length&&!window.__AR_CORE_SNIPPET){let t=(window.__AR_PUBLIC_PATH||"./")+o,n=function(){var e;document.querySelector('script[src="'+t+'"]')||((e=document.createElement("script")).src=t,e.type="text/javascript",e.defer=!0,document.body.appendChild(e))},e=!1;try{e="ar-product-qr"===new URLSearchParams(location.search).get("source")&&".alireviews-review-box"===d}catch(e){}if(e)n();else if(!window.__AR_WIDGET_REVIEW_OBJECT?.not_check_page_speed&&"IntersectionObserver"in window){let o=d.includes("alireviews-review-star-rating"),i=[],r=[],e=!1,c=function(){e||(e=!0,r.forEach(function(e){window.removeEventListener("scroll",e)}),i.forEach(function(e){e.disconnect()}),s.forEach(function(e){e.removeAttribute("style")}),n())};s.forEach(function(e){e.setAttribute("style","display: block !important;");function t(){c()}var n=new IntersectionObserver(function(e){e=e.length?e[0]:null;e&&e.isIntersecting&&c()},o&&window.innerWidth<=768?{rootMargin:"1000px 0px"}:{});n.observe(e),i.push(n);r.push(t),window.addEventListener("scroll",t,{passive:!0})})}else n()}}),(()=>{function e(){window.__AR_loadJSWidget(".alireviews-reviews-carousel","alireviews-reviews-carousel.min.js")}"loading"===document.readyState?document.addEventListener("DOMContentLoaded",e,{once:!0}):e()})()
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 60 ---- */

  
  function b64DecodeUnicode(str) {
    try {
        return decodeURIComponent(
        atob(str)
            .split('')
            .map(function (c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
            })
            .join(''),
        );
    } catch {
        return str;
    }
  }
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 61 ---- */

(function() {
    window.upcartSettings = {};
    window.upcartSettings.upcartSettings = {};
    window.upcartSettings.upcartEditorSettings = {};
    window.upcartSettings.stickyCartButtonEditorSettings = {};

    
    
    
    let val;

    val = b64DecodeUnicode("cmlnaHQ=");
    if (val === '') {
        val = b64DecodeUnicode("cmlnaHQ=");
    }
    window.upcartSettings.upcartSettings.cartPosition = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.disableSticky = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("dHJ1ZQ==");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.openOnAddToCart = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.redirectToCart = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.enableCartSkeletons = val;

    val = b64DecodeUnicode("eyJjYXJ0VGl0bGUiOiJDYXJ0IOKAoiB7e2NhcnRfcXVhbnRpdHl9fSIsImNoZWNrb3V0IjoiQ0hFQ0tPVVQgTk9XIiwiYWRkVGV4dCI6IkFERCArIiwiZW1wdHlDYXJ0IjoiWW91ciBjYXJ0IGlzIGVtcHR5IiwiZGlzY291bnRTYXZpbmdzIjoiU2F2ZSIsImNvbnRpbnVlU2hvcHBpbmciOiJPciBjb250aW51ZSBzaG9wcGluZyIsInRvdGFsU2F2aW5ncyI6IkRpc2NvdW50cyIsInN1YnRvdGFsIjoiU3VidG90YWwiLCJidW5kbGVIaWRlU2luZ3VsYXJJdGVtVGV4dCI6IkhpZGUgMSBpdGVtIiwiYnVuZGxlU2hvd1Npbmd1bGFySXRlbVRleHQiOiJTaG93IDEgaXRlbSIsImJ1bmRsZUhpZGVNdWx0aXBsZUl0ZW1zVGV4dCI6IkhpZGUge05VTUJFUl9PRl9JVEVNU30gaXRlbXMiLCJidW5kbGVTaG93TXVsdGlwbGVJdGVtc1RleHQiOiJTaG93IHtOVU1CRVJfT0ZfSVRFTVN9IGl0ZW1zIn0=");
    if (val === '') {
        val = b64DecodeUnicode("eyJjYXJ0VGl0bGUiOiJDYXJ0IOKAoiB7e2NhcnRfcXVhbnRpdHl9fSIsImNoZWNrb3V0IjoiQ2hlY2tvdXQg4oCiIHt7dG90YWxfcHJpY2V9fSIsImFkZFRleHQiOiJBZGQiLCJlbXB0eUNhcnQiOiJZb3VyIGNhcnQgaXMgZW1wdHkiLCJkaXNjb3VudFNhdmluZ3MiOiJTYXZlIiwiY29udGludWVTaG9wcGluZyI6Ik9yIGNvbnRpbnVlIHNob3BwaW5nIiwidG90YWxTYXZpbmdzIjoiRGlzY291bnRzIiwic3VidG90YWwiOiJTdWJ0b3RhbCIsImJ1bmRsZUhpZGVTaW5ndWxhckl0ZW1UZXh0IjoiSGlkZSAxIGl0ZW0iLCJidW5kbGVTaG93U2luZ3VsYXJJdGVtVGV4dCI6IlNob3cgMSBpdGVtIiwiYnVuZGxlSGlkZU11bHRpcGxlSXRlbXNUZXh0IjoiSGlkZSB7TlVNQkVSX09GX0lURU1TfSBpdGVtcyIsImJ1bmRsZVNob3dNdWx0aXBsZUl0ZW1zVGV4dCI6IlNob3cge05VTUJFUl9PRl9JVEVNU30gaXRlbXMifQ==");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.translations = val;

    val = b64DecodeUnicode("eyJhYm92ZUZvb3RlciI6IiIsImFib3ZlSGVhZGVyIjoiIiwiYmVsb3dIZWFkZXIiOiIiLCJiZXR3ZWVuTGluZUl0ZW1zIjoiIiwiYWJvdmVDaGVja291dEJ1dHRvbiI6IiIsImJlbG93Q2hlY2tvdXRCdXR0b24iOiIiLCJib3R0b21PZkNhcnQiOiIiLCJvbkVtcHR5Q2FydCI6IiIsInNjcmlwdHNCZWZvcmVMb2FkIjoiPHNjcmlwdD5cclxuICAgIGlmICh3aW5kb3cubG9jYXRpb24uaHJlZi5pbmNsdWRlcygnZnVuLTgtcGFnZS0xNi0xOCcpKSB7XHJcbiAgLy93aW5kb3cudXBjYXJ0U2hvdWxkT3Blbk9uQWRkVG9DYXJ0QmFja2dyb3VuZE5ldHdvcmtDYWxsID0gZmFsc2U7XHJcbiAgd2luZG93LnVwY2FydFNob3VsZFNraXBBZGRUb0NhcnRJbnRlcmNlcHRvciA9IHRydWU7XHJcbiAgY29uc29sZS5sb2coJyFkLXVjJyk7XHJcbn1cclxuXHJcbjwvc2NyaXB0PlxyXG5cclxuXHJcbiJ9");
    if (val === '') {
        val = b64DecodeUnicode("eyJhYm92ZUZvb3RlciI6IiIsImFib3ZlSGVhZGVyIjoiIiwiYmVsb3dIZWFkZXIiOiIiLCJiZXR3ZWVuTGluZUl0ZW1zIjoiIiwiYmVsb3dDYXJ0SXRlbXMiOiIiLCJhYm92ZUNoZWNrb3V0QnV0dG9uIjoiIiwiYmVsb3dDaGVja291dEJ1dHRvbiI6IiIsImJvdHRvbU9mQ2FydCI6IiIsIm9uRW1wdHlDYXJ0IjoiIiwic2NyaXB0c0JlZm9yZUxvYWQiOiIifQ==");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.htmlFields = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("dHJ1ZQ==");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.automaticDiscount = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.basePriceForDiscount = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.hideSingleUnderscoredProperties = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.showContinueShoppingButton = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.ajaxRaceConditionPrevention = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.htmlFieldForceReRender = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.skipGoogleFonts = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.overrideScrollLocking = val;

    val = b64DecodeUnicode("MTAw");
    if (val === '') {
        val = b64DecodeUnicode("MTAw");
    }
    window.upcartSettings.upcartSettings.trafficAllocationPercent = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.renderCartInShadowDom = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.cartEventTracking = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJvcHRpb24iOiJkZWZhdWx0LXNlbGVjdG9yIiwiY3VzdG9tU2VsZWN0b3IiOiIifQ==");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.openCartButtonSelection = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJvcHRpb24iOiJkZWZhdWx0LXNlbGVjdG9yIiwiY3VzdG9tU2VsZWN0b3IiOiIifQ==");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.addToCartButtonSelection = val;

    val = b64DecodeUnicode("bGluZQ==");
    if (val === '') {
        val = b64DecodeUnicode("bGluZQ==");
    }
    window.upcartSettings.upcartSettings.updateItemIdentifier = val;

    val = b64DecodeUnicode("LnVwY2FydC1pbnRlcm5hbC1yZXdhcmRzLnVwY2FydC1wdWJsaWMtcmV3YXJkcyB7CiAgcGFkZGluZy10b3A6IDVweCAhaW1wb3J0YW50OwogIHBhZGRpbmctYm90dG9tOiAzMHB4ICFpbXBvcnRhbnQ7Cn0KCi5zdHlsZXNfUHJvZHVjdFJvd19fcHJvZHVjdEhlYWRpbmdfXyB7CiAgcGFkZGluZy1ib3R0b206IDAgIWltcG9ydGFudDsKfQouc3R5bGVzX0hlYWRlcl9fLlVwY2FydERlc2lnblNldHRpbmdzX19jYXJ0VGV4dENvbG9yLnVwY2FydC1oZWFkZXIgewogIHBhZGRpbmctdG9wOiA1cHggIWltcG9ydGFudDsgICAvKiBhanVzdMOhIHZhbG9yZXMgYSBndXN0byAqLwogIHBhZGRpbmctYm90dG9tOiA1cHggIWltcG9ydGFudDsKfQouc3R5bGVzX1Byb2R1Y3RSb3dfX3Byb2R1Y3RfXy51cGNhcnQtcHJvZHVjdC1pdGVtIHsKICBwYWRkaW5nLXRvcDogNXB4ICFpbXBvcnRhbnQ7ICAgLyogY2FtYmnDoSBlbCB2YWxvciBzZWfDum4gbG8gcXVlIG5lY2VzaXRlcyAqLwogIHBhZGRpbmctYm90dG9tOiA1cHggIWltcG9ydGFudDsKfQoKLnN0eWxlc19BZGRvbnNNb2R1bGVfXy51cGNhcnQtYWRkb25zIC5TdGFjay5TdGFjay0tbm9XcmFwIHsKICBtYXJnaW4tdG9wOiAtMzBweCAhaW1wb3J0YW50OwogIG1hcmdpbi1ib3R0b206IC0yMHB4ICFpbXBvcnRhbnQ7Cn0KLnVwY2FydC1zdWJzY3JpcHRpb24tdXBncmFkZS1kcm9wZG93bi5TdWJzY3JpcHRpb25VcGdyYWRlc01vZHVsZV9kcm9wZG93bl9fIHsKICBkaXNwbGF5OiBub25lICFpbXBvcnRhbnQ7Cn0KLlN1YnNjcmlwdGlvblVwZ3JhZGVzTW9kdWxlX2Ryb3Bkb3duV3JhcHBlcl9fIHsKICBkaXNwbGF5OiBub25lICFpbXBvcnRhbnQ7Cn0KLnVwY2FydC1pdGVtLXByb3BlcnR5LnVwY2FydC1pdGVtLXByb3BlcnR5LXN1YnNjcmlwdGlvbiB7CiAgZGlzcGxheTogbm9uZSAhaW1wb3J0YW50Owp9CgoudXBjYXJ0LWludGVybmFsLWNvbXBvbmVudC1wcm9kdWN0LXRpbGVfX3NlbGVjdCwKLnVwY2FydC1wdWJsaWMtY29tcG9uZW50LXByb2R1Y3QtdGlsZV9fc2VsZWN0IHsKICAgIGRpc3BsYXk6IG5vbmUgIWltcG9ydGFudDsKfQoKLnVwY2FydC1wdWJsaWMtcHJvZHVjdC1wcm9wZXJ0aWVzX19zdWJzY3JpcHRpb24gewogICAgZGlzcGxheTogbm9uZSAhaW1wb3J0YW50Owp9");
    if (val === '') {
        val = b64DecodeUnicode("Knt9");
    }
    window.upcartSettings.upcartSettings.customCSS = val;

    val = b64DecodeUnicode("Knt9");
    if (val === '') {
        val = b64DecodeUnicode("Knt9");
    }
    window.upcartSettings.upcartSettings.customStickyCartCSS = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.integrationZapietEnabled = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.integrationYmqEnabled = val;

    val = b64DecodeUnicode("eyJzdGF0dXMiOiJESVNBQkxFRCJ9");
    if (val === '') {
        val = b64DecodeUnicode("eyJzdGF0dXMiOiJESVNBQkxFRCJ9");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.customCartBundleInfo = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("ZGlzY291bnRfb25seQ==");
    }
    window.upcartSettings.upcartSettings.savingsRowBehaviour = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("W10=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.activeCartIds = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("dHJ1ZQ==");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.cartIsEnabled = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("");
    }
    window.upcartSettings.upcartEditorSettings.cartId = val;

    val = b64DecodeUnicode("eyJmaWVsZHMiOnsiY29tcGFyZUF0UHJpY2UiOnRydWUsImluaGVyaXRGb250cyI6dHJ1ZSwiYmFja2dyb3VuZENvbG9yIjoiI0ZGRkZGRiIsImNhcnRBY2NlbnRDb2xvciI6IiNmNmY2ZjciLCJidXR0b25Db2xvciI6IiNGNDdDMjIiLCJidXR0b25UZXh0Q29sb3IiOiIjRkZGRkZGIiwiYnV0dG9uVGV4dEhvdmVyQ29sb3IiOiIjZTllOWU5IiwiY2FydFRleHRDb2xvciI6IiMwMDAwMDAiLCJidXR0b25Sb3VuZGVkQ29ybmVyc1NpemUiOjEwLCJlbmFibGVTdWJ0b3RhbExpbmUiOmZhbHNlLCJzdWJ0b3RhbFRleHRDb2xvciI6IiMwMDAwMDAiLCJjYXJ0V2lkdGgiOnsiZGVza3RvcCI6ImJhc2UiLCJtb2JpbGUiOiJmdWxsIn19fQ==");
    if (val === '') {
        val = b64DecodeUnicode("eyJmaWVsZHMiOnsiY29tcGFyZUF0UHJpY2UiOnRydWUsImluaGVyaXRGb250cyI6dHJ1ZSwiYmFja2dyb3VuZENvbG9yIjoiI0ZGRkZGRiIsImNhcnRBY2NlbnRDb2xvciI6IiNmNmY2ZjciLCJidXR0b25Db2xvciI6IiMwMDAwMDAiLCJidXR0b25UZXh0Q29sb3IiOiIjRkZGRkZGIiwiYnV0dG9uVGV4dEhvdmVyQ29sb3IiOiIjZTllOWU5IiwiY2FydFRleHRDb2xvciI6IiMwMDAwMDAiLCJidXR0b25Sb3VuZGVkQ29ybmVyc1NpemUiOjAsImVuYWJsZVN1YnRvdGFsTGluZSI6ZmFsc2UsInN1YnRvdGFsVGV4dENvbG9yIjoiIzAwMDAwMCIsImNhcnRXaWR0aCI6eyJkZXNrdG9wIjoiYmFzZSIsIm1vYmlsZSI6ImZ1bGwifX19");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.settingsModule = val;

    val = b64DecodeUnicode("IzJlYTgxOA==");
    if (val === '') {
        val = b64DecodeUnicode("IzJlYTgxOA==");
    }
    window.upcartSettings.upcartEditorSettings.designSettingsCartSavingsTextColor = val;

    val = b64DecodeUnicode("MS4wLjA=");
    if (val === '') {
        val = b64DecodeUnicode("MS4wLjA=");
    }
    window.upcartSettings.upcartEditorSettings.headerModuleVersion = val;

    val = b64DecodeUnicode("MS4wLjA=");
    if (val === '') {
        val = b64DecodeUnicode("MS4wLjA=");
    }
    window.upcartSettings.upcartEditorSettings.announcementModuleVersion = val;

    val = b64DecodeUnicode("MS4wLjA=");
    if (val === '') {
        val = b64DecodeUnicode("MS4wLjA=");
    }
    window.upcartSettings.upcartEditorSettings.upsellsModuleVersion = val;

    val = b64DecodeUnicode("MS4wLjA=");
    if (val === '') {
        val = b64DecodeUnicode("MS4wLjA=");
    }
    window.upcartSettings.upcartEditorSettings.recommendationsModuleVersion = val;

    val = b64DecodeUnicode("MS4wLjA=");
    if (val === '') {
        val = b64DecodeUnicode("MS4wLjA=");
    }
    window.upcartSettings.upcartEditorSettings.notesModuleVersion = val;

    val = b64DecodeUnicode("MS4wLjA=");
    if (val === '') {
        val = b64DecodeUnicode("MS4wLjA=");
    }
    window.upcartSettings.upcartEditorSettings.discountCodeModuleVersion = val;

    val = b64DecodeUnicode("MS4wLjA=");
    if (val === '') {
        val = b64DecodeUnicode("MS4wLjA=");
    }
    window.upcartSettings.upcartEditorSettings.trustBadgesModuleVersion = val;

    val = b64DecodeUnicode("Mi4wLjAtY29udHJvbGxlcl90ZW1wbGF0ZV9zZXBhcmF0aW9u");
    if (val === '') {
        val = b64DecodeUnicode("MS4wLjA=");
    }
    window.upcartSettings.upcartEditorSettings.rewardsModuleVersion = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("MS4wLjA=");
    }
    window.upcartSettings.upcartEditorSettings.cartItemsModuleVersion = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("MS4wLjA=");
    }
    window.upcartSettings.upcartEditorSettings.addonsModuleVersion = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("MS4wLjA=");
    }
    window.upcartSettings.upcartEditorSettings.cartSummaryModuleVersion = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("MS4wLjA=");
    }
    window.upcartSettings.upcartEditorSettings.expressPayModuleVersion = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.customJsxTemplatesEnabled = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJtYWluIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX19");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.headerModuleCustomJsxTemplates = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJtYWluIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX0sInNrZWxldG9uIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX19");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.announcementModuleCustomJsxTemplates = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJ1cHNlbGxUaWxlIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX0sInNrZWxldG9uIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX19");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.upsellsModuleCustomJsxTemplates = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJyZWNvbW1lbmRhdGlvblRpbGUiOnsic3JjIjpudWxsLCJjb21waWxlZCI6bnVsbCwiaXNBY3RpdmUiOmZhbHNlfSwic2tlbGV0b24iOnsic3JjIjpudWxsLCJjb21waWxlZCI6bnVsbCwiaXNBY3RpdmUiOmZhbHNlfX0=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.recommendationsModuleCustomJsxTemplates = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJtYWluIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX19");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.notesModuleCustomJsxTemplates = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJtYWluIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX0sInNrZWxldG9uIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX19");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.discountModuleCustomJsxTemplates = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJtYWluIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX0sInNrZWxldG9uIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX19");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.trustBadgesModuleCustomJsxTemplates = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJtYWluIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX0sInNrZWxldG9uIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX19");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.rewardsModuleCustomJsxTemplates = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJtYWluIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX0sInNrZWxldG9uIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX19");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.triggeredRewardsModuleCustomJsxTemplates = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJza2VsZXRvbiI6eyJzcmMiOm51bGwsImNvbXBpbGVkIjpudWxsLCJpc0FjdGl2ZSI6ZmFsc2V9LCJwcm9kdWN0VGlsZSI6eyJzcmMiOm51bGwsImNvbXBpbGVkIjpudWxsLCJpc0FjdGl2ZSI6ZmFsc2V9LCJ2YXJpYW50Ijp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX0sInByb3BlcnRpZXMiOnsic3JjIjpudWxsLCJjb21waWxlZCI6bnVsbCwiaXNBY3RpdmUiOmZhbHNlfSwiYnVuZGxlIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX0sInByaWNlIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX19");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.cartItemsModuleCustomJsxTemplates = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJtYWluIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX19");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.cartSummaryModuleCustomJsxTemplates = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJtYWluIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX0sInNrZWxldG9uIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX19");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.addonsModuleCustomJsxTemplates = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJzcmMiOm51bGwsImNvbXBpbGVkIjpudWxsLCJpc0FjdGl2ZSI6ZmFsc2V9");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.betweenAnnouncementsAndTieredRewardsCustomTemplate = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJzcmMiOm51bGwsImNvbXBpbGVkIjpudWxsLCJpc0FjdGl2ZSI6ZmFsc2V9");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.betweenTieredRewardsAndTriggeredRewardsCustomTemplate = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJhYm92ZUNoZWNrb3V0Q3VzdG9tSnN4VGVtcGxhdGUiOnsic3JjIjpudWxsLCJjb21waWxlZCI6bnVsbCwiaXNBY3RpdmUiOmZhbHNlfX0=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.checkoutModuleCustomJsxTemplates = val;

    val = b64DecodeUnicode("bm9uZQ==");
    if (val === '') {
        val = b64DecodeUnicode("YmFzZQ==");
    }
    window.upcartSettings.upcartEditorSettings.headerBorderBottom = val;

    val = b64DecodeUnicode("c21hbGw=");
    if (val === '') {
        val = b64DecodeUnicode("YmFzZQ==");
    }
    window.upcartSettings.upcartEditorSettings.headerHeight = val;

    val = b64DecodeUnicode("I2ZmZmZmZjAw");
    if (val === '') {
        val = b64DecodeUnicode("I2ZmZmZmZjAw");
    }
    window.upcartSettings.upcartEditorSettings.headerBackgroundColor = val;

    val = b64DecodeUnicode("eyJ0eXBlIjoiaW5oZXJpdEhlYWRpbmdTdHlsZXMiLCJoZWFkaW5nTGV2ZWwiOiJoMyJ9");
    if (val === '') {
        val = b64DecodeUnicode("eyJ0eXBlIjoiaW5oZXJpdEhlYWRpbmdTdHlsZXMiLCJoZWFkaW5nTGV2ZWwiOiJoMiJ9");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.headerTitleContent = val;

    val = b64DecodeUnicode("c2lkZQ==");
    if (val === '') {
        val = b64DecodeUnicode("c2lkZQ==");
    }
    window.upcartSettings.upcartEditorSettings.headerTitleAlignment = val;

    val = b64DecodeUnicode("dGl0bGVfX2Nsb3NlQnV0dG9u");
    if (val === '') {
        val = b64DecodeUnicode("dGl0bGVfX2Nsb3NlQnV0dG9u");
    }
    window.upcartSettings.upcartEditorSettings.headerElementArrangement = val;

    val = b64DecodeUnicode("eyJiYXNlIjoiIzAwMDAwMDBjIiwib25Ib3ZlciI6IiMwMDAwMDAxNCJ9");
    if (val === '') {
        val = b64DecodeUnicode("eyJiYXNlIjoiIzAwMDAwMDBjIiwib25Ib3ZlciI6IiMwMDAwMDAxNCJ9");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.headerCloseButtonBackgroundColor = val;

    val = b64DecodeUnicode("eyJiYXNlIjoiIzYzNzM4MSIsIm9uSG92ZXIiOm51bGx9");
    if (val === '') {
        val = b64DecodeUnicode("eyJiYXNlIjoiIzYzNzM4MSIsIm9uSG92ZXIiOm51bGx9");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.headerCloseButtonIconColor = val;

    val = b64DecodeUnicode("c21hbGw=");
    if (val === '') {
        val = b64DecodeUnicode("c21hbGw=");
    }
    window.upcartSettings.upcartEditorSettings.headerCloseButtonIconSize = val;

    val = b64DecodeUnicode("YmFzZQ==");
    if (val === '') {
        val = b64DecodeUnicode("YmFzZQ==");
    }
    window.upcartSettings.upcartEditorSettings.headerCloseButtonIconStrokeWidth = val;

    val = b64DecodeUnicode("bm9uZQ==");
    if (val === '') {
        val = b64DecodeUnicode("bm9uZQ==");
    }
    window.upcartSettings.upcartEditorSettings.headerCloseButtonBorderWidth = val;

    val = b64DecodeUnicode("eyJiYXNlIjoiIzAwMDAwMCIsIm9uSG92ZXIiOm51bGx9");
    if (val === '') {
        val = b64DecodeUnicode("eyJiYXNlIjoiIzAwMDAwMCIsIm9uSG92ZXIiOm51bGx9");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.headerCloseButtonBorderColor = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.announcementModule = val;

    val = b64DecodeUnicode("PHA+PHNwYW4gc3R5bGU9ImNvbG9yOiByZ2IoMjU1LDI1NSwyNTUpO2JhY2tncm91bmQtY29sb3I6IHRyYW5zcGFyZW50O2ZvbnQtc2l6ZTogMTBwdDtmb250LWZhbWlseTogUm9ib3RvLCBzYW5zLXNlcmlmOyI+SWYgeW91ciBwZXQgZG9lc24ndCBsb3ZlIGl0LCBtb25leS1iYWNrLiBObyBxdWVzdGlvbnMgYXNrZWQuIDwvc3Bhbj48L3A+Cg==");
    if (val === '') {
        val = b64DecodeUnicode("PHA+WW91ciBwcm9kdWN0cyBhcmUgcmVzZXJ2ZWQgZm9yIDxiPntUSU1FUn08L2I+ITwvcD4=");
    }
    window.upcartSettings.upcartEditorSettings.announcementEditor = val;

    val = b64DecodeUnicode("I0Y0N0MyMg==");
    if (val === '') {
        val = b64DecodeUnicode("I0NERTBFMA==");
    }
    window.upcartSettings.upcartEditorSettings.announcementBackgroundColor = val;

    val = b64DecodeUnicode("dG9w");
    if (val === '') {
        val = b64DecodeUnicode("dG9w");
    }
    window.upcartSettings.upcartEditorSettings.announcementModulePosition = val;

    val = b64DecodeUnicode("I2ZmZmZmZg==");
    if (val === '') {
        val = b64DecodeUnicode("I0M1RTZGRA==");
    }
    window.upcartSettings.upcartEditorSettings.announcementBorderColor = val;

    val = b64DecodeUnicode("MA==");
    if (val === '') {
        val = b64DecodeUnicode("MDA6MDA=");
    }
    window.upcartSettings.upcartEditorSettings.announcementTimer = val;

    val = b64DecodeUnicode("c21hbGw=");
    if (val === '') {
        val = b64DecodeUnicode("YmFzZQ==");
    }
    window.upcartSettings.upcartEditorSettings.announcementHeight = val;

    val = b64DecodeUnicode("MTM=");
    if (val === '') {
        val = b64DecodeUnicode("MTU=");
    }
    window.upcartSettings.upcartEditorSettings.announcementTextFontSizePx = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.rewardsModule = val;

    val = b64DecodeUnicode("I0UyRTJFMg==");
    if (val === '') {
        val = b64DecodeUnicode("I0UyRTJFMg==");
    }
    window.upcartSettings.upcartEditorSettings.rewardsBarBackgroundColor = val;

    val = b64DecodeUnicode("I0Y0N0MyMg==");
    if (val === '') {
        val = b64DecodeUnicode("IzkzRDNGRg==");
    }
    window.upcartSettings.upcartEditorSettings.rewardsBarForegroundColor = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("IzRENDk0OQ==");
    }
    window.upcartSettings.upcartEditorSettings.rewardsTierIconColorComplete = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("IzRENDk0OQ==");
    }
    window.upcartSettings.upcartEditorSettings.rewardsTierIconColorIncomplete = val;

    val = b64DecodeUnicode("Y2FydFRvdGFs");
    if (val === '') {
        val = b64DecodeUnicode("Y2FydFRvdGFs");
    }
    window.upcartSettings.upcartEditorSettings.rewardsBasis = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.rewardsProductLinkVisible = val;

    val = b64DecodeUnicode("cHJvZHVjdHNPck9yZGVy");
    if (val === '') {
        val = b64DecodeUnicode("cHJvZHVjdHNPck9yZGVy");
    }
    window.upcartSettings.upcartEditorSettings.rewardsTargetType = val;

    val = b64DecodeUnicode("MTI1");
    if (val === '') {
        val = b64DecodeUnicode("MTI1");
    }
    window.upcartSettings.upcartEditorSettings.rewardsMinAmount = val;

    val = b64DecodeUnicode("PHA+WW914oCZcmUgPGI+e0FNT1VOVH08L2I+IGF3YXkgZnJvbSBmcmVlIHNoaXBwaW5nITwvcD4=");
    if (val === '') {
        val = b64DecodeUnicode("PHA+WW914oCZcmUgPGI+e0FNT1VOVH08L2I+IGF3YXkgZnJvbSBmcmVlIHNoaXBwaW5nITwvcD4=");
    }
    window.upcartSettings.upcartEditorSettings.rewardsEditor = val;

    val = b64DecodeUnicode("PHA+8J+OiSBDb25ncmF0cyEgPHN0cm9uZz5GcmVlIFNoaXBwaW5nICsgJDMwIE9GRjwvc3Ryb25nPiB1bmxvY2tlZCE8L3A+Cg==");
    if (val === '') {
        val = b64DecodeUnicode("RnJlZSBzaGlwcGluZyB1bmxvY2tlZCE=");
    }
    window.upcartSettings.upcartEditorSettings.rewardsEditorAfterText = val;

    val = b64DecodeUnicode("PHA+WW914oCZcmUgPGI+e0NPVU5UfTwvYj4gcHJvZHVjdHMgYXdheSBmcm9tIGZyZWUgc2hpcHBpbmchPC9wPg==");
    if (val === '') {
        val = b64DecodeUnicode("PHA+WW914oCZcmUgPGI+e0NPVU5UfTwvYj4gcHJvZHVjdHMgYXdheSBmcm9tIGZyZWUgc2hpcHBpbmchPC9wPg==");
    }
    window.upcartSettings.upcartEditorSettings.rewardsEditorForItemCount = val;

    val = b64DecodeUnicode("NQ==");
    if (val === '') {
        val = b64DecodeUnicode("NQ==");
    }
    window.upcartSettings.upcartEditorSettings.rewardsItemCount = val;

    val = b64DecodeUnicode("eyJ0aWVycyI6W3sidGFyZ2V0VHlwZSI6InNoaXBwaW5nIiwibWluQW1vdW50IjoxMzUsIml0ZW1Db3VudCI6IjUiLCJ0ZXh0QmVmb3JlUmVhY2hpbmdGb3JDYXJ0VG90YWwiOiI8cD5Zb3XigJlyZSB7QU1PVU5UfSBhd2F5IGZyb20gPHN0cm9uZz5GUkVFIFNISVBQSU5HPC9zdHJvbmc+PC9wPlxuIiwidGV4dEJlZm9yZVJlYWNoaW5nRm9ySXRlbUNvdW50IjoiPHA+WW914oCZcmUgPGI+e0NPVU5UfTwvYj4gcHJvZHVjdHMgYXdheSBmcm9tIGZyZWUgc2hpcHBpbmchPC9wPiIsInJld2FyZERlc2NyaXB0aW9uIjoiRnJlZSBTaGlwcGluZyIsInByb2R1Y3RzIjpbXX0seyJ0YXJnZXRUeXBlIjoicHJvZHVjdHNPck9yZGVyIiwicmV3YXJkRGVzY3JpcHRpb24iOiIkMTAgT0ZGIiwibWluQW1vdW50IjoxNzksIml0ZW1Db3VudCI6IjciLCJ0ZXh0QmVmb3JlUmVhY2hpbmdGb3JDYXJ0VG90YWwiOiI8cD5Zb3UncmUge3thbW91bnR9fSBhd2F5IHRvIHVubG9jayA8c3Ryb25nPiQxMCBPRkY8L3N0cm9uZz48L3A+XG4iLCJ0ZXh0QmVmb3JlUmVhY2hpbmdGb3JJdGVtQ291bnQiOiJZb3UncmUgPGI+e3tjb3VudH19PC9iPiBwcm9kdWN0cyBhd2F5IGZyb20gcHJvZHVjdCBfX19fXyIsInByb2R1Y3RzIjpbXX0seyJ0YXJnZXRUeXBlIjoicHJvZHVjdHNPck9yZGVyIiwicmV3YXJkRGVzY3JpcHRpb24iOiIkMjAgT0ZGIiwibWluQW1vdW50IjoyMTksIml0ZW1Db3VudCI6IjkiLCJ0ZXh0QmVmb3JlUmVhY2hpbmdGb3JDYXJ0VG90YWwiOiI8cD5Zb3UncmUge3thbW91bnR9fSBhd2F5IHRvIHVubG9jayA8c3Ryb25nPiQyMCBPRkY8L3N0cm9uZz48L3A+XG4iLCJ0ZXh0QmVmb3JlUmVhY2hpbmdGb3JJdGVtQ291bnQiOiJZb3UncmUgPGI+e3tjb3VudH19PC9iPiBwcm9kdWN0cyBhd2F5IGZyb20gcHJvZHVjdCBfX19fXyIsInByb2R1Y3RzIjpbXX1dLCJnZW9Mb2NhdGlvblByaWNpbmciOlt7ImlkIjoiYzNmMDA2MjItZjI4YS00NTAxLWE4YmMtMTE3YmNlN2IyNmE3IiwiY291bnRyeUNvZGVzIjpbXSwiZXhjbHVkZSI6dHJ1ZSwidGllcnMiOlsxMzUsMTc5LDIxOV19LHsiaWQiOiIyZTQ2M2Q4Ny1kN2YwLTQ4NmQtYjhlYi0zZTFlMDQ0YWM3YTAiLCJjb3VudHJ5Q29kZXMiOlsiR0IiXSwiZXhjbHVkZSI6ZmFsc2UsInRpZXJzIjpbIjEwMCIsIjEzMiIsIjE2MiJdfV0sInJld2FyZHNBdXRvQ29udmVydEN1cnJlbmN5Ijp0cnVlLCJyZXdhcmRzR2VvTG9jYXRpb25FbmFibGVkIjpmYWxzZSwidXNlUHJlRGlzY291bnRlZFRvdGFsIjp0cnVlfQ==");
    if (val === '') {
        val = b64DecodeUnicode("eyJ0aWVycyI6W10sImdlb0xvY2F0aW9uUHJpY2luZyI6W10sInJld2FyZHNBdXRvQ29udmVydEN1cnJlbmN5IjpmYWxzZSwicmV3YXJkc0dlb0xvY2F0aW9uRW5hYmxlZCI6ZmFsc2UsInVzZVByZURpc2NvdW50ZWRUb3RhbCI6ZmFsc2V9");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.rewardsTiers = val;

    val = b64DecodeUnicode("W10=");
    if (val === '') {
        val = b64DecodeUnicode("W10=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.rewardsTierProducts = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.rewardsShowIconWithSingleTier = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.rewardsShowOnEmptyCart = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.rewardsRemovePreviousProducts = val;

    val = b64DecodeUnicode("W10=");
    if (val === '') {
        val = b64DecodeUnicode("W10=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.rewardsFiltering = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("W10=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.rewardsTriggeredRules = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJwcm9kdWN0RGlzY291bnRzIjpmYWxzZSwib3JkZXJEaXNjb3VudHMiOmZhbHNlLCJzaGlwcGluZ0Rpc2NvdW50cyI6ZmFsc2V9");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.rewardsTriggeredCombinations = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.recommendationsModule = val;

    val = b64DecodeUnicode("QWRkIHlvdXIgZmF2b3VyaXRlIGl0ZW1zIHRvIHlvdXIgY2FydC4=");
    if (val === '') {
        val = b64DecodeUnicode("QWRkIHlvdXIgZmF2b3VyaXRlIGl0ZW1zIHRvIHlvdXIgY2FydC4=");
    }
    window.upcartSettings.upcartEditorSettings.recommendationsHeaderText = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.recommendationsEnableShopNowButton = val;

    val = b64DecodeUnicode("U2hvcCBOb3c=");
    if (val === '') {
        val = b64DecodeUnicode("U2hvcCBOb3c=");
    }
    window.upcartSettings.upcartEditorSettings.recommendationsShopNowButtonText = val;

    val = b64DecodeUnicode("L2NvbGxlY3Rpb25z");
    if (val === '') {
        val = b64DecodeUnicode("L2NvbGxlY3Rpb25z");
    }
    window.upcartSettings.upcartEditorSettings.recommendationsShopNowButtonURL = val;

    val = b64DecodeUnicode("W3siaWQiOiIiLCJyZWNvbW1lbmRhdGlvbiI6bnVsbCwidiI6MX1d");
    if (val === '') {
        val = b64DecodeUnicode("W3siaWQiOiIiLCJyZWNvbW1lbmRhdGlvbiI6bnVsbCwidiI6MX1d");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.recommendationItems = val;

    val = b64DecodeUnicode("WW91IG1heSBhbHNvIGxpa2U=");
    if (val === '') {
        val = b64DecodeUnicode("WW91IG1heSBhbHNvIGxpa2U=");
    }
    window.upcartSettings.upcartEditorSettings.recommendationsProductRecommendationsHeaderText = val;

    val = b64DecodeUnicode("Mw==");
    if (val === '') {
        val = b64DecodeUnicode("Mw==");
    }
    window.upcartSettings.upcartEditorSettings.recommendationsMaxRecommendationsToShow = val;

    val = b64DecodeUnicode("dmVydGljYWw=");
    if (val === '') {
        val = b64DecodeUnicode("dmVydGljYWw=");
    }
    window.upcartSettings.upcartEditorSettings.recommendationsDirection = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.upsellsModule = val;

    val = b64DecodeUnicode("dmVydGljYWw=");
    if (val === '') {
        val = b64DecodeUnicode("aG9yaXpvbnRhbA==");
    }
    window.upcartSettings.upcartEditorSettings.upsellsDirection = val;

    val = b64DecodeUnicode("PHA+S2VlcCBZb3VyIFBldOKAmXMgV2F0ZXIgQ2xlYW48L3A+Cg==");
    if (val === '') {
        val = b64DecodeUnicode("WW91J2xsIGxvdmUgdGhlc2U=");
    }
    window.upcartSettings.upcartEditorSettings.upsellsTitle = val;

    val = b64DecodeUnicode("MTA=");
    if (val === '') {
        val = b64DecodeUnicode("MTA=");
    }
    window.upcartSettings.upcartEditorSettings.maximumUpsellsToShow = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.upsellsShouldLimit = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.upsellsTrigger = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.showUpsellItemsAlreadyInCart = val;

    val = b64DecodeUnicode("W3siaWQiOiI0Njk5MSIsInYiOjIsInRyaWdnZXIiOnsib24iOiJzcGVjaWZpYyIsInNlbGVjdGlvbiI6eyJ0eXBlIjoiUHJvZHVjdCIsInByb2R1Y3RzIjpbeyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NjczMzIzNDg3MzE0Iiwic2hvcnRJZCI6Ijc2NzMzMjM0ODczMTQiLCJ2YXJpYW50cyI6WyI0Mjc5ODA3NTYwOTE3MCJdLCJoYW5kbGUiOiJ0aGUta2l0dHktZm91bnRhaW4iLCJ0aXRsZSI6IlRoZSBLaXR0eSBGb3VudGFpbuKEoiIsImltYWdlIjoiaHR0cHM6Ly9hc3NldHMtMi1wcm9kLndob3AuY29tL3B1YmxpYy91cGxvYWRzLzIwMjYtMTAtMTAvNWU4YmYyZWQtNWEzMC00NTIxLWFkOWItNzNmYTNiYjI3ZjNhL2ltYWdlLndlYnA/dj0xNzg1OTIyMjk1In1dfX0sInVwc2VsbCI6eyJ0eXBlIjoiUHJvZHVjdCIsInByb2R1Y3RzIjpbeyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NjYwMjU2ODg2ODY2Iiwic2hvcnRJZCI6Ijc2NjAyNTY4ODY4NjYiLCJ2YXJpYW50cyI6WyI0MjczNjM3NzAzNjg4MiJdLCJoYW5kbGUiOiIyLW1vbnRoLXN1cHBseS00LXdpcmVsZXNzLWZpbHRlcnMtMi0ybCIsInRpdGxlIjoiMi1Nb250aCBTdXBwbHkg4oCiIDQgV2lyZWxlc3MgRmlsdGVycyAoMi4yTCkiLCJpbWFnZSI6Imh0dHBzOi8vYXNzZXRzLTItcHJvZC53aG9wLmNvbS9wdWJsaWMvdXBsb2Fkcy8yMDI2LTEwLTEwL2RkYzFjNWM3LTVhYTEtNGQ3YS05MTc1LTdkYzdjM2U0OTE3YS9pbWFnZS53ZWJwP3Y9MTc4MDUwOTMxNCJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzY1OTkxNTY3MzY4MiIsInNob3J0SWQiOiI3NjU5OTE1NjczNjgyIiwidmFyaWFudHMiOlsiNDI3MzQ3ODA0ODE2MTgiXSwiaGFuZGxlIjoiNC1tb250aC1zdXBwbHktOC13aXJlbGVzcy1maWx0ZXJzLTItMmwiLCJ0aXRsZSI6IjQtTW9udGggU3VwcGx5IOKAoiA4IFdpcmVsZXNzIEZpbHRlcnMgKDIuMkwpIiwiaW1hZ2UiOiJodHRwczovL2Fzc2V0cy0yLXByb2Qud2hvcC5jb20vcHVibGljL3VwbG9hZHMvMjAyNi0xMC0xMC9lYmM5ZTA0Yi1kY2Y1LTRhYWMtYjdjMi1lNWY3YmE0NmJmNWYvaW1hZ2Uud2VicD92PTE3ODA1MDM0NDQifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0NjcyODg5MjAxNDYiLCJzaG9ydElkIjoiNzQ2NzI4ODkyMDE0NiIsInZhcmlhbnRzIjpbIjQyMDgyMzE5MDA3ODI2Il0sImhhbmRsZSI6ImxpZmV0aW1lLXdhdGVyLXB1bXAtcmVwbGFjZW1lbnQtZ3VhcmFudGVlIiwidGl0bGUiOiJGcmVlIFdhdGVyIFB1bXAgUmVwbGFjZW1lbnRzIEZvciBMaWZlIiwiaW1hZ2UiOiJodHRwczovL2Fzc2V0cy0yLXByb2Qud2hvcC5jb20vcHVibGljL3VwbG9hZHMvMjAyNi0xMC0xMC81OWVjYzJiYy1mMmIwLTQ4MDQtOTMwOS01YzU0ZWRjYjExMmEvaW1hZ2Uud2VicD92PTE3NjUxNTY4NzUifV19fSx7ImlkIjoiNTQ2NjUiLCJ2IjoyLCJ0cmlnZ2VyIjp7Im9uIjoic3BlY2lmaWMiLCJzZWxlY3Rpb24iOnsidHlwZSI6IlByb2R1Y3QiLCJwcm9kdWN0cyI6W3siaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzY3MzMyMzQ4NzMxNCIsInNob3J0SWQiOiI3NjczMzIzNDg3MzE0IiwidmFyaWFudHMiOlsiNDI3OTgwNzU1NzY0MDIiXSwiaGFuZGxlIjoidGhlLWtpdHR5LWZvdW50YWluIiwidGl0bGUiOiJUaGUgS2l0dHkgRm91bnRhaW7ihKIiLCJpbWFnZSI6Imh0dHBzOi8vYXNzZXRzLTItcHJvZC53aG9wLmNvbS9wdWJsaWMvdXBsb2Fkcy8yMDI2LTEwLTEwLzVlOGJmMmVkLTVhMzAtNDUyMS1hZDliLTczZmEzYmIyN2YzYS9pbWFnZS53ZWJwP3Y9MTc4NTkyMjI5NSJ9XX19LCJ1cHNlbGwiOnsidHlwZSI6IlByb2R1Y3QiLCJwcm9kdWN0cyI6W3siaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzU4NjM3Njc3NzgxMCIsInNob3J0SWQiOiI3NTg2Mzc2Nzc3ODEwIiwidmFyaWFudHMiOlsiNDI0MzQxMzY4MzQxMzAiXSwiaGFuZGxlIjoiMi1tb250aC1zdXBwbHktNC13aXJlbGVzcy1maWx0ZXJzIiwidGl0bGUiOiIyLU1vbnRoIFN1cHBseSDigKIgNCBXaXJlbGVzcyBGaWx0ZXJzIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTg2MzYxOTY2Njc0Iiwic2hvcnRJZCI6Ijc1ODYzNjE5NjY2NzQiLCJ2YXJpYW50cyI6WyI0MjQzNDA1NTgzMTYzNCJdLCJoYW5kbGUiOiI0LW1vbnRoLXN1cHBseS04LXdpcmVsZXNzLWZpbHRlcnMiLCJ0aXRsZSI6IjQtTW9udGggU3VwcGx5IOKAoiA4IFdpcmVsZXNzIEZpbHRlcnMifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0NjcyODg5MjAxNDYiLCJzaG9ydElkIjoiNzQ2NzI4ODkyMDE0NiIsInZhcmlhbnRzIjpbIjQyMDgyMzE5MDA3ODI2Il0sImhhbmRsZSI6ImxpZmV0aW1lLXdhdGVyLXB1bXAtcmVwbGFjZW1lbnQtZ3VhcmFudGVlIiwidGl0bGUiOiJGcmVlIFdhdGVyIFB1bXAgUmVwbGFjZW1lbnRzIEZvciBMaWZlIiwiaW1hZ2UiOiJodHRwczovL2Fzc2V0cy0yLXByb2Qud2hvcC5jb20vcHVibGljL3VwbG9hZHMvMjAyNi0xMC0xMC81OWVjYzJiYy1mMmIwLTQ4MDQtOTMwOS01YzU0ZWRjYjExMmEvaW1hZ2Uud2VicD92PTE3NjUxNTY4NzUifV19fSx7ImlkIjoiNDE1NTYiLCJ2IjoyLCJ0cmlnZ2VyIjp7Im9uIjoic3BlY2lmaWMiLCJzZWxlY3Rpb24iOnsidHlwZSI6IlByb2R1Y3QiLCJwcm9kdWN0cyI6W3siaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzYxNjIxNTIyMDMwNiIsInNob3J0SWQiOiI3NjE2MjE1MjIwMzA2IiwidmFyaWFudHMiOlsiNDI0OTk0MjI4Nzk4MjYiLCI0MjQ5OTQyMjkxMjU5NCIsIjQyNDk5NDIyOTQ1MzYyIiwiNDI0OTk0MjI5NzgxMzAiXSwiaGFuZGxlIjoidGhlLWRvZ2d5LWZvdW50YWlu4oSiIiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIiLCJpbWFnZSI6Imh0dHBzOi8vYXNzZXRzLTItcHJvZC53aG9wLmNvbS9wdWJsaWMvdXBsb2Fkcy8yMDI2LTEwLTEwL2EzOGU3MTFjLTA2NzMtNGM3MS1hNTBkLTI1MjIwOTFmNWU1My9pbWFnZS53ZWJwP3Y9MTc3NzAwMDU0MCJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzYxNjIyNzM0NDQ2NiIsInNob3J0SWQiOiI3NjE2MjI3MzQ0NDY2IiwidmFyaWFudHMiOlsiNDI0OTk0NzUzNDEzOTQiLCI0MjQ5OTQ3NTMwODYyNiIsIjQyNDk5NDc1Mjc1ODU4IiwiNDI0OTk0NzUyNDMwOTAiXSwiaGFuZGxlIjoid2lyZWxlc3MtZG9nZ3ktZm91bnRhaW7ihKIiLCJ0aXRsZSI6IldpcmVsZXNzIERvZ2d5IEZvdW50YWlu4oSiIiwiaW1hZ2UiOiJodHRwczovL2Fzc2V0cy0yLXByb2Qud2hvcC5jb20vcHVibGljL3VwbG9hZHMvMjAyNi0xMC0xMC9hMzg5Mzg2Yy1kYjA5LTQ2ZTItYjg5ZC0xMTM1OThiMTBkMmYvaW1hZ2Uud2VicD92PTE3NzcwMDA1NDAifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc2MTE2MDEwMjcxNTQiLCJzaG9ydElkIjoiNzYxMTYwMTAyNzE1NCIsInZhcmlhbnRzIjpbIjQyNDg1NzQzNDg1MDEwIiwiNDI0ODU3NDM1MTc3NzgiLCI0MjQ4NTc0MzU1MDU0NiIsIjQyNDg1NzQzNTgzMzE0Il0sImhhbmRsZSI6ImRlbnRhbC1oZWFsdGgtYnVuZGxlIiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIgLSBIZWFsdGggQnVuZGxlIiwiaW1hZ2UiOiJodHRwczovL2Fzc2V0cy0yLXByb2Qud2hvcC5jb20vcHVibGljL3VwbG9hZHMvMjAyNi0xMC0xMC9hMzhlNzExYy0wNjczLTRjNzEtYTUwZC0yNTIyMDkxZjVlNTMvaW1hZ2Uud2VicD92PTE3NzcwMDA1NDAifV19fSwidXBzZWxsIjp7InR5cGUiOiJQcm9kdWN0IiwicHJvZHVjdHMiOlt7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1ODYzNzY3Nzc4MTAiLCJzaG9ydElkIjoiNzU4NjM3Njc3NzgxMCIsInZhcmlhbnRzIjpbIjQyNDM0MTM2ODM0MTMwIl0sImhhbmRsZSI6IjItbW9udGgtc3VwcGx5LTQtd2lyZWxlc3MtZmlsdGVycyIsInRpdGxlIjoiMi1Nb250aCBTdXBwbHkg4oCiIDQgV2lyZWxlc3MgRmlsdGVycyIsImltYWdlIjoiaHR0cHM6Ly9hc3NldHMtMi1wcm9kLndob3AuY29tL3B1YmxpYy91cGxvYWRzLzIwMjYtMTAtMTAvZGRjMWM1YzctNWFhMS00ZDdhLTkxNzUtN2RjN2MzZTQ5MTdhL2ltYWdlLndlYnA/dj0xNzgwNTA5MzE0In0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTg2MzYxOTY2Njc0Iiwic2hvcnRJZCI6Ijc1ODYzNjE5NjY2NzQiLCJ2YXJpYW50cyI6WyI0MjQzNDA1NTgzMTYzNCJdLCJoYW5kbGUiOiI0LW1vbnRoLXN1cHBseS04LXdpcmVsZXNzLWZpbHRlcnMiLCJ0aXRsZSI6IjQtTW9udGggU3VwcGx5IOKAoiA4IFdpcmVsZXNzIEZpbHRlcnMiLCJpbWFnZSI6Imh0dHBzOi8vYXNzZXRzLTItcHJvZC53aG9wLmNvbS9wdWJsaWMvdXBsb2Fkcy8yMDI2LTEwLTEwL2ViYzllMDRiLWRjZjUtNGFhYy1iN2MyLWU1ZjdiYTQ2YmY1Zi9pbWFnZS53ZWJwP3Y9MTc4MDUwMzQ0NCJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ2NzI4ODkyMDE0NiIsInNob3J0SWQiOiI3NDY3Mjg4OTIwMTQ2IiwidmFyaWFudHMiOlsiNDIwODIzMTkwMDc4MjYiXSwiaGFuZGxlIjoibGlmZXRpbWUtd2F0ZXItcHVtcC1yZXBsYWNlbWVudC1ndWFyYW50ZWUiLCJ0aXRsZSI6IkZyZWUgV2F0ZXIgUHVtcCBSZXBsYWNlbWVudHMgRm9yIExpZmUiLCJpbWFnZSI6Imh0dHBzOi8vYXNzZXRzLTItcHJvZC53aG9wLmNvbS9wdWJsaWMvdXBsb2Fkcy8yMDI2LTEwLTEwLzU5ZWNjMmJjLWYyYjAtNDgwNC05MzA5LTVjNTRlZGNiMTEyYS9pbWFnZS53ZWJwP3Y9MTc2NTE1Njg3NSJ9XX19LHsiaWQiOiIzOTE1NCIsInYiOjIsInRyaWdnZXIiOnsib24iOiJzcGVjaWZpYyIsInNlbGVjdGlvbiI6eyJ0eXBlIjoiUHJvZHVjdCIsInByb2R1Y3RzIjpbeyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NjE2MjE1MjIwMzA2Iiwic2hvcnRJZCI6Ijc2MTYyMTUyMjAzMDYiLCJ2YXJpYW50cyI6WyI0MjQ5OTQyMjc0ODc1NCIsIjQyNDk5NDIyNzgxNTIyIiwiNDI0OTk0MjI4MTQyOTAiLCI0MjQ5OTQyMjg0NzA1OCJdLCJoYW5kbGUiOiJ0aGUtZG9nZ3ktZm91bnRhaW7ihKIiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiIsImltYWdlIjoiaHR0cHM6Ly9hc3NldHMtMi1wcm9kLndob3AuY29tL3B1YmxpYy91cGxvYWRzLzIwMjYtMTAtMTAvYTM4ZTcxMWMtMDY3My00YzcxLWE1MGQtMjUyMjA5MWY1ZTUzL2ltYWdlLndlYnA/dj0xNzc3MDAwNTQwIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NjE2MjI3MzQ0NDY2Iiwic2hvcnRJZCI6Ijc2MTYyMjczNDQ0NjYiLCJ2YXJpYW50cyI6WyI0MjQ5OTQ3NTExMjAxOCIsIjQyNDk5NDc1MTQ0Nzg2IiwiNDI0OTk0NzUxNzc1NTQiLCI0MjQ5OTQ3NTIxMDMyMiJdLCJoYW5kbGUiOiJ3aXJlbGVzcy1kb2dneS1mb3VudGFpbuKEoiIsInRpdGxlIjoiV2lyZWxlc3MgRG9nZ3kgRm91bnRhaW7ihKIiLCJpbWFnZSI6Imh0dHBzOi8vYXNzZXRzLTItcHJvZC53aG9wLmNvbS9wdWJsaWMvdXBsb2Fkcy8yMDI2LTEwLTEwL2EzODkzODZjLWRiMDktNDZlMi1iODlkLTExMzU5OGIxMGQyZi9pbWFnZS53ZWJwP3Y9MTc3NzAwMDU0MCJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzYxMTYwMTAyNzE1NCIsInNob3J0SWQiOiI3NjExNjAxMDI3MTU0IiwidmFyaWFudHMiOlsiNDI0ODU3NDM0NTIyNDIiLCI0MjQ4NTc0MzQxOTQ3NCIsIjQyNDg1NzQzMzg2NzA2IiwiNDI0ODU3NDMzNTM5MzgiXSwiaGFuZGxlIjoiZGVudGFsLWhlYWx0aC1idW5kbGUiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiAtIEhlYWx0aCBCdW5kbGUiLCJpbWFnZSI6Imh0dHBzOi8vYXNzZXRzLTItcHJvZC53aG9wLmNvbS9wdWJsaWMvdXBsb2Fkcy8yMDI2LTEwLTEwL2EzOGU3MTFjLTA2NzMtNGM3MS1hNTBkLTI1MjIwOTFmNWU1My9pbWFnZS53ZWJwP3Y9MTc3NzAwMDU0MCJ9XX19LCJ1cHNlbGwiOnsidHlwZSI6IlByb2R1Y3QiLCJwcm9kdWN0cyI6W3siaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ2NDM2MTY1NjQwMiIsInNob3J0SWQiOiI3NDY0MzYxNjU2NDAyIiwidmFyaWFudHMiOlsiNDIwNzA2MDc2OTE4NTgiXSwiaGFuZGxlIjoiOC1maWx0ZXItcGFjay00LW1vbnRocyIsInRpdGxlIjoiMy1Nb250aCBTdXBwbHkg4oCiIDYgRmlsdGVycyJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ3MDY2NTk5MDIyNiIsInNob3J0SWQiOiI3NDcwNjY1OTkwMjI2IiwidmFyaWFudHMiOlsiNDIwOTUwOTM4NDIwMDIiXSwiaGFuZGxlIjoiMTItZmlsdGVyLXBhY2stMTAtbW9udGhzIiwidGl0bGUiOiI2LU1vbnRoIFN1cHBseSDigKIgMTIgRmlsdGVycyJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ2NzI4ODkyMDE0NiIsInNob3J0SWQiOiI3NDY3Mjg4OTIwMTQ2IiwidmFyaWFudHMiOlsiNDIwODIzMTkwMDc4MjYiXSwiaGFuZGxlIjoibGlmZXRpbWUtd2F0ZXItcHVtcC1yZXBsYWNlbWVudC1ndWFyYW50ZWUiLCJ0aXRsZSI6IkZyZWUgV2F0ZXIgUHVtcCBSZXBsYWNlbWVudHMgRm9yIExpZmUifV19fSx7ImlkIjoiMzEwODIiLCJ2IjoyLCJ0cmlnZ2VyIjp7Im9uIjoic3BlY2lmaWMiLCJzZWxlY3Rpb24iOnsidHlwZSI6IlByb2R1Y3QiLCJwcm9kdWN0cyI6W3siaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzUwNzE1Mjk2MTYxOCIsInNob3J0SWQiOiI3NTA3MTUyOTYxNjE4IiwidmFyaWFudHMiOlsiNDIyMTgzMTAzMDM4MjYiLCI0MjIxODMxMDMzNjU5NCJdLCJoYW5kbGUiOiJmdW4tOC1wYWdlLTE2LTkiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiIsImltYWdlIjoiaHR0cHM6Ly9hc3NldHMtMi1wcm9kLndob3AuY29tL3B1YmxpYy91cGxvYWRzLzIwMjYtMTAtMTAvNzkxNjZjNTYtYzM0MS00ZjBlLTk1ZjYtMmIwOWVmNjRlODAxL2ltYWdlLndlYnA/dj0xNzYzODE4ODYxIn1dfX0sInVwc2VsbCI6eyJ0eXBlIjoiUHJvZHVjdCIsInByb2R1Y3RzIjpbeyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDY4MTE2MjQ2NjEwIiwic2hvcnRJZCI6Ijc0NjgxMTYyNDY2MTAiLCJ2YXJpYW50cyI6WyI0MjA4NDU0NDQ0NjU0NiJdLCJoYW5kbGUiOiI4LWZpbHRlci1zZXQtNC1tb250aHMtMSIsInRpdGxlIjoiOCBSZXBsYWNlbWVudCBGaWx0ZXJzIFBhY2siLCJpbWFnZSI6Imh0dHBzOi8vYXNzZXRzLTItcHJvZC53aG9wLmNvbS9wdWJsaWMvdXBsb2Fkcy8yMDI2LTEwLTEwLzFlYzg1YzczLWIxMmEtNGU0MS1hZTBjLTg3NWU3NzIxYTVlNC9pbWFnZS53ZWJwP3Y9MTc2Mzk4ODk2MyJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ2NzI4ODkyMDE0NiIsInNob3J0SWQiOiI3NDY3Mjg4OTIwMTQ2IiwidmFyaWFudHMiOlsiNDIwODIzMTkwMDc4MjYiXSwiaGFuZGxlIjoibGlmZXRpbWUtd2F0ZXItcHVtcC1yZXBsYWNlbWVudC1ndWFyYW50ZWUiLCJ0aXRsZSI6IkZyZWUgV2F0ZXIgUHVtcCBSZXBsYWNlbWVudHMgRm9yIExpZmUiLCJpbWFnZSI6Imh0dHBzOi8vYXNzZXRzLTItcHJvZC53aG9wLmNvbS9wdWJsaWMvdXBsb2Fkcy8yMDI2LTEwLTEwL2JkOWE1ODUwLTcyY2QtNDM0Zi1hNTFiLTMzNjc5ZDA5NmViMC9pbWFnZS53ZWJwP3Y9MTc2Mzk5Mzc4NyJ9XX19LHsiaWQiOiIxMTY5IiwidiI6MiwidHJpZ2dlciI6eyJvbiI6InNwZWNpZmljIiwic2VsZWN0aW9uIjp7InR5cGUiOiJQcm9kdWN0IiwicHJvZHVjdHMiOlt7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0ODQ1MzA2MjI1NDYiLCJzaG9ydElkIjoiNzQ4NDUzMDYyMjU0NiIsInZhcmlhbnRzIjpbIjQyMTQzMTA0MDA4Mjc0Il0sImhhbmRsZSI6Im5hZC1hbnRpLWFnaW5nLXByZWN1cnNvci1wb3dkZXIiLCJ0aXRsZSI6Ik5BRCsgQW50aS1BZ2luZyBQcmVjdXJzb3IgUG93ZGVyIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDg4NTkzNzg5MDEwIiwic2hvcnRJZCI6Ijc0ODg1OTM3ODkwMTAiLCJ2YXJpYW50cyI6WyI0MjE1MTM3NTYwMTc0NiJdLCJoYW5kbGUiOiJuYWQtYW50aS1hZ2luZy1wcmVjdXJzb3ItcG93ZGVyLTEiLCJ0aXRsZSI6Ik5BRCsgVUdDIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDkyMjU2Mzk5NDQyIiwic2hvcnRJZCI6Ijc0OTIyNTYzOTk0NDIiLCJ2YXJpYW50cyI6WyI0MjE2MjQ0NTg0NDU2MiJdLCJoYW5kbGUiOiJuYWQtYW50aS1hZ2luZy1wcmVjdXJzb3ItcG93ZGVyLTIiLCJ0aXRsZSI6Ik5BRCsgQW50aS1BZ2luZyBQcmVjdXJzb3IgUG93ZGVyIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDk0MDY4MDExMDkwIiwic2hvcnRJZCI6Ijc0OTQwNjgwMTEwOTAiLCJ2YXJpYW50cyI6WyI0MjE2Nzg1ODM2NDQ5OCJdLCJoYW5kbGUiOiJuYWQtcG93ZGVyIiwidGl0bGUiOiJOQUQrIFBvd2RlciJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ5NTY0ODY3Mzg3NCIsInNob3J0SWQiOiI3NDk1NjQ4NjczODc0IiwidmFyaWFudHMiOlsiNDIxNzQ0MjY2NDQ1NjIiXSwiaGFuZGxlIjoibmFkLXN1cHBsZW1lbnQiLCJ0aXRsZSI6Ik5BRCsgU3VwcGxlbWVudCJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ5NjAwNDc2MzczMCIsInNob3J0SWQiOiI3NDk2MDA0NzYzNzMwIiwidmFyaWFudHMiOlsiNDIxNzU3NDkwNjI3MzgiXSwiaGFuZGxlIjoibmFkLWFnaW5nLXN1cHBsZW1lbnQiLCJ0aXRsZSI6Ik5BRCsgQWdpbmcgU3VwcGxlbWVudCJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ5NjMyNDkzOTg1OCIsInNob3J0SWQiOiI3NDk2MzI0OTM5ODU4IiwidmFyaWFudHMiOlsiNDIxNzY5NDM5NDc4NTgiXSwiaGFuZGxlIjoibmFkLXN1cHBsZW1lbnQtZGVtZW50aWEiLCJ0aXRsZSI6Ik5BRCsgU3VwcGxlbWVudCJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ5ODcxNjc0MTcxNCIsInNob3J0SWQiOiI3NDk4NzE2NzQxNzE0IiwidmFyaWFudHMiOlsiNDIxODYyODM2Nzk4MjYiXSwiaGFuZGxlIjoiZnVuLTEtcGFnZS0xOSIsInRpdGxlIjoiTkFEKyBBZ2luZyBTdXBwbGVtZW50In0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDk3NTc4MDg2NDgyIiwic2hvcnRJZCI6Ijc0OTc1NzgwODY0ODIiLCJ2YXJpYW50cyI6WyI0MjE4MjAyNzE0OTM5NCJdLCJoYW5kbGUiOiJmdW4tMi1wYWdlLTE4IiwidGl0bGUiOiJOQUQrIFN1cHBsZW1lbnQifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0OTg3MjI5MDIwOTgiLCJzaG9ydElkIjoiNzQ5ODcyMjkwMjA5OCIsInZhcmlhbnRzIjpbIjQyMTg2Mjk5MDE1MjUwIl0sImhhbmRsZSI6ImZ1bi0yLXBhZ2UtMTgtMiIsInRpdGxlIjoiTkFEKyBTdXBwbGVtZW50In0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDk5MDMwNTYwODUwIiwic2hvcnRJZCI6Ijc0OTkwMzA1NjA4NTAiLCJ2YXJpYW50cyI6WyI0MjE4NzQwNTgxOTk4NiJdLCJoYW5kbGUiOiJmdW4tMS1wYWdlLTE5LTIiLCJ0aXRsZSI6Ik5BRCsgRm9ybXVsYSJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ5OTAzMzgzNzY1MCIsInNob3J0SWQiOiI3NDk5MDMzODM3NjUwIiwidmFyaWFudHMiOlsiNDIxODc0MTY1Njc4OTAiXSwiaGFuZGxlIjoiZnVuLTEwLXBhZ2UtMTktMSIsInRpdGxlIjoiTkFEKyBGb3JtdWxhIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDk5MDMzOTY4NzIyIiwic2hvcnRJZCI6Ijc0OTkwMzM5Njg3MjIiLCJ2YXJpYW50cyI6WyI0MjE4NzQxNzE5MDQ4MiJdLCJoYW5kbGUiOiJmdW4tMTAtcGFnZS0xOS0yIiwidGl0bGUiOiJOQUQrIEZvcm11bGEifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1MDAzNzk5MTQzMjIiLCJzaG9ydElkIjoiNzUwMDM3OTkxNDMyMiIsInZhcmlhbnRzIjpbIjQyMTg5OTM2Mzk0MzIyIl0sImhhbmRsZSI6ImZ1bi0xMC1wYWdlLTE5LTMiLCJ0aXRsZSI6Ik5BRCsgRm9ybXVsYSJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzUwMTg1NDI0NDk0NiIsInNob3J0SWQiOiI3NTAxODU0MjQ0OTQ2IiwidmFyaWFudHMiOlsiNDIxOTM2NDY5MTE1NzAiXSwiaGFuZGxlIjoibmFkLWFnaW5nLXN1cHBsZW1lbnQtMSIsInRpdGxlIjoiTkFEKyBGb3JtdWxhIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTAyMjcyMzY0NjI2Iiwic2hvcnRJZCI6Ijc1MDIyNzIzNjQ2MjYiLCJ2YXJpYW50cyI6WyI0MjE5NTQwNTcwMTIwMiJdLCJoYW5kbGUiOiJmdW4tMTEtcGFnZS0xOS0zIiwidGl0bGUiOiJOQUQrIEZvcm11bGEifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1MDI0NDY4MjE0NTgiLCJzaG9ydElkIjoiNzUwMjQ0NjgyMTQ1OCIsInZhcmlhbnRzIjpbIjQyMTk2MTUzMTA2NTE0Il0sImhhbmRsZSI6ImZ1bi0zLXBhZ2UtMTgtMyIsInRpdGxlIjoiTkFEKyBGb3JtdWxhIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTAyNDU5OTI4NjU4Iiwic2hvcnRJZCI6Ijc1MDI0NTk5Mjg2NTgiLCJ2YXJpYW50cyI6WyI0MjE5NjE5NDE5NzU4NiJdLCJoYW5kbGUiOiJmdW4tMS1wYWdlLTI2LTEiLCJ0aXRsZSI6Ik5BRCsgRm9ybXVsYSJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzUwMzE1Mjg0MDc4NiIsInNob3J0SWQiOiI3NTAzMTUyODQwNzg2IiwidmFyaWFudHMiOlsiNDIxOTg5Mjg4NTEwMjYiXSwiaGFuZGxlIjoiZnVuLTE0LXBhZ2UtMTgtNCIsInRpdGxlIjoiTkFEKyBGb3JtdWxhIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTAzNDM3NjYwMjQyIiwic2hvcnRJZCI6Ijc1MDM0Mzc2NjAyNDIiLCJ2YXJpYW50cyI6WyI0MjIwMDgxMTUzNjQ2NiJdLCJoYW5kbGUiOiJmdW4tMTQtcGFnZS0xIiwidGl0bGUiOiJOQUQrIEZvcm11bGEifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1MDM0NDI5Njg2NTgiLCJzaG9ydElkIjoiNzUwMzQ0Mjk2ODY1OCIsInZhcmlhbnRzIjpbIjQyMjAwODI2NTc2OTc4Il0sImhhbmRsZSI6InBhZ2UtMzEtMSIsInRpdGxlIjoiTkFEKyBGb3JtdWxhIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTAzNDgzNTAyNjc0Iiwic2hvcnRJZCI6Ijc1MDM0ODM1MDI2NzQiLCJ2YXJpYW50cyI6WyI0MjIwMTAwMDE4MTg0MiJdLCJoYW5kbGUiOiJuYWQtYWdpbmctc3VwcGxlbWVudC1jb3B5LWNvcHkiLCJ0aXRsZSI6Ik5BRCsgRm9ybXVsYSJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzUwMzQ4MzYzMzc0NiIsInNob3J0SWQiOiI3NTAzNDgzNjMzNzQ2IiwidmFyaWFudHMiOlsiNDIyMDEwMDE5MTg1NDYiXSwiaGFuZGxlIjoibmFkLWFnaW5nLXN1cHBsZW1lbnQtY29weS1jb3B5LWNvcHkiLCJ0aXRsZSI6Ik5BRCsgRm9ybXVsYSJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzUwNDQ4Mzg0NDE3OCIsInNob3J0SWQiOiI3NTA0NDgzODQ0MTc4IiwidmFyaWFudHMiOlsiNDIyMDc1Njk3Mzk4NTgiXSwiaGFuZGxlIjoibmFkLWRyb3BwZXIiLCJ0aXRsZSI6Ik5BRCsgRGVtZW50aWEgRHJvcHBlciJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzUwNDgzNjU5MTY5OCIsInNob3J0SWQiOiI3NTA0ODM2NTkxNjk4IiwidmFyaWFudHMiOlsiNDIyMDkyNjkxODY2NDIiXSwiaGFuZGxlIjoiZnVuLTE3LXBhZ2UtMzYiLCJ0aXRsZSI6Ik5BRCsgRm9ybXVsYSJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzUwNTM4NDAxMzkwNiIsInNob3J0SWQiOiI3NTA1Mzg0MDEzOTA2IiwidmFyaWFudHMiOlsiNDIyMTE3NTM4ODU3NzgiXSwiaGFuZGxlIjoiZnVuLTE5LXBhZ2UtMzkiLCJ0aXRsZSI6Ik5BRCsgRm9ybXVsYSIsImltYWdlIjoiaHR0cHM6Ly9jZG4uc2hvcGlmeS5jb20vcy9maWxlcy8xLzA1NzYvNzg2OS8yNDM0L2ZpbGVzLzE1XzEzMTA0NTRlLWY3ZTYtNDcwNi1iNzVmLTM3OTQxNjY4ODk5YS5wbmc/dj0xNzYzMDQ3MzIyIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTA1Mzg0NDA3MTIyIiwic2hvcnRJZCI6Ijc1MDUzODQ0MDcxMjIiLCJ2YXJpYW50cyI6WyI0MjIxMTc1NTI5NDgwMiJdLCJoYW5kbGUiOiJuYWQtZm9ybXVsYS1jb3B5LWNvcHkiLCJ0aXRsZSI6Ik5BRCsgRm9ybXVsYSIsImltYWdlIjoiaHR0cHM6Ly9jZG4uc2hvcGlmeS5jb20vcy9maWxlcy8xLzA1NzYvNzg2OS8yNDM0L2ZpbGVzLzE2XzllYjI4NDYyLWU2MWQtNDVlNS04ZDM3LTA0Zjc1Y2VmMTFjYy5wbmc/dj0xNzYzMDQ4NTA0In0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTA1Mzg0NTcwOTYyIiwic2hvcnRJZCI6Ijc1MDUzODQ1NzA5NjIiLCJ2YXJpYW50cyI6WyI0MjIxMTc1NTYyMjQ4MiJdLCJoYW5kbGUiOiJuYWQtZm9ybXVsYS1jb3B5LWNvcHktY29weSIsInRpdGxlIjoiTkFEKyBGb3JtdWxhIiwiaW1hZ2UiOiJodHRwczovL2Nkbi5zaG9waWZ5LmNvbS9zL2ZpbGVzLzEvMDU3Ni83ODY5LzI0MzQvZmlsZXMvMTdfNmY4Yjk0NzMtMDAyYS00YTM0LTkwYTYtMTZkYTNmODJmZjNkLnBuZz92PTE3NjMwNDg1MDQifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1MDU3MzQ5OTE5NTQiLCJzaG9ydElkIjoiNzUwNTczNDk5MTk1NCIsInZhcmlhbnRzIjpbIjQyMjEzNjI1NzI1MDEwIl0sImhhbmRsZSI6ImZ1bi0xNy1wYWdlLTM2LTIiLCJ0aXRsZSI6Ik5BRCsgRm9ybXVsYSAoQ29weSkiLCJpbWFnZSI6Imh0dHBzOi8vYXNzZXRzLTItcHJvZC53aG9wLmNvbS9wdWJsaWMvdXBsb2Fkcy8yMDI2LTEwLTEwLzExNmQwZmNkLWJkNTUtNDMxZi1hMTU1LTI3YTg2ODBiOWI4Ny9pbWFnZS53ZWJwP3Y9MTc2MjgwODMyNCJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzUwNTczNTA5MDI1OCIsInNob3J0SWQiOiI3NTA1NzM1MDkwMjU4IiwidmFyaWFudHMiOlsiNDIyMTM2MjU4ODg4NTAiXSwiaGFuZGxlIjoiZnVuLTE4LXBhZ2UtMzgtMiIsInRpdGxlIjoiTkFEKyBGb3JtdWxhIChDb3B5KTIiLCJpbWFnZSI6Imh0dHBzOi8vYXNzZXRzLTItcHJvZC53aG9wLmNvbS9wdWJsaWMvdXBsb2Fkcy8yMDI2LTEwLTEwL2JhNjg5MjA2LWMyMGEtNGE0OC1hZDQ2LWQxYjc1OTE3NDdlMi9pbWFnZS53ZWJwP3Y9MTc2Mjc4Mzg4NiJ9XX19LCJ1cHNlbGwiOnsidHlwZSI6IlByb2R1Y3QiLCJwcm9kdWN0cyI6W119fSx7ImlkIjoiOTc0NiIsInYiOjIsInRyaWdnZXIiOnsib24iOiJzcGVjaWZpYyIsInNlbGVjdGlvbiI6eyJ0eXBlIjoiUHJvZHVjdCIsInByb2R1Y3RzIjpbeyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDY2NDQ2NDg3NjM0Iiwic2hvcnRJZCI6Ijc0NjY0NDY0ODc2MzQiLCJ2YXJpYW50cyI6WyI0MjA3OTE5MDcxMjQwMiJdLCJoYW5kbGUiOiI3LWluLTEtcGV0LXZhY3V1bSIsInRpdGxlIjoiRG9nZ3kgNy1pbi0xIFZhY3V1bSBLaXQiLCJpbWFnZSI6Imh0dHBzOi8vY2RuLnNob3BpZnkuY29tL3MvZmlsZXMvMS8wNTc2Lzc4NjkvMjQzNC9maWxlcy9TRUxFTkVERVNJR05fNDUucG5nP3Y9MTc1MzQ0Nzg4NCJ9XX19LCJ1cHNlbGwiOnsidHlwZSI6IlByb2R1Y3QiLCJwcm9kdWN0cyI6W3siaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ1ODA4Njc0ODI0MiIsInNob3J0SWQiOiI3NDU4MDg2NzQ4MjQyIiwidmFyaWFudHMiOlsiNDIwNjYyMTEzMDc2MDIiLCI0MjA2NjIxMTM0MDM3MCJdLCJoYW5kbGUiOiJ0aGUtZG9nZ3ktZm91bnRhaW7ihKIiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiIsImltYWdlIjoiaHR0cHM6Ly9jZG4uc2hvcGlmeS5jb20vcy9maWxlcy8xLzA1NzYvNzg2OS8yNDM0L2ZpbGVzL1NFTEVORURFU0lHTl8zNy5wbmc/dj0xNzUzNzI0MzYzIn1dfX0seyJpZCI6IjQ2Mzg5IiwidiI6MiwidHJpZ2dlciI6eyJvbiI6InNwZWNpZmljIiwic2VsZWN0aW9uIjp7InR5cGUiOiJQcm9kdWN0IiwicHJvZHVjdHMiOlt7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0NjY0NDY0ODc2MzQiLCJzaG9ydElkIjoiNzQ2NjQ0NjQ4NzYzNCIsInZhcmlhbnRzIjpbIjQyMDc5MTkwNzEyNDAyIl0sImhhbmRsZSI6IjctaW4tMS1wZXQtdmFjdXVtIiwidGl0bGUiOiJEb2dneSA3LWluLTEgVmFjdXVtIEtpdCIsImltYWdlIjoiaHR0cHM6Ly9jZG4uc2hvcGlmeS5jb20vcy9maWxlcy8xLzA1NzYvNzg2OS8yNDM0L2ZpbGVzL1NFTEVORURFU0lHTl80NS5wbmc/dj0xNzUzNDQ3ODg0In1dfX0sInVwc2VsbCI6eyJ0eXBlIjoiUHJvZHVjdCIsInByb2R1Y3RzIjpbeyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDcxNTE1NTAwNjI2Iiwic2hvcnRJZCI6Ijc0NzE1MTU1MDA2MjYiLCJ2YXJpYW50cyI6WyI0MjA5ODkwOTMxNTE1NCIsIjQyMDk4OTA5MzQ3OTIyIl0sImhhbmRsZSI6InNlbGVuZS1hdXRvbWF0aWMtZmVlZGVy4oSiIiwidGl0bGUiOiJEb2dneSBGZWVkZXLihKIiLCJpbWFnZSI6Imh0dHBzOi8vYXNzZXRzLTItcHJvZC53aG9wLmNvbS9wdWJsaWMvdXBsb2Fkcy8yMDI2LTEwLTEwLzdhNWQyODE3LTgxMWQtNDI2OC1hOGM5LWZmMjZhNTM5ZWI0ZS9pbWFnZS53ZWJwP3Y9MTc1MzM2ODU3MyJ9XX19LHsiaWQiOiI1MzY5IiwidiI6MiwidHJpZ2dlciI6eyJvbiI6InNwZWNpZmljIiwic2VsZWN0aW9uIjp7InR5cGUiOiJQcm9kdWN0IiwicHJvZHVjdHMiOlt7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0Njg4MDY2NjgzNzAiLCJzaG9ydElkIjoiNzQ2ODgwNjY2ODM3MCIsInZhcmlhbnRzIjpbIjQyMDg2NjQ3OTg4MzA2IiwiNDIwODY2NDgwMjEwNzQiXSwiaGFuZGxlIjoidGhlLWRvZy1mb3VudGFpbuKEoiIsInRpdGxlIjoiVGhlIERvZyBGb3VudGFpbuKEoiIsImltYWdlIjoiaHR0cHM6Ly9hc3NldHMtMi1wcm9kLndob3AuY29tL3B1YmxpYy91cGxvYWRzLzIwMjYtMTAtMTAvM2U0OTZjMzUtODcyZi00MTg2LTgwZGYtNGUyMTQwMDU5NjIxL2ltYWdlLndlYnA/dj0xNzUyMDcxMzM0In1dfX0sInVwc2VsbCI6eyJ0eXBlIjoiUHJvZHVjdCIsInByb2R1Y3RzIjpbeyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDYxMTU2OTQ2MDAyIiwic2hvcnRJZCI6Ijc0NjExNTY5NDYwMDIiLCJ2YXJpYW50cyI6WyI0MjA2MDU1MDM0MDY5MCJdLCJoYW5kbGUiOiJhbnRpc3BsYXNoLW1hdC1mb3ItdGhlLWRvZ2d5LWZvdW50YWluIiwidGl0bGUiOiJBbnRpU3BsYXNoIE1hdCJ9XX19LHsiaWQiOiIyODcwMCIsInYiOjIsInRyaWdnZXIiOnsib24iOiJzcGVjaWZpYyIsInNlbGVjdGlvbiI6eyJ0eXBlIjoiUHJvZHVjdCIsInByb2R1Y3RzIjpbeyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDU4MDg2NzQ4MjQyIiwic2hvcnRJZCI6Ijc0NTgwODY3NDgyNDIiLCJ2YXJpYW50cyI6WyI0MjA2NjIxMTMwNzYwMiIsIjQyMDY2MjExMzQwMzcwIl0sImhhbmRsZSI6InRoZS1kb2dneS1mb3VudGFpbuKEoiIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWluIOKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ2NjkyMzcyMDc4NiIsInNob3J0SWQiOiI3NDY2OTIzNzIwNzg2IiwidmFyaWFudHMiOlsiNDIwODA4NzgyNjQ0MDIiLCI0MjA4MDg3ODI5NzE3MCJdLCJoYW5kbGUiOiJkb2dneS1mb3VudGFpbi1kdW8tcGFjayIsInRpdGxlIjoiRG9nZ3kgRm91bnRhaW4gRHVvIFBhY2sifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0NjY5MjI2NzIyMTAiLCJzaG9ydElkIjoiNzQ2NjkyMjY3MjIxMCIsInZhcmlhbnRzIjpbIjQyMDgwODU3MTk0NTc4IiwiNDIwODA4NTcyMjczNDYiXSwiaGFuZGxlIjoidGhlLWRvZ2d5LWZvdW50YWluLWNvbXBsZXRlLXNldCIsInRpdGxlIjoiRG9nZ3kgRm91bnRhaW4gQ29tcGxldGUgU2V0In0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDY4MTgwMTc2OTc4Iiwic2hvcnRJZCI6Ijc0NjgxODAxNzY5NzgiLCJ2YXJpYW50cyI6WyI0MjA4NDc4Nzc0ODk0NiIsIjQyMDg0Nzg3NzgxNzE0Il0sImhhbmRsZSI6InNlbGVuZS1kb2dneS1mb3VudGFpbuKEoiIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDY4MTgwMjc1MjgyIiwic2hvcnRJZCI6Ijc0NjgxODAyNzUyODIiLCJ2YXJpYW50cyI6WyI0MjA4NDc4OTEyNTIwMiIsIjQyMDg0Nzg5MTU3OTcwIl0sImhhbmRsZSI6ImRvZ2d5LXdhdGVyLWZvdW50YWlu4oSiIiwidGl0bGUiOiJEb2dneSBXYXRlciBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ2ODgwNjY2ODM3MCIsInNob3J0SWQiOiI3NDY4ODA2NjY4MzcwIiwidmFyaWFudHMiOlsiNDIwODY2NDc5ODgzMDYiLCI0MjA4NjY0ODAyMTA3NCJdLCJoYW5kbGUiOiJ0aGUtZG9nLWZvdW50YWlu4oSiIiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0NzA2NTA0NTgxOTQiLCJzaG9ydElkIjoiNzQ3MDY1MDQ1ODE5NCIsInZhcmlhbnRzIjpbIjQyMDk1MDQ1ODY5NjUwIiwiNDIwOTUwNDU5MDI0MTgiXSwiaGFuZGxlIjoidGhlLWRvZ2d5LWZvdW50YWlu4oSiLTIwLW9mZiIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDcwOTE0NDY5OTcwIiwic2hvcnRJZCI6Ijc0NzA5MTQ0Njk5NzAiLCJ2YXJpYW50cyI6WyI0MjA5NjMxODEyMDAxOCIsIjQyMDk2MzE4MTUyNzg2Il0sImhhbmRsZSI6InNlbGVuZS1kb2dneS1mb3VudGFpbuKEoi0xIiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0NzA5MTcwOTE0MTAiLCJzaG9ydElkIjoiNzQ3MDkxNzA5MTQxMCIsInZhcmlhbnRzIjpbIjQyMDk2MzI0NzcxOTIyIiwiNDIwOTYzMjQ4MDQ2OTAiXSwiaGFuZGxlIjoic2VsZW5lLWRvZy1mb3VudGFpbuKEoiIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDU4MTM3NjA0MTc4Iiwic2hvcnRJZCI6Ijc0NTgxMzc2MDQxNzgiLCJ2YXJpYW50cyI6WyI0MjA0OTkwNTA2NjA2NiJdLCJoYW5kbGUiOiJkb2dneS1mb3VudGFpbi1maWx0ZXJzIiwidGl0bGUiOiIyIEV4dHJhIEZvdW50YWluIEZpbHRlcnMifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0NjM4NTMwMzE1MDYiLCJzaG9ydElkIjoiNzQ2Mzg1MzAzMTUwNiIsInZhcmlhbnRzIjpbIjQyMDY4NDQ0NTQ1MTA2Il0sImhhbmRsZSI6IjEyLWZpbHRlci1zZXQtNi1tb250aHMiLCJ0aXRsZSI6IjEwIEZpbHRlciBTZXQgLSA4IE1vbnRocyJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ2MTE1Njk0NjAwMiIsInNob3J0SWQiOiI3NDYxMTU2OTQ2MDAyIiwidmFyaWFudHMiOlsiNDIwNjA1NTAzNDA2OTAiXSwiaGFuZGxlIjoiYW50aXNwbGFzaC1tYXQtZm9yLXRoZS1kb2dneS1mb3VudGFpbiIsInRpdGxlIjoiQW50aVNwbGFzaCBNYXQifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0NjM5MjI1NjUyMDIiLCJzaG9ydElkIjoiNzQ2MzkyMjU2NTIwMiIsInZhcmlhbnRzIjpbIjQyMDY4NzI3MjY3NDEwIl0sImhhbmRsZSI6InBhY2thZ2UtcHJvdGVjdGlvbiIsInRpdGxlIjoiUGFja2FnZSBQcm90ZWN0aW9uIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDY0MjkzMDcyOTc4Iiwic2hvcnRJZCI6Ijc0NjQyOTMwNzI5NzgiLCJ2YXJpYW50cyI6WyI0MjA3MDA3NTc2ODkxNCJdLCJoYW5kbGUiOiI4LWZpbHRlci1zZXQtNC1tb250aHMiLCJ0aXRsZSI6IjYgRmlsdGVyIFNldCAtIDQgTW9udGhzIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDY0MjkzNDAwNjU4Iiwic2hvcnRJZCI6Ijc0NjQyOTM0MDA2NTgiLCJ2YXJpYW50cyI6WyI0MjA3MDA3Nzg5ODgzNCJdLCJoYW5kbGUiOiJkaW5vYml0ZS10b3kiLCJ0aXRsZSI6IkRpbm9CaXRlIFRveSJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ2NDM2MTY1NjQwMiIsInNob3J0SWQiOiI3NDY0MzYxNjU2NDAyIiwidmFyaWFudHMiOlsiNDIwNzA2MDc2OTE4NTgiXSwiaGFuZGxlIjoiOC1maWx0ZXItcGFjay00LW1vbnRocyIsInRpdGxlIjoiNiBGaWx0ZXIgUGFjayAtIDQgTW9udGhzIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDY0MzYxNzU0NzA2Iiwic2hvcnRJZCI6Ijc0NjQzNjE3NTQ3MDYiLCJ2YXJpYW50cyI6WyI0MjA3MDYwNzgyMjkzMCJdLCJoYW5kbGUiOiIxMi1maWx0ZXItcGFjay02LW1vbnRocyIsInRpdGxlIjoiMTAgRmlsdGVyIFBhY2sgLSA4IE1vbnRocyJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ2NjAwODE1MDA5OCIsInNob3J0SWQiOiI3NDY2MDA4MTUwMDk4IiwidmFyaWFudHMiOlsiNDIwNzc1ODU3MzU3NjIiXSwiaGFuZGxlIjoiZG9nZ3ktZm91bnRhaW4tdWdjIiwidGl0bGUiOiJEb2dneSBGb3VudGFpbiBVR0MifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0NjU2MDQ3MTA0ODIiLCJzaG9ydElkIjoiNzQ2NTYwNDcxMDQ4MiIsInZhcmlhbnRzIjpbIjQyMDc1NTMxOTM1ODI2Il0sImhhbmRsZSI6IjYtZmlsdGVyLXBhY2stMy1tb250aHMiLCJ0aXRsZSI6IjQgRmlsdGVyIFNldCAtIDIgTW9udGhzIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDY1NjAwMjU0MDM0Iiwic2hvcnRJZCI6Ijc0NjU2MDAyNTQwMzQiLCJ2YXJpYW50cyI6WyI0MjA3NTUxNDExMDAzNCIsIjQyMDc1NTE0MTQyODAyIiwiNDIwNzU1MTQxNzU1NzAiLCI0MjA3NTUxNDIwODMzOCIsIjQyMDgwODQ2OTM4MTk0Il0sImhhbmRsZSI6ImZpbHRlci1wYWNrIiwidGl0bGUiOiJTZWxlbmUgUmVwbGFjZW1lbnQgRmlsdGVycyJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ2NjQ0NjQ4NzYzNCIsInNob3J0SWQiOiI3NDY2NDQ2NDg3NjM0IiwidmFyaWFudHMiOlsiNDIwNzkxOTA3MTI0MDIiXSwiaGFuZGxlIjoiNy1pbi0xLXBldC12YWN1dW0iLCJ0aXRsZSI6IkRvZ2d5IDctaW4tMSBWYWN1dW0gS2l0In0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDY4MTE1NDI3NDEwIiwic2hvcnRJZCI6Ijc0NjgxMTU0Mjc0MTAiLCJ2YXJpYW50cyI6WyI0MjA4NDU0MDEyMTE3MCJdLCJoYW5kbGUiOiI0LXJlcGxhY2VtZW50LWZpbHRlcnMiLCJ0aXRsZSI6IkZpbHRlciBQYWNrIFN1YnNjcmlwdGlvbiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ2ODExNjI0NjYxMCIsInNob3J0SWQiOiI3NDY4MTE2MjQ2NjEwIiwidmFyaWFudHMiOlsiNDIwODQ1NDQ0NDY1NDYiXSwiaGFuZGxlIjoiOC1maWx0ZXItc2V0LTQtbW9udGhzLTEiLCJ0aXRsZSI6IjggRmlsdGVyIFNldCAtIDYgTW9udGhzIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDcwNjY1OTkwMjI2Iiwic2hvcnRJZCI6Ijc0NzA2NjU5OTAyMjYiLCJ2YXJpYW50cyI6WyI0MjA5NTA5Mzg0MjAwMiJdLCJoYW5kbGUiOiIxMi1maWx0ZXItcGFjay0xMC1tb250aHMiLCJ0aXRsZSI6IjEyIEZpbHRlciBQYWNrIC0gMTAgTW9udGhzIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDcwNjQwODg5OTM4Iiwic2hvcnRJZCI6Ijc0NzA2NDA4ODk5MzgiLCJ2YXJpYW50cyI6WyI0MjA5NTAzMjE3MjYyNiJdLCJoYW5kbGUiOiI4LWZpbHRlci1wYWNrLTYtbW9udGhzIiwidGl0bGUiOiI4IEZpbHRlciBQYWNrIC0gNiBNb250aHMifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0Njk5Nzc4OTQ5OTQiLCJzaG9ydElkIjoiNzQ2OTk3Nzg5NDk5NCIsInZhcmlhbnRzIjpbIjQyMDkyMzU3NTE3Mzk0Il0sImhhbmRsZSI6ImZpbHRlci1wYWNrLXN1YnNjcmlwdGlvbi1mdW5uZWwiLCJ0aXRsZSI6IkZpbHRlciBQYWNrIFN1YnNjcmlwdGlvbiAtIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDcwNjM5NzEwMjkwIiwic2hvcnRJZCI6Ijc0NzA2Mzk3MTAyOTAiLCJ2YXJpYW50cyI6WyI0MjA5NTAyOTU4Mzk1NCJdLCJoYW5kbGUiOiJhbnRpLXNwbGFzaC1tYXQtc3AiLCJ0aXRsZSI6IkFudGkgU3BsYXNoIE1hdCJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ3MTIwMjU2NjIyNiIsInNob3J0SWQiOiI3NDcxMjAyNTY2MjI2IiwidmFyaWFudHMiOlsiNDIwOTc0MTg2NjYwNjYiLCI0MjA5NzQxODYzMzI5OCJdLCJoYW5kbGUiOiJzZWxlbmUtZG9nZ3ktZm91bnRhaW4tdjIiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiAyLjAifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0NzE1MTU1MDA2MjYiLCJzaG9ydElkIjoiNzQ3MTUxNTUwMDYyNiIsInZhcmlhbnRzIjpbIjQyMDk4OTA5MzE1MTU0IiwiNDIwOTg5MDkzNDc5MjIiXSwiaGFuZGxlIjoic2VsZW5lLWF1dG9tYXRpYy1mZWVkZXLihKIiLCJ0aXRsZSI6IkF1dG9tYXRpYyBEb2dneSBGZWVkZXIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0NzE4MTY5MDA2OTAiLCJzaG9ydElkIjoiNzQ3MTgxNjkwMDY5MCIsInZhcmlhbnRzIjpbIjQyMDk5OTIwMDQ0MTE0IiwiNDIwOTk5MjAwNzY4ODIiXSwiaGFuZGxlIjoidGhlLWRvZ2d5LWZvdW50YWlu4oSiLTAwNS1wcCIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDcxODE4NDczNTU0Iiwic2hvcnRJZCI6Ijc0NzE4MTg0NzM1NTQiLCJ2YXJpYW50cyI6WyI0MjA5OTkzNjMyOTgxMCIsIjQyMDk5OTM2MzYyNTc4Il0sImhhbmRsZSI6InRoZS1kb2dneS1mb3VudGFpbuKEoi0yLTEiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ3MjIwMjM4MzQ0MiIsInNob3J0SWQiOiI3NDcyMjAyMzgzNDQyIiwidmFyaWFudHMiOlsiNDIxMDA3OTgzOTAzNTQiXSwiaGFuZGxlIjoiZmlsdGVyLXBhY2stc3Vic2NyaXB0aW9uLWNvcHkiLCJ0aXRsZSI6IkZpbHRlciBQYWNrIFN1YnNjcmlwdGlvbiAtIDMwJSBPRkYifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0NzIyMDI3NzY2NTgiLCJzaG9ydElkIjoiNzQ3MjIwMjc3NjY1OCIsInZhcmlhbnRzIjpbIjQyMTAwNzk4OTgwMTc4Il0sImhhbmRsZSI6ImZpbHRlci1wYWNrLXN1YnNjcmlwdGlvbi00MC1vZmYiLCJ0aXRsZSI6IkZpbHRlciBQYWNrIFN1YnNjcmlwdGlvbiAtIDQwJSBPRkYifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0NzI3ODg4OTc4NzQiLCJzaG9ydElkIjoiNzQ3Mjc4ODg5Nzg3NCIsInZhcmlhbnRzIjpbIjQyMTAxOTI2NTU5ODI2IiwiNDIxMDE5MjY1OTI1OTQiXSwiaGFuZGxlIjoidGhlLWRvZ2d5LWZvdW50YWlu4oSiLXdlbGNvbWUtcG9wLXVwIiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0NzM5ODEwMzA0ODIiLCJzaG9ydElkIjoiNzQ3Mzk4MTAzMDQ4MiIsInZhcmlhbnRzIjpbIjQyMTA2MTIzNDg1MjY2Il0sImhhbmRsZSI6IjEyLWZpbHRlci1wYWNrLWFudGlzcGxhc2gtbWF0IiwidGl0bGUiOiIxMiBGaWx0ZXIgUGFjayArIEFudGlTcGxhc2ggTWF0In0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDczOTg3Mjg5MTcwIiwic2hvcnRJZCI6Ijc0NzM5ODcyODkxNzAiLCJ2YXJpYW50cyI6WyI0MjEwNjE3MDExNDEzMCIsIjQyMTA2MTcwMTQ2ODk4Il0sImhhbmRsZSI6InRoZS1kb2dneS1mb3VudGFpbuKEoi0xIiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0NzQ2NjM5NDgzNzAiLCJzaG9ydElkIjoiNzQ3NDY2Mzk0ODM3MCIsInZhcmlhbnRzIjpbIjQyMTA5NTAzMDQ1NzE0IiwiNDIxMDk1MDMwNzg0ODIiXSwiaGFuZGxlIjoidGhlLWRvZ2d5LWZvdW50YWlu4oSiLTIiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ3NDY4OTcwNDAxOCIsInNob3J0SWQiOiI3NDc0Njg5NzA0MDE4IiwidmFyaWFudHMiOlsiNDIxMDk2Mzk1ODk5NzAiLCI0MjEwOTYzOTYyMjczOCJdLCJoYW5kbGUiOiJ0aGUtZG9nZ3ktZm91bnRhaW7ihKItMyIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDc0OTc2MDk2MzM4Iiwic2hvcnRJZCI6Ijc0NzQ5NzYwOTYzMzgiLCJ2YXJpYW50cyI6WyI0MjExMTc4NzYzMDY3NCIsIjQyMTExNzg3NTk3OTA2Il0sImhhbmRsZSI6InRoZS1kb2dneS1mb3VudGFpbuKEoi00IiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0NzUzNzU0Mzk5NTQiLCJzaG9ydElkIjoiNzQ3NTM3NTQzOTk1NCIsInZhcmlhbnRzIjpbIjQyMTEyODI0ODAzNDEwIl0sImhhbmRsZSI6IjYtZmlsdGVyLXBhY2stNC1tb250aHMiLCJ0aXRsZSI6IjYgRmlsdGVyIFBhY2sgLSA0IE1vbnRocyJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ3NTM3NTU3MTAyNiIsInNob3J0SWQiOiI3NDc1Mzc1NTcxMDI2IiwidmFyaWFudHMiOlsiNDIxMTI4MjcyMjgyNDIiXSwiaGFuZGxlIjoibGlmZXRpbWUtd2F0ZXItcHVtcC1yZXBsYWNlbWVudC1ndWFyYW50ZWUtMSIsInRpdGxlIjoiTGlmZXRpbWUgV2F0ZXIgUHVtcCBSZXBsYWNlbWVudCBHdWFyYW50ZWUifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0NzU4OTk1MzEzNDYiLCJzaG9ydElkIjoiNzQ3NTg5OTUzMTM0NiIsInZhcmlhbnRzIjpbIjQyMTE1Mjc2NzM0NTQ2Il0sImhhbmRsZSI6ImZpbHRlcnMtcGFjay1zdWJzY3JpcHRpb24iLCJ0aXRsZSI6IkZpbHRlcnMgUGFjayBTdWJzY3JpcHRpb24ifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0NzYwNTIyOTU3NjIiLCJzaG9ydElkIjoiNzQ3NjA1MjI5NTc2MiIsInZhcmlhbnRzIjpbIjQyMTE2MTAxMDQ2MzU0Il0sImhhbmRsZSI6IjEyLWZpbHRlci1wYWNrLTEwLW1vbnRocy0xIiwidGl0bGUiOiIxMiBGaWx0ZXIgUGFjayAtIDEwIE1vbnRocyJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ3NjIxNzUxMjAxOCIsInNob3J0SWQiOiI3NDc2MjE3NTEyMDE4IiwidmFyaWFudHMiOlsiNDIxMTY5MTUwNjkwMTAiLCI0MjExNjkxNTEwMTc3OCJdLCJoYW5kbGUiOiJ0aGUtZG9nZ3ktZm91bnRhaW4iLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ3NjIyMjM5NDQ1MCIsInNob3J0SWQiOiI3NDc2MjIyMzk0NDUwIiwidmFyaWFudHMiOlsiNDIxMTY5NDA2OTM1ODYiXSwiaGFuZGxlIjoic2VsZW5lLWNvb2xpbmctbWF0IiwidGl0bGUiOiJTZWxlbmUgQ29vbGluZyBNYXQifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0NzYyMjM5MDE3NzgiLCJzaG9ydElkIjoiNzQ3NjIyMzkwMTc3OCIsInZhcmlhbnRzIjpbIjQyMTE2OTQ4OTgzODkwIl0sImhhbmRsZSI6ImludGVyYWN0aXZlLWRvZy1iYWxsIiwidGl0bGUiOiJJbnRlcmFjdGl2ZSBEb2cgQmFsbCJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ3NjIyNTcwNDAxOCIsInNob3J0SWQiOiI3NDc2MjI1NzA0MDE4IiwidmFyaWFudHMiOlsiNDIxMTY5NjE1NjY4MDIiXSwiaGFuZGxlIjoicGV0LWhhaXItcmVtb3ZlciIsInRpdGxlIjoiUGV0IEhhaXIgUmVtb3ZlciJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ3NjIyNjIyODMwNiIsInNob3J0SWQiOiI3NDc2MjI2MjI4MzA2IiwidmFyaWFudHMiOlsiNDIxMTY5NjI3MTM2ODIiXSwiaGFuZGxlIjoib3J0aG9wZWRpYy1iZWQiLCJ0aXRsZSI6Ik9ydGhvcGVkaWMgQmVkIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDc2MjI3MDQ3NTA2Iiwic2hvcnRJZCI6Ijc0NzYyMjcwNDc1MDYiLCJ2YXJpYW50cyI6WyI0MjExNjk2NzAwNjI5MCJdLCJoYW5kbGUiOiJjYWxtaW5nLWR1Y2stdG95IiwidGl0bGUiOiJDYWxtaW5nIER1Y2sgVG95In0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDgzMzA5ODE3OTM4Iiwic2hvcnRJZCI6Ijc0ODMzMDk4MTc5MzgiLCJ2YXJpYW50cyI6WyI0MjEzOTM3NjkxMDQxOCJdLCJoYW5kbGUiOiJ0aGUtZG9nZ3ktZm91bnRhaW7ihKItNSIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDgzMzExNjIwMTc4Iiwic2hvcnRJZCI6Ijc0ODMzMTE2MjAxNzgiLCJ2YXJpYW50cyI6WyI0MjEzOTM3NzYzMTMxNCJdLCJoYW5kbGUiOiJhbnRpc3BsYXNoLW1hdCIsInRpdGxlIjoiQW50aVNwbGFzaCBNYXQifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0ODM0NTE3MzYxNDYiLCJzaG9ydElkIjoiNzQ4MzQ1MTczNjE0NiIsInZhcmlhbnRzIjpbIjQyMTM5ODc3NDc0Mzg2Il0sImhhbmRsZSI6IjEyLWZpbHRlci1wYWNrLTEwLW1vbnRocy0yIiwidGl0bGUiOiIxMiBGaWx0ZXIgUGFjayAtIDEwIE1vbnRocyJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ4MzQ1MTgzNDQ1MCIsInNob3J0SWQiOiI3NDgzNDUxODM0NDUwIiwidmFyaWFudHMiOlsiNDIxMzk4Nzc2MDU0NTgiXSwiaGFuZGxlIjoiOC1maWx0ZXItcGFjay02LW1vbnRocy0xIiwidGl0bGUiOiI4IEZpbHRlciBQYWNrIC0gNiBNb250aHMifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0ODM0NTI4MTc0OTAiLCJzaG9ydElkIjoiNzQ4MzQ1MjgxNzQ5MCIsInZhcmlhbnRzIjpbIjQyMTM5ODgwMDk1ODI2Il0sImhhbmRsZSI6IjQtZmlsdGVyLXBhY2stMi1tb250aHMtY29weSIsInRpdGxlIjoiNCBGaWx0ZXIgUGFjayAtIDIgTW9udGhzIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDg1Mjc0MzU3ODQyIiwic2hvcnRJZCI6Ijc0ODUyNzQzNTc4NDIiLCJ2YXJpYW50cyI6WyI0MjE0NDg3NTgzOTU3MCJdLCJoYW5kbGUiOiIxOC1maWx0ZXItcGFjay0xNS1tb250aHMiLCJ0aXRsZSI6IjE4IEZpbHRlciBQYWNrIC0gMTUgTW9udGhzIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDkxMzUzMzEzMzYyIiwic2hvcnRJZCI6Ijc0OTEzNTMzMTMzNjIiLCJ2YXJpYW50cyI6WyI0MjE1ODk0MzA3NjQzNCIsIjQyMTU4OTQzMTA5MjAyIl0sImhhbmRsZSI6ImRvZ2d5LWZvdW50YWlu4oSiIiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0ODg5NjQwNjc0MTAiLCJzaG9ydElkIjoiNzQ4ODk2NDA2NzQxMCIsInZhcmlhbnRzIjpbIjQyMTUxODQ4NzcxNjY2IiwiNDIxNTE4NDg4MDQ0MzQiXSwiaGFuZGxlIjoidGhlLWRvZ2d5LWZvdW50YWlu4oSiLTYiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ5NTg4MjM0MjQ4MiIsInNob3J0SWQiOiI3NDk1ODgyMzQyNDgyIiwidmFyaWFudHMiOlsiNDIxNzUzMTUyMTQ0MTgiLCI0MjE3NTMxNTI0NzE4NiJdLCJoYW5kbGUiOiJ0aGUtZG9nZ3ktZm91bnRhaW7ihKIiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ5ODEwNzc0ODQzNCIsInNob3J0SWQiOiI3NDk4MTA3NzQ4NDM0IiwidmFyaWFudHMiOlsiNDIxODQwOTI5MDk2NTAiLCI0MjE4NDA5Mjk0MjQxOCJdLCJoYW5kbGUiOiJ0aGUtZG9nLWZvdW50YWluLTEiLCJ0aXRsZSI6IlRoZSBEb2cgRm91bnRhaW4ifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0OTg3MDQ5MTI0NjYiLCJzaG9ydElkIjoiNzQ5ODcwNDkxMjQ2NiIsInZhcmlhbnRzIjpbIjQyMTg2MjM1NDEyNTYyIiwiNDIxODYyMzU0NDUzMzAiXSwiaGFuZGxlIjoiZnVuLTgtcGFnZS0xNi0xIiwidGl0bGUiOiJUaGUgRG9nIEZvdW50YWluIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDk5MDMyOTUyOTE0Iiwic2hvcnRJZCI6Ijc0OTkwMzI5NTI5MTQiLCJ2YXJpYW50cyI6WyI0MjE4NzQxMzkxMzY4MiIsIjQyMTg3NDEzOTQ2NDUwIl0sImhhbmRsZSI6ImZ1bi04LXBhZ2UtMTYtMiIsInRpdGxlIjoiVGhlIERvZyBGb3VudGFpbiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ5OTAzODQ1NzkzOCIsInNob3J0SWQiOiI3NDk5MDM4NDU3OTM4IiwidmFyaWFudHMiOlsiNDIxODc0MzE0MTE3OTQiLCI0MjE4NzQzMTQ0NDU2MiJdLCJoYW5kbGUiOiJmdW4tOC1wYWdlLTE2LTMiLCJ0aXRsZSI6IlRoZSBEb2cgRm91bnRhaW4ifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0OTkyNjg3MTg2NzQiLCJzaG9ydElkIjoiNzQ5OTI2ODcxODY3NCIsInZhcmlhbnRzIjpbIjQyMTg4MTI1MTc1ODkwIiwiNDIxODgxMjUyMDg2NTgiXSwiaGFuZGxlIjoiZnVuLTgtcGFnZS0xNi00IiwidGl0bGUiOiJUaGUgRG9nIEZvdW50YWluIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTAxODU0MTEzODc0Iiwic2hvcnRJZCI6Ijc1MDE4NTQxMTM4NzQiLCJ2YXJpYW50cyI6WyI0MjE5MzY0NjM1NDUxNCIsIjQyMTkzNjQ2Mzg3MjgyIl0sImhhbmRsZSI6InRoZS1kb2dneS1mb3VudGFpbuKEoi03IiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1MDIwMzg3OTQzMjIiLCJzaG9ydElkIjoiNzUwMjAzODc5NDMyMiIsInZhcmlhbnRzIjpbIjQyMTk0Njg4OTAxMjAyIiwiNDIxOTQ2ODg5MzM5NzAiXSwiaGFuZGxlIjoiZnVuLTEyLXBhZ2UtMTMiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzUwMjc2MDA4MzUzOCIsInNob3J0SWQiOiI3NTAyNzYwMDgzNTM4IiwidmFyaWFudHMiOlsiNDIxOTcyMDExMjU0NTgiLCI0MjE5NzIwMTE1ODIyNiJdLCJoYW5kbGUiOiJmdW4tMTMtcGFnZS0xMy0zIiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0OTM4NzI2ODEwNDIiLCJzaG9ydElkIjoiNzQ5Mzg3MjY4MTA0MiIsInZhcmlhbnRzIjpbIjQyMTY3MTAxNzg0MTQ2IiwiNDIxNjcxMDE3NTEzNzgiXSwiaGFuZGxlIjoidGhlLWRvZy1mb3VudGFpbi1zdWIiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ5NTA5Mzk3NzE3MCIsInNob3J0SWQiOiI3NDk1MDkzOTc3MTcwIiwidmFyaWFudHMiOlsiNDIxNzA3Nzk5MjY2MTAiLCI0MjE3MDc3OTk1OTM3OCJdLCJoYW5kbGUiOiJ0aGUtZG9nLWZvdW50YWluIiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0OTgzOTcwMjQzMzgiLCJzaG9ydElkIjoiNzQ5ODM5NzAyNDMzOCIsInZhcmlhbnRzIjpbIjQyMTg0OTE2ODkzNzc4IiwiNDIxODQ5MTY5MjY1NDYiXSwiaGFuZGxlIjoiZnVuLTktcGFnZS0xNC1jcm8tMSIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTAyMzM4NTg4NzU0Iiwic2hvcnRJZCI6Ijc1MDIzMzg1ODg3NTQiLCJ2YXJpYW50cyI6WyI0MjE5NTYyNTE0ODQ5OCIsIjQyMTk1NjI1MTgxMjY2Il0sImhhbmRsZSI6ImZ1bi05LXBhZ2UtMTQtMiIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTA1NzM2NDk5MjgyIiwic2hvcnRJZCI6Ijc1MDU3MzY0OTkyODIiLCJ2YXJpYW50cyI6WyI0MjIxMzYzMzk0OTc3OCIsIjQyMjEzNjMzOTgyNTQ2Il0sImhhbmRsZSI6ImZ1bi04LXBhZ2UtMTYtOCIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTA3OTQyNzAzMTg2Iiwic2hvcnRJZCI6Ijc1MDc5NDI3MDMxODYiLCJ2YXJpYW50cyI6WyI0MjIyMTQ3MTU2Mzg1OCIsIjQyMjIxNDcxNTk2NjI2Il0sImhhbmRsZSI6ImZ1bi04LXBhZ2UtMTYtMTAiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzUwMjg0NjAzNDAwMiIsInNob3J0SWQiOiI3NTAyODQ2MDM0MDAyIiwidmFyaWFudHMiOlsiNDIxOTc2ODkzMzU4OTAiLCI0MjE5NzY4OTM2ODY1OCJdLCJoYW5kbGUiOiJwYWdlLTMwLWNyby0yIiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW4g4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTA0MDAzMzk5NzYyIiwic2hvcnRJZCI6Ijc1MDQwMDMzOTk3NjIiLCJ2YXJpYW50cyI6WyI0MjIwNjU4MzMyNDc1NCIsIjQyMjA2NTgzMzU3NTIyIl0sImhhbmRsZSI6ImZ1bi0xNS1wYWdlLTE2LTIiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzUwNDQ5NzA4MjQ1MCIsInNob3J0SWQiOiI3NTA0NDk3MDgyNDUwIiwidmFyaWFudHMiOlsiNDIyMDc2MzM0MDgwODIiLCI0MjIwNzYzMzQ0MDg1MCJdLCJoYW5kbGUiOiJmdW4tOC1wYWdlLTE2LTUiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzUwNDU5MDc2NjE2MiIsInNob3J0SWQiOiI3NTA0NTkwNzY2MTYyIiwidmFyaWFudHMiOlsiNDIyMDgwNjc5NzcyOTgiLCI0MjIwODA2ODAxMDA2NiJdLCJoYW5kbGUiOiJmdW4tOC1wYWdlLTE2LTYiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzUwNDU5NzU4MTkwNiIsInNob3J0SWQiOiI3NTA0NTk3NTgxOTA2IiwidmFyaWFudHMiOlsiNDIyMDgwOTk2OTY3MjIiLCI0MjIwODA5OTcyOTQ5MCJdLCJoYW5kbGUiOiJmdW4tMTYtcGFnZS0xNi0zIiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1MDU3MzY0MDA5NzgiLCJzaG9ydElkIjoiNzUwNTczNjQwMDk3OCIsInZhcmlhbnRzIjpbIjQyMjEzNjMzNTIzNzk0IiwiNDIyMTM2MzM1NTY1NjIiXSwiaGFuZGxlIjoiZnVuLTgtcGFnZS0xNi03IiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1MTAzMDU3MDE5NzAiLCJzaG9ydElkIjoiNzUxMDMwNTcwMTk3MCIsInZhcmlhbnRzIjpbIjQyMjMxMTM3NzYzNDEwIiwiNDIyMzExMzc3OTYxNzgiXSwiaGFuZGxlIjoicGFnZS0zMC1jcm8tMiIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTEwNzA2NTIwMTQ2Iiwic2hvcnRJZCI6Ijc1MTA3MDY1MjAxNDYiLCJ2YXJpYW50cyI6WyI0MjIzMzI5NjE1ODgwMiIsIjQyMjMzMjk2MTkxNTcwIl0sImhhbmRsZSI6InBhZ2UtMTYtY3JvLTE0IiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1MTM3MTg4NDk2MTgiLCJzaG9ydElkIjoiNzUxMzcxODg0OTYxOCIsInZhcmlhbnRzIjpbIjQyMjQ4MTM1NzA0NjU4Il0sImhhbmRsZSI6InBhZ2UtMTYtY3JvLTIxLTIiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzUxNjY4NTQzNDk2MiIsInNob3J0SWQiOiI3NTE2Njg1NDM0OTYyIiwidmFyaWFudHMiOlsiNDIyNTg4NjQ4MzI1OTQiLCI0MjI1ODg2NDg2NTM2MiJdLCJoYW5kbGUiOiJwYWdlLTE2LWNyby0zOS0yIiwidGl0bGUiOiJXaXJlbGVzcyBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzUxNjY3NzQzOTU3MCIsInNob3J0SWQiOiI3NTE2Njc3NDM5NTcwIiwidmFyaWFudHMiOlsiNDIyNTg4NTYzNzg0NTAiLCI0MjI1ODg1NjQxMTIxOCJdLCJoYW5kbGUiOiJwYWdlLTE2LWNyby0zOS0xIiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1MTcyODY1OTY2OTAiLCJzaG9ydElkIjoiNzUxNzI4NjU5NjY5MCIsInZhcmlhbnRzIjpbIjQyMjYwMjg3OTQ2ODM0IiwiNDIyNjAyODc5Nzk2MDIiLCI0MjI2MDI4ODAxMjM3MCIsIjQyMjYwMjg4MDQ1MTM4Il0sImhhbmRsZSI6InBhZ2UtNjAtY3JvLTM4IiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1MjA4MTY5NTU0NzQiLCJzaG9ydElkIjoiNzUyMDgxNjk1NTQ3NCIsInZhcmlhbnRzIjpbIjQyMjcyMTE5NTU0MTMwIiwiNDIyNzIxMTk1ODY4OTgiXSwiaGFuZGxlIjoiZnVuLTgtcGFnZS0xNi0xNSIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIChDb3B5KSJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzUyNjE3MTU3NDM1NCIsInNob3J0SWQiOiI3NTI2MTcxNTc0MzU0IiwidmFyaWFudHMiOlsiNDIyODkzMzY5NzU0NDIiLCI0MjI4OTMzNjk0MjY3NCIsIjQyMjg5MzM2OTA5OTA2IiwiNDIyODkzMzY4NzcxMzgiXSwiaGFuZGxlIjoiZnVuLTgtcGFnZS0xNi0xMSIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTQ0OTMyOTI1NTIyIiwic2hvcnRJZCI6Ijc1NDQ5MzI5MjU1MjIiLCJ2YXJpYW50cyI6WyI0MjMxMDQ5OTg5MzMzMCIsIjQyMzEwNDk5OTI2MDk4IiwiNDIzMTA0OTk5NTg4NjYiLCI0MjMxMDQ5OTk5MTYzNCJdLCJoYW5kbGUiOiJmdW4tOC1wYWdlLTE2LTE5IiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1NDUwMzk2MTgxMzAiLCJzaG9ydElkIjoiNzU0NTAzOTYxODEzMCIsInZhcmlhbnRzIjpbIjQyMzEwNjc1NTk1MzQ2IiwiNDIzMTA2NzU2MjgxMTQiLCI0MjMxMDY3NTY2MDg4MiIsIjQyMzEwNjc1NjkzNjUwIl0sImhhbmRsZSI6InRoZS1kb2dneS1mb3VudGFpbuKEoi02IiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1NDU0MjUyOTc0OTAiLCJzaG9ydElkIjoiNzU0NTQyNTI5NzQ5MCIsInZhcmlhbnRzIjpbIjQyMzExNDA4MTIzOTg2IiwiNDIzMTE0MDgxNTY3NTQiLCI0MjMxMTQwODE4OTUyMiIsIjQyMzExNDA4MjIyMjkwIl0sImhhbmRsZSI6ImZ1bi04LXBhZ2UtMTYtMjAiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzU0NTM4MDYwMTkzOCIsInNob3J0SWQiOiI3NTQ1MzgwNjAxOTM4IiwidmFyaWFudHMiOlsiNDIzMTEyNDEyMDM3OTQiLCI0MjMxMTI0MTIzNjU2MiIsIjQyMzExMjQxMjY5MzMwIiwiNDIzMTEyNDEzMDIwOTgiXSwiaGFuZGxlIjoicGFnZS02Ny1jcm8tNjAiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzU0NTM2MTYyOTI2NiIsInNob3J0SWQiOiI3NTQ1MzYxNjI5MjY2IiwidmFyaWFudHMiOlsiNDIzMTExNjc5NjczMTQiLCI0MjMxMTE2ODAwMDA4MiIsIjQyMzExMTY4MDMyODUwIiwiNDIzMTExNjgwNjU2MTgiXSwiaGFuZGxlIjoicGFnZS02Mi1jcm8tNjIiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzU0ODMyNjkzNjY1OCIsInNob3J0SWQiOiI3NTQ4MzI2OTM2NjU4IiwidmFyaWFudHMiOlsiNDIzMTYwOTA1NDAxMTQiLCI0MjMxNjA5MDU3Mjg4MiIsIjQyMzE2MDkwNjA1NjUwIiwiNDIzMTYwOTA2Mzg0MTgiXSwiaGFuZGxlIjoiZnVuLTgtY3JvLTYzIiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1NDg1MzA5ODI5OTQiLCJzaG9ydElkIjoiNzU0ODUzMDk4Mjk5NCIsInZhcmlhbnRzIjpbIjQyMzE2NTc5MjA5Mjk4IiwiNDIzMTY1NzkyNDIwNjYiLCI0MjMxNjU3OTI3NDgzNCIsIjQyMzE2NTc5MzA3NjAyIl0sImhhbmRsZSI6InRoZS1kb2dneS1mb3VudGFpbuKEoiIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTQ1NDM4ODk2MjEwIiwic2hvcnRJZCI6Ijc1NDU0Mzg4OTYyMTAiLCJ2YXJpYW50cyI6WyI0MjMxMTQ2MTczMjQzNCIsIjQyMzExNDYxNzY1MjAyIiwiNDIzMTE0NjE3OTc5NzAiLCI0MjMxMTQ2MTgzMDczOCJdLCJoYW5kbGUiOiJmdW4tOC1jcm8tNTgiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzU0OTY0NDM3NDA5OCIsInNob3J0SWQiOiI3NTQ5NjQ0Mzc0MDk4IiwidmFyaWFudHMiOlsiNDIzMTg4MzQ1NjUyMDIiLCI0MjMxODgzNDU5Nzk3MCJdLCJoYW5kbGUiOiJmdW4tMjUtcGFnZS01OS0xIiwidGl0bGUiOiJXaXJlbGVzcyBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzU0ODUzNDcxODU0NiIsInNob3J0SWQiOiI3NTQ4NTM0NzE4NTQ2IiwidmFyaWFudHMiOlsiNDIzMTY1OTA3NzY0MDIiLCI0MjMxNjU5MDgwOTE3MCJdLCJoYW5kbGUiOiJ3aXJlbGVzcy1kb2dneS1mb3VudGFpbuKEoiIsInRpdGxlIjoiV2lyZWxlc3MgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1NTEwMTMyMjQ1MzAiLCJzaG9ydElkIjoiNzU1MTAxMzIyNDUzMCIsInZhcmlhbnRzIjpbIjQyMzIxNDkwNDQ0MzcwIiwiNDIzMjE0OTA0NzcxMzgiXSwiaGFuZGxlIjoiZnVuLTI1LXBhZ2UtNTkiLCJ0aXRsZSI6IldpcmVsZXNzIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTUyMjIxMzE1MTU0Iiwic2hvcnRJZCI6Ijc1NTIyMjEzMTUxNTQiLCJ2YXJpYW50cyI6WyI0MjMyMjk4NzM4NDkxNCIsIjQyMzIyOTg3NDE3NjgyIiwiNDIzMjI5ODczMTkzNzgiLCI0MjMyMjk4NzM1MjE0NiJdLCJoYW5kbGUiOiJmdW4tOC1jcm8tNjkiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzU1NDQ2NzIwMTEwNiIsInNob3J0SWQiOiI3NTU0NDY3MjAxMTA2IiwidmFyaWFudHMiOlsiNDIzMjc3ODg4MTQ0MTgiLCI0MjMyNzc4ODg0NzE4NiIsIjQyMzI3Nzg4ODc5OTU0IiwiNDIzMjc3ODg5MTI3MjIiXSwiaGFuZGxlIjoiZnVuLTgtcGFnZS0yMSIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTU0ODAzMjY5NzE0Iiwic2hvcnRJZCI6Ijc1NTQ4MDMyNjk3MTQiLCJ2YXJpYW50cyI6WyI0MjMzMDAzOTM1MzQyNiIsIjQyMzMwMDM5Mzg2MTk0IiwiNDIzMzAwMzk0MTg5NjIiLCI0MjMzMDAzOTQ1MTczMCJdLCJoYW5kbGUiOiJmdW4tOC1jcm8tNzIiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzU0OTM1NjAxNTY5OCIsInNob3J0SWQiOiI3NTQ5MzU2MDE1Njk4IiwidmFyaWFudHMiOlsiNDIzMTgxOTQzNzY3ODYiLCI0MjMxODE5NDQwOTU1NCIsIjQyMzE4MTk0NDQyMzIyIiwiNDIzMTgxOTQ0NzUwOTAiXSwiaGFuZGxlIjoiZnVuLTgtY3JvLTcxIiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1NTU1MzM3MDEyMDIiLCJzaG9ydElkIjoiNzU1NTUzMzcwMTIwMiIsInZhcmlhbnRzIjpbIjQyMzMzMDM5ODUzNjUwIiwiNDIzMzMwMzk4ODY0MTgiLCI0MjMzMzAzOTkxOTE4NiIsIjQyMzMzMDM5OTUxOTU0Il0sImhhbmRsZSI6ImZ1bi04LWNyby03NSIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTYxNTM2OTYyNjQyIiwic2hvcnRJZCI6Ijc1NjE1MzY5NjI2NDIiLCJ2YXJpYW50cyI6WyI0MjM0MzEwNDkzODA2NiIsIjQyMzQzMTA0OTcwODM0IiwiNDIzNDMxMDUwMDM2MDIiLCI0MjM0MzEwNTAzNjM3MCJdLCJoYW5kbGUiOiJ0aGUtZG9nZ3ktZm91bnRhaW7ihKItNSIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTQ5NDk0NTkxNTcwIiwic2hvcnRJZCI6Ijc1NDk0OTQ1OTE1NzAiLCJ2YXJpYW50cyI6WyI0MjMxODQyMjYzODY3NCIsIjQyMzE4NDIyNjcxNDQyIiwiNDIzMTg0MjI3MDQyMTAiLCI0MjMxODQyMjczNjk3OCJdLCJoYW5kbGUiOiJmdW4tMjktY3JvLTY4IiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1NjQ5Mzc0MjkwNzQiLCJzaG9ydElkIjoiNzU2NDkzNzQyOTA3NCIsInZhcmlhbnRzIjpbIjQyMzQ4MzQ3NTU1OTIyIiwiNDIzNDgzNDc1ODg2OTAiLCI0MjM0ODM0NzYyMTQ1OCIsIjQyMzQ4MzQ3NjU0MjI2Il0sImhhbmRsZSI6ImZ1bi04LWNyby03OCIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTY2MTg5NDYxNTg2Iiwic2hvcnRJZCI6Ijc1NjYxODk0NjE1ODYiLCJ2YXJpYW50cyI6WyI0MjM1NDg2OTMzODE5NCIsIjQyMzU0ODY5MzcwOTYyIiwiNDIzNTQ4Njk0MDM3MzAiLCI0MjM1NDg2OTQzNjQ5OCJdLCJoYW5kbGUiOiJmdW4tOC1jcm8tODIiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzU2NzM5MzI1OTYwMiIsInNob3J0SWQiOiI3NTY3MzkzMjU5NjAyIiwidmFyaWFudHMiOlsiNDIzNTg5MDQ3NTAxNjIiLCI0MjM1ODkwNDc4MjkzMCIsIjQyMzU4OTA0ODE1Njk4IiwiNDIzNTg5MDQ4NDg0NjYiXSwiaGFuZGxlIjoiZnVuLTgtY3JvLTg0IiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1NjUzMjU3Mjk4NzQiLCJzaG9ydElkIjoiNzU2NTMyNTcyOTg3NCIsInZhcmlhbnRzIjpbIjQyMzUwNzI1NDk2OTE0IiwiNDIzNTA3MjU1Mjk2ODIiLCI0MjM1MDcyNTU2MjQ1MCIsIjQyMzUwNzI1NTk1MjE4Il0sImhhbmRsZSI6ImZ1bi04LWNyby03OSIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTY4ODE4MDQ1MDEwIiwic2hvcnRJZCI6Ijc1Njg4MTgwNDUwMTAiLCJ2YXJpYW50cyI6WyI0MjM2NTE5NTI1NTg5MCIsIjQyMzY1MTk1Mjg4NjU4IiwiNDIzNjUxOTUzMjE0MjYiLCI0MjM2NTE5NTM1NDE5NCJdLCJoYW5kbGUiOiJmdW4tOC1jcm8tODYiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzU2OTY4MDU5NzA3NCIsInNob3J0SWQiOiI3NTY5NjgwNTk3MDc0IiwidmFyaWFudHMiOlsiNDIzNjgxMjE1MDM4MjYiLCI0MjM2ODEyMTUzNjU5NCIsIjQyMzY4MTIxNTY5MzYyIiwiNDIzNjgxMjE2MDIxMzAiXSwiaGFuZGxlIjoiZnVuLTgtcGFnZS0xNi1jYTEiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzU2OTY4MTM4MzUwNiIsInNob3J0SWQiOiI3NTY5NjgxMzgzNTA2IiwidmFyaWFudHMiOlsiNDIzNjgxMjM1NjgyMTAiLCI0MjM2ODEyMzYwMDk3OCIsIjQyMzY4MTIzNjMzNzQ2IiwiNDIzNjgxMjM2NjY1MTQiXSwiaGFuZGxlIjoiZnVuLTgtcGFnZS0xNi11azEiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzU2OTY4MTg0MjI1OCIsInNob3J0SWQiOiI3NTY5NjgxODQyMjU4IiwidmFyaWFudHMiOlsiNDIzNjgxMjQ4MTMzOTQiLCI0MjM2ODEyNDg0NjE2MiIsIjQyMzY4MTI0ODc4OTMwIiwiNDIzNjgxMjQ5MTE2OTgiXSwiaGFuZGxlIjoiZnVuLTgtcGFnZS0xNi1hdXMxIiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1Njk2ODI4MjUyOTgiLCJzaG9ydElkIjoiNzU2OTY4MjgyNTI5OCIsInZhcmlhbnRzIjpbIjQyMzY4MTI2OTEwNTQ2IiwiNDIzNjgxMjY5NDMzMTQiLCI0MjM2ODEyNjk3NjA4MiIsIjQyMzY4MTI3MDA4ODUwIl0sImhhbmRsZSI6ImZ1bi04LXBhZ2UtMTYtZXUxIiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1NzAwMDA1MTEwNTgiLCJzaG9ydElkIjoiNzU3MDAwMDUxMTA1OCIsInZhcmlhbnRzIjpbIjQyMzY5ODE2MjY0Nzg2IiwiNDIzNjk4MTYyOTc1NTQiLCI0MjM2OTgxNjMzMDMyMiIsIjQyMzY5ODE2MzYzMDkwIl0sImhhbmRsZSI6ImZ1bi04LXBhZ2UtMTYtMjQiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzU3MzIxMzM0NzkyMiIsInNob3J0SWQiOiI3NTczMjEzMzQ3OTIyIiwidmFyaWFudHMiOlsiNDIzNzc2ODY3Nzc5MzgiLCI0MjM3NzY4NjgxMDcwNiJdLCJoYW5kbGUiOiJmdW4tMjUtcGFnZS01OS0zIiwidGl0bGUiOiJXaXJlbGVzcyBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzU3NTEwNTExMDA5OCIsInNob3J0SWQiOiI3NTc1MTA1MTEwMDk4IiwidmFyaWFudHMiOlsiNDIzODQ5MzUwNTk1MzgiLCI0MjM4NDkzNTA5MjMwNiIsIjQyMzg0OTM1MTI1MDc0IiwiNDIzODQ5MzUxNTc4NDIiXSwiaGFuZGxlIjoiZnVuLTgtY3JvLTkxIiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1NzQyNzkwOTQzNTQiLCJzaG9ydElkIjoiNzU3NDI3OTA5NDM1NCIsInZhcmlhbnRzIjpbIjQyMzgwMDAxNjA3NzYyIiwiNDIzODAwMDE2NDA1MzAiLCI0MjM4MDAwMTU0MjIyNiIsIjQyMzgwMDAxNTc0OTk0Il0sImhhbmRsZSI6ImZ1bi04LWNyby04OSIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIEhlYWx0aCBCdW5kbGUifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1NzIzMTUxNDQyNzQiLCJzaG9ydElkIjoiNzU3MjMxNTE0NDI3NCIsInZhcmlhbnRzIjpbIjQyMzc1ODIzOTQ5OTA2IiwiNDIzNzU4MzIwNzYzNzAiLCI0MjM3NTgyMzk4MjY3NCIsIjQyMzc1ODMyMTA5MTM4IiwiNDIzNzU4MjQwMTU0NDIiLCI0MjM3NTgzMjE0MTkwNiIsIjQyMzc1ODI0MDQ4MjEwIiwiNDIzNzU4MzIxNzQ2NzQiXSwiaGFuZGxlIjoiZnVuLTgtY3JvLTg4IiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1NzYzMDQyNTUwNTgiLCJzaG9ydElkIjoiNzU3NjMwNDI1NTA1OCIsInZhcmlhbnRzIjpbIjQyMzg5Njc0MTk3MDc0IiwiNDIzODk2NzQyMjk4NDIiXSwiaGFuZGxlIjoiZnVuLTI1LXBhZ2UtNTktNSIsInRpdGxlIjoiV2lyZWxlc3MgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1NzgwMjA2MTAxMzAiLCJzaG9ydElkIjoiNzU3ODAyMDYxMDEzMCIsInZhcmlhbnRzIjpbIjQyMzk1MzAwODIzMTIyIiwiNDIzOTUzMDA4NTU4OTAiXSwiaGFuZGxlIjoiZnVuLTI1LXBhZ2UtNTktNiIsInRpdGxlIjoiV2lyZWxlc3MgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1Nzg1NjE5Mzc0OTAiLCJzaG9ydElkIjoiNzU3ODU2MTkzNzQ5MCIsInZhcmlhbnRzIjpbIjQyMzk5MjAzOTE3OTA2IiwiNDIzOTkyMDM5NTA2NzQiXSwiaGFuZGxlIjoiZnVuLTI1LXBhZ2UtNTktNyIsInRpdGxlIjoiV2lyZWxlc3MgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1Nzk1NDUyMDY4NjYiLCJzaG9ydElkIjoiNzU3OTU0NTIwNjg2NiIsInZhcmlhbnRzIjpbIjQyNDA1OTYyNTE0NTE0IiwiNDI0MDU5NjI1NDcyODIiLCI0MjQwNTk2MjU4MDA1MCIsIjQyNDA1OTYyNjEyODE4Il0sImhhbmRsZSI6ImZ1bi04LWNyby04OS0yIiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIgSGVhbHRoIEJ1bmRsZSJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzU4MDA4MzgxNDQ4MiIsInNob3J0SWQiOiI3NTgwMDgzODE0NDgyIiwidmFyaWFudHMiOlsiNDI0MTA5Mzg3NjEyOTgiLCI0MjQxMDkzODc5NDA2NiIsIjQyNDEwOTM4ODI2ODM0IiwiNDI0MTA5Mzg4NTk2MDIiXSwiaGFuZGxlIjoiZnVuLTgtcGFnZS0xNi05IiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1ODA1NTMyODE2MTgiLCJzaG9ydElkIjoiNzU4MDU1MzI4MTYxOCIsInZhcmlhbnRzIjpbIjQyNDE0ODc1MzQ0OTc4IiwiNDI0MTQ4NzUzNzc3NDYiLCI0MjQxNDg3NTQxMDUxNCIsIjQyNDE0ODc1NDQzMjgyIl0sImhhbmRsZSI6ImZ1bi04LXBhZ2UtMTYtMS1jLTEiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzU4MDU1Mzc3MzEzOCIsInNob3J0SWQiOiI3NTgwNTUzNzczMTM4IiwidmFyaWFudHMiOlsiNDI0MTQ4NzgyMjg1NjIiLCI0MjQxNDg3ODI2MTMzMCIsIjQyNDE0ODc4Mjk0MDk4IiwiNDI0MTQ4NzgzMjY4NjYiXSwiaGFuZGxlIjoiZnVuLTgtcGFnZS0xNi0xLWMtMiIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTgwNTUzMTE3Nzc4Iiwic2hvcnRJZCI6Ijc1ODA1NTMxMTc3NzgiLCJ2YXJpYW50cyI6WyI0MjQxNDg3NTA4MjgzNCIsIjQyNDE0ODc1MTE1NjAyIiwiNDI0MTQ4NzUxNDgzNzAiLCI0MjQxNDg3NTE4MTEzOCJdLCJoYW5kbGUiOiJmdW4tOC1wYWdlLTE2LTEtYy0zIiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1ODA1NTQzMzAxOTQiLCJzaG9ydElkIjoiNzU4MDU1NDMzMDE5NCIsInZhcmlhbnRzIjpbIjQyNDE0ODgyMDk1MTg2IiwiNDI0MTQ4ODIxMjc5NTQiXSwiaGFuZGxlIjoiZnVuLTI1LWNyby05MC1jLTEiLCJ0aXRsZSI6IldpcmVsZXNzIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTgwNTU0NzIzNDEwIiwic2hvcnRJZCI6Ijc1ODA1NTQ3MjM0MTAiLCJ2YXJpYW50cyI6WyI0MjQxNDg4NDkxMzIzNCIsIjQyNDE0ODg0OTQ2MDAyIl0sImhhbmRsZSI6ImZ1bi0yNS1jcm8tOTAtYy0yIiwidGl0bGUiOiJXaXJlbGVzcyBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzU4MDU1NDc4ODk0NiIsInNob3J0SWQiOiI3NTgwNTU0Nzg4OTQ2IiwidmFyaWFudHMiOlsiNDI0MTQ4ODUzNzE5ODYiLCI0MjQxNDg4NTQwNDc1NCJdLCJoYW5kbGUiOiJmdW4tMjUtY3JvLTkwLWMtMyIsInRpdGxlIjoiV2lyZWxlc3MgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1ODEzOTkzODQxNDYiLCJzaG9ydElkIjoiNzU4MTM5OTM4NDE0NiIsInZhcmlhbnRzIjpbIjQyNDE3MjM1NTI1NzE0IiwiNDI0MTcyMzU1NTg0ODIiLCI0MjQxNzIzNTU5MTI1MCIsIjQyNDE3MjM1NjI0MDE4Il0sImhhbmRsZSI6ImZ1bi04LWNyby0xMTEiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzU4MTU1NzMyNTkwNiIsInNob3J0SWQiOiI3NTgxNTU3MzI1OTA2IiwidmFyaWFudHMiOlsiNDI0MTc3NjYxMzc5MzgiLCI0MjQxNzc2NjE3MDcwNiIsIjQyNDE3NzY2MjAzNDc0IiwiNDI0MTc3NjYyMzYyNDIiXSwiaGFuZGxlIjoidGhlLWRvZ2d5LWZvdW50YWlu4oSiLTciLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzU4NDk2Mzg4NzE4NiIsInNob3J0SWQiOiI3NTg0OTYzODg3MTg2IiwidmFyaWFudHMiOlsiNDI0MjU1MzY4Mzk3NjIiLCI0MjQyNTUzNjg3MjUzMCIsIjQyNDI1NTM2OTA1Mjk4IiwiNDI0MjU1MzY5MzgwNjYiXSwiaGFuZGxlIjoiZnVuLTgtY3JvLTEwNiIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTg0OTE4NjAxODEwIiwic2hvcnRJZCI6Ijc1ODQ5MTg2MDE4MTAiLCJ2YXJpYW50cyI6WyI0MjQyNTE5NTYyNjU3OCIsIjQyNDI1MTk1NjU5MzQ2IiwiNDI0MjUxOTU2OTIxMTQiLCI0MjQyNTE5NTcyNDg4MiJdLCJoYW5kbGUiOiJmdW4tOC1jcm8tMTE5IiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1ODQ5ODA3Mjk5MzgiLCJzaG9ydElkIjoiNzU4NDk4MDcyOTkzOCIsInZhcmlhbnRzIjpbIjQyNDI1NjQxMDA5MjM0IiwiNDI0MjU2NDEwNDIwMDIiLCI0MjQyNTY0MTA3NDc3MCIsIjQyNDI1NjQxMTA3NTM4Il0sImhhbmRsZSI6ImZ1bi04LWNyby05NCIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTg0OTgwODYxMDEwIiwic2hvcnRJZCI6Ijc1ODQ5ODA4NjEwMTAiLCJ2YXJpYW50cyI6WyI0MjQyNTY0MTg2MTIwMiIsIjQyNDI1NjQxODkzOTcwIiwiNDI0MjU2NDE5MjY3MzgiLCI0MjQyNTY0MTk1OTUwNiJdLCJoYW5kbGUiOiJmdW4tMjUtY3JvLTkwLWMtMSIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTg1MDkzOTc2MTQ2Iiwic2hvcnRJZCI6Ijc1ODUwOTM5NzYxNDYiLCJ2YXJpYW50cyI6WyI0MjQyNjAyODYyMTkwNiIsIjQyNDI2MDI4NjU0Njc0IiwiNDI0MjYwMjg2ODc0NDIiLCI0MjQyNjAyODcyMDIxMCJdLCJoYW5kbGUiOiJmdW4tOC1mdC0zLTItMSIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTg1MDk2MDczMjk4Iiwic2hvcnRJZCI6Ijc1ODUwOTYwNzMyOTgiLCJ2YXJpYW50cyI6WyI0MjQyNjA0MDM1Mjg1MCIsIjQyNDI2MDQwMzg1NjE4IiwiNDI0MjYwNDA0MTgzODYiLCI0MjQyNjA0MDQ1MTE1NCJdLCJoYW5kbGUiOiJwYWdlLTU2LWNyby00MiIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTg1MjEwMzM1MzE0Iiwic2hvcnRJZCI6Ijc1ODUyMTAzMzUzMTQiLCJ2YXJpYW50cyI6WyI0MjQyNjkxMzQyMzQ0MiIsIjQyNDI2OTEzNDU2MjEwIiwiNDI0MjY5MTM0ODg5NzgiLCI0MjQyNjkxMzUyMTc0NiJdLCJoYW5kbGUiOiJwYWdlLTU2LWNyby00MiIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTg1NDU1NDM5OTU0Iiwic2hvcnRJZCI6Ijc1ODU0NTU0Mzk5NTQiLCJ2YXJpYW50cyI6WyI0MjQyODg4MzE3MzQ1OCIsIjQyNDI4ODgzMjA2MjI2IiwiNDI0Mjg4ODMyMzg5OTQiLCI0MjQyODg4MzI3MTc2MiJdLCJoYW5kbGUiOiJmdW4tOC1wYWdlLTE2LTEtYy00IiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1ODU0NTYyNTkxNTQiLCJzaG9ydElkIjoiNzU4NTQ1NjI1OTE1NCIsInZhcmlhbnRzIjpbIjQyNDI4ODk1NzU2MzcwIiwiNDI0Mjg4OTU3ODkxMzgiXSwiaGFuZGxlIjoiZnVuLTI1LWNyby05MC1jLTQiLCJ0aXRsZSI6IldpcmVsZXNzIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTg1NDU3Mjc0OTYyIiwic2hvcnRJZCI6Ijc1ODU0NTcyNzQ5NjIiLCJ2YXJpYW50cyI6WyI0MjQyODg5NzYyNDE0NiIsIjQyNDI4ODk3NjU2OTE0Il0sImhhbmRsZSI6ImZ1bi0yNS1jcm8tOTAtYy01IiwidGl0bGUiOiJXaXJlbGVzcyBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzU4NTkxNzg5NDczOCIsInNob3J0SWQiOiI3NTg1OTE3ODk0NzM4IiwidmFyaWFudHMiOlsiNDI0MzExNjA3Nzg4MzQiLCI0MjQzMTE2MDgxMTYwMiIsIjQyNDMxMTYwODQ0MzcwIiwiNDI0MzExNjA4NzcxMzgiXSwiaGFuZGxlIjoiZnVuLTgtY3JvLTExNSIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTg2MjY5NTYwOTE0Iiwic2hvcnRJZCI6Ijc1ODYyNjk1NjA5MTQiLCJ2YXJpYW50cyI6WyI0MjQzMzI5ODEwNDQwMiIsIjQyNDMzMjk4MTM3MTcwIiwiNDI0MzMyOTgxNjk5MzgiLCI0MjQzMzI5ODIwMjcwNiJdLCJoYW5kbGUiOiJmdW4tMjUtY3JvLTkwLWMtMiIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTg2Mjg4NzMwMTk0Iiwic2hvcnRJZCI6Ijc1ODYyODg3MzAxOTQiLCJ2YXJpYW50cyI6WyI0MjQzMzQ0Nzk4NTIzNCIsIjQyNDMzNDQ4MDE4MDAyIiwiNDI0MzM0NDgwNTA3NzAiLCI0MjQzMzQ0ODA4MzUzOCJdLCJoYW5kbGUiOiJmdW4tOC1jcm8tMTI1IiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1ODY3OTk1NTA1NDYiLCJzaG9ydElkIjoiNzU4Njc5OTU1MDU0NiIsInZhcmlhbnRzIjpbIjQyNDM1ODgzNDAxMjk4IiwiNDI0MzU4ODM0MzQwNjYiLCI0MjQzNTg4MzQ2NjgzNCIsIjQyNDM1ODgzNDk5NjAyIl0sImhhbmRsZSI6ImZ1bi04LWNyby03MSIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTg2ODAyNDk5NjY2Iiwic2hvcnRJZCI6Ijc1ODY4MDI0OTk2NjYiLCJ2YXJpYW50cyI6WyI0MjQzNTg5MzA2Nzg1OCIsIjQyNDM1ODkzMTAwNjI2Il0sImhhbmRsZSI6ImZ1bi0yNS1jcm8tOTAtYy02IiwidGl0bGUiOiJXaXJlbGVzcyBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzU4NjgwMjc2MTgxMCIsInNob3J0SWQiOiI3NTg2ODAyNzYxODEwIiwidmFyaWFudHMiOlsiNDI0MzU4OTM5ODUzNjIiLCI0MjQzNTg5NDAxODEzMCJdLCJoYW5kbGUiOiJmdW4tMjUtY3JvLTkwLWMtNyIsInRpdGxlIjoiV2lyZWxlc3MgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1ODY4MDI4MjczNDYiLCJzaG9ydElkIjoiNzU4NjgwMjgyNzM0NiIsInZhcmlhbnRzIjpbIjQyNDM1ODk0MjE0NzM4IiwiNDI0MzU4OTQyNDc1MDYiXSwiaGFuZGxlIjoiZnVuLTI1LWNyby05MC1jLTgiLCJ0aXRsZSI6IldpcmVsZXNzIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTg2ODAzNjQ2NTQ2Iiwic2hvcnRJZCI6Ijc1ODY4MDM2NDY1NDYiLCJ2YXJpYW50cyI6WyI0MjQzNTg5Nzk4MzA1OCIsIjQyNDM1ODk4MDE1ODI2Il0sImhhbmRsZSI6ImZ1bi0yNS1jcm8tOTAtYy05IiwidGl0bGUiOiJXaXJlbGVzcyBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzU4NjgwMzk0MTQ1OCIsInNob3J0SWQiOiI3NTg2ODAzOTQxNDU4IiwidmFyaWFudHMiOlsiNDI0MzU4OTkwNjQ0MDIiLCI0MjQzNTg5OTA5NzE3MCJdLCJoYW5kbGUiOiJmdW4tMjUtY3JvLTkwLWMtMTAiLCJ0aXRsZSI6IldpcmVsZXNzIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTg2ODAzMTIyMjU4Iiwic2hvcnRJZCI6Ijc1ODY4MDMxMjIyNTgiLCJ2YXJpYW50cyI6WyI0MjQzNTg5NTEzMjI0MiIsIjQyNDM1ODk1MTY1MDEwIiwiNDI0MzU4OTUxOTc3NzgiLCI0MjQzNTg5NTIzMDU0NiJdLCJoYW5kbGUiOiJmdW4tOC1wYWdlLTE2LTEtYy01IiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1ODY4MDMyODYwOTgiLCJzaG9ydElkIjoiNzU4NjgwMzI4NjA5OCIsInZhcmlhbnRzIjpbIjQyNDM1ODk1NTU4MjI2IiwiNDI0MzU4OTU1OTA5OTQiLCI0MjQzNTg5NTYyMzc2MiIsIjQyNDM1ODk1NjU2NTMwIl0sImhhbmRsZSI6ImZ1bi04LXBhZ2UtMTYtMS1jLTYiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzU4NjgwMzM1MTYzNCIsInNob3J0SWQiOiI3NTg2ODAzMzUxNjM0IiwidmFyaWFudHMiOlsiNDI0MzU4OTU3NTQ4MzQiLCI0MjQzNTg5NTc4NzYwMiIsIjQyNDM1ODk1ODIwMzcwIiwiNDI0MzU4OTU4NTMxMzgiXSwiaGFuZGxlIjoiZnVuLTgtcGFnZS0xNi0xLWMtNyIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTg2ODAzNDE3MTcwIiwic2hvcnRJZCI6Ijc1ODY4MDM0MTcxNzAiLCJ2YXJpYW50cyI6WyI0MjQzNTg5NzI2MjE2MiIsIjQyNDM1ODk3Mjk0OTMwIiwiNDI0MzU4OTczMjc2OTgiLCI0MjQzNTg5NzM2MDQ2NiJdLCJoYW5kbGUiOiJmdW4tOC1wYWdlLTE2LTEtYy04IiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1ODY4MDM0ODI3MDYiLCJzaG9ydElkIjoiNzU4NjgwMzQ4MjcwNiIsInZhcmlhbnRzIjpbIjQyNDM1ODk3NDI2MDAyIiwiNDI0MzU4OTc0NTg3NzAiLCI0MjQzNTg5NzQ5MTUzOCIsIjQyNDM1ODk3NTI0MzA2Il0sImhhbmRsZSI6ImZ1bi04LXBhZ2UtMTYtMS1jLTkiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzU4NzgwMzU2MjA2NiIsInNob3J0SWQiOiI3NTg3ODAzNTYyMDY2IiwidmFyaWFudHMiOlsiNDI0NDAzMDA2OTE1MzgiLCI0MjQ0MDMwMDcyNDMwNiIsIjQyNDQwMzAwNzU3MDc0IiwiNDI0NDAzMDA3ODk4NDIiXSwiaGFuZGxlIjoiZnVuLTgtY3JvLTEzMCIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTc5NzAzMjE0MTYyIiwic2hvcnRJZCI6Ijc1Nzk3MDMyMTQxNjIiLCJ2YXJpYW50cyI6WyI0MjQwNzA4OTQwNjAzNCIsIjQyNDA3MDg5NDM4ODAyIiwiNDI0MDcwODk0NzE1NzAiLCI0MjQwNzA4OTUwNDMzOCJdLCJoYW5kbGUiOiJmdW4tOC1wYWdlLTE2LWV1MSIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTg5Njk0MTQ0NTk0Iiwic2hvcnRJZCI6Ijc1ODk2OTQxNDQ1OTQiLCJ2YXJpYW50cyI6WyI0MjQ0NzMxMDU4NTkzOCIsIjQyNDQ3MzEwNjE4NzA2IiwiNDI0NDczMTA2NTE0NzQiLCI0MjQ0NzMxMDY4NDI0MiJdLCJoYW5kbGUiOiJmdW4tOC1wYWdlLTE2LTEtYy0xMCIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTkwMzY5ODUzNTIyIiwic2hvcnRJZCI6Ijc1OTAzNjk4NTM1MjIiLCJ2YXJpYW50cyI6WyI0MjQ1MjY0MjQzMTA1OCIsIjQyNDUyNjQyNDYzODI2IiwiNDI0NTI2NDI0OTY1OTQiLCI0MjQ1MjY0MjUyOTM2MiJdLCJoYW5kbGUiOiJmdW4tMjUtcGFnZS01OS03IiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1OTAzNzAyNDY3MzgiLCJzaG9ydElkIjoiNzU5MDM3MDI0NjczOCIsInZhcmlhbnRzIjpbIjQyNDUyNjQzODQwMDgyIiwiNDI0NTI2NDM4NzI4NTAiLCI0MjQ1MjY0MzkwNTYxOCIsIjQyNDUyNjQzOTM4Mzg2Il0sImhhbmRsZSI6ImZ1bi0yNS1jcm8tOTAtYy01IiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1OTAzNzA3MDU0OTAiLCJzaG9ydElkIjoiNzU5MDM3MDcwNTQ5MCIsInZhcmlhbnRzIjpbIjQyNDUyNjQ1Njc1MDkwIiwiNDI0NTI2NDU3MDc4NTgiLCI0MjQ1MjY0NTc0MDYyNiIsIjQyNDUyNjQ1NzczMzk0Il0sImhhbmRsZSI6ImZ1bi0yNS1jcm8tOTAtYy05IiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1OTAzNzA3NzEwMjYiLCJzaG9ydElkIjoiNzU5MDM3MDc3MTAyNiIsInZhcmlhbnRzIjpbIjQyNDUyNjQ1OTA0NDY2IiwiNDI0NTI2NDU5MzcyMzQiLCI0MjQ1MjY0NTk3MDAwMiIsIjQyNDUyNjQ2MDAyNzcwIl0sImhhbmRsZSI6ImZ1bi0yNS1jcm8tOTAtYy0xMCIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTkwNDU2NDU5MzQ2Iiwic2hvcnRJZCI6Ijc1OTA0NTY0NTkzNDYiLCJ2YXJpYW50cyI6WyI0MjQ1MzA3OTYyMTcxNCIsIjQyNDUzMDc5NjU0NDgyIiwiNDI0NTMwNzk2ODcyNTAiLCI0MjQ1MzA3OTcyMDAxOCJdLCJoYW5kbGUiOiJmdW4tMjUtY3JvLTkwLWMtOCIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTkwNDkxNDIyODAyIiwic2hvcnRJZCI6Ijc1OTA0OTE0MjI4MDIiLCJ2YXJpYW50cyI6WyI0MjQ1MzI0ODQ0MjQ1MCIsIjQyNDUzMjQ4NDc1MjE4IiwiNDI0NTMyNDg1MDc5ODYiLCI0MjQ1MzI0ODU0MDc1NCJdLCJoYW5kbGUiOiJmdW4tMjUtY3JvLTkwLWMtNiIsInRpdGxlIjoiVGhlIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTg5NjQ2OTkxNDQyIiwic2hvcnRJZCI6Ijc1ODk2NDY5OTE0NDIiLCJ2YXJpYW50cyI6WyI0MjQ0NzIyNDE3NjcyMiIsIjQyNDQ3MjI0MjA5NDkwIiwiNDI0NDcyMjQyNDIyNTgiLCI0MjQ0NzIyNDI3NTAyNiJdLCJoYW5kbGUiOiJmdW4tOC1jcm8tMTI5IiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1OTExMjc3NDQ1OTQiLCJzaG9ydElkIjoiNzU5MTEyNzc0NDU5NCIsInZhcmlhbnRzIjpbIjQyNDU1OTM5NTc5OTg2IiwiNDI0NTU5Mzk2MTI3NTQiXSwiaGFuZGxlIjoiZnVuLTI1LWNyby05MC1jLTExIiwidGl0bGUiOiJXaXJlbGVzcyBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzU5MTEyODM2NzE4NiIsInNob3J0SWQiOiI3NTkxMTI4MzY3MTg2IiwidmFyaWFudHMiOlsiNDI0NTU5NDY3NTYxNzgiLCI0MjQ1NTk0Njc4ODk0NiJdLCJoYW5kbGUiOiJmdW4tMjUtY3JvLTkwLWMtMTIiLCJ0aXRsZSI6IldpcmVsZXNzIERvZ2d5IEZvdW50YWlu4oSiIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTkxMTI4NzkzMTcwIiwic2hvcnRJZCI6Ijc1OTExMjg3OTMxNzAiLCJ2YXJpYW50cyI6WyI0MjQ1NTk1MTU0MDMwNiIsIjQyNDU1OTUxNTczMDc0Il0sImhhbmRsZSI6ImZ1bi0yNS1jcm8tOTAtYy0xMyIsInRpdGxlIjoiV2lyZWxlc3MgRG9nZ3kgRm91bnRhaW7ihKIifSx7ImlkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc1OTMxMDg0MzkxMjIiLCJzaG9ydElkIjoiNzU5MzEwODQzOTEyMiIsInZhcmlhbnRzIjpbIjQyNDU5MDQyNjExMjgyIiwiNDI0NTkwNDI2NDQwNTAiLCI0MjQ1OTA0MjY3NjgxOCIsIjQyNDU5MDQyNzA5NTg2Il0sImhhbmRsZSI6ImZ1bi04LXBhZ2UtMTYtMS1jLTExIiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIiLCJpbWFnZSI6Imh0dHBzOi8vYXNzZXRzLTItcHJvZC53aG9wLmNvbS9wdWJsaWMvdXBsb2Fkcy8yMDI2LTEwLTEwLzEwMGVhNTI4LTExODEtNDg2Yy1iZjI0LTcyMzBiYWRlNzUzYi9pbWFnZS53ZWJwP3Y9MTc3MzU0NTQzOCJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzU5MzEwODYwMjk2MiIsInNob3J0SWQiOiI3NTkzMTA4NjAyOTYyIiwidmFyaWFudHMiOlsiNDI0NTkwNDMyOTk0MTAiLCI0MjQ1OTA0MzMzMjE3OCIsIjQyNDU5MDQzMzY0OTQ2IiwiNDI0NTkwNDMzOTc3MTQiXSwiaGFuZGxlIjoiZnVuLTgtcGFnZS0xNi0xLWMtMTIiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiIsImltYWdlIjoiaHR0cHM6Ly9hc3NldHMtMi1wcm9kLndob3AuY29tL3B1YmxpYy91cGxvYWRzLzIwMjYtMTAtMTAvMTAwZWE1MjgtMTE4MS00ODZjLWJmMjQtNzIzMGJhZGU3NTNiL2ltYWdlLndlYnA/dj0xNzczNTQ1NDM4In0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTkzMTA5MjI1NTU0Iiwic2hvcnRJZCI6Ijc1OTMxMDkyMjU1NTQiLCJ2YXJpYW50cyI6WyI0MjQ1OTA0NTY1ODcwNiIsIjQyNDU5MDQ1NjkxNDc0Il0sImhhbmRsZSI6ImZ1bi0yNS1wYWdlLTU5LTYtMiIsInRpdGxlIjoiV2lyZWxlc3MgRG9nZ3kgRm91bnRhaW7ihKIiLCJpbWFnZSI6Imh0dHBzOi8vYXNzZXRzLTItcHJvZC53aG9wLmNvbS9wdWJsaWMvdXBsb2Fkcy8yMDI2LTEwLTEwLzVlYjQwOGEwLTFlZGQtNDNmMy1hODhiLTU3NGVlYWM0MzQwNS9pbWFnZS53ZWJwP3Y9MTc3NjkyOTc2MiJ9XX19LCJ1cHNlbGwiOnsidHlwZSI6IlByb2R1Y3QiLCJwcm9kdWN0cyI6W3siaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ3MDY0MDg4OTkzOCIsInNob3J0SWQiOiI3NDcwNjQwODg5OTM4IiwidmFyaWFudHMiOlsiNDIwOTUwMzIxNzI2MjYiXSwiaGFuZGxlIjoiOC1maWx0ZXItcGFjay02LW1vbnRocyIsInRpdGxlIjoiOCBGaWx0ZXIgUGFjayAtIDYgTW9udGhzIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDcwNjY1OTkwMjI2Iiwic2hvcnRJZCI6Ijc0NzA2NjU5OTAyMjYiLCJ2YXJpYW50cyI6WyI0MjA5NTA5Mzg0MjAwMiJdLCJoYW5kbGUiOiIxMi1maWx0ZXItcGFjay0xMC1tb250aHMiLCJ0aXRsZSI6IjEyIEZpbHRlciBQYWNrIC0gMTAgTW9udGhzIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NDY0MzYxNjU2NDAyIiwic2hvcnRJZCI6Ijc0NjQzNjE2NTY0MDIiLCJ2YXJpYW50cyI6WyI0MjA3MDYwNzY5MTg1OCJdLCJoYW5kbGUiOiI4LWZpbHRlci1wYWNrLTQtbW9udGhzIiwidGl0bGUiOiIzLU1vbnRoIFN1cHBseSDigKIgNiBGaWx0ZXJzIn0seyJpZCI6ImdpZDovL3Nob3BpZnkvUHJvZHVjdC83NTY1MzQwOTAxNDU4Iiwic2hvcnRJZCI6Ijc1NjUzNDA5MDE0NTgiLCJ2YXJpYW50cyI6WyI0MjM1MDgwNDgyODI0MiIsIjQyMzUwODA0ODYxMDEwIiwiNDIzNTA4MDQ4OTM3NzgiLCI0MjM1MDgwNDkyNjU0NiJdLCJoYW5kbGUiOiJmdW4tOC1jcm8tODAiLCJ0aXRsZSI6IlRoZSBEb2dneSBGb3VudGFpbuKEoiJ9LHsiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzU2NTMyNTcyOTg3NCIsInNob3J0SWQiOiI3NTY1MzI1NzI5ODc0IiwidmFyaWFudHMiOlsiNDIzNTA3MjU0OTY5MTQiLCI0MjM1MDcyNTUyOTY4MiIsIjQyMzUwNzI1NTYyNDUwIiwiNDIzNTA3MjU1OTUyMTgiXSwiaGFuZGxlIjoiZnVuLTgtY3JvLTc5IiwidGl0bGUiOiJUaGUgRG9nZ3kgRm91bnRhaW7ihKIiLCJpbWFnZSI6Imh0dHBzOi8vYXNzZXRzLTItcHJvZC53aG9wLmNvbS9wdWJsaWMvdXBsb2Fkcy8yMDI2LTEwLTEwLzQ2ZTI2OWVlLTgyMTMtNGY3OS1hYmYwLWRhMjZmZmFkNmM0Ni9pbWFnZS53ZWJwP3Y9MTc3MjA0Mjg3MiJ9XX19XQ==");
    if (val === '') {
        val = b64DecodeUnicode("W3siX2lkIjoiIiwidHJpZ2dlciI6bnVsbCwidXBzZWxsIjpudWxsfV0=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.upsellsItems = val;

    val = b64DecodeUnicode("Ym90dG9t");
    if (val === '') {
        val = b64DecodeUnicode("Ym90dG9t");
    }
    window.upcartSettings.upcartEditorSettings.upsellsModulePosition = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.recommendedUpsells = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.smartVariantMatching = val;

    val = b64DecodeUnicode("cmVsYXRlZA==");
    if (val === '') {
        val = b64DecodeUnicode("cmVsYXRlZA==");
    }
    window.upcartSettings.upcartEditorSettings.upsellRecommendationIntent = val;

    val = b64DecodeUnicode("bm8tcHJvZHVjdHM=");
    if (val === '') {
        val = b64DecodeUnicode("bm8tcHJvZHVjdHM=");
    }
    window.upcartSettings.upcartEditorSettings.upsellProductReviews = val;

    val = b64DecodeUnicode("KHt7UkVWSUVXX0NPVU5UfX0gcmV2aWV3cyk=");
    if (val === '') {
        val = b64DecodeUnicode("KHt7UkVWSUVXX0NPVU5UfX0gcmV2aWV3cyk=");
    }
    window.upcartSettings.upcartEditorSettings.upsellProductReviewsTextTemplate = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("");
    }
    window.upcartSettings.upcartEditorSettings.upsellStrategyId = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.upsellStrategyEnabled = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.addonsModule = val;

    val = b64DecodeUnicode("eyJzaGlwcGluZ1Byb3RlY3Rpb24iOnsiYWN0aXZlIjpmYWxzZSwicHJvZHVjdEhhbmRsZSI6InBhY2thZ2UtcHJvdGVjdGlvbiIsInRpZXJzIjpbXSwidXNlUHJlRGlzY291bnRlZFRvdGFsIjpmYWxzZX0sInByb2R1Y3RBZGRvbiI6eyJhY3RpdmUiOnRydWUsInByb2R1Y3RIYW5kbGUiOiJza2lwLXRoZS1saW5lIiwicHJvZHVjdElkIjoiZ2lkOi8vc2hvcGlmeS9Qcm9kdWN0Lzc0ODM0NTQxMjgyMTAiLCJwcm9kdWN0Ijp7ImJvZHlIdG1sIjoiTm8gd2FpdGluZy4gTm8gZGVsYXlzLiBKdXN0IGZhc3RlciBzaGlwcGluZy4iLCJwcmljZSI6IjMuOTgiLCJjb21wYXJlQXRQcmljZSI6bnVsbCwiaWQiOiJnaWQ6Ly9zaG9waWZ5L1Byb2R1Y3QvNzQ4MzQ1NDEyODIxMCIsInNob3J0SWQiOiI3NDgzNDU0MTI4MjEwIiwiaW1hZ2UiOiJodHRwczovL2Fzc2V0cy0yLXByb2Qud2hvcC5jb20vcHVibGljL3VwbG9hZHMvMjAyNi0xMC0xMC9kNjM2MTIwNC03MzgxLTQyMzgtYWQ0Yi1hN2MwYmQ1YTgxZjcvaW1hZ2Uud2VicD92PTE3NTY5OTUxMzciLCJ0aXRsZSI6IlNraXAgVGhlIExpbmUiLCJoYW5kbGUiOiJza2lwLXRoZS1saW5lIiwidmFyaWFudHMiOm51bGx9fX0=");
    if (val === '') {
        val = b64DecodeUnicode("eyJzaGlwcGluZ1Byb3RlY3Rpb24iOnsiYWN0aXZlIjpmYWxzZSwicHJvZHVjdEhhbmRsZSI6bnVsbCwidGllcnMiOltdLCJ1c2VQcmVEaXNjb3VudGVkVG90YWwiOmZhbHNlfSwicHJvZHVjdEFkZG9uIjp7ImFjdGl2ZSI6ZmFsc2UsInByb2R1Y3RIYW5kbGUiOm51bGwsInByb2R1Y3QiOm51bGx9fQ==");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.addonsField = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.addonsShouldBeCounted = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("dHJ1ZQ==");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.enableAddonAttributeKey = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.notesModule = val;

    val = b64DecodeUnicode("PHA+QWRkIHNwZWNpYWwgaW5zdHJ1Y3Rpb25zPC9wPg==");
    if (val === '') {
        val = b64DecodeUnicode("PHA+QWRkIHNwZWNpYWwgaW5zdHJ1Y3Rpb25zPC9wPg==");
    }
    window.upcartSettings.upcartEditorSettings.notesTitle = val;

    val = b64DecodeUnicode("U3BlY2lhbCBpbnN0cnVjdGlvbnMgZm9yIHlvdXIgb3JkZXI=");
    if (val === '') {
        val = b64DecodeUnicode("U3BlY2lhbCBpbnN0cnVjdGlvbnMgZm9yIHlvdXIgb3JkZXI=");
    }
    window.upcartSettings.upcartEditorSettings.notesPlaceholder = val;

    val = b64DecodeUnicode("Ym90dG9tT2ZDYXJ0");
    if (val === '') {
        val = b64DecodeUnicode("Ym90dG9tT2ZDYXJ0");
    }
    window.upcartSettings.upcartEditorSettings.notesPlacement = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.trustBadgesModule = val;

    val = b64DecodeUnicode("eyJ1cmwiOiIvX3dob3AvdXBjYXJ0LXRydXN0LWJhZGdlcy53ZWJwIiwicG9zaXRpb24iOiJib3R0b20ifQ==");
    if (val === '') {
        val = b64DecodeUnicode("eyJ1cmwiOiIiLCJwb3NpdGlvbiI6ImJvdHRvbSJ9");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.trustBadges = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.discountCodeModule = val;

    val = b64DecodeUnicode("RGlzY291bnQgY29kZQ==");
    if (val === '') {
        val = b64DecodeUnicode("RGlzY291bnQgY29kZQ==");
    }
    window.upcartSettings.upcartEditorSettings.discountCodePlaceholder = val;

    val = b64DecodeUnicode("QXBwbHk=");
    if (val === '') {
        val = b64DecodeUnicode("QXBwbHk=");
    }
    window.upcartSettings.upcartEditorSettings.discountCodeButtonText = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.subscriptionUpgradesModule = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.subscriptionUpgradesPreventDowngrades = val;

    val = b64DecodeUnicode("VXBncmFkZSB0byB7e3NlbGxpbmdfcGxhbl9ncm91cF9uYW1lfX0=");
    if (val === '') {
        val = b64DecodeUnicode("VXBncmFkZSB0byB7e3NlbGxpbmdfcGxhbl9ncm91cF9uYW1lfX0=");
    }
    window.upcartSettings.upcartEditorSettings.subscriptionUpgradesButtonText = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.subscriptionUpgradesOptionsTextOverride = val;

    val = b64DecodeUnicode("e3tzZWxsaW5nX3BsYW5fZ3JvdXBfbmFtZX19IC8ge3tzZWxsaW5nX3BsYW5fbmFtZX19");
    if (val === '') {
        val = b64DecodeUnicode("e3tzZWxsaW5nX3BsYW5fZ3JvdXBfbmFtZX19IC8ge3tzZWxsaW5nX3BsYW5fbmFtZX19");
    }
    window.upcartSettings.upcartEditorSettings.subscriptionUpgradesOptionsText = val;

    val = b64DecodeUnicode("T25lLXRpbWUgcHVyY2hhc2U=");
    if (val === '') {
        val = b64DecodeUnicode("T25lLXRpbWUgcHVyY2hhc2U=");
    }
    window.upcartSettings.upcartEditorSettings.subscriptionUpgradesOneTimePurchaseText = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("RnVsbCBwcmljZQ==");
    }
    window.upcartSettings.upcartEditorSettings.subscriptionUpgradesFullPriceText = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("U3Vic2NyaXB0aW9uIHBsYW5z");
    }
    window.upcartSettings.upcartEditorSettings.subscriptionUpgradesSubscriptionPlansText = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.expressPayModule = val;

    val = b64DecodeUnicode("W10=");
    if (val === '') {
        val = b64DecodeUnicode("W10=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.expressPayEnabledGateways = val;

    val = b64DecodeUnicode("MQ==");
    if (val === '') {
        val = b64DecodeUnicode("MQ==");
    }
    window.upcartSettings.upcartEditorSettings.expressPayVersion = val;

    val = b64DecodeUnicode("eyJmaWVsZHMiOnsic2hvcGlmeUFjY2VsZXJhdGVkQ2hlY2tvdXRCdXR0b25CbG9ja1NpemUiOjQyLCJzaG9waWZ5QWNjZWxlcmF0ZWRDaGVja291dEJ1dHRvbklubGluZVNpemUiOjQyLCJzaG9waWZ5QWNjZWxlcmF0ZWRDaGVja291dElubGluZUFsaWdubWVudCI6ImNlbnRlciIsInNob3BpZnlBY2NlbGVyYXRlZENoZWNrb3V0Um93R2FwIjo4fX0=");
    if (val === '') {
        val = b64DecodeUnicode("eyJmaWVsZHMiOnsic2hvcGlmeUFjY2VsZXJhdGVkQ2hlY2tvdXRCdXR0b25CbG9ja1NpemUiOjQyLCJzaG9waWZ5QWNjZWxlcmF0ZWRDaGVja291dEJ1dHRvbklubGluZVNpemUiOjQyLCJzaG9waWZ5QWNjZWxlcmF0ZWRDaGVja291dElubGluZUFsaWdubWVudCI6ImNlbnRlciIsInNob3BpZnlBY2NlbGVyYXRlZENoZWNrb3V0Um93R2FwIjo4fX0=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.expressPayAcceleratedCheckoutStyles = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("dHJ1ZQ==");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.expressPayHideBuyerConsent = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.stickyCartButtonEditorSettings.stickyCartButtonIsEnabled = val;

    val = b64DecodeUnicode("IzAwMDAwMA==");
    if (val === '') {
        val = b64DecodeUnicode("IzAwMDAwMA==");
    }
    window.upcartSettings.stickyCartButtonEditorSettings.backgroundColor = val;

    val = b64DecodeUnicode("YWxsRGV2aWNlcw==");
    if (val === '') {
        val = b64DecodeUnicode("YWxsRGV2aWNlcw==");
    }
    window.upcartSettings.stickyCartButtonEditorSettings.deviceSettings = val;

    val = b64DecodeUnicode("I2ZmZmZmZg==");
    if (val === '') {
        val = b64DecodeUnicode("I2ZmZmZmZg==");
    }
    window.upcartSettings.stickyCartButtonEditorSettings.iconColor = val;

    val = b64DecodeUnicode("c3F1YXJlQmFn");
    if (val === '') {
        val = b64DecodeUnicode("c3F1YXJlQmFn");
    }
    window.upcartSettings.stickyCartButtonEditorSettings.iconStyle = val;

    val = b64DecodeUnicode("I2U0MjYyNg==");
    if (val === '') {
        val = b64DecodeUnicode("I2U0MjYyNg==");
    }
    window.upcartSettings.stickyCartButtonEditorSettings.quantityBackgroundColor = val;

    val = b64DecodeUnicode("I2ZmZmZmZg==");
    if (val === '') {
        val = b64DecodeUnicode("I2ZmZmZmZg==");
    }
    window.upcartSettings.stickyCartButtonEditorSettings.quantityTextColor = val;

    val = b64DecodeUnicode("Ym90dG9tUmlnaHQ=");
    if (val === '') {
        val = b64DecodeUnicode("Ym90dG9tUmlnaHQ=");
    }
    window.upcartSettings.stickyCartButtonEditorSettings.stickyCartPosition = val;


})();
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 62 ---- */

  window.upcartPreloadedCart = {"note":null,"attributes":{},"original_total_price":0,"total_price":0,"total_discount":0,"total_weight":0.0,"item_count":0,"items":[],"requires_shipping":false,"currency":"USD","items_subtotal_price":0,"cart_level_discount_applications":[],"checkout_charge_amount":0};
  window.upcartMoneyFormat = "${{amount}}";
  window.upcartStorefrontPublicAccessToken = '69e101999cd5d7c8657fd37b05461d69' || undefined;
  window.upcartClientLocalizationCountry = {
    isoCode: 'US',
    currency: 'CurrencyDrop',
    name: 'United States'
  };
  window.upcartMyShopifyDomain = 'df6jaw-2q.myshopify.com';
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 63 ---- */

  (function () {
    const cartAttributes = {};

    // Helper function to retrieve the UTM from Url
    function getUTMFromUrl() {
      const url_string = window.location.href;
      const url = new URL(url_string);

      const utm_id = url.searchParams.get("utm_id");
      const utm_source = url.searchParams.get("utm_source");
      const utm_medium = url.searchParams.get("utm_medium");
      const utm_campaign = url.searchParams.get("utm_campaign");
      const utm_term = url.searchParams.get("utm_term");
      const ref = url.searchParams.get("ref");

      if (!utm_id && !utm_source && !utm_medium && !utm_campaign && !ref) {
        return null;
      }

      let utmParameters = {};
      
        if (utm_id) {
          utmParameters.utm_id = utm_id;
        }
        if (utm_source) {
          utmParameters.utm_source = utm_source;
        }
        if (utm_medium) {
          utmParameters.utm_medium = utm_medium;
        }
        if (utm_campaign) {
          utmParameters.utm_campaign = utm_campaign;
        }
        if (utm_term) {
          utmParameters.utm_term = utm_term;
        }
        if (ref) {
          utmParameters.ref = ref;
        }
      

      return Object.keys(utmParameters).length === 0
        ? null
        : utmParameters;
    }

    // Helper function to retrieve the UTM from Cookie
    function getUTMAttributes() {
      const urlUtmParams = getUTMFromUrl();

      if (urlUtmParams) {
          return urlUtmParams;
      }

      // No longer reading from deprecated Shopify cookies
      return undefined;
    }

    function saveUtmParameters() {
      const utmParams = getUTMAttributes();
      if (utmParams) {
        const cartHasUtmAttributes = Object.keys(cartAttributes).find(attributeKey => attributeKey.startsWith("utm_") || attributeKey === "ref");
        if (cartHasUtmAttributes) {
          // Don't call API if it already contains our UTM parameters
          return;
        }

        // Handle both Shopify.routes.root and routes.root_url for better compatibility
        var rootUrl = (window.Shopify && window.Shopify.routes && window.Shopify.routes.root) 
          || (window.routes && window.routes.root_url) 
          || '/';
        
        var updateCart = fetch(rootUrl + 'cart/update.js',
        {
          headers: {
            'Content-Type': 'application/json',
          },
          method: "POST",
          body: JSON.stringify({
            attributes: {
              ...utmParams
            },
          })
        })
        .then(response => response.json())
        .then(data => {
          return data
        });
      }
    }

    saveUtmParameters();
  })();
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 64 ---- */
(function(){
var W="dog-buybox-1-xmas-5gifts-1y.webp",P="dog-buybox-1-plugin-xmas-1y.webp",A=["src","srcset","data-src","data-srcset","data-media-src","data-media-srcset","data-media-thumb","data-media-thumb-srcset"];
function plugIn(){var b=document.querySelector("[data-sel-2-cc-style][aria-pressed=\"true\"]")||document.querySelector("[data-sel-2-cc-style].announcement-110__is-active");return!!b&&/plug|non.?wireless/i.test(b.getAttribute("data-option-value")||"")}
function apply(){var from=plugIn()?W:P,to=from===W?P:W,els=document.querySelectorAll("[data-sel-2-gallery] [data-sel-2-gallery-slide],[data-sel-2-gallery] [data-sel-2-gallery-thumb],[data-sel-2-gallery] img");
for(var i=0;i<els.length;i++)for(var j=0;j<A.length;j++){var v=els[i].getAttribute(A[j]);if(v&&v.indexOf(from)>-1)els[i].setAttribute(A[j],v.split(from).join(to))}}
function later(){setTimeout(apply,0)}
document.addEventListener("click",function(e){if(e.target&&e.target.closest&&e.target.closest("[data-sel-2-cc-style]"))later()},true);
document.addEventListener("sel-2:variant-change",later);
if(window.MutationObserver){var g=document.querySelector("[data-sel-2-gallery]");if(g)new MutationObserver(apply).observe(g,{childList:true,subtree:true});
var s=document.querySelectorAll("[data-sel-2-cc-style]");for(var k=0;k<s.length;k++)new MutationObserver(later).observe(s[k],{attributes:true,attributeFilter:["aria-pressed","class"]})}
apply();document.addEventListener("DOMContentLoaded",apply);window.addEventListener("load",apply);setTimeout(apply,400)})();
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 65 ---- */
(function(){var FT=["2951.2335","2955.2331","2959.2337","2963.2333"],OFF={"2951.2335":1500,"2955.2331":1500,"2959.2337":1000,"2963.2333":1000},R=[["2 replacement filters renew at $29.96 with FREE shipping every 4 weeks to keep your dog's water fresh and filtered.","4 replacement filters renew at $59.92 with FREE shipping every 4 weeks to keep your dog's water fresh and filtered."],["To keep water fresh: filters renew $29.96/4wk. Cancel anytime","To keep water fresh: filters renew $59.92/4wk. Cancel anytime"]],day=function(price){var m=/(\d[\d.,\s]*\d|\d)/.exec(price);if(!m)return null;var raw=m[1].replace(/\s/g,"");var dec=/[.,](\d{2})$/.exec(raw);var mark=dec?raw.charAt(raw.length-3):".";var cents=dec?Number(raw.slice(0,-3).replace(/[.,]/g,""))*100+Number(dec[1]):Number(raw.replace(/[.,]/g,""))*100;if(!isFinite(cents)||cents<=0)return null;var d=Math.ceil(cents/365);var c=String(d%100);if(c.length<2)c="0"+c;return price.slice(0,m.index)+Math.floor(d/100)+mark+c+price.slice(m.index+m[1].length);},q=1;function $(s){return document.querySelector(s)}function cents(t){var x=/\$([\d,]+(?:\.\d{2})?)/.exec(t||'');return x?Math.round(parseFloat(x[1].replace(/,/g,''))*100):null}function fmt(c){return '$'+(c/100).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,',')}function href(){var a=$('[data-sel-2-atc-btn]'),h=a&&a.getAttribute('href')||'';if(!h||h==='#')return null;try{return new URL(h,location.href)}catch(e){return null}}function key(){var u=href(),p=u&&u.searchParams.get('products')||'',k='';p.split(';').forEach(function(x){var i=x.split(':')[0];if(!k&&FT.indexOf(i)>=0)k=i});return k}function link(){var a=$('[data-sel-2-atc-btn]'),u=href();if(!a||!u)return;var p=u.searchParams.get('products');if(!p)return;var v=p.split(';').map(function(x){var s=x.split(':');return FT.indexOf(s[0])>=0?s[0]+':'+q:x}).join(';');if(v===p)return;u.searchParams.set('products',v);a.setAttribute('href',u.href)}function two(){var P=cents(($('[data-sel-2-cc-fountain-price]')||{}).textContent),k=key();if(P==null||!OFF.hasOwnProperty(k))return null;var ce=$('[data-sel-2-cc-fountain-compare]'),C=ce&&!ce.hidden?cents(ce.textContent):null,T=cents(($('[data-sel-2-cc-total-compare]')||{}).textContent),n=2*P-OFF[k],t=T==null?null:T+Math.max(C||P,P);return{p:P,off:OFF[k],n:n,c:C==null?null:2*C,t:t}}function fig(v){var m=q===2&&!!v,D={'[data-sel-2-cc-fountain-price]':v&&fmt(v.n),'[data-sel-2-cc-fountain-compare]':v&&v.c!=null&&fmt(v.c),'[data-sel-2-cc-total-price]':v&&fmt(v.n),'[data-sel-2-cc-total-compare]':v&&v.t!=null&&fmt(v.t),'[data-sel-2-cc-save]':v&&v.t!=null&&v.t>v.n&&('SAVE '+fmt(v.t-v.n))};Object.keys(D).forEach(function(s){var e=$(s);if(!e||!e.parentNode)return;var c=e.nextElementSibling;if(!c||!c.hasAttribute('data-sp-cro264-mirror')){c=e.cloneNode(false);c.setAttribute('data-sp-cro264-mirror','');c.removeAttribute('hidden');c.style.display='none';e.parentNode.insertBefore(c,e.nextSibling)}var show=m&&!!D[s];if(e.style.display!==(show?'none':''))e.style.display=show?'none':'';var ch=show&&!e.hidden?'':'none';if(c.style.display!==ch)c.style.display=ch;var r=show?D[s]:'';if(c.textContent!==r)c.textContent=r})}function sync(){var b=$('[data-sp-cro264]');if(!b)return;var v=two();[].forEach.call(b.querySelectorAll('[data-sp-cro264-qty]'),function(x){var on=+x.getAttribute('data-sp-cro264-qty')===q;x.classList.toggle('announcement-110__is-active',on);var a=on?'true':'false';if(x.getAttribute('aria-pressed')!==a)x.setAttribute('aria-pressed',a)});var p1=b.querySelector('[data-sp-cro264-p="1"]'),p2=b.querySelector('[data-sp-cro264-p="2"]'),pl=b.querySelector('[data-sp-cro264-pill]');if(v){if(p1&&p1.textContent!==fmt(v.p))p1.textContent=fmt(v.p);if(p2&&p2.textContent!==fmt(v.n))p2.textContent=fmt(v.n);var t='$'+v.off/100+' OFF THE 2ND';if(pl&&pl.textContent!==t)pl.textContent=t}var x=$('[data-sp-cro264-x]');if(x&&x.hidden!==!(q===2&&v))x.hidden=!(q===2&&v);link();fig(v);var o=$('[data-sp-cro240w-day]'),tp=$('[data-sel-2-cc-total-price]');if(o&&tp){var d=day(q===2&&v?fmt(v.n):(tp.textContent||'').trim());if(d&&o.textContent!==d)o.textContent=d}[].forEach.call(document.querySelectorAll('[data-sp-cro264-renew],[data-sp-sub-renew]'),function(e){R.forEach(function(r){var w=q===2&&v?r[1]:r[0];if((e.textContent===r[0]||e.textContent===r[1])&&e.textContent!==w)e.textContent=w})})}function go(){var b=$('[data-sp-cro264]');if(b)b.addEventListener('click',function(e){var x=e.target&&e.target.closest&&e.target.closest('[data-sp-cro264-qty]');if(!x)return;q=+x.getAttribute('data-sp-cro264-qty')===2?2:1;sync()});new MutationObserver(sync).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['href']});document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('[data-sel-2-atc-btn]');if(a)link()},true);sync()}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();
  } catch (e) { console.warn('[announcement-110]', e); }
  try {
/* ---- inline script 66 ---- */
(function(){try{var P="/api/faq-event",W=window.matchMedia&&matchMedia("(min-width: 900px)").matches?"d":"m",seen={},opened={};function box(el){return el.closest?(el.closest("[data-sp241-questions]")?"buybox":el.closest(".sel-2-faq")?"faq":null):null}function ver(el){var s=el.closest(".sel-2-faq");return s&&s.getAttribute("data-faq-v")==="b"?"b":(document.querySelector('.sel-2-faq[data-faq-v="b"]')?"b":"a")}function send(o){try{o.p=location.pathname;o.w=W;fetch(P,{method:"POST",headers:{"content-type":"application/json"},credentials:"same-origin",keepalive:true,body:JSON.stringify(o)}).catch(function(){})}catch(e){}}function watch(el,b){if(!("IntersectionObserver" in window))return;var io=new IntersectionObserver(function(es){for(var i=0;i<es.length;i++){if(es[i].isIntersecting&&!seen[b]){seen[b]=Date.now();send({e:"seen",b:b,v:ver(el)});io.disconnect()}}});io.observe(el)}function go(){var c=document.querySelector(".sel-2-faq .sel-2-faq__columns");if(c)watch(c,"faq");var q=document.querySelector("[data-sp241-questions]");if(q)watch(q,"buybox");document.addEventListener("toggle",function(ev){try{var d=ev.target;if(!d||d.tagName!=="DETAILS"||!d.open)return;var b=box(d);if(!b)return;var t=d.querySelector(".sel-2-faq-item__question,.sp241-q__q");var q=t?(t.textContent||"").replace(/\s+/g," ").trim():"";if(!q)return;var root=b==="faq"?d.closest(".sel-2-faq"):d.closest("[data-sp241-questions]");var all=root?root.querySelectorAll("details"):[];var n=0;for(var i=0;i<all.length;i++){if(all[i]===d){n=i+1;break}}var k=b+"|"+q,f=!opened[k];opened[k]=1;var ms=seen[b]?Date.now()-seen[b]:null;var v=ver(d);send({e:"open",b:b,q:q,n:n,f:f?1:0,ms:ms,v:v});(window.dataLayer=window.dataLayer||[]).push({event:"faq_open",faq_question:q,faq_position:n,faq_version:v,faq_box:b,faq_first:f})}catch(e){}},true)}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go()}catch(e){}})()
  } catch (e) { console.warn('[announcement-110]', e); }
})();
