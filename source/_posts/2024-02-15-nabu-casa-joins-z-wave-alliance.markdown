---
layout: post
title: "Nabu Casa joins the Z-Wave Alliance"
description: "We have joined the Z-Wave Alliance, thanks to revenue from Home Assistant Link subscribers, and will start the certification process for Z-Wave JS."
date: 2024-02-15 00:00:01
date_formatted: "February 15, 2024"
author: Paulus Schoutsen
comments: true
categories: Z-Wave
og_image: /images/blog/2024-02-zwave/nabucasa-zwa.png
---
TL;DR：得益于 Home Assistant Link（前身为 Home Assistant Cloud）订阅用户的收入支持，我们已加入 Z-Wave Alliance，并将启动 Z-Wave JS 的认证流程。

<p><img src='/images/blog/2024-02-zwave/nabucasa-zwa.png' class='no-shadow' /></p>

Z-Wave 是一项自 1999 年就存在的本地智能家居标准。得益于其工作在 sub-GHz 频段，它能够构建一个可靠、可覆盖整栋房屋的网状网络。其可靠性也使它成为 Yale 门锁和 Amazon Ring 等品牌的热门选择。Z-Wave 标准由多家公司组成的联盟在 [Z-Wave Alliance](https://z-wavealliance.org/) 下开发。

Home Assistant 从早期就开始集成 Z-Wave。我们最初依赖 OpenZWave，直到 2021 年过渡到使用由 Dominic Griesel 开发的 [Z-Wave JS](https://github.com/zwave-js)。Z-Wave JS 是 Z-Wave 协议的完全开源实现。结合 Home Assistant 和一个 Z-Wave USB 适配器，它为我们的用户提供了最佳的 Z-Wave 体验。Dominic 受雇于 Nabu Casa，得益于 [Home Assistant Link](https://www.nabucasa.com/) 订阅用户带来的收入，他能够全职投入 Z-Wave JS 的开发（谢谢大家！）。

<!--more-->

我们已与 Home Assistant 社区一起对 Z-Wave JS 进行了全面测试。我们的社区遍布世界各地，可以使用来自各个世代的种类繁多的 Z-Wave 设备。这确保了 Z-Wave JS 能够应对从最初的 Z-Wave 版本开始的所有设备及其各种怪癖。

然而，我们对 Z-Wave JS 的雄心不止于为你提供一个坚如磐石的 Z-Wave 实现。我们希望让公司更容易开发 Z-Wave 控制器，并壮大 Z-Wave 生态系统。更大的生态系统对制造商生产 Z-Wave 设备更具吸引力，从而为我们的用户带来更多选择。而且由于 Z-Wave 在本地运行，这是一种本地化的选择。

今天，我们自豪地宣布，我们已加入 Z-Wave Alliance，以使 Z-Wave JS 获得官方认证。认证向其他公司表明，Z-Wave JS 是对 Z-Wave 标准完整且正确的实现。这将让其他公司有信心采用 Z-Wave JS 将 Z-Wave 集成到他们的产品中。例如，HomeSeer 已[宣布](https://forums.homeseer.com/forum/hs4-products/hs4-plugins/lighting-primary-technology-plug-ins-aa/z-wave-plus-homeseer/1634034-new-z-wave-plus-plugin-under-development#post1634634%0A)将其平台迁移到 Z-Wave JS。我们希望随着未来更多公司效仿我们，这将带来新的机遇。

## 开放之家

通过 Home Assistant，我们对智能家居有一个愿景，我们称之为[开放之家（the Open Home）](/blog/2021/12/23/the-open-home/)。它围绕三个核心价值观：隐私、选择和可持续性。任何符合这些价值观的事物都值得被我们的社区采纳。正因如此，我们此前[加入了 Connectivity Standards Alliance（CSA）](/blog/2023/12/04/nabu-casa-at-the-matter-member-meeting/)参与 Matter 和 Zigbee 的开发，如今又加入了 Z-Wave Alliance。

Z-Wave 与这三个价值观相契合：你的数据保留在本地，你可以组合来自任何制造商的 Z-Wave 设备，即使设备背后的公司不复存在，设备仍能继续运行。它是开放之家的一项重要标准。

这就是为什么，尽管 Z-Wave、Zigbee 和 Matter 是相互竞争的标准，我们还是同时加入了 Z-Wave Alliance 和 CSA，并将继续支持每一种标准。并非每个智能家居都相同。用户需要拥有选择权，能够挑选最适合自己家庭的标准。而相互竞争的标准会推动彼此改进和创新，最终让所有标准对用户来说都变得更好。

作为 Z-Wave Alliance 的一员，我们计划将我们作为开源社区的独特见解带到谈判桌上。我们希望确保 Z-Wave 标准的未来发展方向继续忠于我们的开放之家价值观，就像我们在 CSA 内部为 Zigbee 和 Matter 所做的那样。
