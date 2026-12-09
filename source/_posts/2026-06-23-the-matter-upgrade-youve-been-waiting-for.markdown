---
layout: post
title: "你期待已久的 Matter 升级"
description: "Home Assistant 的 Matter 支持变得比以往更快、更稳定、更强大 🎉。了解有哪些变化，以及为什么这对你的智能家居意义重大。"
date: 2026-06-23 00:00:00
date_formatted: "June 23, 2026"
author: Ingo Fischer
categories:
  - Announcements
og_image: /images/blog/2026-06-the-matter-upgrade-youve-been-waiting-for/art.webp
---
<img src="/home-assistant/images/blog/2026-06-the-matter-upgrade-youve-been-waiting-for/art.webp" alt="The Matter upgrade you've been waiting for" style="border: 0;box-shadow: none;">

它最初只是一个兴趣项目。然而短短几年间，<a href="https://github.com/matter-js/matter.js" target="_blank" rel="noopener">matter.js</a> 的发展已远远超出了我的预期，成为开源 Matter 生态系统的支柱，为从 Homebridge 到 openHAB 乃至一些商业产品提供支持。

十个月前，我加入了 <a href="https://www.openhomefoundation.org/" target="_blank" rel="noopener">Open Home Foundation</a>，全职担任 Matter 首席开发人员。不久之后，我将 matter.js 捐赠给了该基金会——为它找到了一个新家，让它能够得到长期保障。我们一起 <a href="https://newsletter.openhomefoundation.org/giving-matter-js-a-new-home/" target="_blank" rel="noopener">宣布了计划</a>，要将 Home Assistant 中的 Matter 支持带向一个全新的方向：我们着手基于 matter.js 重建 [Open Home Foundation Matter Server](/home-assistant/blog/2025/03/10/matter-certification/)——即驱动 Home Assistant 中 Matter 功能的引擎。

经过四个月的 beta 测试，社区在此期间修复了错误并贡献了新功能，今天我们非常高兴地推出 Home Assistant 的最新版 Matter！🎉

<!--more-->

Open Home Foundation 投资于重要技术，让开源替代方案成为可能，而我们的工作部分资金来自订阅 [Home Assistant Link](/home-assistant/cloud/)（前身为 Home Assistant Cloud）的用户以及从我们的商业合作伙伴处购买官方硬件的用户。Home Assistant 中全新 Matter 体验的发布，正是你们的支持所能实现的成果。💪

<p class='img'><img src='/home-assistant/images/blog/2026-06-the-matter-upgrade-youve-been-waiting-for/image1.webp' alt="Ingo Fischer presenting at CSA events">
2025 年 11 月在连接标准联盟（CSA）成员会议上展示 matter.js 计划（右图），并于 2026 年 3 月作为杰出贡献奖获得者再次出席（左图）。
</p>

## 用 matter.js 提供更多功能

对于刚接触 <a href="https://github.com/matter-js/matter.js" target="_blank" rel="noopener">matter.js</a> 的朋友来说，它是 Matter 标准的一个开源 TypeScript 实现。我构建它的目的是为开发者和高级用户提供更快的速度和更大的灵活性，并让 Matter 更适合在数百万使用 Home Assistant 的家庭中进行开源开发。通过在 Home Assistant 中运行 <a href="https://github.com/matter-js/matter.js" target="_blank" rel="noopener">matter.js</a>，所有这些优势现在都直接融入了平台。

这次重大更新为 Home Assistant 中的 Matter 带来了更高的稳定性、更少的错误，以及更快的启动和恢复速度。它还带来了一个全新的可视化功能，帮助你了解自己的网络（详见下文 👀）。通过升级到 <a href="https://csa-iot.org/newsroom/matter-1-5-1-enhancing-camera-performance-and-expanding-device-flexibility/" target="_blank" rel="noopener">Matter 1.5.1 规范</a>（<a href="https://github.com/matter-js/matter.js/pull/3941" target="_blank" rel="noopener">1.6 即将推出！</a>），我们能够更好地支持所有新的 Matter 设备类型，例如摄像头、门铃和门锁。

再加上更新后的 [OpenThread 边界路由器（OTBR）](/home-assistant/integrations/otbr/)应用以在 Home Assistant 中支持 Thread 1.4，这些变化标志着在让 Matter 在你的环境中更可靠地运行方面迈出了重要一步，无论是现在还是未来。不过不要只听我们说——以下是 beta 测试者的反馈：

<div class="alert">
<p>"新的 Matter Server 已经发展成为面向高级用户的终极 Matter 控制器和故障排除工具，背后还有一个不断推动该标准向前发展的出色开源社区。"</p>
<em style="text-align: right; display: block;">- Ward Zhou，智能家居记者</em>
</div>

<div class="alert">
<p>"新的 matter.js 服务器非常棒。我喜欢它提供的所有新可能性。特别是，新的 Thread 网状网络视图独一无二，有助于随时掌控 Thread 网络。锦上添花的是，Home Assistant 现在支持 Matter 1.5.1。这意味着 Home Assistant 的 Matter 实现再次走在了行业前沿。"</p>
<em style="text-align: right; display: block;">- hoppel118，Home Assistant Discord 成员</em>
</div>

