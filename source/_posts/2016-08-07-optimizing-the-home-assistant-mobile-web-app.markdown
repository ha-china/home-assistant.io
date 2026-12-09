---
title: "优化 Home Assistant 移动端 Web 应用"
description: "为改进我们的移动端 Web 应用所做的一系列优化的完整清单。"
date: 2016-08-07 12:36 -0700
date_formatted: "August 7, 2016"
author: Paulus Schoutsen
categories: Technology
og_image: /images/blog/2016-08-optimizing-web-app/performance-diagram.png
---

_这篇博客文章将详细介绍最近对 Home Assistant 前端所做的性能优化。如果你对这个应用还不熟悉，可以看看[在线演示][demo]和[源代码][hap]。_

TL; DR：不要魔改框架，分离职责，减少交付内容，使用 service worker，使用（未来的）Web 标准。

今年在 Google I/O 上，我听了 Polymer 团队的 Monica 关于 Web 组件和性能的演讲。在她的演讲中，[她提到了 Polymer 团队用来提升速度的一条信条][mantra]：**少做事，保持懒惰**。

少做事，保持懒惰。听起来显而易见，但我花了一段时间才真正领悟。我认为我写的大部分代码都相当快，但我很少停下来认真审视它在实际中是如何以及何时运行的。我们什么时候需要结果？能不能推迟？

于是，我开始了一段旅程，批判性地审视 Home Assistant 应用的工作方式，以及如何让它更快。下面是我为了让它变快所做的各种事情的清单。

我希望这份清单能对其他人有所帮助，无论是作为优化自己应用的指南，还是作为构建新应用时避免踩坑的参考。

首先要做的是测量。Home Assistant 前端是一个移动端 Web 应用，所以我们不应该在拥有 8 核处理器和数 GB 内存的机器上测量，而应该在移动端 Web 应用预期运行的设备上测量：手机。下面是使用 Home Assistant 0.18.2（优化前）和 Google Chrome 53 录制的两条时间线。**在我的 Mac 上，应用启动需要 1400 毫秒，而在我的 Nexus 5x 上需要约 6500 毫秒（慢了约 4.5 倍！）。**

<p class='img'>
  <img
    src='/home-assistant/images/blog/2016-08-optimizing-web-app/performance-timeline-0.18.2.png'
    alt='Timeline of loading the front end in Home Assistant 0.18.2' />
</p>

虽然应用在我的手机上加载需要 6500 毫秒，但之后的运行表现良好。尽管如此，这个初始加载时间是不可接受的。你期望在手机上打开一个应用后能够快速使用它。在我应用了下面描述的所有更改之后，我成功地将启动时间缩短到 Mac 上的 900 毫秒（-35%）和 Nexus 5x 上的 2400 毫秒（-63%)。[点击这里查看演示。][demo]

<p class='img'>
  <img
    src='/home-assistant/images/blog/2016-08-optimizing-web-app/performance-diagram.png'
    alt='diagram showing old and new loading times next to one another' />
  <img
    src='/home-assistant/images/blog/2016-08-optimizing-web-app/performance-timeline-0.26.png'
    alt='Timeline of loading the front end in Home Assistant 0.26' />
</p>

<!--more-->

## 技术栈

Home Assistant 前端由两部分组成。一个是 [Home Assistant JS][hajs]，它负责 JavaScript 与服务器之间的所有数据和交互。它是一个使用 [NuclearJS] 和 [ImmutableJS] 的 Flux 架构。UI 则由 [Home Assistant Polymer][hap] 使用 [Polymer] 和 Web 组件实现。

# 不要魔改框架

我曾自作聪明。我把所有 Web 组件中的 JavaScript 部分拆分出来，用 Webpack 单独打包，这样我就可以通过 BabelJS 使用 ES2015（[架构][es2015-arch]）。这不是 Polymer 组件的编写方式，这意味着我无法使用社区提供的任何工具，也无法轻松地拆分打包文件（稍后会详细说明）。

于是我把所有 Web 组件从漂亮华丽的 ES6 回退到了 ES5。你猜怎么着？其实也没那么糟。是的，无法使用简洁的对象写法和箭头函数会让代码更冗长。但最终在浏览器中运行的还是同样的代码。

让每个 Web 组件包含自己的 script 标签的另一个好处是，浏览器会逐个处理它们，从而让浏览器能够在中间渲染我们的加载动画。

正如你在时间线中看到的，我们成功摆脱了大部分阻塞式的组件加载。

