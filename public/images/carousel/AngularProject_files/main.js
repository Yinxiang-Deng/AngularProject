import { injectQuery as __vite__injectQuery } from "/@vite/client";import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/main.js");var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// src/main.ts
import { bootstrapApplication } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_platform-browser.js?v=00cb9d52";

// src/app/services/theme.ts
var theme_exports = {};
__export(theme_exports, {
  ThemeService: () => ThemeService
});
import { Injectable } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_core.js?v=00cb9d52";
import * as i0 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_core.js?v=00cb9d52";
var ThemeType;
(function(ThemeType2) {
  ThemeType2["dark"] = "dark";
  ThemeType2["default"] = "default";
})(ThemeType || (ThemeType = {}));
var ThemeService = class _ThemeService {
  currentTheme = ThemeType.default;
  constructor() {
  }
  reverseTheme(theme) {
    return theme === ThemeType.dark ? ThemeType.default : ThemeType.dark;
  }
  removeUnusedTheme(theme) {
    document.documentElement.classList.remove(theme);
    const removedThemeStyle = document.getElementById(theme);
    if (removedThemeStyle) {
      document.head.removeChild(removedThemeStyle);
    }
  }
  loadCss(href, id) {
    return new Promise((resolve, reject) => {
      const style = document.createElement("link");
      style.rel = "stylesheet";
      style.href = href;
      style.id = id;
      style.onload = resolve;
      style.onerror = reject;
      document.head.append(style);
    });
  }
  loadTheme(firstLoad = true) {
    const theme = this.currentTheme;
    if (firstLoad) {
      document.documentElement.classList.add(theme);
    }
    return new Promise((resolve, reject) => {
      this.loadCss(`${theme}.css`, theme).then((e) => {
        if (!firstLoad) {
          document.documentElement.classList.add(theme);
        }
        this.removeUnusedTheme(this.reverseTheme(theme));
        resolve(e);
      }, (e) => reject(e));
    });
  }
  toggleTheme() {
    this.currentTheme = this.reverseTheme(this.currentTheme);
    return this.loadTheme(false);
  }
  changeTolocalThem() {
    const localTheme = localStorage.getItem("theme");
    if (this.currentTheme !== localTheme) {
      this.toggleTheme();
    }
  }
  static \u0275fac = function ThemeService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ThemeService)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({ token: _ThemeService, factory: _ThemeService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ThemeService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/app.config.ts
import { APP_INITIALIZER, provideBrowserGlobalErrorListeners } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_core.js?v=00cb9d52";
import { provideRouter } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_router.js?v=00cb9d52";

// src/app/home/home.ts
import { Component as Component2, ViewChild } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_core.js?v=00cb9d52";
import { NzCarouselModule } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_carousel.js?v=00cb9d52";
import { NzButtonModule } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_button.js?v=00cb9d52";
import { NzSegmentedModule } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_segmented.js?v=00cb9d52";
import { NzGridModule } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_grid.js?v=00cb9d52";
import { FormsModule } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_forms.js?v=00cb9d52";
import { NzCardModule as NzCardModule2 } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_card.js?v=00cb9d52";
import { NzFlexModule as NzFlexModule2 } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_flex.js?v=00cb9d52";
import { NzIconModule as NzIconModule2 } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_icon.js?v=00cb9d52";

// src/app/component/card/card.ts
import { Component, EventEmitter, Input, Output } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_core.js?v=00cb9d52";
import { NzCardModule } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_card.js?v=00cb9d52";
import { NzFlexModule } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_flex.js?v=00cb9d52";
import { NzIconModule } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_icon.js?v=00cb9d52";
import * as i02 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_core.js?v=00cb9d52";
import * as i1 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_cdk_bidi.js?v=00cb9d52";
import * as i2 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_card.js?v=00cb9d52";
import * as i3 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_flex.js?v=00cb9d52";
import * as i4 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_icon.js?v=00cb9d52";
var _c0 = (a0, a1) => [a0, a1];
function Card_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "img", 5);
    i02.\u0275\u0275listener("click", function Card_ng_template_2_Template_img_click_0_listener() {
      i02.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.onClickCard());
    });
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275property("src", ctx_r1.couseObject.url, i02.\u0275\u0275sanitizeUrl);
  }
}
function Card_ng_template_4_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275element(0, "nz-icon", 6);
    i02.\u0275\u0275elementStart(1, "span");
    i02.\u0275\u0275text(2);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275element(3, "nz-icon", 7);
    i02.\u0275\u0275elementStart(4, "span");
    i02.\u0275\u0275text(5);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r1.couseObject.count);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(ctx_r1.couseObject.comments);
  }
}
function Card_ng_template_6_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "span");
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275styleProp("color", ctx_r1.couseObject.isFree ? "green" : "red");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate(ctx_r1.couseObject.isFree ? "\u514D\u8D39" : ctx_r1.couseObject.price);
  }
}
var Card = class _Card {
  couseObject = {};
  clickCard = new EventEmitter();
  count = 0;
  onClickCard() {
    this.clickCard.emit("this is a message from card component");
  }
  addCount() {
    this.count++;
    console.log(this.count);
  }
  static \u0275fac = function Card_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Card)();
  };
  static \u0275cmp = /* @__PURE__ */ i02.\u0275\u0275defineComponent({ type: _Card, selectors: [["app-card"]], inputs: { couseObject: "couseObject" }, outputs: { clickCard: "clickCard" }, decls: 8, vars: 6, consts: [["coverTemplate", ""], ["actionSetting", ""], ["actionEdit", ""], ["nzHoverable", "", 2, "width", "264px", 3, "nzCover", "nzActions"], [3, "nzTitle"], ["alt", "example", 3, "click", "src"], ["nzType", "usergroup-delete", "nzTheme", "outline"], ["nzType", "wechat", "nzTheme", "outline"]], template: function Card_Template(rf, ctx) {
    if (rf & 1) {
      i02.\u0275\u0275elementStart(0, "nz-card", 3);
      i02.\u0275\u0275element(1, "nz-card-meta", 4);
      i02.\u0275\u0275elementEnd();
      i02.\u0275\u0275template(2, Card_ng_template_2_Template, 1, 1, "ng-template", null, 0, i02.\u0275\u0275templateRefExtractor)(4, Card_ng_template_4_Template, 6, 2, "ng-template", null, 1, i02.\u0275\u0275templateRefExtractor)(6, Card_ng_template_6_Template, 2, 3, "ng-template", null, 2, i02.\u0275\u0275templateRefExtractor);
    }
    if (rf & 2) {
      const coverTemplate_r3 = i02.\u0275\u0275reference(3);
      const actionSetting_r4 = i02.\u0275\u0275reference(5);
      const actionEdit_r5 = i02.\u0275\u0275reference(7);
      i02.\u0275\u0275property("nzCover", coverTemplate_r3)("nzActions", i02.\u0275\u0275pureFunction2(3, _c0, actionSetting_r4, actionEdit_r5));
      i02.\u0275\u0275advance();
      i02.\u0275\u0275property("nzTitle", ctx.couseObject.name);
    }
  }, dependencies: [NzCardModule, i1.Dir, i2.NzCardComponent, i2.NzCardGridDirective, i2.NzCardMetaComponent, i2.NzCardTabComponent, NzFlexModule, i3.NzFlexDirective, NzIconModule, i4.NzIconDirective], styles: ["\nnz-card[_ngcontent-%COMP%] {\n  margin-top: 40px;\n}\n/*# sourceMappingURL=card.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassMetadata(Card, [{
    type: Component,
    args: [{ selector: "app-card", imports: [NzCardModule, NzFlexModule, NzIconModule], template: `<nz-card nzHoverable style="width:264px" [nzCover]="coverTemplate" [nzActions]="[actionSetting, actionEdit]">
  <nz-card-meta [nzTitle]="couseObject.name" />
</nz-card>
<ng-template #coverTemplate>
  <img alt="example" [src]="couseObject.url" (click)="onClickCard()"/>
</ng-template>

<ng-template #actionSetting>
  <nz-icon nzType="usergroup-delete" nzTheme="outline" />
  <span>{{couseObject.count}}</span>
  <nz-icon nzType="wechat" nzTheme="outline" />
  <span>{{couseObject.comments}}</span>
</ng-template>
<ng-template #actionEdit>
  <span [style.color]="couseObject.isFree?'green':'red'">{{couseObject.isFree?"\u514D\u8D39":couseObject.price}}</span>
</ng-template>
`, styles: ["/* src/app/component/card/card.less */\nnz-card {\n  margin-top: 40px;\n}\n/*# sourceMappingURL=card.css.map */\n"] }]
  }], null, { couseObject: [{
    type: Input
  }], clickCard: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassDebugInfo(Card, { className: "Card", filePath: "app/component/card/card.ts", lineNumber: 12 });
})();
(() => {
  const id = "app%2Fcomponent%2Fcard%2Fcard.ts%40Card";
  function Card_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i02.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i02.\u0275\u0275replaceMetadata(Card, m.default, [i02, i1, i2, i3, i4], [NzCardModule, NzFlexModule, NzIconModule, Component, Input, Output], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && Card_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && Card_HmrLoad(d.timestamp)));
})();