<div class="alert">
<p>"加入 beta 计划最初是为了让我的 Matter/Thread 网络运行起来的最后手段。但这是一次很棒的经历！虽然我完全不是高级用户也不是程序员，我还是能在一定程度上做出贡献。极短的反馈周期和开发人员的密切参与，使这成为为开放家庭（Open Home）发展做出贡献的一种愉快（而且轻松！）的方式。"</p>
<em style="text-align: right; display: block;">- Haapster，Home Assistant Discord 成员</em>
</div>

## 这只是时间问题

当 Matter 在几年前问世时，我们立刻看到了它让行业变得更好的潜力。作为一个让不同品牌的智能设备使用相同语言的开放标准，它代表了 Open Home Foundation 致力于倡导的那种可互操作的技术。于是我们决定在其基础上进行构建。

在 Matter 于 2022 年正式发布几周后，我们就将 [Matter 集成](/home-assistant/integrations/matter/)添加到了 Home Assistant 中，而在 2025 年，<a href="https://csa-iot.org/csa_product/home-assistant/" target="_blank" rel="noopener">Home Assistant</a> 和 [Open Home Foundation Matter Server](/home-assistant/blog/2025/03/10/matter-certification/) 均获得了连接标准联盟的官方认证。该服务器使用 Python 和 <a href="https://github.com/project-chip/connectedhomeip" target="_blank" rel="noopener">官方 C++ Matter SDK</a> 构建——这是一个坚实的起点，但无法跟上我们开源雄心的步伐。

如今，Matter 运行在 <a href="https://analytics.home-assistant.io/integrations/" target="_blank" rel="noopener">38% 的 Home Assistant 实例</a>中，在所有集成中排名第十二——这清楚地表明了智能家居世界的发展方向。我们希望这个未来拥有更少的兼容性烦恼、更多的设备选择，以及一个开箱即用的智能家居。这次对 Home Assistant 中 Matter 支持的更新，朝着这一愿景迈出了一大步。

## 轻松切换

Home Assistant 中的全新 Matter 体验通过"Matter Server 应用 9.0"提供——它是之前基于 Python 的服务器的完全兼容的直接替代品。更新应用后，它会在首次启动时自动迁移你的数据，并以与之前服务器完全相同的方式工作。

## 更快、更智能、更安全

真正的优势体现在之后的每次服务器启动和设备重新连接中。得益于一系列优化，设备现在重新上线速度更快，网络响应更灵敏，空中（OTA）更新也更可靠。

除了性能之外，新服务器还加强了安全性。在调试新设备时，带有官方开发/测试证书的未认证设备不再能够开箱即用地添加，从而确保不会在你不知情的情况下将恶意设备添加到你的 Matter 网络中。此外，新服务器会在调试过程中检查证书吊销数据，增加了一层额外的保护。

## 更清晰的视图

虽然 Matter Server 的网页界面获得了一系列新增和改进的功能，但可视化你的 Thread 或 Wi-Fi 网络的能力无疑是最亮眼的。

<p class='img'><img src='/home-assistant/images/blog/2026-06-the-matter-upgrade-youve-been-waiting-for/image2.webp' alt="Network visualization in the Matter Server web UI">
你的整个网络，一目了然。
</p>

可视化功能从你已调试的 Matter 设备中提取详细信息，绘制网络图谱并提供连接质量的洞察。每台设备显示为一个节点，小图标表示其在网络中的角色——是主节点（皇冠）、路由器（箭头）、休眠设备，还是其他终端设备。节点之间连接的颜色反映连接质量：绿色为强，橙色为中等，红色为弱，灰色为无信号（想要深入了解的用户，请查看我们的 <a href="https://github.com/matter-js/matterjs-server/blob/main/packages/dashboard/README.md#network-visualization" target="_blank" rel="noopener">GitHub 文档</a>）。

这对 Thread 网络尤其有帮助，因为在这种网络中，设备与边界路由器之间可能存在多个"跳"，而且路由方式由设备自身决定。在可能的情况下，边界路由器也会被发现并显示，让你更全面地了解网络的结构。可视化功能同样适用于 Wi-Fi 设备，让你更容易看清哪台设备连接到哪个接入点，以及信号质量如何。

## 为未来奠定基础

如果没有我们的社区，Home Assistant 迁移到 matter.js 是不可能实现的，正是他们帮助 Home Assistant 成长为世界上最大的智能家居平台之一。

有了这些新变化，我们比以往任何时候都更有能力让 Home Assistant 中的 Matter 对所有人都更加平易近人。前往 <a href="https://github.com/OpenHomeFoundation/roadmap" target="_blank" rel="noopener">Open Home Foundation 路线图</a>，为下一步的发展建言献策。我们迫不及待地想继续与大家共同建设 ⚒️。