<p class='img'>
  <img
    src='/home-assistant/images/blog/2016-08-optimizing-web-app/timeline-no-more-es2015.png'
    alt='Timeline of loading the front end before and after the optimization' />
</p>

# 分离职责

每当你学习一项新技术时，你都会觉得自己获得了一种新的超能力。哇，只用 2 行代码就能做到这一切？！打包工具也给了我同样的感觉。

我最初非常执着于只交付一个包含应用所需一切的单文件。入口点是我的主组件，它会引入所有 Flux 和 UI 依赖。然后，就在一切即将渲染之前，它会检查是否存在身份验证并开始获取数据。

这是一个非常糟糕的模式。这意味着在 UI 准备好渲染之前，你不会开始任何数据获取。相反，你应该让数据尽可能早地被获取，并且在请求发往服务器的同时，让页面加载所有 UI 组件。

为了实现这一点，我把应用核心从主打包文件中提取了出来。在当前优化后的版本中，它 gzip 压缩后为 31.1kb。它在任何其他脚本之前加载，以便能够尽早开始获取数据。

<p class='img'>
  <img
    src='/home-assistant/images/blog/2016-08-optimizing-web-app/timeline-corejs.png'
    alt='Timeline of loading the front end before and after the optimization' />
</p>

当数据在 UI 加载完成之前返回时，我们可以在开始渲染 UI 之前处理它，因为所有 Web 组件都是被单独处理的。这意味着我们的组件首次渲染时不必显示加载画面——我们可以直接用它们所需的数据来渲染组件。

# 减少交付内容

这背后的理论很简单：如果我们能交付更少的代码，浏览器需要处理的代码就更少，启动也就更快。

## 只包含将要显示的页面所需的组件

Home Assistant 移动端 Web 应用有 10 个不同的面板（页面）。除此之外，它还有每种设备类型用于显示更多信息的对话框。这是大量的组件和界面，而其中只有很小一部分在启动时是需要的。这意味着我们正在交付大量不必要的数据，浏览器必须在初始渲染之前处理它们！

我把应用的每个面板拆分成一个独立的打包文件，按需加载。仅嵌入式地图一项就节省了 250 千字节（gzip 压缩前）！不过，这一更改需要对我们的构建流程做一些重大调整。

在 JavaScript 中拆分应用很复杂，因为每个模块都显式地导入它们的依赖。拆分成多个文件后，这些依赖关系在浏览器中必须继续正常工作。Web 组件没有这个问题，因为这是平台的一部分，浏览器本身就是注册表！一个未注册的 Web 组件会被渲染为一个空的 span 元素，直到该元素被注册。加载顺序并不重要。

```javascript
// Example of the flexibility of web components.
var spinner = document.createElement('paper-spinner');
spinner.active = true;
document.body.appendChild(spinner);
```

因为浏览器会跟踪你的 Web 组件，为应用的各个部分创建独立的打包文件就很容易了：

 - 找出主打包文件中包含的所有依赖（使用 [hydrolysis]）
 - 为每个面板（页面）创建单独的打包文件，但过滤掉主打包文件中已包含的依赖。

用于打包和压缩主打包文件及面板打包文件的构建脚本不到 100 行。

## 将 JavaScript 打包工具换成 Rollup

Core.js 仍然是纯 JavaScript，需要打包。在追求更小打包文件的旅程中，我从 [Webpack] 到 Webpack 2 再到 [Rollup]。每一步打包文件都变得更小。Rollup 是这里的大赢家，因为它不会把你的所有模块都包裹在函数调用中，而是以最小的改动将所有文件拼接在一起使其正常工作。这不仅减小了文件体积，还提升了加载速度。这是因为 JavaScript 引擎不再需要为解析每个导入而调用一个函数，它做的工作更少了。这对计算机来说可能无关紧要，但在手机上，一切都至关重要。

## 严格审视依赖

如果目标是减少交付内容，那就该好好审视一下依赖了。我们经常决定退而求其次，引入又一个 NPM 包，它让我们的生活轻松一点，但代价是体积——这些体积通常被你可能永远用不到的功能占据。

### 移除 Lodash
我意识到我只用了 lodash 的几个方法。Lodash（以及之前的 underscore）曾经是我开始任何项目时最先添加的依赖之一。但在 Home Assistant 的情况下，我再也找不到保留它的理由了。即使有死代码消除（tree shaking），包含它也不值得。是的，它们支持很多边缘情况，但这些与我的使用场景无关。而且独立的 lodash 包[仍然非常庞大][lodash.range]。唯一一个我无法用几行自己的代码替代的是 debounce。不过我找到了[一个 40 行的替代实现][debounce]。

