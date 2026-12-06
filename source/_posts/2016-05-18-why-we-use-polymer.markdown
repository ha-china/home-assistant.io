---
title: "为什么我们使用 Web Components 和 Polymer"
description: "在这篇博客文章中，我谈谈使用 Web Components 和 Polymer 的原因。"
date: 2016-05-18 00:09:00 +0000
date_formatted: "May 18, 2016"
author: Paulus Schoutsen
author_twitter: balloob
categories: Technology
---

我计划写这篇文章已经有一段时间了，因为我们经常收到这样的问题：_"为什么 Home Assistant 使用 Polymer？为什么不用 React、Redux 之类的？"_

这可以理解，Polymer 在 Web 框架的世界里确实是个弱势者。有企业支持并不能保证流行度或活跃的社区，这一点从使用 Polymer 的项目数量上就能看出来。

尽管如此，[我们使用 Polymer，而且它非常棒][demo]。为了解释原因，我会经常提到 React 的工作流程，因为他们在很多方面都做得很好，并展示在 Polymer 中是如何实现的。

Polymer 为我们提供了 Web 组件，就像 React 一样，但它是基于 Web 标准的：[web components]、[CSS variables]。这些标准目前还没有得到广泛的浏览器支持，但每个主流浏览器都在实现它们：这就是未来。目前它们通过 polyfill 来运行，效果也不错，但将来 Home Assistant 的 Web 应用将能够在浏览器中原生运行 == 速度更快。

<!--more-->

Polymer 没有像 React 和 [React Dev Tools] 那样出色的开发者体验，但这只是时间问题。每个浏览器的开发者工具最近都有了很多改进，每一项改进都有助于对 Web Components 的支持。

Polymer 对 Home Assistant 的另一个主要好处是，我们可以[免费获得 Material Design]。Polymer 自带的 Material Design 组件质量非常高。Google 自己也在使用这些组件，并确保使用屏幕阅读器/键盘时的性能和无障碍访问体验都很出色。作为一个开源项目，我们能外包的越多越好——这样我们的贡献者就可以专注于核心产品：家庭自动化。

那么 Flux、数据管理和组件之间的交互呢？实际上它与 React 或任何其他基于组件的框架非常相似。类 Flux 的架构在 Polymer 中的工作方式与在 React 中一样：每当数据发生变化时，它会更新组件的属性，并传播到子组件。对于 Home Assistant，我们使用 [NuclearJS] 以及我们[自己的 Polymer 绑定]。对于从子组件传递到父组件的数据，Polymer 的模式是使用 DOM 事件而不是回调，但最终结果是一样的。事实上它们非常相似，我只用了两个小时就为我们的核心构建了一个 [React Native 前端][ha-rn]。

那么 Babel 和 ES2015 呢？这也没问题。每个 Web 组件由一个 HTML 模板和一个支持它的 JavaScript 类组成。可以把 HTML 模板想象成 React 中的 render 方法。在 Home Assistant 中，HTML 模板相互导入，并为支持每个组件的 JavaScript 类建立单独的链。这使我们能够在 JavaScript 部分使用 Babel 和 NPM 模块（[更多信息见这里][tools-js]）。不过这也带来了其他基于 JS 的框架的缺点：在解析 JavaScript 时，浏览器会阻止任何绘制，而不是逐步升级网站。不过，这是我们目前认为理所当然的事情，并希望模块打包工具最终能为我们解决这个问题。Tree shaking 在这个领域是一个非常有前景的改进。

这篇博客文章的大部分内容都是在将 Polymer 与 React 进行比较。在很多方面 Polymer 与 React 相似，但它还没有发展到那么远。我喜欢 React，但我不认为它会是一项永远存在的技术。鉴于以往流行的 JS 框架的趋势，React 可能会被另一个运行得更好的框架所取代。然而，Web Components 将永远存在，因为它们是 HTML 标准的一部分。这让我们在虚拟的 Home Assistant 总部感到安心：我们不必担心为了保持竞争力，或者因为人们不想为了运行这个遗留部分而引入另一个依赖，而不得不重写我们的前端。

这就是我们使用 Polymer 的原因。

[web components]: https://www.w3.org/standards/techs/components#w3c_all
[CSS variables]: https://www.w3.org/TR/css-variables/
[React Dev Tools]: https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi?hl=en
[NuclearJS]: https://optimizely.github.io/nuclear-js/
[own Polymer bindings]: http://paulusschoutsen.nl/blog/2015/07/using-polymer-with-flux-and-a-global-app-state/
[ha-rn]: https://github.com/balloob/home-assistant-react-native-ios
[tools-js]: https://github.com/home-assistant/home-assistant-polymer#building-the-app
[material design for free]: https://elements.polymer-project.org/browse?package=paper-elements
[demo]: /demo