// src/app/home/home.ts
import * as i03 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_core.js?v=00cb9d52";
import * as i12 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_carousel.js?v=00cb9d52";
import * as i22 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_button.js?v=00cb9d52";
import * as i32 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_core_transition-patch.js?v=00cb9d52";
import * as i42 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_core_wave.js?v=00cb9d52";
import * as i5 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_segmented.js?v=00cb9d52";
import * as i6 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_grid.js?v=00cb9d52";
import * as i7 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_forms.js?v=00cb9d52";
import * as i8 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_cdk_bidi.js?v=00cb9d52";
import * as i9 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_card.js?v=00cb9d52";
import * as i10 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_flex.js?v=00cb9d52";
import * as i11 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_icon.js?v=00cb9d52";
function Home_For_2_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275elementStart(0, "div", 2);
    i03.\u0275\u0275element(1, "img", 11);
    i03.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    i03.\u0275\u0275advance();
    i03.\u0275\u0275property("src", item_r1.src, i03.\u0275\u0275sanitizeUrl);
  }
}
function Home_For_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = i03.\u0275\u0275getCurrentView();
    i03.\u0275\u0275elementStart(0, "button", 12);
    i03.\u0275\u0275listener("click", function Home_For_11_Template_button_click_0_listener() {
      const ctx_r2 = i03.\u0275\u0275restoreView(_r2);
      const item_r4 = ctx_r2.$implicit;
      const \u0275$index_20_r5 = ctx_r2.$index;
      const ctx_r5 = i03.\u0275\u0275nextContext();
      return i03.\u0275\u0275resetView(ctx_r5.handleSelect(\u0275$index_20_r5, item_r4.children));
    });
    i03.\u0275\u0275text(1);
    i03.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    const \u0275$index_20_r5 = ctx.$index;
    const ctx_r5 = i03.\u0275\u0275nextContext();
    i03.\u0275\u0275classMap(\u0275$index_20_r5 === ctx_r5.selectIndex ? "course-type bg" : "");
    i03.\u0275\u0275advance();
    i03.\u0275\u0275textInterpolate(item_r4.type);
  }
}
function Home_For_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = i03.\u0275\u0275getCurrentView();
    i03.\u0275\u0275elementStart(0, "app-card", 13, 0);
    i03.\u0275\u0275listener("clickCard", function Home_For_16_Template_app_card_clickCard_0_listener($event) {
      i03.\u0275\u0275restoreView(_r7);
      const ctx_r5 = i03.\u0275\u0275nextContext();
      return i03.\u0275\u0275resetView(ctx_r5.getOutput($event));
    });
    i03.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const course_r8 = ctx.$implicit;
    i03.\u0275\u0275property("couseObject", course_r8);
  }
}
var Home = class _Home {
  child;
  list = [
    { src: "images/carousel/IMG_1.PNG" },
    { src: "images/carousel/IMG_2.JPG" },
    { src: "images/carousel/IMG_3.JPG" },
    { src: "images/carousel/IMG_4.JPG" },
    { src: "images/carousel/IMG_5.jpg" },
    { src: "images/carousel/IMG_6.JPG" }
  ];
  courseList = [
    {
      type: "\u5168\u90E8\u8BFE\u7A0B",
      link: "/course/explore?filter%5Btype%5D=all&filter%5Bprice%5D=all&filter%5BcurrentLevelId%5D=all&orderBy=studentNum",
      children: [
        {
          name: "Unity\u6700\u5168\u6700\u5B8C\u6574\u7684\u96F6\u57FA\u7840\u5165\u95E8\u6559\u7A0B-Luna's Fantasy\uFF08\u9732\u5A1C\u7684\u5927\u5192\u9669\uFF09",
          url: "https://www.sikiedu.com/files/course/2023/08-02/142256046fe1999314.jpg",
          count: 17882,
          comments: 88,
          isFree: true
        },
        {
          name: "Unity\u7248\u690D\u7269\u5927\u6218\u50F5\u5C38\uFF1A\u6E38\u620F\u5236\u4F5C\u5B8C\u5168\u6307\u5357",
          url: "https://www.sikiedu.com/files/course/2023/12-22/1038113a58c4010564.png",
          count: 12841,
          comments: 20,
          isFree: true
        },
        {
          name: "\u5236\u4F5C\u4E00\u4E2A\u7B80\u5355\u7684RPG\u6E38\u620F-\u57FA\u4E8EUnity2023",
          url: "https://www.sikiedu.com/files/course/2023/12-15/150333596175964200.png",
          count: 10653,
          comments: 9,
          isFree: true
        },
        {
          name: "\u96F6\u57FA\u7840\u7CBE\u901AUnity\u6570\u5B57\u5B6A\u751F-\u667A\u6167\u57CE\u5E02\u7CFB\u7EDF-\u7B2C\u4E00\u5B63",
          url: "https://www.sikiedu.com/files/course/2024/08-26/153453d4bd2c886091.png",
          count: 4306,
          comments: 12,
          isFree: true
        }
      ]
    },
    {
      type: "Unity",
      link: "/classroom/5/introduction",
      children: [
        {
          name: "Unity\u6700\u5168\u6700\u5B8C\u6574\u7684\u96F6\u57FA\u7840\u5165\u95E8\u6559\u7A0B-Luna's Fantasy\uFF08\u9732\u5A1C\u7684\u5927\u5192\u9669\uFF09",
          url: "https://www.sikiedu.com/files/course/2023/08-02/142256046fe1999314.jpg",
          count: 17882,
          comments: 88,
          isFree: true
        },
        {
          name: "Unity\u7248\u690D\u7269\u5927\u6218\u50F5\u5C38\uFF1A\u6E38\u620F\u5236\u4F5C\u5B8C\u5168\u6307\u5357",
          url: "https://www.sikiedu.com/files/course/2023/12-22/1038113a58c4010564.png",
          count: 12841,
          comments: 20,
          isFree: true
        },
        {
          name: "\u4ECE\u96F6\u5F00\u59CB\u7684 AI\u7F16\u7A0B \u4E0E Unity/\u56E2\u7ED3\u5F15\u64CE 3D\u52A8\u4F5CACT\u6E38\u620F\u5F00\u53D1",
          url: "https://www.sikiedu.com/files/course/2026/04-14/15490404ca54367972.png",
          count: 31,
          comments: 0,
          isFree: true
        },
        {
          name: "\u96F6\u57FA\u7840\u7528Unity6.4\u505A\u51FA\u4E00\u6B3E2D\u50CF\u7D20RPG\uFF1F\u4FEF\u89C6\u89D2\u6E38\u620F\u5F00\u53D1\u901F\u6210",
          url: "https://www.sikiedu.com/files/course/2026/04-07/15101241670b823944.png",
          count: 54,
          comments: 1,
          isFree: true
        },
        {
          name: "\u96F6\u57FA\u7840 RPG \u89D2\u8272\u626E\u6F14\u6E38\u620F\u5F00\u53D1 - \u624B\u673A\u7535\u8111\u53CC\u7AEF - Unity6/\u56E2\u7ED3(\u8FDB\u9636\u7BC7)",
          url: "https://www.sikiedu.com/files/course/2026/03-13/194604c0b216350317.png",
          count: 0,
          comments: 0,
          isFree: false,
          price: 300
        }
      ]
    },
    {
      type: "\u865A\u5E7B",
      link: "/classroom/11/introduction",
      children: [
        {
          name: "\u865A\u5E7B5.3\u96F6\u57FA\u7840\u5165\u95E8\u89C6\u9891\u6559\u7A0B\uFF08\u84DD\u56FE\u7248\uFF09-\u5B87\u5B99\u6700\u7B80\u5355\u7CFB\u5217",
          url: "https://www.sikiedu.com/files/course/2024/03-18/09120773f40f783731.png",
          count: 5505,
          comments: 11,
          isFree: true
        },
        {
          name: "UE5.3 \u5982\u4F55\u4F7F\u7528\u865A\u5E7B5.3\u5F00\u53D1\u591A\u4EBA\u5EFA\u9020\u751F\u5B58\u6E38\u620F-\u7B2C\u4E09\u5B63",
          url: "https://www.sikiedu.com/files/course/2026/02-25/0957360a27df392561.png",
          count: 602,
          comments: 0,
          isFree: false,
          price: 300
        },
        {
          name: "\u865A\u5E7B5.7 \u96F6\u57FA\u7840\u7EAF\u65B0\u624B\u5165\u95E8\u6559\u7A0B",
          url: "https://www.sikiedu.com/files/course/2026/01-15/115525d20e9d549675.png",
          count: 541,
          comments: 1,
          isFree: true
        },
        {
          name: "UE5.3 \u865A\u5E7BC++\u300A\u6218\u795E\u300B\u52A8\u4F5CRPG\u6E38\u620F\u5F00\u53D1\u6559\u7A0B\u7B2C\u4E00\u5B63",
          url: "https://www.sikiedu.com/files/course/2025/08-21/212356c8211b912869.png",
          count: 315,
          comments: 0,
          isFree: true
        }
      ]
    },
    {
      type: "Cocos",
      link: "/classroom/20/introduction",
      children: [
        {
          name: "Cocos Creator3.8\u96F6\u57FA\u7840\u5C0F\u767D\u5165\u95E8\u6559\u7A0B",
          url: "https://www.sikiedu.com/files/course/2024/05-21/1202146e635a677592.png",
          count: 3403,
          comments: 5,
          isFree: true
        },
        {
          name: "Cocos Creator\u300C\u62E7\u87BA\u4E1D\u300D\u5C0F\u6E38\u620F\u96F6\u57FA\u7840\u5B9E\u6218-\u7B2C\u4E8C\u5B63",
          url: "https://www.sikiedu.com/files/course/2025/12-26/03175868486f390425.jpg",
          count: 0,
          comments: 0,
          isFree: false,
          price: 200
        },
        {
          name: "Cocos Creator\u300C\u62E7\u87BA\u4E1D\u300D\u5C0F\u6E38\u620F\u96F6\u57FA\u7840\u5B9E\u6218-\u7B2C\u4E00\u5B63",
          url: "https://www.sikiedu.com/files/course/2025/12-03/150515b6e979257072.png",
          count: 0,
          comments: 0,
          isFree: true
        },
        {
          name: "\u6253\u9020\u4F60\u7684\u300A\u80CC\u5305\u82F1\u96C4\u300B\uFF1ACocosCreator\u6E38\u620F\u5F00\u53D1\u5168\u6D41\u7A0B\u6559\u7A0B\uFF08\u57FA\u7840\u7BC7\uFF09",
          url: "https://www.sikiedu.com/files/course/2025/07-02/15434846b5b1068948.jpg",
          count: 0,
          comments: 0,
          isFree: true
        }
      ]
    }
  ];
  constructor() {
    console.log("constructor:" + this.child);
  }
  ngOnInit() {
    this.courseInfo = this.courseList[0].children;
    console.log("ngOnInit:" + this.child);
  }
  ngAfterViewInit() {
    console.log("ngAfterViewInit:" + this.child);
  }
  selectIndex = 0;
  options = ["\u63A8\u8350", "\u6700\u65B0", "\u6700\u70ED"];
  index = 0;
  courseInfo = [];
  handleSelect(idx, array) {
    this.selectIndex = idx;
    this.courseInfo = array;
  }
  getOutput(e) {
    console.log(e);
  }
  add() {
    this.child.addCount();
  }
  static \u0275fac = function Home_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Home)();
  };
  static \u0275cmp = /* @__PURE__ */ i03.\u0275\u0275defineComponent({ type: _Home, selectors: [["app-home"]], viewQuery: function Home_Query(rf, ctx) {
    if (rf & 1) {
      i03.\u0275\u0275viewQuery(Card, 5);
    }
    if (rf & 2) {
      let _t;
      i03.\u0275\u0275queryRefresh(_t = i03.\u0275\u0275loadQuery()) && (ctx.child = _t.first);
    }
  }, decls: 17, vars: 5, consts: [["child", ""], ["nzAutoPlay", ""], ["nz-carousel-content", ""], [1, "home-content"], [1, "text-center"], ["nz-row", "", 3, "nzGutter"], ["nz-col", "", 1, "gutter-row", 3, "nzSpan"], ["nz-button", "", "nzType", "text", 3, "class"], [3, "ngModelChange", "nzOptions", "ngModel"], ["nz-flex", "", "nzGap", "middle", "nzWrap", "wrap", 1, "btn-wrapper"], [3, "couseObject"], ["alt", "", 3, "src"], ["nz-button", "", "nzType", "text", 3, "click"], [3, "clickCard", "couseObject"]], template: function Home_Template(rf, ctx) {
    if (rf & 1) {
      i03.\u0275\u0275elementStart(0, "nz-carousel", 1);
      i03.\u0275\u0275repeaterCreate(1, Home_For_2_Template, 2, 1, "div", 2, i03.\u0275\u0275repeaterTrackByIdentity);
      i03.\u0275\u0275elementEnd();
      i03.\u0275\u0275elementStart(3, "div", 3)(4, "h2", 4);
      i03.\u0275\u0275text(5, "\u7F51\u6821\u8BFE\u7A0B");
      i03.\u0275\u0275elementEnd();
      i03.\u0275\u0275elementStart(6, "h4", 4);
      i03.\u0275\u0275text(7, "\u7CBE\u9009\u7F51\u6821\u8BFE\u7A0B\uFF0C\u6EE1\u8DB3\u4F60\u7684\u5B66\u4E60\u5174\u8DA3\u3002");
      i03.\u0275\u0275elementEnd();
      i03.\u0275\u0275elementStart(8, "div", 5)(9, "div", 6);
      i03.\u0275\u0275repeaterCreate(10, Home_For_11_Template, 2, 3, "button", 7, i03.\u0275\u0275repeaterTrackByIdentity);
      i03.\u0275\u0275elementEnd();
      i03.\u0275\u0275elementStart(12, "div", 6)(13, "nz-segmented", 8);
      i03.\u0275\u0275twoWayListener("ngModelChange", function Home_Template_nz_segmented_ngModelChange_13_listener($event) {
        i03.\u0275\u0275twoWayBindingSet(ctx.index, $event) || (ctx.index = $event);
        return $event;
      });
      i03.\u0275\u0275elementEnd()()();
      i03.\u0275\u0275elementStart(14, "div", 9);
      i03.\u0275\u0275repeaterCreate(15, Home_For_16_Template, 2, 1, "app-card", 10, i03.\u0275\u0275repeaterTrackByIdentity);
      i03.\u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      i03.\u0275\u0275advance();
      i03.\u0275\u0275repeater(ctx.list);
      i03.\u0275\u0275advance(7);
      i03.\u0275\u0275property("nzGutter", 16);
      i03.\u0275\u0275advance();
      i03.\u0275\u0275property("nzSpan", 18);
      i03.\u0275\u0275advance();
      i03.\u0275\u0275repeater(ctx.courseList);
      i03.\u0275\u0275advance(2);
      i03.\u0275\u0275property("nzSpan", 6);
      i03.\u0275\u0275advance();
      i03.\u0275\u0275property("nzOptions", ctx.options);
      i03.\u0275\u0275twoWayProperty("ngModel", ctx.index);
      i03.\u0275\u0275advance(2);
      i03.\u0275\u0275repeater(ctx.courseInfo);
    }
  }, dependencies: [NzCarouselModule, i12.NzCarouselComponent, i12.NzCarouselContentDirective, NzButtonModule, i22.NzButtonComponent, i32.\u0275NzTransitionPatchDirective, i42.NzWaveDirective, NzSegmentedModule, i5.NzSegmentedComponent, i5.NzSegmentedItemComponent, NzGridModule, i6.NzColDirective, i6.NzRowDirective, FormsModule, i7.\u0275NgNoValidate, i7.NgSelectOption, i7.\u0275NgSelectMultipleOption, i7.DefaultValueAccessor, i7.NumberValueAccessor, i7.RangeValueAccessor, i7.CheckboxControlValueAccessor, i7.SelectControlValueAccessor, i7.SelectMultipleControlValueAccessor, i7.RadioControlValueAccessor, i7.NgControlStatus, i7.NgControlStatusGroup, i7.RequiredValidator, i7.MinLengthValidator, i7.MaxLengthValidator, i7.PatternValidator, i7.CheckboxRequiredValidator, i7.EmailValidator, i7.MinValidator, i7.MaxValidator, i7.NgModel, i7.NgModelGroup, i7.NgForm, NzCardModule2, i8.Dir, i9.NzCardComponent, i9.NzCardGridDirective, i9.NzCardMetaComponent, i9.NzCardTabComponent, NzFlexModule2, i10.NzFlexDirective, NzIconModule2, i11.NzIconDirective, Card], styles: ["\nnz-carousel[_ngcontent-%COMP%]     .slick-dots {\n  bottom: 10px;\n}\n[nz-carousel-content][_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 400px;\n  object-fit: cover;\n}\n[_nghost-%COMP%]     .ant-carousel .slick-dots li button {\n  background-color: white;\n  opacity: 1;\n}\n[_nghost-%COMP%]     .ant-carousel .slick-dots li.slick-active button {\n  background-color: greenyellow;\n}\n.home-content[_ngcontent-%COMP%] {\n  margin: 30px 260px;\n}\n.home-content[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 24px;\n  margin-bottom: 10px;\n}\n.home-content[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 16px;\n  color: #919191;\n}\n.course-type[_ngcontent-%COMP%] {\n  color: white;\n}\n/*# sourceMappingURL=home.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassMetadata(Home, [{
    type: Component2,
    args: [{ selector: "app-home", imports: [NzCarouselModule, NzButtonModule, NzSegmentedModule, NzGridModule, FormsModule, NzCardModule2, NzFlexModule2, NzIconModule2, Card], template: `<nz-carousel nzAutoPlay>
  @for (item of list; track item) {
    <div nz-carousel-content>
      <img [src]="item.src" alt="">
    </div>
  }
</nz-carousel>

<div class="home-content">
  <h2 class="text-center">\u7F51\u6821\u8BFE\u7A0B</h2>
  <h4 class="text-center">\u7CBE\u9009\u7F51\u6821\u8BFE\u7A0B\uFF0C\u6EE1\u8DB3\u4F60\u7684\u5B66\u4E60\u5174\u8DA3\u3002</h4>
  <div nz-row [nzGutter]="16">
  <div nz-col class="gutter-row" [nzSpan]="18">
      @for (item of courseList; track item; let idx = $index) {
        <button nz-button nzType="text" [class]="idx===selectIndex ? 'course-type bg' : ''" (click)="handleSelect(idx, item.children)">{{item.type}}</button>
      }
  </div>
  <div nz-col class="gutter-row" [nzSpan]="6">
      <nz-segmented [nzOptions]="options" [(ngModel)]="index"/>
  </div>
</div>

  <div class="btn-wrapper" nz-flex nzGap="middle" nzWrap="wrap">
    <!-- <button (click)="add()"></button> -->
    @for (course of courseInfo; track course) {
      <app-card [couseObject]="course" (clickCard)="getOutput($event)" #child></app-card>
      }
  </div>
</div>
`, styles: ["/* src/app/home/home.less */\nnz-carousel ::ng-deep .slick-dots {\n  bottom: 10px;\n}\n[nz-carousel-content] img {\n  width: 100%;\n  height: 400px;\n  object-fit: cover;\n}\n:host ::ng-deep .ant-carousel .slick-dots li button {\n  background-color: white;\n  opacity: 1;\n}\n:host ::ng-deep .ant-carousel .slick-dots li.slick-active button {\n  background-color: greenyellow;\n}\n.home-content {\n  margin: 30px 260px;\n}\n.home-content h2 {\n  font-size: 24px;\n  margin-bottom: 10px;\n}\n.home-content h4 {\n  font-size: 16px;\n  color: #919191;\n}\n.course-type {\n  color: white;\n}\n/*# sourceMappingURL=home.css.map */\n"] }]
  }], () => [], { child: [{
    type: ViewChild,
    args: [Card]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassDebugInfo(Home, { className: "Home", filePath: "app/home/home.ts", lineNumber: 19 });
})();
(() => {
  const id = "app%2Fhome%2Fhome.ts%40Home";
  function Home_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i03.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i03.\u0275\u0275replaceMetadata(Home, m.default, [i03, i12, i22, i32, i42, i5, i6, i7, i8, i9, i10, i11], [Card, NzCarouselModule, NzButtonModule, NzSegmentedModule, NzGridModule, FormsModule, NzCardModule2, NzFlexModule2, NzIconModule2, Component2, ViewChild], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && Home_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && Home_HmrLoad(d.timestamp)));
})();

// src/app/not-found/not-found.ts
import { Component as Component3 } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_core.js?v=00cb9d52";
import { NzResultModule } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_result.js?v=00cb9d52";
import * as i04 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_core.js?v=00cb9d52";
import * as i13 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_result.js?v=00cb9d52";
var NotFound = class _NotFound {
  static \u0275fac = function NotFound_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NotFound)();
  };
  static \u0275cmp = /* @__PURE__ */ i04.\u0275\u0275defineComponent({ type: _NotFound, selectors: [["app-not-found"]], decls: 4, vars: 0, consts: [["nzStatus", "404", "nzTitle", "404", "nzSubTitle", "Sorry, the page you visited does not exist."], ["nz-result-extra", ""], ["nz-button", "", "nzType", "primary"]], template: function NotFound_Template(rf, ctx) {
    if (rf & 1) {
      i04.\u0275\u0275elementStart(0, "nz-result", 0)(1, "div", 1)(2, "button", 2);
      i04.\u0275\u0275text(3, "Back Home");
      i04.\u0275\u0275elementEnd()()();
    }
  }, dependencies: [NzResultModule, i13.NzResultComponent, i13.NzResultContentDirective, i13.NzResultExtraDirective, i13.NzResultIconDirective, i13.NzResultSubtitleDirective, i13.NzResultTitleDirective], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i04.\u0275setClassMetadata(NotFound, [{
    type: Component3,
    args: [{ selector: "app-not-found", imports: [NzResultModule], template: '    <nz-result nzStatus="404" nzTitle="404" nzSubTitle="Sorry, the page you visited does not exist.">\n      <div nz-result-extra>\n        <button nz-button nzType="primary">Back Home</button>\n      </div>\n    </nz-result>\n' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i04.\u0275setClassDebugInfo(NotFound, { className: "NotFound", filePath: "app/not-found/not-found.ts", lineNumber: 10 });
})();
(() => {
  const id = "app%2Fnot-found%2Fnot-found.ts%40NotFound";
  function NotFound_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i04.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i04.\u0275\u0275replaceMetadata(NotFound, m.default, [i04, i13], [NzResultModule, Component3], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && NotFound_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && NotFound_HmrLoad(d.timestamp)));
})();

// src/app/home/wx-aplan/wx-aplan.ts
import { Component as Component4 } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_core.js?v=00cb9d52";
import * as i05 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_core.js?v=00cb9d52";
import * as i14 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_router.js?v=00cb9d52";
var WxAplan = class _WxAplan {
  router;
  constructor(router) {
    this.router = router;
    this.router.params.subscribe((params) => {
      console.log(params.password);
    });
  }
  static \u0275fac = function WxAplan_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _WxAplan)(i05.\u0275\u0275directiveInject(i14.ActivatedRoute));
  };
  static \u0275cmp = /* @__PURE__ */ i05.\u0275\u0275defineComponent({ type: _WxAplan, selectors: [["app-wx-aplan"]], decls: 2, vars: 0, template: function WxAplan_Template(rf, ctx) {
    if (rf & 1) {
      i05.\u0275\u0275domElementStart(0, "p");
      i05.\u0275\u0275text(1, "wx-aplan works!");
      i05.\u0275\u0275domElementEnd();
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i05.\u0275setClassMetadata(WxAplan, [{
    type: Component4,
    args: [{ selector: "app-wx-aplan", imports: [], template: "<p>wx-aplan works!</p>\n" }]
  }], () => [{ type: i14.ActivatedRoute }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i05.\u0275setClassDebugInfo(WxAplan, { className: "WxAplan", filePath: "app/home/wx-aplan/wx-aplan.ts", lineNumber: 10 });
})();
(() => {
  const id = "app%2Fhome%2Fwx-aplan%2Fwx-aplan.ts%40WxAplan";
  function WxAplan_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i05.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i05.\u0275\u0275replaceMetadata(WxAplan, m.default, [i05, i14], [Component4], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && WxAplan_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && WxAplan_HmrLoad(d.timestamp)));
})();

// src/app/home/class/class.ts
import { Component as Component5 } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_core.js?v=00cb9d52";
import * as i06 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_core.js?v=00cb9d52";
import * as i15 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_router.js?v=00cb9d52";
var Class = class _Class {
  router;
  constructor(router) {
    this.router = router;
    this.router.params.subscribe((params) => {
      console.log(params);
    });
  }
  static \u0275fac = function Class_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Class)(i06.\u0275\u0275directiveInject(i15.ActivatedRoute));
  };
  static \u0275cmp = /* @__PURE__ */ i06.\u0275\u0275defineComponent({ type: _Class, selectors: [["app-class"]], decls: 2, vars: 0, template: function Class_Template(rf, ctx) {
    if (rf & 1) {
      i06.\u0275\u0275domElementStart(0, "p");
      i06.\u0275\u0275text(1, "class works!");
      i06.\u0275\u0275domElementEnd();
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i06.\u0275setClassMetadata(Class, [{
    type: Component5,
    args: [{ selector: "app-class", imports: [], template: "<p>class works!</p>\n" }]
  }], () => [{ type: i15.ActivatedRoute }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i06.\u0275setClassDebugInfo(Class, { className: "Class", filePath: "app/home/class/class.ts", lineNumber: 15 });
})();
(() => {
  const id = "app%2Fhome%2Fclass%2Fclass.ts%40Class";
  function Class_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i06.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i06.\u0275\u0275replaceMetadata(Class, m.default, [i06, i15], [Component5], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && Class_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && Class_HmrLoad(d.timestamp)));
})();

// src/app/home/plan/plan.ts
import { Component as Component6 } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_core.js?v=00cb9d52";
import { RouterModule } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_router.js?v=00cb9d52";
import * as i07 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_core.js?v=00cb9d52";
import * as i16 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_router.js?v=00cb9d52";
var Plan = class _Plan {
  router;
  constructor(router) {
    this.router = router;
    this.router.params.subscribe((params) => {
      console.log(params);
    });
  }
  static \u0275fac = function Plan_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Plan)(i07.\u0275\u0275directiveInject(i16.ActivatedRoute));
  };
  static \u0275cmp = /* @__PURE__ */ i07.\u0275\u0275defineComponent({ type: _Plan, selectors: [["app-plan"]], decls: 3, vars: 0, template: function Plan_Template(rf, ctx) {
    if (rf & 1) {
      i07.\u0275\u0275elementStart(0, "p");
      i07.\u0275\u0275text(1, "plan works!");
      i07.\u0275\u0275elementEnd();
      i07.\u0275\u0275element(2, "router-outlet");
    }
  }, dependencies: [RouterModule, i16.RouterOutlet, i16.RouterLink, i16.RouterLinkActive, i16.\u0275EmptyOutletComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i07.\u0275setClassMetadata(Plan, [{
    type: Component6,
    args: [{ selector: "app-plan", imports: [RouterModule], template: "<p>plan works!</p>\n<router-outlet></router-outlet>\n" }]
  }], () => [{ type: i16.ActivatedRoute }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i07.\u0275setClassDebugInfo(Plan, { className: "Plan", filePath: "app/home/plan/plan.ts", lineNumber: 10 });
})();
(() => {
  const id = "app%2Fhome%2Fplan%2Fplan.ts%40Plan";
  function Plan_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i07.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i07.\u0275\u0275replaceMetadata(Plan, m.default, [i07, i16], [RouterModule, Component6], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && Plan_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && Plan_HmrLoad(d.timestamp)));
})();

// src/app/home/class/introduction/introduction.ts
import { Component as Component7 } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_core.js?v=00cb9d52";
import * as i08 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_core.js?v=00cb9d52";
var Introduction = class _Introduction {
  static \u0275fac = function Introduction_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Introduction)();
  };
  static \u0275cmp = /* @__PURE__ */ i08.\u0275\u0275defineComponent({ type: _Introduction, selectors: [["app-introduction"]], decls: 2, vars: 0, template: function Introduction_Template(rf, ctx) {
    if (rf & 1) {
      i08.\u0275\u0275domElementStart(0, "p");
      i08.\u0275\u0275text(1, "introduction works!");
      i08.\u0275\u0275domElementEnd();
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i08.\u0275setClassMetadata(Introduction, [{
    type: Component7,
    args: [{ selector: "app-introduction", imports: [], template: "<p>introduction works!</p>\n" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i08.\u0275setClassDebugInfo(Introduction, { className: "Introduction", filePath: "app/home/class/introduction/introduction.ts", lineNumber: 9 });
})();
(() => {
  const id = "app%2Fhome%2Fclass%2Fintroduction%2Fintroduction.ts%40Introduction";
  function Introduction_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i08.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i08.\u0275\u0275replaceMetadata(Introduction, m.default, [i08], [Component7], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && Introduction_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && Introduction_HmrLoad(d.timestamp)));
})();

// src/app/app.routes.ts
var routes = [
  // 按顺序匹配，先匹配到的先采用
  { path: "", component: Home },
  { path: "wx-aplan", component: WxAplan },
  { path: "class", component: Class },
  {
    path: "plan/:id",
    component: Plan,
    children: [
      { path: "introduction", component: Introduction }
    ]
  },
  { path: "**", component: NotFound }
];

// src/app/app.config.ts
import { en_US, provideNzI18n } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_i18n.js?v=00cb9d52";
import { registerLocaleData } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_common.js?v=00cb9d52";
import en from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_common_locales_en.js?v=00cb9d52";
import { provideNzIcons } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_icon.js?v=00cb9d52";
import { UsergroupDeleteOutline, WechatOutline } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@ant-design_icons-angular_icons.js?v=00cb9d52";
registerLocaleData(en);
function loadTheme(themeService) {
  return () => themeService.changeTolocalThem();
}
var icons = [UsergroupDeleteOutline, WechatOutline];
var appConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideNzI18n(en_US),
    provideNzIcons(icons),
    {
      provide: APP_INITIALIZER,
      useFactory: loadTheme,
      deps: [ThemeService],
      multi: true
    }
  ]
};

// src/app/app.ts
import { Component as Component12, signal as signal2 } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_core.js?v=00cb9d52";
import { RouterOutlet as RouterOutlet3 } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_router.js?v=00cb9d52";

// src/app/examples/greeting/greeting.component.ts
import { Component as Component8, Input as Input2, Output as Output2, EventEmitter as EventEmitter2, signal, computed } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_core.js?v=00cb9d52";
import { CommonModule } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_common.js?v=00cb9d52";
import * as i09 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_core.js?v=00cb9d52";
import * as i17 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_common.js?v=00cb9d52";
var _forTrack0 = ($index, $item) => $item.id;
function GreetingComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    i09.\u0275\u0275elementStart(0, "p", 2);
    i09.\u0275\u0275text(1, " \u4F60\u597D\uFF0C");
    i09.\u0275\u0275elementStart(2, "strong");
    i09.\u0275\u0275text(3);
    i09.\u0275\u0275elementEnd();
    i09.\u0275\u0275text(4, "\uFF01\u6B22\u8FCE\u6765\u5230 Angular \u4E16\u754C\uFF01 ");
    i09.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = i09.\u0275\u0275nextContext();
    i09.\u0275\u0275advance(3);
    i09.\u0275\u0275textInterpolate(ctx_r0.displayName());
  }
}
function GreetingComponent_Conditional_11_For_2_Template(rf, ctx) {
  if (rf & 1) {
    i09.\u0275\u0275elementStart(0, "li");
    i09.\u0275\u0275text(1);
    i09.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const greeting_r2 = ctx.$implicit;
    i09.\u0275\u0275advance();
    i09.\u0275\u0275textInterpolate2("", greeting_r2.text, " - ", greeting_r2.time);
  }
}
function GreetingComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    i09.\u0275\u0275elementStart(0, "ul", 6);
    i09.\u0275\u0275repeaterCreate(1, GreetingComponent_Conditional_11_For_2_Template, 2, 2, "li", null, _forTrack0);
    i09.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = i09.\u0275\u0275nextContext();
    i09.\u0275\u0275advance();
    i09.\u0275\u0275repeater(ctx_r0.greetings());
  }
}
var GreetingComponent = class _GreetingComponent {
  /**
   * @Input() - 输入属性
   * -------------------
   * 允许父组件向子组件传递数据
   *
   * 使用方式:
   * <app-greeting [userName]="'张三'" [cardTitle]="'欢迎页面'"></app-greeting>
   *
   * Angular 17+ 推荐使用 signal 作为输入
   */
  set userName(value) {
    this._userName.set(value);
  }
  set cardTitle(value) {
    this._cardTitle.set(value);
  }
  /**
   * @Output() - 输出属性
   * --------------------
   * 允许子组件向父组件发送事件
   *
   * 使用方式:
   * <app-greeting (greetingSent)="onGreeting($event)"></app-greeting>
   */
  greetingSent = new EventEmitter2();
  // 内部状态使用 signals（Angular 16+ 响应式原语）
  _userName = signal("\u8BBF\u5BA2", ...ngDevMode ? [{ debugName: "_userName" }] : (
    /* istanbul ignore next */
    []
  ));
  _cardTitle = signal("\u95EE\u5019\u7EC4\u4EF6\u793A\u4F8B", ...ngDevMode ? [{ debugName: "_cardTitle" }] : (
    /* istanbul ignore next */
    []
  ));
  // 公开的只读 signals 供模板使用
  displayName = this._userName.asReadonly();
  displayTitle = this._cardTitle.asReadonly();
  // 组件内部状态
  showMessage = signal(true, ...ngDevMode ? [{ debugName: "showMessage" }] : (
    /* istanbul ignore next */
    []
  ));
  greetings = signal([], ...ngDevMode ? [{ debugName: "greetings" }] : (
    /* istanbul ignore next */
    []
  ));
  greetingId = 0;
  /**
   * computed() - 计算信号
   * ---------------------
   * 基于其他信号自动计算的派生值
   * 当依赖的信号变化时自动更新
   */
  messageLength = computed(() => {
    const message = `\u4F60\u597D\uFF0C${this.displayName()}\uFF01\u6B22\u8FCE\u6765\u5230 Angular \u4E16\u754C\uFF01`;
    return message.length;
  }, ...ngDevMode ? [{ debugName: "messageLength" }] : (
    /* istanbul ignore next */
    []
  ));
  /**
   * 组件方法
   * --------
   * 处理用户交互和业务逻辑
   */
  toggleMessage() {
    this.showMessage.update((value) => !value);
  }
  sayHello() {
    const greeting = {
      id: ++this.greetingId,
      text: `\u5411 ${this.displayName()} \u95EE\u597D`,
      time: (/* @__PURE__ */ new Date()).toLocaleTimeString()
    };
    this.greetings.update((list) => [...list, greeting]);
    this.greetingSent.emit(greeting.text);
  }
  static \u0275fac = function GreetingComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GreetingComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ i09.\u0275\u0275defineComponent({ type: _GreetingComponent, selectors: [["app-greeting"]], inputs: { userName: "userName", cardTitle: "cardTitle" }, outputs: { greetingSent: "greetingSent" }, decls: 12, vars: 5, consts: [[1, "greeting-card"], [1, "greeting-title"], [1, "greeting-message"], [1, "greeting-info"], [1, "button-group"], [3, "click"], [1, "greetings-list"]], template: function GreetingComponent_Template(rf, ctx) {
    if (rf & 1) {
      i09.\u0275\u0275elementStart(0, "div", 0)(1, "h2", 1);
      i09.\u0275\u0275text(2);
      i09.\u0275\u0275elementEnd();
      i09.\u0275\u0275conditionalCreate(3, GreetingComponent_Conditional_3_Template, 5, 1, "p", 2);
      i09.\u0275\u0275elementStart(4, "p", 3);
      i09.\u0275\u0275text(5);
      i09.\u0275\u0275elementEnd();
      i09.\u0275\u0275elementStart(6, "div", 4)(7, "button", 5);
      i09.\u0275\u0275listener("click", function GreetingComponent_Template_button_click_7_listener() {
        return ctx.toggleMessage();
      });
      i09.\u0275\u0275text(8);
      i09.\u0275\u0275elementEnd();
      i09.\u0275\u0275elementStart(9, "button", 5);
      i09.\u0275\u0275listener("click", function GreetingComponent_Template_button_click_9_listener() {
        return ctx.sayHello();
      });
      i09.\u0275\u0275text(10, "\u53D1\u9001\u95EE\u5019");
      i09.\u0275\u0275elementEnd()();
      i09.\u0275\u0275conditionalCreate(11, GreetingComponent_Conditional_11_Template, 3, 0, "ul", 6);
      i09.\u0275\u0275elementEnd();
    }
    if (rf & 2) {
      i09.\u0275\u0275advance(2);
      i09.\u0275\u0275textInterpolate(ctx.displayTitle());
      i09.\u0275\u0275advance();
      i09.\u0275\u0275conditional(ctx.showMessage() ? 3 : -1);
      i09.\u0275\u0275advance(2);
      i09.\u0275\u0275textInterpolate1(" \u6D88\u606F\u957F\u5EA6: ", ctx.messageLength(), " \u4E2A\u5B57\u7B26 ");
      i09.\u0275\u0275advance(3);
      i09.\u0275\u0275textInterpolate1(" ", ctx.showMessage() ? "\u9690\u85CF" : "\u663E\u793A", "\u6D88\u606F ");
      i09.\u0275\u0275advance(3);
      i09.\u0275\u0275conditional(ctx.greetings().length > 0 ? 11 : -1);
    }
  }, dependencies: [CommonModule, i17.NgClass, i17.NgComponentOutlet, i17.NgForOf, i17.NgIf, i17.NgTemplateOutlet, i17.NgStyle, i17.NgSwitch, i17.NgSwitchCase, i17.NgSwitchDefault, i17.NgPlural, i17.NgPluralCase, i17.AsyncPipe, i17.UpperCasePipe, i17.LowerCasePipe, i17.JsonPipe, i17.SlicePipe, i17.DecimalPipe, i17.PercentPipe, i17.TitleCasePipe, i17.CurrencyPipe, i17.DatePipe, i17.I18nPluralPipe, i17.I18nSelectPipe, i17.KeyValuePipe], styles: ["\n.greeting-card[_ngcontent-%COMP%] {\n  border: 2px solid #7702ff;\n  border-radius: 12px;\n  padding: 20px;\n  margin: 16px;\n  background:\n    linear-gradient(\n      135deg,\n      #f5f7fa 0%,\n      #c3cfe2 100%);\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n}\n.greeting-title[_ngcontent-%COMP%] {\n  color: #7702ff;\n  margin-bottom: 16px;\n  font-size: 1.5rem;\n}\n.greeting-message[_ngcontent-%COMP%] {\n  color: #333;\n  font-size: 1.1rem;\n  padding: 10px;\n  background-color: rgba(255, 255, 255, 0.7);\n  border-radius: 8px;\n}\n.greeting-info[_ngcontent-%COMP%] {\n  color: #666;\n  font-size: 0.9rem;\n  margin-top: 10px;\n}\n.button-group[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  margin-top: 16px;\n}\nbutton[_ngcontent-%COMP%] {\n  padding: 10px 20px;\n  border: none;\n  border-radius: 6px;\n  background-color: #7702ff;\n  color: white;\n  cursor: pointer;\n  font-size: 1rem;\n  transition: background-color 0.3s ease;\n}\nbutton[_ngcontent-%COMP%]:hover {\n  background-color: #5c01cc;\n}\n.greetings-list[_ngcontent-%COMP%] {\n  margin-top: 16px;\n  padding: 10px;\n  background-color: rgba(255, 255, 255, 0.9);\n  border-radius: 8px;\n  list-style-type: none;\n}\n.greetings-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  padding: 8px;\n  border-bottom: 1px solid #eee;\n}\n.greetings-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n/*# sourceMappingURL=greeting.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i09.\u0275setClassMetadata(GreetingComponent, [{
    type: Component8,
    args: [{ selector: "app-greeting", standalone: true, imports: [CommonModule], template: `
    <div class="greeting-card">
      <h2 class="greeting-title">{{ displayTitle() }}</h2>
      
      <!-- \u4F7F\u7528 @if \u63A7\u5236\u6D41\uFF08Angular 17+\uFF09 -->
      @if (showMessage()) {
        <p class="greeting-message">
          \u4F60\u597D\uFF0C<strong>{{ displayName() }}</strong>\uFF01\u6B22\u8FCE\u6765\u5230 Angular \u4E16\u754C\uFF01
        </p>
      }
      
      <!-- \u4F7F\u7528\u8BA1\u7B97\u4FE1\u53F7 -->
      <p class="greeting-info">
        \u6D88\u606F\u957F\u5EA6: {{ messageLength() }} \u4E2A\u5B57\u7B26
      </p>
      
      <!-- \u4E8B\u4EF6\u7ED1\u5B9A\u793A\u4F8B -->
      <div class="button-group">
        <button (click)="toggleMessage()">
          {{ showMessage() ? '\u9690\u85CF' : '\u663E\u793A' }}\u6D88\u606F
        </button>
        <button (click)="sayHello()">\u53D1\u9001\u95EE\u5019</button>
      </div>
      
      <!-- @for \u5FAA\u73AF\u793A\u4F8B\uFF08Angular 17+\uFF09 -->
      @if (greetings().length > 0) {
        <ul class="greetings-list">
          @for (greeting of greetings(); track greeting.id) {
            <li>{{ greeting.text }} - {{ greeting.time }}</li>
          }
        </ul>
      }
    </div>
  `, styles: ["/* angular:styles/component:css;6cfe10f653551cd641710e621958bb5accc2ec3006243578cf6ea968eba09788;/Users/I529775/gitRepos/FE/AngularProject/src/app/examples/greeting/greeting.component.ts */\n.greeting-card {\n  border: 2px solid #7702ff;\n  border-radius: 12px;\n  padding: 20px;\n  margin: 16px;\n  background:\n    linear-gradient(\n      135deg,\n      #f5f7fa 0%,\n      #c3cfe2 100%);\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n}\n.greeting-title {\n  color: #7702ff;\n  margin-bottom: 16px;\n  font-size: 1.5rem;\n}\n.greeting-message {\n  color: #333;\n  font-size: 1.1rem;\n  padding: 10px;\n  background-color: rgba(255, 255, 255, 0.7);\n  border-radius: 8px;\n}\n.greeting-info {\n  color: #666;\n  font-size: 0.9rem;\n  margin-top: 10px;\n}\n.button-group {\n  display: flex;\n  gap: 10px;\n  margin-top: 16px;\n}\nbutton {\n  padding: 10px 20px;\n  border: none;\n  border-radius: 6px;\n  background-color: #7702ff;\n  color: white;\n  cursor: pointer;\n  font-size: 1rem;\n  transition: background-color 0.3s ease;\n}\nbutton:hover {\n  background-color: #5c01cc;\n}\n.greetings-list {\n  margin-top: 16px;\n  padding: 10px;\n  background-color: rgba(255, 255, 255, 0.9);\n  border-radius: 8px;\n  list-style-type: none;\n}\n.greetings-list li {\n  padding: 8px;\n  border-bottom: 1px solid #eee;\n}\n.greetings-list li:last-child {\n  border-bottom: none;\n}\n/*# sourceMappingURL=greeting.component.css.map */\n"] }]
  }], null, { userName: [{
    type: Input2
  }], cardTitle: [{
    type: Input2
  }], greetingSent: [{
    type: Output2
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i09.\u0275setClassDebugInfo(GreetingComponent, { className: "GreetingComponent", filePath: "app/examples/greeting/greeting.component.ts", lineNumber: 200 });
})();
(() => {
  const id = "app%2Fexamples%2Fgreeting%2Fgreeting.component.ts%40GreetingComponent";
  function GreetingComponent_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i09.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i09.\u0275\u0275replaceMetadata(GreetingComponent, m.default, [i09, i17], [CommonModule, Component8, Input2, Output2], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && GreetingComponent_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && GreetingComponent_HmrLoad(d.timestamp)));
})();

// src/app/layout/footer/footer.ts
import { Component as Component9 } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_core.js?v=00cb9d52";
import * as i010 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_core.js?v=00cb9d52";
var Footer = class _Footer {
  date = /* @__PURE__ */ new Date();
  static \u0275fac = function Footer_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Footer)();
  };
  static \u0275cmp = /* @__PURE__ */ i010.\u0275\u0275defineComponent({ type: _Footer, selectors: [["app-footer"]], decls: 1, vars: 1, template: function Footer_Template(rf, ctx) {
    if (rf & 1) {
      i010.\u0275\u0275text(0);
    }
    if (rf & 2) {
      i010.\u0275\u0275textInterpolate1(" Ant Design \xA9", ctx.date.getFullYear(), " Implement By Angular\n");
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i010.\u0275setClassMetadata(Footer, [{
    type: Component9,
    args: [{ selector: "app-footer", imports: [], template: '<!-- \u4F7F\u7528<ng-content>\u53EF\u4EE5\u628Alayout.html\u91CC\u9762\u5BF9\u5E94\u5230 <app-footer>\u7684\u5185\u5BB9\u6295\u5C04\u8FC7\u6765\uFF0C\u53C2\u89C1layour.html-->\n<!-- <ng-content></ng-content> -->\n\n<!-- \u6295\u5C04\u591A\u4E2A\u7684\u65F6\u5019\uFF0C\u53EF\u4EE5\u6DFB\u52A0selector\u5E76\u5728 <app-footer>\u4E2D\u6709\u5BF9\u5E94\u7684\u503C,\uFF0C\u53C2\u89C1layour.html-->\n<!-- <ng-content select="#selector1"></ng-content>\n<ng-content select="#selector2"></ng-content>\n<ng-content select="#selector3"></ng-content> -->\n\nAnt Design \xA9{{ date.getFullYear() }} Implement By Angular\n' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i010.\u0275setClassDebugInfo(Footer, { className: "Footer", filePath: "app/layout/footer/footer.ts", lineNumber: 9 });
})();
(() => {
  const id = "app%2Flayout%2Ffooter%2Ffooter.ts%40Footer";
  function Footer_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i010.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i010.\u0275\u0275replaceMetadata(Footer, m.default, [i010], [Component9], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && Footer_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && Footer_HmrLoad(d.timestamp)));
})();

// src/app/layout/layout.ts
import { Component as Component11 } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_core.js?v=00cb9d52";

// src/app/layout/header/header.ts
import { Component as Component10 } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_core.js?v=00cb9d52";
import { NzDropdownModule } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_dropdown.js?v=00cb9d52";
import { NzIconModule as NzIconModule3 } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_icon.js?v=00cb9d52";
import { NzAvatarModule } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_avatar.js?v=00cb9d52";
import { RouterModule as RouterModule2 } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_router.js?v=00cb9d52";
import * as i011 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_core.js?v=00cb9d52";
import * as i23 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_router.js?v=00cb9d52";
import * as i33 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_menu.js?v=00cb9d52";
import * as i43 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_dropdown.js?v=00cb9d52";
import * as i52 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_icon.js?v=00cb9d52";
import * as i62 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_avatar.js?v=00cb9d52";
var _c02 = () => ({ name: "class", type: "pw4all" });
var _c1 = () => ({ exact: true });
var _forTrack02 = ($index, $item) => $item.name;
function Header_For_3_Conditional_0_For_7_Template(rf, ctx) {
  if (rf & 1) {
    i011.\u0275\u0275elementStart(0, "li", 10);
    i011.\u0275\u0275text(1);
    i011.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const subItem_r1 = ctx.$implicit;
    i011.\u0275\u0275property("routerLink", subItem_r1.link)("queryParams", i011.\u0275\u0275pureFunction0(3, _c02));
    i011.\u0275\u0275advance();
    i011.\u0275\u0275textInterpolate(subItem_r1.name);
  }
}
function Header_For_3_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    i011.\u0275\u0275elementStart(0, "a", 8);
    i011.\u0275\u0275text(1);
    i011.\u0275\u0275element(2, "nz-icon", 9);
    i011.\u0275\u0275elementEnd();
    i011.\u0275\u0275elementStart(3, "nz-dropdown-menu", null, 1)(5, "ul", 5);
    i011.\u0275\u0275repeaterCreate(6, Header_For_3_Conditional_0_For_7_Template, 2, 4, "li", 10, _forTrack02);
    i011.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const menu_r2 = i011.\u0275\u0275reference(4);
    const item_r3 = i011.\u0275\u0275nextContext().$implicit;
    i011.\u0275\u0275property("nzDropdownMenu", menu_r2)("routerLink", item_r3.link);
    i011.\u0275\u0275advance();
    i011.\u0275\u0275textInterpolate1(" ", item_r3.name, " ");
    i011.\u0275\u0275advance(5);
    i011.\u0275\u0275repeater(item_r3.list);
  }
}
function Header_For_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    i011.\u0275\u0275elementStart(0, "a", 7);
    i011.\u0275\u0275text(1);
    i011.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = i011.\u0275\u0275nextContext().$implicit;
    i011.\u0275\u0275property("routerLink", item_r3.link)("routerLinkActiveOptions", i011.\u0275\u0275pureFunction0(3, _c1));
    i011.\u0275\u0275advance();
    i011.\u0275\u0275textInterpolate(item_r3.name);
  }
}
function Header_For_3_Template(rf, ctx) {
  if (rf & 1) {
    i011.\u0275\u0275conditionalCreate(0, Header_For_3_Conditional_0_Template, 8, 3)(1, Header_For_3_Conditional_1_Template, 2, 4, "a", 7);
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    i011.\u0275\u0275conditional(item_r3.list ? 0 : 1);
  }
}
var Header = class _Header {
  themeService;
  router;
  menuList = [
    { name: "\u9996\u9875", link: "" },
    {
      name: "\u5168\u90E8\u8BFE\u7A0B",
      link: "/course/explore"
    },
    {
      name: "Unity",
      link: "/classroom/5/introduction"
    },
    {
      name: "\u865A\u5E7B",
      link: "/classroom/11/introduction"
    },
    {
      name: "Cocos",
      link: "/classroom/20/introduction"
    },
    {
      name: "Godot",
      link: "/course/explore/godot"
    },
    {
      name: "Java",
      link: "/classroom/13/introduction"
    },
    {
      name: "Python AI",
      link: "/classroom/14/introduction"
    },
    {
      name: "\u5355\u5356\u8BFE",
      link: "/course/explore/dmk"
    },
    {
      name: "\u5176\u4ED6",
      link: "/for-else",
      list: [
        { name: "\u5FAE\u4FE1Aplan", link: "/wx-aplan" },
        { name: "\u5FAE\u4FE1Aplan class", link: "/class" },
        { name: "\u5FAE\u4FE1Aplan plan1", link: "/plan/1/introduction" },
        { name: "\u5FAE\u4FE1Aplan plan2", link: "/plan/2/introduction" },
        { name: "\u72EC\u7ACB\u6E38\u620F", link: "/course/explore/indie" },
        { name: "\u6E38\u620F\u7F8E\u672F", link: "/course/explore/art" },
        { name: "\u524D\u7AEF", link: "/course/explore/frontend" },
        { name: "Linux\u8FD0\u7EF4", link: "/course/explore/linux" },
        { name: "\u5927\u6570\u636E", link: "/course/explore/bigdata" }
      ]
    }
  ];
  // 要使用 `ngOnInit` 生命周期钩子，组件需要实现 `OnInit` 接口
  ngOnInit() {
    document.cookie = "username=yinxiang";
    sessionStorage.setItem("theme", "dark  ");
  }
  constructor(themeService, router) {
    this.themeService = themeService;
    this.router = router;
  }
  changeTheme(theme) {
    localStorage.setItem("theme", theme);
    this.themeService.changeTolocalThem();
  }
  navigateToLink(link) {
    this.router.navigate([link], { queryParams: { password: "pw4all" } });
  }
  static \u0275fac = function Header_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Header)(i011.\u0275\u0275directiveInject(ThemeService), i011.\u0275\u0275directiveInject(i23.Router));
  };
  static \u0275cmp = /* @__PURE__ */ i011.\u0275\u0275defineComponent({ type: _Header, selectors: [["app-header"]], decls: 12, vars: 2, consts: [["theme", "nzDropdownMenu"], ["menu", "nzDropdownMenu"], ["href", "https://www.sikiedu.com/", "target", "_blank"], ["src", "/images/logo.png", "alt", "logo", 1, "header-logo"], ["nz-dropdown", "", "nzSrc", "//zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png", 1, "header-theme", 3, "nzSize", "nzDropdownMenu"], ["nz-menu", "", "nzSelectable", ""], ["nz-menu-item", "", 3, "click"], ["routerLinkActive", "router-link-active", 1, "menu-title", 3, "routerLink", "routerLinkActiveOptions"], ["nz-dropdown", "", "routerLinkActive", "router-link-active", 1, "menu-title", 3, "nzDropdownMenu", "routerLink"], ["nzType", "caret-down", "nzTheme", "outline"], ["nz-menu-item", "", "routerLinkActive", "router-link-active", 3, "routerLink", "queryParams"]], template: function Header_Template(rf, ctx) {
    if (rf & 1) {
      i011.\u0275\u0275elementStart(0, "a", 2);
      i011.\u0275\u0275element(1, "img", 3);
      i011.\u0275\u0275elementEnd();
      i011.\u0275\u0275repeaterCreate(2, Header_For_3_Template, 2, 1, null, null, _forTrack02);
      i011.\u0275\u0275element(4, "nz-avatar", 4);
      i011.\u0275\u0275elementStart(5, "nz-dropdown-menu", null, 0)(7, "ul", 5)(8, "li", 6);
      i011.\u0275\u0275listener("click", function Header_Template_li_click_8_listener() {
        return ctx.changeTheme("default");
      });
      i011.\u0275\u0275text(9, "default theme");
      i011.\u0275\u0275elementEnd();
      i011.\u0275\u0275elementStart(10, "li", 6);
      i011.\u0275\u0275listener("click", function Header_Template_li_click_10_listener() {
        return ctx.changeTheme("dark");
      });
      i011.\u0275\u0275text(11, "dark theme");
      i011.\u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      const theme_r4 = i011.\u0275\u0275reference(6);
      i011.\u0275\u0275advance(2);
      i011.\u0275\u0275repeater(ctx.menuList);
      i011.\u0275\u0275advance(2);
      i011.\u0275\u0275property("nzSize", 40)("nzDropdownMenu", theme_r4);
    }
  }, dependencies: [NzDropdownModule, i33.NzMenuDirective, i33.NzMenuItemComponent, i33.NzSubMenuComponent, i33.NzMenuDividerDirective, i33.NzMenuGroupComponent, i43.NzDropdownDirective, i43.NzDropdownADirective, i43.NzDropdownMenuComponent, NzIconModule3, i52.NzIconDirective, NzAvatarModule, i62.NzAvatarComponent, i62.NzAvatarGroupComponent, RouterModule2, i23.RouterOutlet, i23.RouterLink, i23.RouterLinkActive, i23.\u0275EmptyOutletComponent], styles: ["\n.menu-title[_ngcontent-%COMP%] {\n  padding: 22px 20px 20px;\n  font-size: 14px;\n  line-height: 1;\n  background: none;\n  color: #c1c1c1;\n  transition: all 0.3s ease;\n}\n.header-logo[_ngcontent-%COMP%] {\n  height: 50px;\n  width: auto;\n}\n.header-theme[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 10px;\n  right: 20px;\n}\n.router-link-active[_ngcontent-%COMP%] {\n  color: #1890ff;\n  font-weight: bold;\n  border-bottom: 2px solid #1890ff;\n}\n/*# sourceMappingURL=header.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i011.\u0275setClassMetadata(Header, [{
    type: Component10,
    args: [{ selector: "app-header", imports: [NzDropdownModule, NzIconModule3, NzAvatarModule, RouterModule2], template: `<!-- <a nz-dropdown [nzDropdownMenu]="menu">
  \u9996\u9875
</a>
<a nz-dropdown [nzDropdownMenu]="menu">
  \u5168\u90E8\u8BFE\u7A0B
</a>
<nz-dropdown-menu #menu="nzDropdownMenu">
  <ul nz-menu nzSelectable>
    <li nz-menu-item>1st menu item</li>
    <li nz-menu-item>2nd menu item</li>
    <li nz-menu-item>3rd menu item</li>
    <li nz-menu-item nzDanger>4th danger item</li>
  </ul>
</nz-dropdown-menu> -->

<!-- \u65E7\u5199\u6CD5 (deprecated)
<ng-container *ngFor="let item of menuList">
  <a nz-dropdown [nzDropdownMenu]="menu" *ngIf="item.list else onlyShowItemName">
    {{item.name}}
  </a>
  <nz-dropdown-menu #menu="nzDropdownMenu">
    <ul nz-menu nzSelectable>
      <li nz-menu-item *ngFor="let subItem of item.list">
        {{subItem.name}}
      </li>
    </ul>
  </nz-dropdown-menu>

  <ng-template #onlyShowItemName>
    <a>{{item.name}}</a>
  </ng-template>
</ng-container>
-->

<!-- \u65B0\u5199\u6CD5 @for/@if -->
 <a href="https://www.sikiedu.com/" target="_blank">
  <img class="header-logo" src="/images/logo.png" alt="logo">
 </a>
@for (item of menuList; track item.name) {
  @if (item.list) {
    <!-- \u7528routerLink \u8FDB\u884C\u8DEF\u7531\u8DF3\u8F6C-->
     <!-- __\u81EA\u52A8\u6DFB\u52A0 CSS \u7C7B__\uFF1A\u5F53\u94FE\u63A5\u5BF9\u5E94\u7684\u8DEF\u7531\u5904\u4E8E\u6FC0\u6D3B\u72B6\u6001\u65F6\uFF0CAngular \u4F1A\u81EA\u52A8\u5C06 \`router-link-active\` \u8FD9\u4E2A CSS \u7C7B\u6DFB\u52A0\u5230\u8BE5\u5143\u7D20\u4E0A -->
    <a nz-dropdown [nzDropdownMenu]="menu" class="menu-title" [routerLink]="item.link" routerLinkActive="router-link-active">
      {{item.name}}
      <nz-icon nzType="caret-down" nzTheme="outline" />
    </a>
    <nz-dropdown-menu #menu="nzDropdownMenu">
      <ul nz-menu nzSelectable>
        @for (subItem of item.list; track subItem.name) {
          <!-- routerLink \u65B9\u5F0F -->
          <li nz-menu-item [routerLink]="subItem.link" routerLinkActive="router-link-active" [queryParams]="{name:'class', type:'pw4all'}">{{subItem.name}}</li>

          <!-- \u51FD\u6570\u8C03\u7528\u65B9\u5F0F -->
          <!-- <li nz-menu-item (click)="navigateToLink(subItem.link)"> {{subItem.name}} </li> -->
        }
      </ul>
    </nz-dropdown-menu>
  } @else {
    <a class="menu-title" [routerLink]="item.link" routerLinkActive="router-link-active" [routerLinkActiveOptions]="{ exact: true }">{{item.name}}</a>
  }
}

<nz-avatar [nzSize]="40" nz-dropdown [nzDropdownMenu]="theme"  class="header-theme" nzSrc="//zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png" />
<nz-dropdown-menu #theme="nzDropdownMenu">
  <ul nz-menu nzSelectable>
    <li nz-menu-item (click)="changeTheme('default')">default theme</li>
    <li nz-menu-item (click)="changeTheme('dark')">dark theme</li>
  </ul>
</nz-dropdown-menu>
`, styles: ["/* src/app/layout/header/header.less */\n.menu-title {\n  padding: 22px 20px 20px;\n  font-size: 14px;\n  line-height: 1;\n  background: none;\n  color: #c1c1c1;\n  transition: all 0.3s ease;\n}\n.header-logo {\n  height: 50px;\n  width: auto;\n}\n.header-theme {\n  position: absolute;\n  top: 10px;\n  right: 20px;\n}\n.router-link-active {\n  color: #1890ff;\n  font-weight: bold;\n  border-bottom: 2px solid #1890ff;\n}\n/*# sourceMappingURL=header.css.map */\n"] }]
  }], () => [{ type: ThemeService }, { type: i23.Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i011.\u0275setClassDebugInfo(Header, { className: "Header", filePath: "app/layout/header/header.ts", lineNumber: 20 });
})();
(() => {
  const id = "app%2Flayout%2Fheader%2Fheader.ts%40Header";
  function Header_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i011.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i011.\u0275\u0275replaceMetadata(Header, m.default, [i011, i33, i43, i52, i62, i23, theme_exports], [NzDropdownModule, NzIconModule3, NzAvatarModule, RouterModule2, Component10], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && Header_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && Header_HmrLoad(d.timestamp)));
})();

// src/app/layout/layout.ts
import { NzLayoutModule } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_layout.js?v=00cb9d52";
import { NzDropdownModule as NzDropdownModule2 } from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_dropdown.js?v=00cb9d52";
import * as i012 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_core.js?v=00cb9d52";
import * as i18 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_layout.js?v=00cb9d52";
import * as i24 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_menu.js?v=00cb9d52";
import * as i34 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/ng-zorro-antd_dropdown.js?v=00cb9d52";
var _c03 = ["*"];
var Layout = class _Layout {
  classobj = {
    name: "\u5FAE\u4FE1\u5C0F\u7A0B\u5E8F\u8BFE\u7A0B",
    teacher: "yinxiang",
    link: "https://angular.dev/tutorials/learn-angular/2-updating-the-component-class"
  };
  date = /* @__PURE__ */ new Date();
  static \u0275fac = function Layout_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Layout)();
  };
  static \u0275cmp = /* @__PURE__ */ i012.\u0275\u0275defineComponent({ type: _Layout, selectors: [["app-layout"]], ngContentSelectors: _c03, decls: 7, vars: 0, consts: [[1, "layout"]], template: function Layout_Template(rf, ctx) {
    if (rf & 1) {
      i012.\u0275\u0275projectionDef();
      i012.\u0275\u0275elementStart(0, "nz-layout", 0)(1, "nz-header");
      i012.\u0275\u0275element(2, "app-header");
      i012.\u0275\u0275elementEnd();
      i012.\u0275\u0275elementStart(3, "nz-content");
      i012.\u0275\u0275projection(4);
      i012.\u0275\u0275elementEnd();
      i012.\u0275\u0275elementStart(5, "nz-footer");
      i012.\u0275\u0275element(6, "app-footer");
      i012.\u0275\u0275elementEnd()();
    }
  }, dependencies: [Header, Footer, NzLayoutModule, i18.NzLayoutComponent, i18.NzHeaderComponent, i18.NzContentComponent, i18.NzFooterComponent, i18.NzSiderComponent, NzDropdownModule2, i24.NzMenuDirective, i24.NzMenuItemComponent, i24.NzSubMenuComponent, i24.NzMenuDividerDirective, i24.NzMenuGroupComponent, i34.NzDropdownDirective, i34.NzDropdownADirective, i34.NzDropdownMenuComponent], styles: ["\n.layout[_ngcontent-%COMP%] {\n  min-height: 100vh;\n}\n.logo[_ngcontent-%COMP%] {\n  width: 120px;\n  height: 31px;\n  background: rgba(255, 255, 255, 0.2);\n  margin: 16px 24px 16px 0;\n  float: left;\n}\nnz-header[_ngcontent-%COMP%] {\n  position: fixed;\n  width: 100%;\n}\n[nz-menu][_ngcontent-%COMP%] {\n  line-height: 64px;\n}\nnz-content[_ngcontent-%COMP%] {\n  padding: 0 25px;\n  margin-top: 64px;\n}\nnz-breadcrumb[_ngcontent-%COMP%] {\n  margin: 16px 0;\n}\n.inner-content[_ngcontent-%COMP%] {\n  background: #fff;\n  padding: 24px;\n  min-height: 380px;\n}\nnz-footer[_ngcontent-%COMP%] {\n  text-align: center;\n}\n/*# sourceMappingURL=layout.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i012.\u0275setClassMetadata(Layout, [{
    type: Component11,
    args: [{ selector: "app-layout", imports: [Header, Footer, NzLayoutModule, NzDropdownModule2], template: '    <nz-layout class="layout">\n      <nz-header>\n        <app-header></app-header>\n      </nz-header>\n\n      <nz-content>\n        <!-- <nz-breadcrumb>\n          <nz-breadcrumb-item>Home</nz-breadcrumb-item>\n          <nz-breadcrumb-item>List</nz-breadcrumb-item>\n          <nz-breadcrumb-item>App</nz-breadcrumb-item>\n        </nz-breadcrumb> -->\n\n        <!-- <ng-container *ngTemplateOutlet="refTemplate; context: classobj">\n        </ng-container>\n        <ng-template #refTemplate let-name="name" let-teacher="teacher" let-link="link">\n          <p>\u8BFE\u7A0B\u540D\u5B57:{{name}}</p>\n          <h5>\u8001\u5E08\u662F\uFF1A{{teacher}}</h5>\n          <h5>\u94FE\u63A5\u662F\uFF1A{{link}}</h5>\n        </ng-template> -->\n\n         <!-- \u4F7F\u7528ng-content\u8FDB\u884C \u5185\u5BB9\u6295\u5F71\uFF0C\u6295app.html\u4E2D\u7684<app-layout>\u91CC\u9762\u7684<router-outlet> -->\n        <ng-content></ng-content>\n      </nz-content>\n\n      <nz-footer>\n         <app-footer>\n          <!-- Ant Design \xA9{{ date.getFullYear() }} Implement By Angular -->\n         </app-footer>\n         <!-- <app-footer>\n            <div id="selector1">first selector</div>\n            <div id="selector2">second selector</div>\n            <div id="selector3">third selector</div>\n         </app-footer> -->\n      </nz-footer>\n    </nz-layout>\n', styles: ["/* src/app/layout/layout.less */\n.layout {\n  min-height: 100vh;\n}\n.logo {\n  width: 120px;\n  height: 31px;\n  background: rgba(255, 255, 255, 0.2);\n  margin: 16px 24px 16px 0;\n  float: left;\n}\nnz-header {\n  position: fixed;\n  width: 100%;\n}\n[nz-menu] {\n  line-height: 64px;\n}\nnz-content {\n  padding: 0 25px;\n  margin-top: 64px;\n}\nnz-breadcrumb {\n  margin: 16px 0;\n}\n.inner-content {\n  background: #fff;\n  padding: 24px;\n  min-height: 380px;\n}\nnz-footer {\n  text-align: center;\n}\n/*# sourceMappingURL=layout.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i012.\u0275setClassDebugInfo(Layout, { className: "Layout", filePath: "app/layout/layout.ts", lineNumber: 14 });
})();
(() => {
  const id = "app%2Flayout%2Flayout.ts%40Layout";
  function Layout_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i012.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i012.\u0275\u0275replaceMetadata(Layout, m.default, [i012, i18, i24, i34], [Header, Footer, NzLayoutModule, NzDropdownModule2, Component11], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && Layout_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && Layout_HmrLoad(d.timestamp)));
})();

// src/app/app.ts
import * as i013 from "/@fs/Users/I529775/gitRepos/FE/AngularProject/.angular/cache/21.2.6/AngularProject/vite/deps/@angular_core.js?v=00cb9d52";
var App = class _App {
  title = signal2("AngularProject", ...ngDevMode ? [{ debugName: "title" }] : (
    /* istanbul ignore next */
    []
  ));
  // 处理来自子组件的事件
  onGreetingSent(message) {
    console.log("\u6536\u5230\u95EE\u5019:", message);
  }
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ i013.\u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 3, vars: 2, consts: [[3, "greetingSent", "userName", "cardTitle"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      i013.\u0275\u0275elementStart(0, "app-layout");
      i013.\u0275\u0275element(1, "router-outlet");
      i013.\u0275\u0275elementEnd();
      i013.\u0275\u0275elementStart(2, "app-greeting", 0);
      i013.\u0275\u0275listener("greetingSent", function App_Template_app_greeting_greetingSent_2_listener($event) {
        return ctx.onGreetingSent($event);
      });
      i013.\u0275\u0275elementEnd();
    }
    if (rf & 2) {
      i013.\u0275\u0275advance(2);
      i013.\u0275\u0275property("userName", "\u94F6\u7965")("cardTitle", "\u95EE\u5019\u5361\u7247");
    }
  }, dependencies: [RouterOutlet3, GreetingComponent, Layout], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i013.\u0275setClassMetadata(App, [{
    type: Component12,
    args: [{ selector: "app-root", imports: [RouterOutlet3, GreetingComponent, Layout], template: `<app-layout>
  <!-- \u7528\u4E8E\u63D2\u5165\u8DEF\u7531 \u4F1A\u628A\u5185\u5BB9\u6295\u5F71\u5230\u5B50component\u7684 <ng-content>\u4E2D; \u8DEF\u7531\u5360\u4F4D\u7B26<router-outlet>	\u52A8\u6001\uFF1A\u6839\u636E URL \u4ECE\u8DEF\u7531\u914D\u7F6E\u83B7\u53D6\u7EC4\u4EF6 -->
  <router-outlet></router-outlet>
</app-layout>
<app-greeting
  [userName]="'\u94F6\u7965'"
  [cardTitle]="'\u95EE\u5019\u5361\u7247'"
  (greetingSent)="onGreetingSent($event)">
</app-greeting>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i013.\u0275setClassDebugInfo(App, { className: "App", filePath: "app/app.ts", lineNumber: 12 });
})();
(() => {
  const id = "app%2Fapp.ts%40App";
  function App_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i013.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i013.\u0275\u0275replaceMetadata(App, m.default, [i013], [RouterOutlet3, GreetingComponent, Layout, Component12], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && App_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && App_HmrLoad(d.timestamp)));
})();

// src/main.ts
bootstrapApplication(App, appConfig).catch((err) => console.error(err));


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9tYWluLnRzIiwic3JjL2FwcC9zZXJ2aWNlcy90aGVtZS50cyIsInNyYy9hcHAvYXBwLmNvbmZpZy50cyIsInNyYy9hcHAvaG9tZS9ob21lLnRzIiwic3JjL2FwcC9ob21lL2hvbWUuaHRtbCIsInNyYy9hcHAvY29tcG9uZW50L2NhcmQvY2FyZC50cyIsInNyYy9hcHAvY29tcG9uZW50L2NhcmQvY2FyZC5odG1sIiwic3JjL2FwcC9ub3QtZm91bmQvbm90LWZvdW5kLnRzIiwic3JjL2FwcC9ub3QtZm91bmQvbm90LWZvdW5kLmh0bWwiLCJzcmMvYXBwL2hvbWUvd3gtYXBsYW4vd3gtYXBsYW4udHMiLCJzcmMvYXBwL2hvbWUvd3gtYXBsYW4vd3gtYXBsYW4uaHRtbCIsInNyYy9hcHAvaG9tZS9jbGFzcy9jbGFzcy50cyIsInNyYy9hcHAvaG9tZS9jbGFzcy9jbGFzcy5odG1sIiwic3JjL2FwcC9ob21lL3BsYW4vcGxhbi50cyIsInNyYy9hcHAvaG9tZS9wbGFuL3BsYW4uaHRtbCIsInNyYy9hcHAvaG9tZS9jbGFzcy9pbnRyb2R1Y3Rpb24vaW50cm9kdWN0aW9uLnRzIiwic3JjL2FwcC9ob21lL2NsYXNzL2ludHJvZHVjdGlvbi9pbnRyb2R1Y3Rpb24uaHRtbCIsInNyYy9hcHAvYXBwLnJvdXRlcy50cyIsInNyYy9hcHAvYXBwLnRzIiwic3JjL2FwcC9hcHAuaHRtbCIsInNyYy9hcHAvZXhhbXBsZXMvZ3JlZXRpbmcvZ3JlZXRpbmcuY29tcG9uZW50LnRzIiwic3JjL2FwcC9sYXlvdXQvZm9vdGVyL2Zvb3Rlci50cyIsInNyYy9hcHAvbGF5b3V0L2Zvb3Rlci9mb290ZXIuaHRtbCIsInNyYy9hcHAvbGF5b3V0L2xheW91dC50cyIsInNyYy9hcHAvbGF5b3V0L2xheW91dC5odG1sIiwic3JjL2FwcC9sYXlvdXQvaGVhZGVyL2hlYWRlci50cyIsInNyYy9hcHAvbGF5b3V0L2hlYWRlci9oZWFkZXIuaHRtbCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBib290c3RyYXBBcHBsaWNhdGlvbiB9IGZyb20gJ0Bhbmd1bGFyL3BsYXRmb3JtLWJyb3dzZXInO1xuaW1wb3J0IHsgYXBwQ29uZmlnIH0gZnJvbSAnLi9hcHAvYXBwLmNvbmZpZyc7XG5pbXBvcnQgeyBBcHAgfSBmcm9tICcuL2FwcC9hcHAnO1xuXG5ib290c3RyYXBBcHBsaWNhdGlvbihBcHAsIGFwcENvbmZpZylcbiAgLmNhdGNoKChlcnIpID0+IGNvbnNvbGUuZXJyb3IoZXJyKSk7XG4iLCJpbXBvcnQgeyBJbmplY3RhYmxlIH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XG5cbmVudW0gVGhlbWVUeXBlIHtcbiAgZGFyayA9ICdkYXJrJyxcbiAgZGVmYXVsdCA9ICdkZWZhdWx0Jyxcbn1cblxuQEluamVjdGFibGUoe1xuICBwcm92aWRlZEluOiAncm9vdCcsXG59KVxuZXhwb3J0IGNsYXNzIFRoZW1lU2VydmljZSB7XG4gIGN1cnJlbnRUaGVtZSA9IFRoZW1lVHlwZS5kZWZhdWx0O1xuXG4gIGNvbnN0cnVjdG9yKCkge31cblxuICBwcml2YXRlIHJldmVyc2VUaGVtZSh0aGVtZTogc3RyaW5nKTogVGhlbWVUeXBlIHtcbiAgICByZXR1cm4gdGhlbWUgPT09IFRoZW1lVHlwZS5kYXJrID8gVGhlbWVUeXBlLmRlZmF1bHQgOiBUaGVtZVR5cGUuZGFyaztcbiAgfVxuXG4gIHByaXZhdGUgcmVtb3ZlVW51c2VkVGhlbWUodGhlbWU6IFRoZW1lVHlwZSk6IHZvaWQge1xuICAgIGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5jbGFzc0xpc3QucmVtb3ZlKHRoZW1lKTtcbiAgICBjb25zdCByZW1vdmVkVGhlbWVTdHlsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKHRoZW1lKTtcbiAgICBpZiAocmVtb3ZlZFRoZW1lU3R5bGUpIHtcbiAgICAgIGRvY3VtZW50LmhlYWQucmVtb3ZlQ2hpbGQocmVtb3ZlZFRoZW1lU3R5bGUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgbG9hZENzcyhocmVmOiBzdHJpbmcsIGlkOiBzdHJpbmcpOiBQcm9taXNlPEV2ZW50PiB7XG4gICAgcmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICAgIGNvbnN0IHN0eWxlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnbGluaycpO1xuICAgICAgc3R5bGUucmVsID0gJ3N0eWxlc2hlZXQnO1xuICAgICAgc3R5bGUuaHJlZiA9IGhyZWY7XG4gICAgICBzdHlsZS5pZCA9IGlkO1xuICAgICAgc3R5bGUub25sb2FkID0gcmVzb2x2ZTtcbiAgICAgIHN0eWxlLm9uZXJyb3IgPSByZWplY3Q7XG4gICAgICBkb2N1bWVudC5oZWFkLmFwcGVuZChzdHlsZSk7XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgbG9hZFRoZW1lKGZpcnN0TG9hZCA9IHRydWUpOiBQcm9taXNlPEV2ZW50PiB7XG4gICAgY29uc3QgdGhlbWUgPSB0aGlzLmN1cnJlbnRUaGVtZTtcbiAgICBpZiAoZmlyc3RMb2FkKSB7XG4gICAgICBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQuY2xhc3NMaXN0LmFkZCh0aGVtZSk7XG4gICAgfVxuICAgIHJldHVybiBuZXcgUHJvbWlzZTxFdmVudD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgICAgdGhpcy5sb2FkQ3NzKGAke3RoZW1lfS5jc3NgLCB0aGVtZSkudGhlbihcbiAgICAgICAgKGUpID0+IHtcbiAgICAgICAgICBpZiAoIWZpcnN0TG9hZCkge1xuICAgICAgICAgICAgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LmNsYXNzTGlzdC5hZGQodGhlbWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgICB0aGlzLnJlbW92ZVVudXNlZFRoZW1lKHRoaXMucmV2ZXJzZVRoZW1lKHRoZW1lKSk7XG4gICAgICAgICAgcmVzb2x2ZShlKTtcbiAgICAgICAgfSxcbiAgICAgICAgKGUpID0+IHJlamVjdChlKVxuICAgICAgKTtcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVUaGVtZSgpOiBQcm9taXNlPEV2ZW50PiB7XG4gICAgdGhpcy5jdXJyZW50VGhlbWUgPSB0aGlzLnJldmVyc2VUaGVtZSh0aGlzLmN1cnJlbnRUaGVtZSk7XG4gICAgcmV0dXJuIHRoaXMubG9hZFRoZW1lKGZhbHNlKTtcbiAgfVxuXG4gIGNoYW5nZVRvbG9jYWxUaGVtKCkge1xuICAgIC8vIOWcqGhlYWRlci50cyNjaGFuZ2VUaGVtZeWwhnRoZW1l5a2Y5YKoXG4gICAgY29uc3QgbG9jYWxUaGVtZSA9IGxvY2FsU3RvcmFnZS5nZXRJdGVtKCd0aGVtZScpXG4gICAgaWYodGhpcy5jdXJyZW50VGhlbWUgIT09IGxvY2FsVGhlbWUpIHtcbiAgICAgIHRoaXMudG9nZ2xlVGhlbWUoKTtcbiAgICB9XG4gIH1cbn1cbiIsImltcG9ydCB7IFRoZW1lU2VydmljZSB9IGZyb20gJy4vc2VydmljZXMvdGhlbWUnO1xuaW1wb3J0IHsgQVBQX0lOSVRJQUxJWkVSLCBBcHBsaWNhdGlvbkNvbmZpZywgcHJvdmlkZUJyb3dzZXJHbG9iYWxFcnJvckxpc3RlbmVycyB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuaW1wb3J0IHsgcHJvdmlkZVJvdXRlciB9IGZyb20gJ0Bhbmd1bGFyL3JvdXRlcic7XG5cbmltcG9ydCB7IHJvdXRlcyB9IGZyb20gJy4vYXBwLnJvdXRlcyc7XG5pbXBvcnQgeyBlbl9VUywgcHJvdmlkZU56STE4biB9IGZyb20gJ25nLXpvcnJvLWFudGQvaTE4bic7XG5pbXBvcnQgeyByZWdpc3RlckxvY2FsZURhdGEgfSBmcm9tICdAYW5ndWxhci9jb21tb24nO1xuaW1wb3J0IGVuIGZyb20gJ0Bhbmd1bGFyL2NvbW1vbi9sb2NhbGVzL2VuJztcbmltcG9ydCB7IHByb3ZpZGVOekljb25zIH0gZnJvbSAnbmctem9ycm8tYW50ZC9pY29uJztcbmltcG9ydCB7IFVzZXJncm91cERlbGV0ZU91dGxpbmUsIFdlY2hhdE91dGxpbmUgfSBmcm9tICdAYW50LWRlc2lnbi9pY29ucy1hbmd1bGFyL2ljb25zJztcblxucmVnaXN0ZXJMb2NhbGVEYXRhKGVuKTtcblxuZXhwb3J0IGZ1bmN0aW9uIGxvYWRUaGVtZSh0aGVtZVNlcnZpY2U6VGhlbWVTZXJ2aWNlKTpGdW5jdGlvbiB7XG4gIHJldHVybiAoKSA9PiB0aGVtZVNlcnZpY2UuY2hhbmdlVG9sb2NhbFRoZW0oKTtcbn1cbmNvbnN0IGljb25zID0gW1VzZXJncm91cERlbGV0ZU91dGxpbmUsIFdlY2hhdE91dGxpbmVdO1xuXG5leHBvcnQgY29uc3QgYXBwQ29uZmlnOiBBcHBsaWNhdGlvbkNvbmZpZyA9IHtcbiAgcHJvdmlkZXJzOiBbcHJvdmlkZUJyb3dzZXJHbG9iYWxFcnJvckxpc3RlbmVycygpLCBwcm92aWRlUm91dGVyKHJvdXRlcyksIHByb3ZpZGVOekkxOG4oZW5fVVMpLCBwcm92aWRlTnpJY29ucyhpY29ucyksXG4gICAge1xuICAgICAgcHJvdmlkZTpBUFBfSU5JVElBTElaRVIsXG4gICAgICB1c2VGYWN0b3J5OmxvYWRUaGVtZSxcbiAgICAgIGRlcHM6W1RoZW1lU2VydmljZV0sXG4gICAgICBtdWx0aTp0cnVlXG4gICAgfVxuICBdLFxufTtcbiIsImltcG9ydCB7IENvbXBvbmVudCwgVmlld0NoaWxkIH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XG5pbXBvcnQgeyBOekNhcm91c2VsTW9kdWxlIH0gZnJvbSAnbmctem9ycm8tYW50ZC9jYXJvdXNlbCc7XG5pbXBvcnQgeyBOekJ1dHRvbk1vZHVsZSB9IGZyb20gJ25nLXpvcnJvLWFudGQvYnV0dG9uJztcbmltcG9ydCB7IE56U2VnbWVudGVkTW9kdWxlIH0gZnJvbSAnbmctem9ycm8tYW50ZC9zZWdtZW50ZWQnO1xuaW1wb3J0IHsgTnpHcmlkTW9kdWxlIH0gZnJvbSAnbmctem9ycm8tYW50ZC9ncmlkJztcbmltcG9ydCB7IEZvcm1zTW9kdWxlIH0gZnJvbSAnQGFuZ3VsYXIvZm9ybXMnO1xuaW1wb3J0IHsgTnpDYXJkTW9kdWxlIH0gZnJvbSAnbmctem9ycm8tYW50ZC9jYXJkJztcbmltcG9ydCB7IE56RmxleE1vZHVsZSB9IGZyb20gJ25nLXpvcnJvLWFudGQvZmxleCc7XG5pbXBvcnQgeyBOekljb25Nb2R1bGUgfSBmcm9tICduZy16b3Jyby1hbnRkL2ljb24nO1xuaW1wb3J0IHsgQ2FyZCB9IGZyb20gJy4uL2NvbXBvbmVudC9jYXJkL2NhcmQnO1xuXG5cbkBDb21wb25lbnQoe1xuICBzZWxlY3RvcjogJ2FwcC1ob21lJyxcbiAgaW1wb3J0czogW056Q2Fyb3VzZWxNb2R1bGUsIE56QnV0dG9uTW9kdWxlLCBOelNlZ21lbnRlZE1vZHVsZSwgTnpHcmlkTW9kdWxlLCBGb3Jtc01vZHVsZSwgTnpDYXJkTW9kdWxlLCBOekZsZXhNb2R1bGUsIE56SWNvbk1vZHVsZSwgQ2FyZF0sXG4gIHRlbXBsYXRlVXJsOiAnLi9ob21lLmh0bWwnLFxuICBzdHlsZVVybDogJy4vaG9tZS5sZXNzJyxcbn0pXG5leHBvcnQgY2xhc3MgSG9tZSB7XG4gIEBWaWV3Q2hpbGQoQ2FyZCkgY2hpbGQhOiBDYXJkO1xuXG4gIGxpc3QgPSBbXG4gICAgeyBzcmM6ICdpbWFnZXMvY2Fyb3VzZWwvSU1HXzEuUE5HJyB9LFxuICAgIHsgc3JjOiAnaW1hZ2VzL2Nhcm91c2VsL0lNR18yLkpQRycgfSxcbiAgICB7IHNyYzogJ2ltYWdlcy9jYXJvdXNlbC9JTUdfMy5KUEcnIH0sXG4gICAgeyBzcmM6ICdpbWFnZXMvY2Fyb3VzZWwvSU1HXzQuSlBHJyB9LFxuICAgIHsgc3JjOiAnaW1hZ2VzL2Nhcm91c2VsL0lNR181LmpwZycgfSxcbiAgICB7IHNyYzogJ2ltYWdlcy9jYXJvdXNlbC9JTUdfNi5KUEcnIH0sXG4gIF1cblxuICBjb3Vyc2VMaXN0ID0gW1xuICAgIHtcbiAgICAgIHR5cGU6ICflhajpg6jor77nqIsnLFxuICAgICAgbGluazogJy9jb3Vyc2UvZXhwbG9yZT9maWx0ZXIlNUJ0eXBlJTVEPWFsbCZmaWx0ZXIlNUJwcmljZSU1RD1hbGwmZmlsdGVyJTVCY3VycmVudExldmVsSWQlNUQ9YWxsJm9yZGVyQnk9c3R1ZGVudE51bScsXG4gICAgICBjaGlsZHJlbjogW1xuICAgICAgICB7XG4gICAgICAgICAgbmFtZTogJ1VuaXR55pyA5YWo5pyA5a6M5pW055qE6Zu25Z+656GA5YWl6Zeo5pWZ56iLLUx1bmFcXCdzIEZhbnRhc3nvvIjpnLLlqJznmoTlpKflhpLpmanvvIknLFxuICAgICAgICAgIHVybDogJ2h0dHBzOi8vd3d3LnNpa2llZHUuY29tL2ZpbGVzL2NvdXJzZS8yMDIzLzA4LTAyLzE0MjI1NjA0NmZlMTk5OTMxNC5qcGcnLFxuICAgICAgICAgIGNvdW50OiAxNzg4MixcbiAgICAgICAgICBjb21tZW50czogODgsXG4gICAgICAgICAgaXNGcmVlOiB0cnVlXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBuYW1lOiAnVW5pdHnniYjmpI3nianlpKfmiJjlg7XlsLjvvJrmuLjmiI/liLbkvZzlrozlhajmjIfljZcnLFxuICAgICAgICAgIHVybDogJ2h0dHBzOi8vd3d3LnNpa2llZHUuY29tL2ZpbGVzL2NvdXJzZS8yMDIzLzEyLTIyLzEwMzgxMTNhNThjNDAxMDU2NC5wbmcnLFxuICAgICAgICAgIGNvdW50OiAxMjg0MSxcbiAgICAgICAgICBjb21tZW50czogMjAsXG4gICAgICAgICAgaXNGcmVlOiB0cnVlXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBuYW1lOiAn5Yi25L2c5LiA5Liq566A5Y2V55qEUlBH5ri45oiPLeWfuuS6jlVuaXR5MjAyMycsXG4gICAgICAgICAgdXJsOiAnaHR0cHM6Ly93d3cuc2lraWVkdS5jb20vZmlsZXMvY291cnNlLzIwMjMvMTItMTUvMTUwMzMzNTk2MTc1OTY0MjAwLnBuZycsXG4gICAgICAgICAgY291bnQ6IDEwNjUzLFxuICAgICAgICAgIGNvbW1lbnRzOiA5LFxuICAgICAgICAgIGlzRnJlZTogdHJ1ZVxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgbmFtZTogJ+mbtuWfuuehgOeyvumAmlVuaXR55pWw5a2X5a2q55SfLeaZuuaFp+WfjuW4guezu+e7ny3nrKzkuIDlraMnLFxuICAgICAgICAgIHVybDogJ2h0dHBzOi8vd3d3LnNpa2llZHUuY29tL2ZpbGVzL2NvdXJzZS8yMDI0LzA4LTI2LzE1MzQ1M2Q0YmQyYzg4NjA5MS5wbmcnLFxuICAgICAgICAgIGNvdW50OiA0MzA2LFxuICAgICAgICAgIGNvbW1lbnRzOiAxMixcbiAgICAgICAgICBpc0ZyZWU6IHRydWVcbiAgICAgICAgfVxuICAgICAgXVxuICAgIH0sXG4gICAge1xuICAgICAgdHlwZTogJ1VuaXR5JyxcbiAgICAgIGxpbms6ICcvY2xhc3Nyb29tLzUvaW50cm9kdWN0aW9uJyxcbiAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBuYW1lOiAnVW5pdHnmnIDlhajmnIDlrozmlbTnmoTpm7bln7rnoYDlhaXpl6jmlZnnqIstTHVuYVxcJ3MgRmFudGFzee+8iOmcsuWonOeahOWkp+WGkumZqe+8iScsXG4gICAgICAgICAgdXJsOiAnaHR0cHM6Ly93d3cuc2lraWVkdS5jb20vZmlsZXMvY291cnNlLzIwMjMvMDgtMDIvMTQyMjU2MDQ2ZmUxOTk5MzE0LmpwZycsXG4gICAgICAgICAgY291bnQ6IDE3ODgyLFxuICAgICAgICAgIGNvbW1lbnRzOiA4OCxcbiAgICAgICAgICBpc0ZyZWU6IHRydWVcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIG5hbWU6ICdVbml0eeeJiOakjeeJqeWkp+aImOWDteWwuO+8mua4uOaIj+WItuS9nOWujOWFqOaMh+WNlycsXG4gICAgICAgICAgdXJsOiAnaHR0cHM6Ly93d3cuc2lraWVkdS5jb20vZmlsZXMvY291cnNlLzIwMjMvMTItMjIvMTAzODExM2E1OGM0MDEwNTY0LnBuZycsXG4gICAgICAgICAgY291bnQ6IDEyODQxLFxuICAgICAgICAgIGNvbW1lbnRzOiAyMCxcbiAgICAgICAgICBpc0ZyZWU6IHRydWVcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIG5hbWU6ICfku47pm7blvIDlp4vnmoQgQUnnvJbnqIsg5LiOIFVuaXR5L+Wboue7k+W8leaTjiAzROWKqOS9nEFDVOa4uOaIj+W8gOWPkScsXG4gICAgICAgICAgdXJsOiAnaHR0cHM6Ly93d3cuc2lraWVkdS5jb20vZmlsZXMvY291cnNlLzIwMjYvMDQtMTQvMTU0OTA0MDRjYTU0MzY3OTcyLnBuZycsXG4gICAgICAgICAgY291bnQ6IDMxLFxuICAgICAgICAgIGNvbW1lbnRzOiAwLFxuICAgICAgICAgIGlzRnJlZTogdHJ1ZVxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgbmFtZTogJ+mbtuWfuuehgOeUqFVuaXR5Ni405YGa5Ye65LiA5qy+MkTlg4/ntKBSUEfvvJ/kv6/op4bop5LmuLjmiI/lvIDlj5HpgJ/miJAnLFxuICAgICAgICAgIHVybDogJ2h0dHBzOi8vd3d3LnNpa2llZHUuY29tL2ZpbGVzL2NvdXJzZS8yMDI2LzA0LTA3LzE1MTAxMjQxNjcwYjgyMzk0NC5wbmcnLFxuICAgICAgICAgIGNvdW50OiA1NCxcbiAgICAgICAgICBjb21tZW50czogMSxcbiAgICAgICAgICBpc0ZyZWU6IHRydWVcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIG5hbWU6ICfpm7bln7rnoYAgUlBHIOinkuiJsuaJrua8lOa4uOaIj+W8gOWPkSAtIOaJi+acuueUteiEkeWPjOerryAtIFVuaXR5Ni/lm6Lnu5Mo6L+b6Zi256+HKScsXG4gICAgICAgICAgdXJsOiAnaHR0cHM6Ly93d3cuc2lraWVkdS5jb20vZmlsZXMvY291cnNlLzIwMjYvMDMtMTMvMTk0NjA0YzBiMjE2MzUwMzE3LnBuZycsXG4gICAgICAgICAgY291bnQ6IDAsXG4gICAgICAgICAgY29tbWVudHM6IDAsXG4gICAgICAgICAgaXNGcmVlOiBmYWxzZSxcbiAgICAgICAgICBwcmljZTogMzAwXG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9LFxuICAgIHtcbiAgICAgIHR5cGU6ICfomZrlubsnLFxuICAgICAgbGluazogJy9jbGFzc3Jvb20vMTEvaW50cm9kdWN0aW9uJyxcbiAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBuYW1lOiAn6Jma5bm7NS4z6Zu25Z+656GA5YWl6Zeo6KeG6aKR5pWZ56iL77yI6JOd5Zu+54mI77yJLeWuh+WumeacgOeugOWNleezu+WIlycsXG4gICAgICAgICAgdXJsOiAnaHR0cHM6Ly93d3cuc2lraWVkdS5jb20vZmlsZXMvY291cnNlLzIwMjQvMDMtMTgvMDkxMjA3NzNmNDBmNzgzNzMxLnBuZycsXG4gICAgICAgICAgY291bnQ6IDU1MDUsXG4gICAgICAgICAgY29tbWVudHM6IDExLFxuICAgICAgICAgIGlzRnJlZTogdHJ1ZVxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgbmFtZTogJ1VFNS4zIOWmguS9leS9v+eUqOiZmuW5uzUuM+W8gOWPkeWkmuS6uuW7uumAoOeUn+WtmOa4uOaIjy3nrKzkuInlraMnLFxuICAgICAgICAgIHVybDogJ2h0dHBzOi8vd3d3LnNpa2llZHUuY29tL2ZpbGVzL2NvdXJzZS8yMDI2LzAyLTI1LzA5NTczNjBhMjdkZjM5MjU2MS5wbmcnLFxuICAgICAgICAgIGNvdW50OiA2MDIsXG4gICAgICAgICAgY29tbWVudHM6IDAsXG4gICAgICAgICAgaXNGcmVlOiBmYWxzZSxcbiAgICAgICAgICBwcmljZTogMzAwXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBuYW1lOiAn6Jma5bm7NS43IOmbtuWfuuehgOe6r+aWsOaJi+WFpemXqOaVmeeoiycsXG4gICAgICAgICAgdXJsOiAnaHR0cHM6Ly93d3cuc2lraWVkdS5jb20vZmlsZXMvY291cnNlLzIwMjYvMDEtMTUvMTE1NTI1ZDIwZTlkNTQ5Njc1LnBuZycsXG4gICAgICAgICAgY291bnQ6IDU0MSxcbiAgICAgICAgICBjb21tZW50czogMSxcbiAgICAgICAgICBpc0ZyZWU6IHRydWVcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIG5hbWU6ICdVRTUuMyDomZrlubtDKyvjgIrmiJjnpZ7jgIvliqjkvZxSUEfmuLjmiI/lvIDlj5HmlZnnqIvnrKzkuIDlraMnLFxuICAgICAgICAgIHVybDogJ2h0dHBzOi8vd3d3LnNpa2llZHUuY29tL2ZpbGVzL2NvdXJzZS8yMDI1LzA4LTIxLzIxMjM1NmM4MjExYjkxMjg2OS5wbmcnLFxuICAgICAgICAgIGNvdW50OiAzMTUsXG4gICAgICAgICAgY29tbWVudHM6IDAsXG4gICAgICAgICAgaXNGcmVlOiB0cnVlXG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9LFxuICAgIHtcbiAgICAgIHR5cGU6ICdDb2NvcycsXG4gICAgICBsaW5rOiAnL2NsYXNzcm9vbS8yMC9pbnRyb2R1Y3Rpb24nLFxuICAgICAgY2hpbGRyZW46IFtcbiAgICAgICAge1xuICAgICAgICAgIG5hbWU6ICdDb2NvcyBDcmVhdG9yMy446Zu25Z+656GA5bCP55m95YWl6Zeo5pWZ56iLJyxcbiAgICAgICAgICB1cmw6ICdodHRwczovL3d3dy5zaWtpZWR1LmNvbS9maWxlcy9jb3Vyc2UvMjAyNC8wNS0yMS8xMjAyMTQ2ZTYzNWE2Nzc1OTIucG5nJyxcbiAgICAgICAgICBjb3VudDogMzQwMyxcbiAgICAgICAgICBjb21tZW50czogNSxcbiAgICAgICAgICBpc0ZyZWU6IHRydWVcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIG5hbWU6ICdDb2NvcyBDcmVhdG9y44CM5oun6J665Lid44CN5bCP5ri45oiP6Zu25Z+656GA5a6e5oiYLeesrOS6jOWtoycsXG4gICAgICAgICAgdXJsOiAnaHR0cHM6Ly93d3cuc2lraWVkdS5jb20vZmlsZXMvY291cnNlLzIwMjUvMTItMjYvMDMxNzU4Njg0ODZmMzkwNDI1LmpwZycsXG4gICAgICAgICAgY291bnQ6IDAsXG4gICAgICAgICAgY29tbWVudHM6IDAsXG4gICAgICAgICAgaXNGcmVlOiBmYWxzZSxcbiAgICAgICAgICBwcmljZTogMjAwXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBuYW1lOiAnQ29jb3MgQ3JlYXRvcuOAjOaLp+ieuuS4neOAjeWwj+a4uOaIj+mbtuWfuuehgOWunuaImC3nrKzkuIDlraMnLFxuICAgICAgICAgIHVybDogJ2h0dHBzOi8vd3d3LnNpa2llZHUuY29tL2ZpbGVzL2NvdXJzZS8yMDI1LzEyLTAzLzE1MDUxNWI2ZTk3OTI1NzA3Mi5wbmcnLFxuICAgICAgICAgIGNvdW50OiAwLFxuICAgICAgICAgIGNvbW1lbnRzOiAwLFxuICAgICAgICAgIGlzRnJlZTogdHJ1ZVxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgbmFtZTogJ+aJk+mAoOS9oOeahOOAiuiDjOWMheiLsembhOOAi++8mkNvY29zQ3JlYXRvcua4uOaIj+W8gOWPkeWFqOa1geeoi+aVmeeoi++8iOWfuuehgOevh++8iScsXG4gICAgICAgICAgdXJsOiAnaHR0cHM6Ly93d3cuc2lraWVkdS5jb20vZmlsZXMvY291cnNlLzIwMjUvMDctMDIvMTU0MzQ4NDZiNWIxMDY4OTQ4LmpwZycsXG4gICAgICAgICAgY291bnQ6IDAsXG4gICAgICAgICAgY29tbWVudHM6IDAsXG4gICAgICAgICAgaXNGcmVlOiB0cnVlXG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9XG4gIF1cblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBjb25zb2xlLmxvZygnY29uc3RydWN0b3I6JyArIHRoaXMuY2hpbGQpO1xuICB9XG5cbiAgbmdPbkluaXQoKSB7XG4gICAgdGhpcy5jb3Vyc2VJbmZvID0gdGhpcy5jb3Vyc2VMaXN0WzBdLmNoaWxkcmVuO1xuICAgIGNvbnNvbGUubG9nKCduZ09uSW5pdDonICt0aGlzLmNoaWxkKTtcbiAgfVxuXG4gIG5nQWZ0ZXJWaWV3SW5pdCgpIHtcbiAgICBjb25zb2xlLmxvZygnbmdBZnRlclZpZXdJbml0OicgK3RoaXMuY2hpbGQpO1xuICB9XG5cbiAgc2VsZWN0SW5kZXg6bnVtYmVyID0gMFxuXG4gIG9wdGlvbnMgPSBbJ+aOqOiNkCcsICfmnIDmlrAnLCAn5pyA54OtJ11cbiAgaW5kZXg6bnVtYmVyID0gMFxuICBjb3Vyc2VJbmZvOmFueVtdfHVuZGVmaW5lZCA9IFtdXG5cbiAgaGFuZGxlU2VsZWN0KGlkeDogbnVtYmVyLCBhcnJheT86IGFueVtdKSB7XG4gICAgdGhpcy5zZWxlY3RJbmRleCA9IGlkeFxuICAgIHRoaXMuY291cnNlSW5mbyA9IGFycmF5XG4gIH1cblxuICBnZXRPdXRwdXQoZTphbnkpIHtcbiAgICBjb25zb2xlLmxvZyhlKVxuICB9XG5cbiAgYWRkKCkge1xuICAgIHRoaXMuY2hpbGQuYWRkQ291bnQoKVxuICB9XG59XG4iLCI8bnotY2Fyb3VzZWwgbnpBdXRvUGxheT5cbiAgQGZvciAoaXRlbSBvZiBsaXN0OyB0cmFjayBpdGVtKSB7XG4gICAgPGRpdiBuei1jYXJvdXNlbC1jb250ZW50PlxuICAgICAgPGltZyBbc3JjXT1cIml0ZW0uc3JjXCIgYWx0PVwiXCI+XG4gICAgPC9kaXY+XG4gIH1cbjwvbnotY2Fyb3VzZWw+XG5cbjxkaXYgY2xhc3M9XCJob21lLWNvbnRlbnRcIj5cbiAgPGgyIGNsYXNzPVwidGV4dC1jZW50ZXJcIj7nvZHmoKHor77nqIs8L2gyPlxuICA8aDQgY2xhc3M9XCJ0ZXh0LWNlbnRlclwiPueyvumAiee9keagoeivvueoi++8jOa7oei2s+S9oOeahOWtpuS5oOWFtOi2o+OAgjwvaDQ+XG4gIDxkaXYgbnotcm93IFtuekd1dHRlcl09XCIxNlwiPlxuICA8ZGl2IG56LWNvbCBjbGFzcz1cImd1dHRlci1yb3dcIiBbbnpTcGFuXT1cIjE4XCI+XG4gICAgICBAZm9yIChpdGVtIG9mIGNvdXJzZUxpc3Q7IHRyYWNrIGl0ZW07IGxldCBpZHggPSAkaW5kZXgpIHtcbiAgICAgICAgPGJ1dHRvbiBuei1idXR0b24gbnpUeXBlPVwidGV4dFwiIFtjbGFzc109XCJpZHg9PT1zZWxlY3RJbmRleCA/ICdjb3Vyc2UtdHlwZSBiZycgOiAnJ1wiIChjbGljayk9XCJoYW5kbGVTZWxlY3QoaWR4LCBpdGVtLmNoaWxkcmVuKVwiPnt7aXRlbS50eXBlfX08L2J1dHRvbj5cbiAgICAgIH1cbiAgPC9kaXY+XG4gIDxkaXYgbnotY29sIGNsYXNzPVwiZ3V0dGVyLXJvd1wiIFtuelNwYW5dPVwiNlwiPlxuICAgICAgPG56LXNlZ21lbnRlZCBbbnpPcHRpb25zXT1cIm9wdGlvbnNcIiBbKG5nTW9kZWwpXT1cImluZGV4XCIvPlxuICA8L2Rpdj5cbjwvZGl2PlxuXG4gIDxkaXYgY2xhc3M9XCJidG4td3JhcHBlclwiIG56LWZsZXggbnpHYXA9XCJtaWRkbGVcIiBueldyYXA9XCJ3cmFwXCI+XG4gICAgPCEtLSA8YnV0dG9uIChjbGljayk9XCJhZGQoKVwiPjwvYnV0dG9uPiAtLT5cbiAgICBAZm9yIChjb3Vyc2Ugb2YgY291cnNlSW5mbzsgdHJhY2sgY291cnNlKSB7XG4gICAgICA8YXBwLWNhcmQgW2NvdXNlT2JqZWN0XT1cImNvdXJzZVwiIChjbGlja0NhcmQpPVwiZ2V0T3V0cHV0KCRldmVudClcIiAjY2hpbGQ+PC9hcHAtY2FyZD5cbiAgICAgIH1cbiAgPC9kaXY+XG48L2Rpdj5cbiIsImltcG9ydCB7IENvbXBvbmVudCwgRXZlbnRFbWl0dGVyLCBJbnB1dCwgT3V0cHV0IH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XG5pbXBvcnQgeyBOekNhcmRNb2R1bGUgfSBmcm9tICduZy16b3Jyby1hbnRkL2NhcmQnO1xuaW1wb3J0IHsgTnpGbGV4TW9kdWxlIH0gZnJvbSAnbmctem9ycm8tYW50ZC9mbGV4JztcbmltcG9ydCB7IE56SWNvbk1vZHVsZSB9IGZyb20gJ25nLXpvcnJvLWFudGQvaWNvbic7XG5cbkBDb21wb25lbnQoe1xuICBzZWxlY3RvcjogJ2FwcC1jYXJkJyxcbiAgaW1wb3J0czogWyBOekNhcmRNb2R1bGUsIE56RmxleE1vZHVsZSwgTnpJY29uTW9kdWxlXSxcbiAgdGVtcGxhdGVVcmw6ICcuL2NhcmQuaHRtbCcsXG4gIHN0eWxlVXJsOiAnLi9jYXJkLmxlc3MnLFxufSlcbmV4cG9ydCBjbGFzcyBDYXJkIHtcbiAgQElucHV0KCkgY291c2VPYmplY3Q6YW55ID0ge31cbiAgQE91dHB1dCgpIGNsaWNrQ2FyZCA9IG5ldyBFdmVudEVtaXR0ZXI8YW55PigpXG4gIGNvdW50Om51bWJlciA9IDBcblxuICBvbkNsaWNrQ2FyZCgpe1xuICAgIHRoaXMuY2xpY2tDYXJkLmVtaXQoXCJ0aGlzIGlzIGEgbWVzc2FnZSBmcm9tIGNhcmQgY29tcG9uZW50XCIpXG4gIH1cblxuICBhZGRDb3VudCgpIHtcbiAgICB0aGlzLmNvdW50Kys7XG4gICAgY29uc29sZS5sb2codGhpcy5jb3VudCk7XG4gIH1cblxufVxuIiwiPG56LWNhcmQgbnpIb3ZlcmFibGUgc3R5bGU9XCJ3aWR0aDoyNjRweFwiIFtuekNvdmVyXT1cImNvdmVyVGVtcGxhdGVcIiBbbnpBY3Rpb25zXT1cIlthY3Rpb25TZXR0aW5nLCBhY3Rpb25FZGl0XVwiPlxuICA8bnotY2FyZC1tZXRhIFtuelRpdGxlXT1cImNvdXNlT2JqZWN0Lm5hbWVcIiAvPlxuPC9uei1jYXJkPlxuPG5nLXRlbXBsYXRlICNjb3ZlclRlbXBsYXRlPlxuICA8aW1nIGFsdD1cImV4YW1wbGVcIiBbc3JjXT1cImNvdXNlT2JqZWN0LnVybFwiIChjbGljayk9XCJvbkNsaWNrQ2FyZCgpXCIvPlxuPC9uZy10ZW1wbGF0ZT5cblxuPG5nLXRlbXBsYXRlICNhY3Rpb25TZXR0aW5nPlxuICA8bnotaWNvbiBuelR5cGU9XCJ1c2VyZ3JvdXAtZGVsZXRlXCIgbnpUaGVtZT1cIm91dGxpbmVcIiAvPlxuICA8c3Bhbj57e2NvdXNlT2JqZWN0LmNvdW50fX08L3NwYW4+XG4gIDxuei1pY29uIG56VHlwZT1cIndlY2hhdFwiIG56VGhlbWU9XCJvdXRsaW5lXCIgLz5cbiAgPHNwYW4+e3tjb3VzZU9iamVjdC5jb21tZW50c319PC9zcGFuPlxuPC9uZy10ZW1wbGF0ZT5cbjxuZy10ZW1wbGF0ZSAjYWN0aW9uRWRpdD5cbiAgPHNwYW4gW3N0eWxlLmNvbG9yXT1cImNvdXNlT2JqZWN0LmlzRnJlZT8nZ3JlZW4nOidyZWQnXCI+e3tjb3VzZU9iamVjdC5pc0ZyZWU/XCLlhY3otLlcIjpjb3VzZU9iamVjdC5wcmljZX19PC9zcGFuPlxuPC9uZy10ZW1wbGF0ZT5cbiIsImltcG9ydCB7IENvbXBvbmVudCB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuaW1wb3J0IHsgTnpSZXN1bHRNb2R1bGUgfSBmcm9tICduZy16b3Jyby1hbnRkL3Jlc3VsdCc7XG5cbkBDb21wb25lbnQoe1xuICBzZWxlY3RvcjogJ2FwcC1ub3QtZm91bmQnLFxuICBpbXBvcnRzOiBbTnpSZXN1bHRNb2R1bGVdLFxuICB0ZW1wbGF0ZVVybDogJy4vbm90LWZvdW5kLmh0bWwnLFxuICBzdHlsZVVybDogJy4vbm90LWZvdW5kLmxlc3MnLFxufSlcbmV4cG9ydCBjbGFzcyBOb3RGb3VuZCB7fVxuIiwiICAgIDxuei1yZXN1bHQgbnpTdGF0dXM9XCI0MDRcIiBuelRpdGxlPVwiNDA0XCIgbnpTdWJUaXRsZT1cIlNvcnJ5LCB0aGUgcGFnZSB5b3UgdmlzaXRlZCBkb2VzIG5vdCBleGlzdC5cIj5cbiAgICAgIDxkaXYgbnotcmVzdWx0LWV4dHJhPlxuICAgICAgICA8YnV0dG9uIG56LWJ1dHRvbiBuelR5cGU9XCJwcmltYXJ5XCI+QmFjayBIb21lPC9idXR0b24+XG4gICAgICA8L2Rpdj5cbiAgICA8L256LXJlc3VsdD5cbiIsImltcG9ydCB7IENvbXBvbmVudCB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuaW1wb3J0IHsgQWN0aXZhdGVkUm91dGUgfSBmcm9tICdAYW5ndWxhci9yb3V0ZXInO1xuXG5AQ29tcG9uZW50KHtcbiAgc2VsZWN0b3I6ICdhcHAtd3gtYXBsYW4nLFxuICBpbXBvcnRzOiBbXSxcbiAgdGVtcGxhdGVVcmw6ICcuL3d4LWFwbGFuLmh0bWwnLFxuICBzdHlsZVVybDogJy4vd3gtYXBsYW4ubGVzcycsXG59KVxuZXhwb3J0IGNsYXNzIFd4QXBsYW4ge1xuICBjb25zdHJ1Y3RvcihwdWJsaWMgcm91dGVyOiBBY3RpdmF0ZWRSb3V0ZSApIHtcbiAgICB0aGlzLnJvdXRlci5wYXJhbXMuc3Vic2NyaWJlKChwYXJhbXM6YW55KSA9PiB7XG4gICAgICBjb25zb2xlLmxvZyhwYXJhbXMucGFzc3dvcmQpOyAvLyDovpPlh7rot6/nlLHlj4LmlbBcbiAgICB9KTtcbiAgfVxufVxuIiwiPHA+d3gtYXBsYW4gd29ya3MhPC9wPlxuIiwiaW1wb3J0IHsgQWN0aXZhdGVkUm91dGUsIFJvdXRlciB9IGZyb20gJ0Bhbmd1bGFyL3JvdXRlcic7XG5pbXBvcnQgeyBDb21wb25lbnQgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcblxuaW50ZXJmYWNlIGNsYXNzSW5mbyB7XG4gIG5hbWU/OnN0cmluZyxcbiAgdHlwZT86c3RyaW5nLFxufVxuXG5AQ29tcG9uZW50KHtcbiAgc2VsZWN0b3I6ICdhcHAtY2xhc3MnLFxuICBpbXBvcnRzOiBbXSxcbiAgdGVtcGxhdGVVcmw6ICcuL2NsYXNzLmh0bWwnLFxuICBzdHlsZVVybDogJy4vY2xhc3MubGVzcycsXG59KVxuZXhwb3J0IGNsYXNzIENsYXNzIHtcbiAgY29uc3RydWN0b3IocHVibGljIHJvdXRlcjogQWN0aXZhdGVkUm91dGUpIHtcbiAgICB0aGlzLnJvdXRlci5wYXJhbXMuc3Vic2NyaWJlKChwYXJhbXM6Y2xhc3NJbmZvKSA9PiB7XG4gICAgICBjb25zb2xlLmxvZyhwYXJhbXMpO1xuICAgIH0pXG4gIH1cbn1cbiIsIjxwPmNsYXNzIHdvcmtzITwvcD5cbiIsImltcG9ydCB7IENvbXBvbmVudCB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuaW1wb3J0IHsgQWN0aXZhdGVkUm91dGUsIFJvdXRlck1vZHVsZSB9IGZyb20gJ0Bhbmd1bGFyL3JvdXRlcic7XG5cbkBDb21wb25lbnQoe1xuICBzZWxlY3RvcjogJ2FwcC1wbGFuJyxcbiAgaW1wb3J0czogW1JvdXRlck1vZHVsZV0sXG4gIHRlbXBsYXRlVXJsOiAnLi9wbGFuLmh0bWwnLFxuICBzdHlsZVVybDogJy4vcGxhbi5sZXNzJyxcbn0pXG5leHBvcnQgY2xhc3MgUGxhbiB7XG4gIGNvbnN0cnVjdG9yKHB1YmxpYyByb3V0ZXI6IEFjdGl2YXRlZFJvdXRlKSB7XG4gICAgdGhpcy5yb3V0ZXIucGFyYW1zLnN1YnNjcmliZSgocGFyYW1zKSA9PiB7XG4gICAgICBjb25zb2xlLmxvZyhwYXJhbXMpO1xuICAgIH0pXG4gIH1cbn1cbiIsIjxwPnBsYW4gd29ya3MhPC9wPlxuPHJvdXRlci1vdXRsZXQ+PC9yb3V0ZXItb3V0bGV0PlxuIiwiaW1wb3J0IHsgQ29tcG9uZW50IH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XG5cbkBDb21wb25lbnQoe1xuICBzZWxlY3RvcjogJ2FwcC1pbnRyb2R1Y3Rpb24nLFxuICBpbXBvcnRzOiBbXSxcbiAgdGVtcGxhdGVVcmw6ICcuL2ludHJvZHVjdGlvbi5odG1sJyxcbiAgc3R5bGVVcmw6ICcuL2ludHJvZHVjdGlvbi5sZXNzJyxcbn0pXG5leHBvcnQgY2xhc3MgSW50cm9kdWN0aW9uIHt9XG4iLCI8cD5pbnRyb2R1Y3Rpb24gd29ya3MhPC9wPlxuIiwiaW1wb3J0IHsgUm91dGVzIH0gZnJvbSAnQGFuZ3VsYXIvcm91dGVyJztcbmltcG9ydCB7IEhvbWUgfSBmcm9tICcuL2hvbWUvaG9tZSc7XG5pbXBvcnQgeyBOb3RGb3VuZCB9IGZyb20gJy4vbm90LWZvdW5kL25vdC1mb3VuZCc7XG5pbXBvcnQgeyBXeEFwbGFuIH0gZnJvbSAnLi9ob21lL3d4LWFwbGFuL3d4LWFwbGFuJztcbmltcG9ydCB7IENsYXNzIH0gZnJvbSAnLi9ob21lL2NsYXNzL2NsYXNzJztcbmltcG9ydCB7IFBsYW4gfSBmcm9tICcuL2hvbWUvcGxhbi9wbGFuJztcbmltcG9ydCB7IEludHJvZHVjdGlvbiB9IGZyb20gJy4vaG9tZS9jbGFzcy9pbnRyb2R1Y3Rpb24vaW50cm9kdWN0aW9uJztcblxuZXhwb3J0IGNvbnN0IHJvdXRlczogUm91dGVzID0gW1xuICAvLyDmjInpobrluo/ljLnphY3vvIzlhYjljLnphY3liLDnmoTlhYjph4fnlKhcbiAge3BhdGg6JycsY29tcG9uZW50OkhvbWV9LFxuICB7cGF0aDond3gtYXBsYW4nLGNvbXBvbmVudDpXeEFwbGFufSxcbiAge3BhdGg6J2NsYXNzJyxjb21wb25lbnQ6Q2xhc3N9LFxuICB7cGF0aDoncGxhbi86aWQnLGNvbXBvbmVudDpQbGFuLFxuICAgIGNoaWxkcmVuOltcbiAgICAgIHtwYXRoOidpbnRyb2R1Y3Rpb24nLGNvbXBvbmVudDpJbnRyb2R1Y3Rpb259XG4gICAgXVxuICB9LFxuICB7cGF0aDonKionLGNvbXBvbmVudDpOb3RGb3VuZH0sXG5dO1xuIiwiaW1wb3J0IHsgQ29tcG9uZW50LCBzaWduYWwgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcbmltcG9ydCB7IFJvdXRlck91dGxldCB9IGZyb20gJ0Bhbmd1bGFyL3JvdXRlcic7XG5pbXBvcnQgeyBHcmVldGluZ0NvbXBvbmVudCB9IGZyb20gJy4vZXhhbXBsZXMvZ3JlZXRpbmcvZ3JlZXRpbmcuY29tcG9uZW50JztcbmltcG9ydCB7IExheW91dCB9IGZyb20gJy4vbGF5b3V0L2xheW91dCc7XG5cbkBDb21wb25lbnQoe1xuICBzZWxlY3RvcjogJ2FwcC1yb290JyxcbiAgaW1wb3J0czogW1JvdXRlck91dGxldCwgR3JlZXRpbmdDb21wb25lbnQsIExheW91dF0sXG4gIHRlbXBsYXRlVXJsOiAnLi9hcHAuaHRtbCcsXG4gIHN0eWxlVXJsOiAnLi9hcHAubGVzcydcbn0pXG5leHBvcnQgY2xhc3MgQXBwIHtcbiAgcHJvdGVjdGVkIHJlYWRvbmx5IHRpdGxlID0gc2lnbmFsKCdBbmd1bGFyUHJvamVjdCcpO1xuXG4gIC8vIOWkhOeQhuadpeiHquWtkOe7hOS7tueahOS6i+S7tlxuICBvbkdyZWV0aW5nU2VudChtZXNzYWdlOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zb2xlLmxvZygn5pS25Yiw6Zeu5YCZOicsIG1lc3NhZ2UpO1xuICB9XG59XG4iLCI8YXBwLWxheW91dD5cbiAgPCEtLSDnlKjkuo7mj5LlhaXot6/nlLEg5Lya5oqK5YaF5a655oqV5b2x5Yiw5a2QY29tcG9uZW5055qEIDxuZy1jb250ZW50PuS4rTsg6Lev55Sx5Y2g5L2N56ymPHJvdXRlci1vdXRsZXQ+XHTliqjmgIHvvJrmoLnmja4gVVJMIOS7jui3r+eUsemFjee9ruiOt+WPlue7hOS7tiAtLT5cbiAgPHJvdXRlci1vdXRsZXQ+PC9yb3V0ZXItb3V0bGV0PlxuPC9hcHAtbGF5b3V0PlxuPGFwcC1ncmVldGluZ1xuICBbdXNlck5hbWVdPVwiJ+mTtuelpSdcIlxuICBbY2FyZFRpdGxlXT1cIifpl67lgJnljaHniYcnXCJcbiAgKGdyZWV0aW5nU2VudCk9XCJvbkdyZWV0aW5nU2VudCgkZXZlbnQpXCI+XG48L2FwcC1ncmVldGluZz5cbiIsImltcG9ydCB7IENvbXBvbmVudCwgSW5wdXQsIE91dHB1dCwgRXZlbnRFbWl0dGVyLCBzaWduYWwsIGNvbXB1dGVkIH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XG5pbXBvcnQgeyBDb21tb25Nb2R1bGUgfSBmcm9tICdAYW5ndWxhci9jb21tb24nO1xuXG4vKipcbiAqIEBDb21wb25lbnQg6KOF6aWw5Zmo6K+m6Kej56S65L6LXG4gKiBcbiAqIEBDb21wb25lbnQg5pivIEFuZ3VsYXIg5Lit5pyA6YeN6KaB55qE6KOF6aWw5Zmo5LmL5LiA77yM5a6D5bCG5LiA5Liq5pmu6YCa55qEIFR5cGVTY3JpcHQg57G7XG4gKiDmoIforrDkuLogQW5ndWxhciDnu4Tku7bvvIzlubbmj5DkvpvphY3nva7lhYPmlbDmja7mnaXlkYror4kgQW5ndWxhciDlpoLkvZXlpITnkIbor6Xnu4Tku7bjgIJcbiAqL1xuQENvbXBvbmVudCh7XG4gIC8qKlxuICAgKiBzZWxlY3RvciAo6YCJ5oup5ZmoKVxuICAgKiAtLS0tLS0tLS0tLS0tLS0tLVxuICAgKiDlrprkuYnnu4Tku7blnKggSFRNTCDmqKHmnb/kuK3nmoTkvb/nlKjmlrnlvI/jgIJcbiAgICog5Y+v5Lul5pivOlxuICAgKiAgIC0g5YWD57Sg6YCJ5oup5ZmoOiAnYXBwLWdyZWV0aW5nJyAtPiA8YXBwLWdyZWV0aW5nPjwvYXBwLWdyZWV0aW5nPlxuICAgKiAgIC0g5bGe5oCn6YCJ5oup5ZmoOiAnW2FwcC1ncmVldGluZ10nIC0+IDxkaXYgYXBwLWdyZWV0aW5nPjwvZGl2PlxuICAgKiAgIC0g57G76YCJ5oup5ZmoOiAnLmFwcC1ncmVldGluZycgLT4gPGRpdiBjbGFzcz1cImFwcC1ncmVldGluZ1wiPjwvZGl2PlxuICAgKiBcbiAgICog5pyA5L2z5a6e6Le1OiDkvb/nlKjluKbmnInliY3nvIDnmoTlhYPntKDpgInmi6nlmajvvIjlpoIgJ2FwcC0n77yJ5Lul6YG/5YWN5LiOIEhUTUwg5Y6f55Sf5YWD57Sg5oiW56ys5LiJ5pa55bqT5Yay56qBXG4gICAqL1xuICBzZWxlY3RvcjogJ2FwcC1ncmVldGluZycsXG5cbiAgLyoqXG4gICAqIHN0YW5kYWxvbmUgKOeLrOeri+e7hOS7tilcbiAgICogLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICogQW5ndWxhciAxNCsg5byV5YWl55qE54m55oCn44CCXG4gICAqIC0gdHJ1ZTog57uE5Lu25piv54us56uL55qE77yM5Y+v5Lul55u05o6l5a+85YWl5YW25LuW57uE5Lu2L+aooeWdl1xuICAgKiAtIGZhbHNlOiDnu4Tku7blv4XpobvlnKggTmdNb2R1bGUg5Lit5aOw5piO77yI5Lyg57uf5pa55byP77yJXG4gICAqIFxuICAgKiDni6znq4vnu4Tku7bmmK8gQW5ndWxhciDmjqjojZDnmoTnjrDku6PlvIDlj5HmlrnlvI9cbiAgICovXG4gIHN0YW5kYWxvbmU6IHRydWUsXG5cbiAgLyoqXG4gICAqIGltcG9ydHMgKOWvvOWFpSlcbiAgICogLS0tLS0tLS0tLS0tLS1cbiAgICog5b2TIHN0YW5kYWxvbmU6IHRydWUg5pe25L2/55So44CCXG4gICAqIOWIl+WHuuivpee7hOS7tuaooeadv+S4remcgOimgeS9v+eUqOeahOWFtuS7lue7hOS7tuOAgeaMh+S7pOaIlueuoemBk+OAglxuICAgKiBcbiAgICog56S65L6LOiDlpoLmnpzmqKHmnb/kuK3kvb/nlKjkuoYgKm5nSWYsICpuZ0ZvciDnrYnmjIfku6TvvIzpnIDopoHlr7zlhaUgQ29tbW9uTW9kdWxlXG4gICAqL1xuICBpbXBvcnRzOiBbQ29tbW9uTW9kdWxlXSxcblxuICAvKipcbiAgICogdGVtcGxhdGUgdnMgdGVtcGxhdGVVcmwgKOaooeadvylcbiAgICogLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAqIOWumuS5iee7hOS7tueahCBIVE1MIOinhuWbvuOAguS6jOmAieS4gO+8mlxuICAgKiBcbiAgICogMS4gdGVtcGxhdGU6IOWGheiBlOaooeadv++8jOmAguWQiOeugOWNleeahCBIVE1MXG4gICAqICAgIHRlbXBsYXRlOiAnPGgxPkhlbGxvPC9oMT4nXG4gICAqIFxuICAgKiAyLiB0ZW1wbGF0ZVVybDog5aSW6YOo5qih5p2/5paH5Lu26Lev5b6E77yM6YCC5ZCI5aSN5p2C55qEIEhUTUxcbiAgICogICAgdGVtcGxhdGVVcmw6ICcuL2dyZWV0aW5nLmNvbXBvbmVudC5odG1sJ1xuICAgKiBcbiAgICog6L+Z6YeM5L2/55So5YaF6IGU5qih5p2/5L2c5Li656S65L6LXG4gICAqL1xuICB0ZW1wbGF0ZTogYFxuICAgIDxkaXYgY2xhc3M9XCJncmVldGluZy1jYXJkXCI+XG4gICAgICA8aDIgY2xhc3M9XCJncmVldGluZy10aXRsZVwiPnt7IGRpc3BsYXlUaXRsZSgpIH19PC9oMj5cbiAgICAgIFxuICAgICAgPCEtLSDkvb/nlKggQGlmIOaOp+WItua1ge+8iEFuZ3VsYXIgMTcr77yJIC0tPlxuICAgICAgQGlmIChzaG93TWVzc2FnZSgpKSB7XG4gICAgICAgIDxwIGNsYXNzPVwiZ3JlZXRpbmctbWVzc2FnZVwiPlxuICAgICAgICAgIOS9oOWlve+8jDxzdHJvbmc+e3sgZGlzcGxheU5hbWUoKSB9fTwvc3Ryb25nPu+8geasoui/juadpeWIsCBBbmd1bGFyIOS4lueVjO+8gVxuICAgICAgICA8L3A+XG4gICAgICB9XG4gICAgICBcbiAgICAgIDwhLS0g5L2/55So6K6h566X5L+h5Y+3IC0tPlxuICAgICAgPHAgY2xhc3M9XCJncmVldGluZy1pbmZvXCI+XG4gICAgICAgIOa2iOaBr+mVv+W6pjoge3sgbWVzc2FnZUxlbmd0aCgpIH19IOS4quWtl+esplxuICAgICAgPC9wPlxuICAgICAgXG4gICAgICA8IS0tIOS6i+S7tue7keWumuekuuS+iyAtLT5cbiAgICAgIDxkaXYgY2xhc3M9XCJidXR0b24tZ3JvdXBcIj5cbiAgICAgICAgPGJ1dHRvbiAoY2xpY2spPVwidG9nZ2xlTWVzc2FnZSgpXCI+XG4gICAgICAgICAge3sgc2hvd01lc3NhZ2UoKSA/ICfpmpDol48nIDogJ+aYvuekuicgfX3mtojmga9cbiAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDxidXR0b24gKGNsaWNrKT1cInNheUhlbGxvKClcIj7lj5HpgIHpl67lgJk8L2J1dHRvbj5cbiAgICAgIDwvZGl2PlxuICAgICAgXG4gICAgICA8IS0tIEBmb3Ig5b6q546v56S65L6L77yIQW5ndWxhciAxNyvvvIkgLS0+XG4gICAgICBAaWYgKGdyZWV0aW5ncygpLmxlbmd0aCA+IDApIHtcbiAgICAgICAgPHVsIGNsYXNzPVwiZ3JlZXRpbmdzLWxpc3RcIj5cbiAgICAgICAgICBAZm9yIChncmVldGluZyBvZiBncmVldGluZ3MoKTsgdHJhY2sgZ3JlZXRpbmcuaWQpIHtcbiAgICAgICAgICAgIDxsaT57eyBncmVldGluZy50ZXh0IH19IC0ge3sgZ3JlZXRpbmcudGltZSB9fTwvbGk+XG4gICAgICAgICAgfVxuICAgICAgICA8L3VsPlxuICAgICAgfVxuICAgIDwvZGl2PlxuICBgLFxuXG4gIC8qKlxuICAgKiBzdHlsZXMgdnMgc3R5bGVVcmwgdnMgc3R5bGVVcmxzICjmoLflvI8pXG4gICAqIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICog5a6a5LmJ57uE5Lu255qEIENTUyDmoLflvI/jgILlj6/pgInpobnvvJpcbiAgICogXG4gICAqIDEuIHN0eWxlczog5YaF6IGU5qC35byP5pWw57uEXG4gICAqICAgIHN0eWxlczogWydoMSB7IGNvbG9yOiByZWQ7IH0nXVxuICAgKiBcbiAgICogMi4gc3R5bGVVcmw6IOWNleS4quWklumDqOagt+W8j+aWh+S7tu+8iEFuZ3VsYXIgMTcr77yJXG4gICAqICAgIHN0eWxlVXJsOiAnLi9ncmVldGluZy5jb21wb25lbnQuY3NzJ1xuICAgKiBcbiAgICogMy4gc3R5bGVVcmxzOiDlpJrkuKrlpJbpg6jmoLflvI/mlofku7bmlbDnu4RcbiAgICogICAgc3R5bGVVcmxzOiBbJy4vZ3JlZXRpbmcuY29tcG9uZW50LmNzcycsICcuL3NoYXJlZC5jc3MnXVxuICAgKiBcbiAgICog57uE5Lu25qC35byP6buY6K6k5piv5bCB6KOF55qE77yI5Y+q5b2x5ZON5b2T5YmN57uE5Lu277yJXG4gICAqL1xuICBzdHlsZXM6IFtgXG4gICAgLmdyZWV0aW5nLWNhcmQge1xuICAgICAgYm9yZGVyOiAycHggc29saWQgIzc3MDJmZjtcbiAgICAgIGJvcmRlci1yYWRpdXM6IDEycHg7XG4gICAgICBwYWRkaW5nOiAyMHB4O1xuICAgICAgbWFyZ2luOiAxNnB4O1xuICAgICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgI2Y1ZjdmYSAwJSwgI2MzY2ZlMiAxMDAlKTtcbiAgICAgIGJveC1zaGFkb3c6IDAgNHB4IDZweCByZ2JhKDAsIDAsIDAsIDAuMSk7XG4gICAgfVxuICAgIFxuICAgIC5ncmVldGluZy10aXRsZSB7XG4gICAgICBjb2xvcjogIzc3MDJmZjtcbiAgICAgIG1hcmdpbi1ib3R0b206IDE2cHg7XG4gICAgICBmb250LXNpemU6IDEuNXJlbTtcbiAgICB9XG4gICAgXG4gICAgLmdyZWV0aW5nLW1lc3NhZ2Uge1xuICAgICAgY29sb3I6ICMzMzM7XG4gICAgICBmb250LXNpemU6IDEuMXJlbTtcbiAgICAgIHBhZGRpbmc6IDEwcHg7XG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuNyk7XG4gICAgICBib3JkZXItcmFkaXVzOiA4cHg7XG4gICAgfVxuICAgIFxuICAgIC5ncmVldGluZy1pbmZvIHtcbiAgICAgIGNvbG9yOiAjNjY2O1xuICAgICAgZm9udC1zaXplOiAwLjlyZW07XG4gICAgICBtYXJnaW4tdG9wOiAxMHB4O1xuICAgIH1cbiAgICBcbiAgICAuYnV0dG9uLWdyb3VwIHtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBnYXA6IDEwcHg7XG4gICAgICBtYXJnaW4tdG9wOiAxNnB4O1xuICAgIH1cbiAgICBcbiAgICBidXR0b24ge1xuICAgICAgcGFkZGluZzogMTBweCAyMHB4O1xuICAgICAgYm9yZGVyOiBub25lO1xuICAgICAgYm9yZGVyLXJhZGl1czogNnB4O1xuICAgICAgYmFja2dyb3VuZC1jb2xvcjogIzc3MDJmZjtcbiAgICAgIGNvbG9yOiB3aGl0ZTtcbiAgICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgICAgIGZvbnQtc2l6ZTogMXJlbTtcbiAgICAgIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcyBlYXNlO1xuICAgIH1cbiAgICBcbiAgICBidXR0b246aG92ZXIge1xuICAgICAgYmFja2dyb3VuZC1jb2xvcjogIzVjMDFjYztcbiAgICB9XG4gICAgXG4gICAgLmdyZWV0aW5ncy1saXN0IHtcbiAgICAgIG1hcmdpbi10b3A6IDE2cHg7XG4gICAgICBwYWRkaW5nOiAxMHB4O1xuICAgICAgYmFja2dyb3VuZC1jb2xvcjogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjkpO1xuICAgICAgYm9yZGVyLXJhZGl1czogOHB4O1xuICAgICAgbGlzdC1zdHlsZS10eXBlOiBub25lO1xuICAgIH1cbiAgICBcbiAgICAuZ3JlZXRpbmdzLWxpc3QgbGkge1xuICAgICAgcGFkZGluZzogOHB4O1xuICAgICAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNlZWU7XG4gICAgfVxuICAgIFxuICAgIC5ncmVldGluZ3MtbGlzdCBsaTpsYXN0LWNoaWxkIHtcbiAgICAgIGJvcmRlci1ib3R0b206IG5vbmU7XG4gICAgfVxuICBgXVxuXG4gIC8qKlxuICAgKiDlhbbku5bluLjnlKjnmoQgQENvbXBvbmVudCDphY3nva7pgInpobnvvJpcbiAgICogXG4gICAqIGVuY2Fwc3VsYXRpb246IFZpZXdFbmNhcHN1bGF0aW9uLkVtdWxhdGVkICjpu5jorqQpXG4gICAqICAgLSBFbXVsYXRlZDog5qih5oufIFNoYWRvdyBET03vvIjpu5jorqTvvIzmjqjojZDvvIlcbiAgICogICAtIFNoYWRvd0RvbTog5L2/55So5Y6f55SfIFNoYWRvdyBET01cbiAgICogICAtIE5vbmU6IOaXoOWwgeijhe+8jOagt+W8j+WFqOWxgOeUn+aViFxuICAgKiBcbiAgICogY2hhbmdlRGV0ZWN0aW9uOiBDaGFuZ2VEZXRlY3Rpb25TdHJhdGVneS5EZWZhdWx0XG4gICAqICAgLSBEZWZhdWx0OiDpu5jorqTmo4DmtYvnrZbnlaVcbiAgICogICAtIE9uUHVzaDog5LuF5Zyo6L6T5YWl5Y+Y5YyW5oiW5LqL5Lu26Kem5Y+R5pe25qOA5rWL77yI5oCn6IO95LyY5YyW77yJXG4gICAqIFxuICAgKiBwcm92aWRlcnM6IFtdXG4gICAqICAgLSDnu4Tku7bnuqfliKvnmoTkvp3otZbms6jlhaXmj5DkvpvogIVcbiAgICogXG4gICAqIGhvc3Q6IHt9XG4gICAqICAgLSDnu5Hlrprlrr/kuLvlhYPntKDnmoTlsZ7mgKfjgIHnsbvjgIHmoLflvI/nrYlcbiAgICogXG4gICAqIGFuaW1hdGlvbnM6IFtdXG4gICAqICAgLSDnu4Tku7bliqjnlLvlrprkuYlcbiAgICovXG59KVxuZXhwb3J0IGNsYXNzIEdyZWV0aW5nQ29tcG9uZW50IHtcbiAgLyoqXG4gICAqIEBJbnB1dCgpIC0g6L6T5YWl5bGe5oCnXG4gICAqIC0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgICog5YWB6K6454i257uE5Lu25ZCR5a2Q57uE5Lu25Lyg6YCS5pWw5o2uXG4gICAqIFxuICAgKiDkvb/nlKjmlrnlvI86XG4gICAqIDxhcHAtZ3JlZXRpbmcgW3VzZXJOYW1lXT1cIiflvKDkuIknXCIgW2NhcmRUaXRsZV09XCIn5qyi6L+O6aG16Z2iJ1wiPjwvYXBwLWdyZWV0aW5nPlxuICAgKiBcbiAgICogQW5ndWxhciAxNysg5o6o6I2Q5L2/55SoIHNpZ25hbCDkvZzkuLrovpPlhaVcbiAgICovXG4gIEBJbnB1dCgpIHNldCB1c2VyTmFtZSh2YWx1ZTogc3RyaW5nKSB7XG4gICAgdGhpcy5fdXNlck5hbWUuc2V0KHZhbHVlKTtcbiAgfVxuICBcbiAgQElucHV0KCkgc2V0IGNhcmRUaXRsZSh2YWx1ZTogc3RyaW5nKSB7XG4gICAgdGhpcy5fY2FyZFRpdGxlLnNldCh2YWx1ZSk7XG4gIH1cblxuICAvKipcbiAgICogQE91dHB1dCgpIC0g6L6T5Ye65bGe5oCnXG4gICAqIC0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gICAqIOWFgeiuuOWtkOe7hOS7tuWQkeeItue7hOS7tuWPkemAgeS6i+S7tlxuICAgKiBcbiAgICog5L2/55So5pa55byPOlxuICAgKiA8YXBwLWdyZWV0aW5nIChncmVldGluZ1NlbnQpPVwib25HcmVldGluZygkZXZlbnQpXCI+PC9hcHAtZ3JlZXRpbmc+XG4gICAqL1xuICBAT3V0cHV0KCkgZ3JlZXRpbmdTZW50ID0gbmV3IEV2ZW50RW1pdHRlcjxzdHJpbmc+KCk7XG5cbiAgLy8g5YaF6YOo54q25oCB5L2/55SoIHNpZ25hbHPvvIhBbmd1bGFyIDE2KyDlk43lupTlvI/ljp/or63vvIlcbiAgcHJpdmF0ZSBfdXNlck5hbWUgPSBzaWduYWwoJ+iuv+WuoicpO1xuICBwcml2YXRlIF9jYXJkVGl0bGUgPSBzaWduYWwoJ+mXruWAmee7hOS7tuekuuS+iycpO1xuICBcbiAgLy8g5YWs5byA55qE5Y+q6K+7IHNpZ25hbHMg5L6b5qih5p2/5L2/55SoXG4gIHByb3RlY3RlZCByZWFkb25seSBkaXNwbGF5TmFtZSA9IHRoaXMuX3VzZXJOYW1lLmFzUmVhZG9ubHkoKTtcbiAgcHJvdGVjdGVkIHJlYWRvbmx5IGRpc3BsYXlUaXRsZSA9IHRoaXMuX2NhcmRUaXRsZS5hc1JlYWRvbmx5KCk7XG4gIFxuICAvLyDnu4Tku7blhoXpg6jnirbmgIFcbiAgcHJvdGVjdGVkIHJlYWRvbmx5IHNob3dNZXNzYWdlID0gc2lnbmFsKHRydWUpO1xuICBwcm90ZWN0ZWQgcmVhZG9ubHkgZ3JlZXRpbmdzID0gc2lnbmFsPHsgaWQ6IG51bWJlcjsgdGV4dDogc3RyaW5nOyB0aW1lOiBzdHJpbmcgfVtdPihbXSk7XG4gIFxuICBwcml2YXRlIGdyZWV0aW5nSWQgPSAwO1xuXG4gIC8qKlxuICAgKiBjb21wdXRlZCgpIC0g6K6h566X5L+h5Y+3XG4gICAqIC0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAgKiDln7rkuo7lhbbku5bkv6Hlj7foh6rliqjorqHnrpfnmoTmtL7nlJ/lgLxcbiAgICog5b2T5L6d6LWW55qE5L+h5Y+35Y+Y5YyW5pe26Ieq5Yqo5pu05pawXG4gICAqL1xuICBwcm90ZWN0ZWQgcmVhZG9ubHkgbWVzc2FnZUxlbmd0aCA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICBjb25zdCBtZXNzYWdlID0gYOS9oOWlve+8jCR7dGhpcy5kaXNwbGF5TmFtZSgpfe+8geasoui/juadpeWIsCBBbmd1bGFyIOS4lueVjO+8gWA7XG4gICAgcmV0dXJuIG1lc3NhZ2UubGVuZ3RoO1xuICB9KTtcblxuICAvKipcbiAgICog57uE5Lu25pa55rOVXG4gICAqIC0tLS0tLS0tXG4gICAqIOWkhOeQhueUqOaIt+S6pOS6kuWSjOS4muWKoemAu+i+kVxuICAgKi9cbiAgdG9nZ2xlTWVzc2FnZSgpOiB2b2lkIHtcbiAgICB0aGlzLnNob3dNZXNzYWdlLnVwZGF0ZSh2YWx1ZSA9PiAhdmFsdWUpO1xuICB9XG5cbiAgc2F5SGVsbG8oKTogdm9pZCB7XG4gICAgY29uc3QgZ3JlZXRpbmcgPSB7XG4gICAgICBpZDogKyt0aGlzLmdyZWV0aW5nSWQsXG4gICAgICB0ZXh0OiBg5ZCRICR7dGhpcy5kaXNwbGF5TmFtZSgpfSDpl67lpb1gLFxuICAgICAgdGltZTogbmV3IERhdGUoKS50b0xvY2FsZVRpbWVTdHJpbmcoKVxuICAgIH07XG4gICAgXG4gICAgLy8g5pu05paw6Zeu5YCZ5YiX6KGoXG4gICAgdGhpcy5ncmVldGluZ3MudXBkYXRlKGxpc3QgPT4gWy4uLmxpc3QsIGdyZWV0aW5nXSk7XG4gICAgXG4gICAgLy8g5ZCR54i257uE5Lu25Y+R6YCB5LqL5Lu2XG4gICAgdGhpcy5ncmVldGluZ1NlbnQuZW1pdChncmVldGluZy50ZXh0KTtcbiAgfVxufSIsImltcG9ydCB7IENvbXBvbmVudCB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuXG5AQ29tcG9uZW50KHtcbiAgc2VsZWN0b3I6ICdhcHAtZm9vdGVyJyxcbiAgaW1wb3J0czogW10sXG4gIHRlbXBsYXRlVXJsOiAnLi9mb290ZXIuaHRtbCcsXG4gIHN0eWxlVXJsOiAnLi9mb290ZXIubGVzcycsXG59KVxuZXhwb3J0IGNsYXNzIEZvb3RlciB7XG4gIGRhdGUgPSBuZXcgRGF0ZSgpO1xufVxuIiwiPCEtLSDkvb/nlKg8bmctY29udGVudD7lj6/ku6XmiopsYXlvdXQuaHRtbOmHjOmdouWvueW6lOWIsCA8YXBwLWZvb3Rlcj7nmoTlhoXlrrnmipXlsITov4fmnaXvvIzlj4Lop4FsYXlvdXIuaHRtbC0tPlxuPCEtLSA8bmctY29udGVudD48L25nLWNvbnRlbnQ+IC0tPlxuXG48IS0tIOaKleWwhOWkmuS4queahOaXtuWAme+8jOWPr+S7pea3u+WKoHNlbGVjdG9y5bm25ZyoIDxhcHAtZm9vdGVyPuS4reacieWvueW6lOeahOWAvCzvvIzlj4Lop4FsYXlvdXIuaHRtbC0tPlxuPCEtLSA8bmctY29udGVudCBzZWxlY3Q9XCIjc2VsZWN0b3IxXCI+PC9uZy1jb250ZW50PlxuPG5nLWNvbnRlbnQgc2VsZWN0PVwiI3NlbGVjdG9yMlwiPjwvbmctY29udGVudD5cbjxuZy1jb250ZW50IHNlbGVjdD1cIiNzZWxlY3RvcjNcIj48L25nLWNvbnRlbnQ+IC0tPlxuXG5BbnQgRGVzaWduIMKpe3sgZGF0ZS5nZXRGdWxsWWVhcigpIH19IEltcGxlbWVudCBCeSBBbmd1bGFyXG4iLCJpbXBvcnQgeyBGb290ZXIgfSBmcm9tICcuL2Zvb3Rlci9mb290ZXInO1xuaW1wb3J0IHsgQ29tcG9uZW50IH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XG5pbXBvcnQgeyBIZWFkZXIgfSBmcm9tICcuL2hlYWRlci9oZWFkZXInO1xuaW1wb3J0IHsgTnpMYXlvdXRNb2R1bGUgfSBmcm9tICduZy16b3Jyby1hbnRkL2xheW91dCc7XG5pbXBvcnQgeyBOekRyb3Bkb3duTW9kdWxlIH0gZnJvbSAnbmctem9ycm8tYW50ZC9kcm9wZG93bic7XG5cblxuQENvbXBvbmVudCh7XG4gIHNlbGVjdG9yOiAnYXBwLWxheW91dCcsXG4gIGltcG9ydHM6IFtIZWFkZXIsIEZvb3RlcixOekxheW91dE1vZHVsZSwgTnpEcm9wZG93bk1vZHVsZV0sXG4gIHRlbXBsYXRlVXJsOiAnLi9sYXlvdXQuaHRtbCcsXG4gIHN0eWxlVXJsOiAnLi9sYXlvdXQubGVzcycsXG59KVxuZXhwb3J0IGNsYXNzIExheW91dCB7XG4gIGNsYXNzb2JqOm9iamVjdCA9IHtcbiAgICBuYW1lOlwi5b6u5L+h5bCP56iL5bqP6K++56iLXCIsXG4gICAgdGVhY2hlcjpcInlpbnhpYW5nXCIsXG4gICAgbGluazpcImh0dHBzOi8vYW5ndWxhci5kZXYvdHV0b3JpYWxzL2xlYXJuLWFuZ3VsYXIvMi11cGRhdGluZy10aGUtY29tcG9uZW50LWNsYXNzXCJcbiAgfTtcblxuICBkYXRlPW5ldyBEYXRlKCk7XG59XG4iLCIgICAgPG56LWxheW91dCBjbGFzcz1cImxheW91dFwiPlxuICAgICAgPG56LWhlYWRlcj5cbiAgICAgICAgPGFwcC1oZWFkZXI+PC9hcHAtaGVhZGVyPlxuICAgICAgPC9uei1oZWFkZXI+XG5cbiAgICAgIDxuei1jb250ZW50PlxuICAgICAgICA8IS0tIDxuei1icmVhZGNydW1iPlxuICAgICAgICAgIDxuei1icmVhZGNydW1iLWl0ZW0+SG9tZTwvbnotYnJlYWRjcnVtYi1pdGVtPlxuICAgICAgICAgIDxuei1icmVhZGNydW1iLWl0ZW0+TGlzdDwvbnotYnJlYWRjcnVtYi1pdGVtPlxuICAgICAgICAgIDxuei1icmVhZGNydW1iLWl0ZW0+QXBwPC9uei1icmVhZGNydW1iLWl0ZW0+XG4gICAgICAgIDwvbnotYnJlYWRjcnVtYj4gLS0+XG5cbiAgICAgICAgPCEtLSA8bmctY29udGFpbmVyICpuZ1RlbXBsYXRlT3V0bGV0PVwicmVmVGVtcGxhdGU7IGNvbnRleHQ6IGNsYXNzb2JqXCI+XG4gICAgICAgIDwvbmctY29udGFpbmVyPlxuICAgICAgICA8bmctdGVtcGxhdGUgI3JlZlRlbXBsYXRlIGxldC1uYW1lPVwibmFtZVwiIGxldC10ZWFjaGVyPVwidGVhY2hlclwiIGxldC1saW5rPVwibGlua1wiPlxuICAgICAgICAgIDxwPuivvueoi+WQjeWtlzp7e25hbWV9fTwvcD5cbiAgICAgICAgICA8aDU+6ICB5biI5piv77yae3t0ZWFjaGVyfX08L2g1PlxuICAgICAgICAgIDxoNT7pk77mjqXmmK/vvJp7e2xpbmt9fTwvaDU+XG4gICAgICAgIDwvbmctdGVtcGxhdGU+IC0tPlxuXG4gICAgICAgICA8IS0tIOS9v+eUqG5nLWNvbnRlbnTov5vooYwg5YaF5a655oqV5b2x77yM5oqVYXBwLmh0bWzkuK3nmoQ8YXBwLWxheW91dD7ph4zpnaLnmoQ8cm91dGVyLW91dGxldD4gLS0+XG4gICAgICAgIDxuZy1jb250ZW50PjwvbmctY29udGVudD5cbiAgICAgIDwvbnotY29udGVudD5cblxuICAgICAgPG56LWZvb3Rlcj5cbiAgICAgICAgIDxhcHAtZm9vdGVyPlxuICAgICAgICAgIDwhLS0gQW50IERlc2lnbiDCqXt7IGRhdGUuZ2V0RnVsbFllYXIoKSB9fSBJbXBsZW1lbnQgQnkgQW5ndWxhciAtLT5cbiAgICAgICAgIDwvYXBwLWZvb3Rlcj5cbiAgICAgICAgIDwhLS0gPGFwcC1mb290ZXI+XG4gICAgICAgICAgICA8ZGl2IGlkPVwic2VsZWN0b3IxXCI+Zmlyc3Qgc2VsZWN0b3I8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgaWQ9XCJzZWxlY3RvcjJcIj5zZWNvbmQgc2VsZWN0b3I8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgaWQ9XCJzZWxlY3RvcjNcIj50aGlyZCBzZWxlY3RvcjwvZGl2PlxuICAgICAgICAgPC9hcHAtZm9vdGVyPiAtLT5cbiAgICAgIDwvbnotZm9vdGVyPlxuICAgIDwvbnotbGF5b3V0PlxuIiwiaW1wb3J0IHsgVGhlbWVTZXJ2aWNlIH0gZnJvbSAnLi8uLi8uLi9zZXJ2aWNlcy90aGVtZSc7XG5pbXBvcnQgeyBDb21wb25lbnQsIE9uSW5pdCB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuaW1wb3J0IHsgTnpEcm9wZG93bk1vZHVsZSB9IGZyb20gJ25nLXpvcnJvLWFudGQvZHJvcGRvd24nO1xuaW1wb3J0IHsgTnpJY29uTW9kdWxlIH0gZnJvbSAnbmctem9ycm8tYW50ZC9pY29uJztcbmltcG9ydCB7IE56QXZhdGFyTW9kdWxlIH0gZnJvbSAnbmctem9ycm8tYW50ZC9hdmF0YXInO1xuaW1wb3J0IHsgUm91dGVyLCBSb3V0ZXJNb2R1bGUgfSBmcm9tICdAYW5ndWxhci9yb3V0ZXInO1xuXG5cbmludGVyZmFjZSBtZW51SW5mbyB7XG4gIG5hbWU6c3RyaW5nLFxuICBsaW5rOnN0cmluZyxcbiAgbGlzdD86bWVudUluZm9bXVxufVxuQENvbXBvbmVudCh7XG4gIHNlbGVjdG9yOiAnYXBwLWhlYWRlcicsXG4gIGltcG9ydHM6IFtOekRyb3Bkb3duTW9kdWxlLCBOekljb25Nb2R1bGUsIE56QXZhdGFyTW9kdWxlLCBSb3V0ZXJNb2R1bGVdLFxuICB0ZW1wbGF0ZVVybDogJy4vaGVhZGVyLmh0bWwnLFxuICBzdHlsZVVybDogJy4vaGVhZGVyLmxlc3MnLFxufSlcbmV4cG9ydCBjbGFzcyBIZWFkZXIgaW1wbGVtZW50cyBPbkluaXQge1xuICBtZW51TGlzdDogbWVudUluZm9bXSA9IFtcbiAgICB7IG5hbWU6ICfpppbpobUnLCBsaW5rOiAnJyB9LFxuICAgIHtcbiAgICAgIG5hbWU6ICflhajpg6jor77nqIsnLFxuICAgICAgbGluazogJy9jb3Vyc2UvZXhwbG9yZScsXG4gICAgfSxcbiAgICB7XG4gICAgICBuYW1lOiAnVW5pdHknLFxuICAgICAgbGluazogJy9jbGFzc3Jvb20vNS9pbnRyb2R1Y3Rpb24nLFxuICAgIH0sXG4gICAge1xuICAgICAgbmFtZTogJ+iZmuW5uycsXG4gICAgICBsaW5rOiAnL2NsYXNzcm9vbS8xMS9pbnRyb2R1Y3Rpb24nLFxuICAgIH0sXG4gICAge1xuICAgICAgbmFtZTogJ0NvY29zJyxcbiAgICAgIGxpbms6ICcvY2xhc3Nyb29tLzIwL2ludHJvZHVjdGlvbicsXG4gICAgfSxcbiAgICB7XG4gICAgICBuYW1lOiAnR29kb3QnLFxuICAgICAgbGluazogJy9jb3Vyc2UvZXhwbG9yZS9nb2RvdCcsXG4gICAgfSxcbiAgICB7XG4gICAgICBuYW1lOiAnSmF2YScsXG4gICAgICBsaW5rOiAnL2NsYXNzcm9vbS8xMy9pbnRyb2R1Y3Rpb24nLFxuICAgIH0sXG4gICAge1xuICAgICAgbmFtZTogJ1B5dGhvbiBBSScsXG4gICAgICBsaW5rOiAnL2NsYXNzcm9vbS8xNC9pbnRyb2R1Y3Rpb24nLFxuICAgIH0sXG4gICAge1xuICAgICAgbmFtZTogJ+WNleWNluivvicsXG4gICAgICBsaW5rOiAnL2NvdXJzZS9leHBsb3JlL2RtaycsXG4gICAgfSxcbiAgICB7XG4gICAgICBuYW1lOiAn5YW25LuWJyxcbiAgICAgIGxpbms6ICcvZm9yLWVsc2UnLFxuICAgICAgbGlzdDogW1xuICAgICAgICB7IG5hbWU6ICflvq7kv6FBcGxhbicsIGxpbms6ICcvd3gtYXBsYW4nIH0sXG4gICAgICAgIHsgbmFtZTogJ+W+ruS/oUFwbGFuIGNsYXNzJywgbGluazogJy9jbGFzcycgfSxcbiAgICAgICAgeyBuYW1lOiAn5b6u5L+hQXBsYW4gcGxhbjEnLCBsaW5rOiAnL3BsYW4vMS9pbnRyb2R1Y3Rpb24nIH0sXG4gICAgICAgIHsgbmFtZTogJ+W+ruS/oUFwbGFuIHBsYW4yJywgbGluazogJy9wbGFuLzIvaW50cm9kdWN0aW9uJyB9LFxuICAgICAgICB7IG5hbWU6ICfni6znq4vmuLjmiI8nLCBsaW5rOiAnL2NvdXJzZS9leHBsb3JlL2luZGllJyB9LFxuICAgICAgICB7IG5hbWU6ICfmuLjmiI/nvo7mnK8nLCBsaW5rOiAnL2NvdXJzZS9leHBsb3JlL2FydCcgfSxcbiAgICAgICAgeyBuYW1lOiAn5YmN56uvJywgbGluazogJy9jb3Vyc2UvZXhwbG9yZS9mcm9udGVuZCcgfSxcbiAgICAgICAgeyBuYW1lOiAnTGludXjov5Dnu7QnLCBsaW5rOiAnL2NvdXJzZS9leHBsb3JlL2xpbnV4JyB9LFxuICAgICAgICB7IG5hbWU6ICflpKfmlbDmja4nLCBsaW5rOiAnL2NvdXJzZS9leHBsb3JlL2JpZ2RhdGEnIH0sXG4gICAgICBdLFxuICAgIH0sXG4gIF07XG5cbiAgLy8g6KaB5L2/55SoIGBuZ09uSW5pdGAg55Sf5ZG95ZGo5pyf6ZKp5a2Q77yM57uE5Lu26ZyA6KaB5a6e546wIGBPbkluaXRgIOaOpeWPo1xuICBuZ09uSW5pdCgpIHtcbiAgIGRvY3VtZW50LmNvb2tpZT1cInVzZXJuYW1lPXlpbnhpYW5nXCJcbiAgIHNlc3Npb25TdG9yYWdlLnNldEl0ZW0oXCJ0aGVtZVwiLCBcImRhcmsgIFwiKVxuICB9XG5cbiAgY29uc3RydWN0b3IocHJpdmF0ZSB0aGVtZVNlcnZpY2U6IFRoZW1lU2VydmljZSwgcHJpdmF0ZSByb3V0ZXI6Um91dGVyKXt9XG5cbiAgY2hhbmdlVGhlbWUodGhlbWU6c3RyaW5nKSB7XG4gICAgbG9jYWxTdG9yYWdlLnNldEl0ZW0oXCJ0aGVtZVwiLCB0aGVtZSk7XG4gICAgdGhpcy50aGVtZVNlcnZpY2UuY2hhbmdlVG9sb2NhbFRoZW0oKTtcbiAgfVxuXG4gIG5hdmlnYXRlVG9MaW5rKGxpbms6IHN0cmluZykge1xuICAgIHRoaXMucm91dGVyLm5hdmlnYXRlKFtsaW5rXSwgeyBxdWVyeVBhcmFtczogeyBwYXNzd29yZDogJ3B3NGFsbCcgfSB9KTtcbiAgfVxufVxuIiwiPCEtLSA8YSBuei1kcm9wZG93biBbbnpEcm9wZG93bk1lbnVdPVwibWVudVwiPlxuICDpppbpobVcbjwvYT5cbjxhIG56LWRyb3Bkb3duIFtuekRyb3Bkb3duTWVudV09XCJtZW51XCI+XG4gIOWFqOmDqOivvueoi1xuPC9hPlxuPG56LWRyb3Bkb3duLW1lbnUgI21lbnU9XCJuekRyb3Bkb3duTWVudVwiPlxuICA8dWwgbnotbWVudSBuelNlbGVjdGFibGU+XG4gICAgPGxpIG56LW1lbnUtaXRlbT4xc3QgbWVudSBpdGVtPC9saT5cbiAgICA8bGkgbnotbWVudS1pdGVtPjJuZCBtZW51IGl0ZW08L2xpPlxuICAgIDxsaSBuei1tZW51LWl0ZW0+M3JkIG1lbnUgaXRlbTwvbGk+XG4gICAgPGxpIG56LW1lbnUtaXRlbSBuekRhbmdlcj40dGggZGFuZ2VyIGl0ZW08L2xpPlxuICA8L3VsPlxuPC9uei1kcm9wZG93bi1tZW51PiAtLT5cblxuPCEtLSDml6flhpnms5UgKGRlcHJlY2F0ZWQpXG48bmctY29udGFpbmVyICpuZ0Zvcj1cImxldCBpdGVtIG9mIG1lbnVMaXN0XCI+XG4gIDxhIG56LWRyb3Bkb3duIFtuekRyb3Bkb3duTWVudV09XCJtZW51XCIgKm5nSWY9XCJpdGVtLmxpc3QgZWxzZSBvbmx5U2hvd0l0ZW1OYW1lXCI+XG4gICAge3tpdGVtLm5hbWV9fVxuICA8L2E+XG4gIDxuei1kcm9wZG93bi1tZW51ICNtZW51PVwibnpEcm9wZG93bk1lbnVcIj5cbiAgICA8dWwgbnotbWVudSBuelNlbGVjdGFibGU+XG4gICAgICA8bGkgbnotbWVudS1pdGVtICpuZ0Zvcj1cImxldCBzdWJJdGVtIG9mIGl0ZW0ubGlzdFwiPlxuICAgICAgICB7e3N1Ykl0ZW0ubmFtZX19XG4gICAgICA8L2xpPlxuICAgIDwvdWw+XG4gIDwvbnotZHJvcGRvd24tbWVudT5cblxuICA8bmctdGVtcGxhdGUgI29ubHlTaG93SXRlbU5hbWU+XG4gICAgPGE+e3tpdGVtLm5hbWV9fTwvYT5cbiAgPC9uZy10ZW1wbGF0ZT5cbjwvbmctY29udGFpbmVyPlxuLS0+XG5cbjwhLS0g5paw5YaZ5rOVIEBmb3IvQGlmIC0tPlxuIDxhIGhyZWY9XCJodHRwczovL3d3dy5zaWtpZWR1LmNvbS9cIiB0YXJnZXQ9XCJfYmxhbmtcIj5cbiAgPGltZyBjbGFzcz1cImhlYWRlci1sb2dvXCIgc3JjPVwiL2ltYWdlcy9sb2dvLnBuZ1wiIGFsdD1cImxvZ29cIj5cbiA8L2E+XG5AZm9yIChpdGVtIG9mIG1lbnVMaXN0OyB0cmFjayBpdGVtLm5hbWUpIHtcbiAgQGlmIChpdGVtLmxpc3QpIHtcbiAgICA8IS0tIOeUqHJvdXRlckxpbmsg6L+b6KGM6Lev55Sx6Lez6L2sLS0+XG4gICAgIDwhLS0gX1/oh6rliqjmt7vliqAgQ1NTIOexu19f77ya5b2T6ZO+5o6l5a+55bqU55qE6Lev55Sx5aSE5LqO5r+A5rS754q25oCB5pe277yMQW5ndWxhciDkvJroh6rliqjlsIYgYHJvdXRlci1saW5rLWFjdGl2ZWAg6L+Z5LiqIENTUyDnsbvmt7vliqDliLDor6XlhYPntKDkuIogLS0+XG4gICAgPGEgbnotZHJvcGRvd24gW256RHJvcGRvd25NZW51XT1cIm1lbnVcIiBjbGFzcz1cIm1lbnUtdGl0bGVcIiBbcm91dGVyTGlua109XCJpdGVtLmxpbmtcIiByb3V0ZXJMaW5rQWN0aXZlPVwicm91dGVyLWxpbmstYWN0aXZlXCI+XG4gICAgICB7e2l0ZW0ubmFtZX19XG4gICAgICA8bnotaWNvbiBuelR5cGU9XCJjYXJldC1kb3duXCIgbnpUaGVtZT1cIm91dGxpbmVcIiAvPlxuICAgIDwvYT5cbiAgICA8bnotZHJvcGRvd24tbWVudSAjbWVudT1cIm56RHJvcGRvd25NZW51XCI+XG4gICAgICA8dWwgbnotbWVudSBuelNlbGVjdGFibGU+XG4gICAgICAgIEBmb3IgKHN1Ykl0ZW0gb2YgaXRlbS5saXN0OyB0cmFjayBzdWJJdGVtLm5hbWUpIHtcbiAgICAgICAgICA8IS0tIHJvdXRlckxpbmsg5pa55byPIC0tPlxuICAgICAgICAgIDxsaSBuei1tZW51LWl0ZW0gW3JvdXRlckxpbmtdPVwic3ViSXRlbS5saW5rXCIgcm91dGVyTGlua0FjdGl2ZT1cInJvdXRlci1saW5rLWFjdGl2ZVwiIFtxdWVyeVBhcmFtc109XCJ7bmFtZTonY2xhc3MnLCB0eXBlOidwdzRhbGwnfVwiPnt7c3ViSXRlbS5uYW1lfX08L2xpPlxuXG4gICAgICAgICAgPCEtLSDlh73mlbDosIPnlKjmlrnlvI8gLS0+XG4gICAgICAgICAgPCEtLSA8bGkgbnotbWVudS1pdGVtIChjbGljayk9XCJuYXZpZ2F0ZVRvTGluayhzdWJJdGVtLmxpbmspXCI+IHt7c3ViSXRlbS5uYW1lfX0gPC9saT4gLS0+XG4gICAgICAgIH1cbiAgICAgIDwvdWw+XG4gICAgPC9uei1kcm9wZG93bi1tZW51PlxuICB9IEBlbHNlIHtcbiAgICA8YSBjbGFzcz1cIm1lbnUtdGl0bGVcIiBbcm91dGVyTGlua109XCJpdGVtLmxpbmtcIiByb3V0ZXJMaW5rQWN0aXZlPVwicm91dGVyLWxpbmstYWN0aXZlXCIgW3JvdXRlckxpbmtBY3RpdmVPcHRpb25zXT1cInsgZXhhY3Q6IHRydWUgfVwiPnt7aXRlbS5uYW1lfX08L2E+XG4gIH1cbn1cblxuPG56LWF2YXRhciBbbnpTaXplXT1cIjQwXCIgbnotZHJvcGRvd24gW256RHJvcGRvd25NZW51XT1cInRoZW1lXCIgIGNsYXNzPVwiaGVhZGVyLXRoZW1lXCIgbnpTcmM9XCIvL3pvcy5hbGlwYXlvYmplY3RzLmNvbS9ybXNwb3J0YWwvT0RUTGNqeEFmdnFieEhuVlhDWVgucG5nXCIgLz5cbjxuei1kcm9wZG93bi1tZW51ICN0aGVtZT1cIm56RHJvcGRvd25NZW51XCI+XG4gIDx1bCBuei1tZW51IG56U2VsZWN0YWJsZT5cbiAgICA8bGkgbnotbWVudS1pdGVtIChjbGljayk9XCJjaGFuZ2VUaGVtZSgnZGVmYXVsdCcpXCI+ZGVmYXVsdCB0aGVtZTwvbGk+XG4gICAgPGxpIG56LW1lbnUtaXRlbSAoY2xpY2spPVwiY2hhbmdlVGhlbWUoJ2RhcmsnKVwiPmRhcmsgdGhlbWU8L2xpPlxuICA8L3VsPlxuPC9uei1kcm9wZG93bi1tZW51PlxuIl0sIm1hcHBpbmdzIjoiOzs7Ozs7O0FBQUEsU0FBUyw0QkFBNEI7OztBQ0FyQzs7OztTQUFTLGtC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QSwwQkFBQTs7b0JERVBDLGVBQWMsbUJBQW1CLE1BQU0sR0FBQSxlQUFBLEVBQUEsQ0FBQTs7O2lGQUl0QyxLQUFHLENBQUE7VUFOZkM7dUJBQ1csWUFBVSxTQUNYLENBQUNELGVBQWMsbUJBQW1CLE1BQU0sR0FBQyxVQUFBOzs7Ozs7Ozs7RUFBQSxDQUFBOzs7O2tGQUl2QyxLQUFHLEVBQUEsV0FBQSxPQUFBLFVBQUEsY0FBQSxZQUFBLEdBQUEsQ0FBQTtBQUFBLEdBQUE7Ozs7Ozs7Z0VBQUgsS0FBRyxFQUFBLFNBQUEsQ0FBQUUsSUFBQSxHQUFBLENBQUFGLGVBQUEsbUJBQUEsUUFBQUMsV0FBQSxHQUFBLGFBQUEsRUFBQSxDQUFBO0VBQUE7QUFBQSxHQUFBLE9BQUEsY0FBQSxlQUFBLGNBQUEsWUFBQSxLQUFBLElBQUEsQ0FBQTtBQUFBLEdBQUEsT0FBQSxjQUFBLGVBQUEsZUFBQSxZQUFBLE9BQUEsWUFBQSxJQUFBLEdBQUEsNEJBQUEsT0FBQSxFQUFBLE9BQUEsTUFBQSxZQUFBLEVBQUEsU0FBQSxDQUFBO0FBQUEsR0FBQTs7O0FsQlBoQixxQkFBcUIsS0FBSyxTQUFTLEVBQ2hDLE1BQU0sQ0FBQyxRQUFRLFFBQVEsTUFBTSxHQUFHLENBQUM7IiwibmFtZXMiOlsiVGhlbWVUeXBlIiwiQ29tcG9uZW50IiwiTnpDYXJkTW9kdWxlIiwiTnpGbGV4TW9kdWxlIiwiTnpJY29uTW9kdWxlIiwiaTAiLCJOekNhcmRNb2R1bGUiLCJOekZsZXhNb2R1bGUiLCJOekljb25Nb2R1bGUiLCJDb21wb25lbnQiLCJpMCIsImkxIiwiaTIiLCJpMyIsImk0IiwiQ29tcG9uZW50IiwiaTAiLCJpMSIsIkNvbXBvbmVudCIsImkwIiwiaTEiLCJDb21wb25lbnQiLCJpMCIsImkxIiwiQ29tcG9uZW50IiwiaTAiLCJpMSIsIkNvbXBvbmVudCIsImkwIiwiQ29tcG9uZW50Iiwic2lnbmFsIiwiUm91dGVyT3V0bGV0IiwiQ29tcG9uZW50IiwiSW5wdXQiLCJPdXRwdXQiLCJFdmVudEVtaXR0ZXIiLCJpMCIsImkxIiwiQ29tcG9uZW50IiwiaTAiLCJDb21wb25lbnQiLCJDb21wb25lbnQiLCJOekljb25Nb2R1bGUiLCJSb3V0ZXJNb2R1bGUiLCJfYzAiLCJfZm9yVHJhY2swIiwiTnpJY29uTW9kdWxlIiwiUm91dGVyTW9kdWxlIiwiQ29tcG9uZW50IiwiaTAiLCJpMyIsImk0IiwiaTUiLCJpNiIsImkyIiwiTnpEcm9wZG93bk1vZHVsZSIsIl9jMCIsIkNvbXBvbmVudCIsImkwIiwiaTEiLCJpMiIsImkzIiwic2lnbmFsIiwiUm91dGVyT3V0bGV0IiwiQ29tcG9uZW50IiwiaTAiXX0=