### 用 Fecha 替换 moment.js

Moment.js 是那种功能强大的库之一。它能处理你抛给它的任何日期问题。但这显然以体积为代价。[Fecha] 是一个日期格式化库，体积约为 moment.js 的 8%（gzip 压缩前仅 4.7kb）。它唯一不包含的功能是日期操作，而这正是我们没有用到的功能。

# 使用 Service worker 实现应用的即时加载

使用 service worker，我们可以将所有应用组件和核心 JavaScript 存储在浏览器中。这意味着在首次访问之后，浏览器只需要访问网络从服务器获取最新数据。

使用 [sw-precache]（一个 service worker 生成工具）创建 service worker 很容易。

当浏览器不支持 service worker 时，Home Assistant 会提供带有指纹标识并积极缓存的资源。只有当内容发生变化时，客户端才会重新下载该资源。

在 sw-precache 中使用指纹标识需要费一些周折。[最终的构建脚本可以在这里找到。][build-sw]

# 让它感觉很快

这一条更多是心理层面的：没有人喜欢盯着白屏，因为白屏是模糊不清的：我们是在加载什么吗？是网络连接很差，还是甚至出现了脚本错误？这就是为什么在屏幕上渲染出一些东西来表明其余部分正在加载非常重要，而且要尽可能快。

Home Assistant 的着陆页只包含刚好足够的 CSS 和 HTML 来渲染加载画面（不含动画）。

既然应用已经足够快了，我可能会把从简版加载画面换成绘制一个空工具栏。这会让 UI 看起来几乎已经就绪。

# 使用基于 Web 标准构建的框架

_我把这一条放在清单的最后，主要是因为我对此没有影响力。Polymer 恰好在我优化应用期间发布了一次更新，为加载时间带来了巨大的提升。_

通过使用 Polymer，我们能够今天就使用明天的 Web 标准。这由 polyfill 提供支持。polyfill 会用 JavaScript 来模拟本应由 Web 标准处理的行为。随着浏览器的进步，更多的工作可以从 polyfill 转移回浏览器。这很棒，因为浏览器能够更好地优化这些工作，从而更快。

Polymer 1.6 于 6 月底发布，使应用能够在 Chrome 和 Firefox 中利用原生 [CSS 变量][css-vars]。它还引入了延迟注册。这两者都大大加快了我们的加载时间。

# 未来的优化

已经应用了很多优化，但这段旅程永远不会结束。仍然有很多机会可以让事情变得更快。以下是我清单上一些待探索的想法：

- 使用 shadow DOM 代替 shady DOM polyfill。
- 使用 [closure compiler][closure] 优化 JavaScript。
- 减少加载的图标数量。
- 如果不使用 service worker，则将初始 API 响应嵌入到所提供的页面中。
- 通过移出所有对初始绘制不可见的内容来减小初始打包文件的体积。例如显示实体（entity）更多信息的对话框。
- 使用 `<link rel="preload" …>` 预取其他页面。

[demo]: /demo
[hap]: https://github.com/home-assistant/home-assistant-polymer
[mantra]: https://www.youtube.com/watch?v=zfQoleQEa4w&feature=youtu.be&t=1380
[sw-precache]: https://github.com/GoogleChrome/sw-precache
[hydrolysis]: https://github.com/Polymer/hydrolysis
[hajs]: https://github.com/home-assistant/home-assistant-js
[es2015-arch]: https://github.com/home-assistant/home-assistant-polymer/wiki/Using-Polymer-with-ES2015,-Babel-and-NPM
[NuclearJS]: https://optimizely.github.io/nuclear-js/
[ImmutableJS]: https://immutable-js.github.io/immutable-js/
[Polymer]: https://www.polymer-project.org/
[Webpack]: https://webpack.github.io/
[Rollup]: http://rollupjs.org/
[lodash.range]: https://github.com/lodash/lodash/blob/3.1.7-npm-packages/lodash.range/index.js
[debounce]: https://github.com/component/debounce
[Fecha]: https://github.com/taylorhakes/fecha
[build-sw]: https://github.com/home-assistant/home-assistant-polymer/blob/master/script/sw-precache.js
[css-vars]: https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_variables
[closure]: https://developers.google.com/closure/compiler/
