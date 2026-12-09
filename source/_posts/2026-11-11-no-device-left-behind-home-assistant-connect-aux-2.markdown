---
layout: post
title: "不让任何设备掉队：Home Assistant Connect AUX-2"
description: "借助 Connect AUX-2 让你现有的设备变智能：这款智能家居多功能工具支持音频串流、串口控制、Bluetooth、PoE 等众多功能。"
date: 2026-11-11 00:00:01
date_formatted: "November 11, 2026"
author: Shay Redmond
comments: true
categories:
  - Announcements
  - Hardware
og_image: /images/blog/2026-11-no-device-left-behind-home-assistant-connect-aux-2/art.webp
hero_image: /images/blog/2026-11-no-device-left-behind-home-assistant-connect-aux-2/aux-2-audio.webp
hero_image_alt: "Home Assistant Connect AUX-2 on a desk next to an amplifier, a speaker, and a vinyl record"
---
今天，Nabu Casa 正式推出 [Home Assistant Connect AUX-2](/home-assistant/connect/aux-2/)，这是一个小盒子，能让你家中的那些"不太智能"的设备焕发新生。可以把它想象成智能家居的多功能工具：它可以串流音频、控制 RS-232 串口设备、连接 Z-Wave 适配器，同时还能充当蓝牙枢纽。*而且*应大家的热切要求 🥁，它还配备了以太网供电（PoE）🎉，不过你也可以使用 USB 供电和 Wi-Fi。

Connect AUX-2 的核心就是让你的旧设备重获新生。例如，它的音频串流功能可以让你那台音质出色却被遗忘的 hi-fi 音响，与现代智能扬声器同步播放。而借助串口控制，你可以把那些老旧（但仍然能用）的太阳能或暖通设备接入你的自动化系统，从而降低能耗。

AUX-2 不仅仅是让旧设备变得更好。很多*新*设备也能借此获得新技能。跳过电视上的间谍软件，把它屏蔽在互联网之外，改用 AUX-2 来控制它；或者把你的 Connect ZWA-2 放到家中信号最佳的位置，同时用 PoE 供电。

<p style="text-align: center;"><strong>Connect AUX-2 今日起在全球发售，售价 $69 / €59。</strong></p>

我是 Shay，<a href="https://www.nabucasa.com/" target="_blank" rel="noopener">Nabu Casa</a> 的产品经理。你们可能知道我们是制造官方 Home Assistant 硬件并运营 <a href="https://www.nabucasa.com/link/" target="_blank" rel="noopener">Home Assistant Link</a> 的团队。作为 Open Home Foundation 的商业合作伙伴之一，我们的工作有助于资助其使命——让智能家居保持私密、可持续，并由*你*来塑造。选择权与可持续性是该基金会的三大核心原则中的两项，它们也正是 Connect AUX-2 的核心：你可以按照*自己的*方式运营你的家，充分利用你已有的技术。在这篇文章中，我们将介绍 AUX-2 的诞生过程、它能为你的智能家居解锁的所有酷炫功能，以及我们为何如此兴奋地把它分享给社区。

<p style="text-align: center;"><a href="/home-assistant/connect/aux-2/#buy" class="button" style="display: inline-block; padding: 18px 48px; border-radius: 100px; font-size: 1.5rem; background-color: #005ebe; color: #fff; text-transform: uppercase;">立即购买</a></p>

<!--more-->

## 每个接口都有其用途

Connect AUX-2 最初源于一个简单得多的想法。去年十月我们展示了[便携式 Z-Wave](/home-assistant/blog/2025/10/13/portable-z-wave-with-wifi-and-poe/) 之后，最初的概念是一个紧凑的小盒子，让 Connect ZWA-2 或 ZBT-2 能够通过以太网供电运行。大约在同一时间，我们也在探索如何把串口设备接入 Home Assistant。由于 PoE 占了 Connect AUX-2 大部分硬件成本，增加额外的接口竟然出奇地便宜。

<p class="img"><img src="/home-assistant/images/blog/2026-11-no-device-left-behind-home-assistant-connect-aux-2/aux-2-features.webp" alt="Diagram of Connect AUX-2 showing its Bluetooth antenna, digital and analog audio jack, Grove port, two serial ports, and USB-A port"/>接口众多，可能性更多</p>

这催生了我们的第一个想法：*把串口和 USB 设计合并起来（毕竟那个缩写里的 S 本来就代表 serial 串口 😁）*。但为什么要止步于此呢？随着 <a href="https://www.music-assistant.io/" target="_blank" rel="noopener">Music Assistant</a> 和 <a href="https://www.sendspin-audio.com/" target="_blank" rel="noopener">Sendspin</a> 迅速变得越来越强大，增加一个模拟/数字二合一音频接口也就顺理成章。经过更多迭代之后，我们又为第二个串口、一个 Grove 接口和升级版蓝牙天线找到了用武之地。最终，我们不得不划下界线……否则它可能永远无法真正上市。这也引出了它的名字：AUX 代表 Audio（音频）和 USB，X 代表串口（serial）……而且听起来也很酷 😎

所以，虽然我们增加了很多接口，但每一个都是经过深思熟虑的：我们认真考虑了它们如何独立工作、如何协同配合，以及它们在家中能承担的各种任务。打造一个具备所有这些功能的产品，也支撑着一个更大的愿景——确保 <a href="https://www.openhomefoundation.org/blog/proxy-all-the-things-no-device-left-behind/" target="_blank" rel="noopener">没有任何设备被落下</a>。最可持续的设备就是你已经拥有的设备，我们相信你应该有权选择让你那台完好无损的设备变得智能，而不是被迫更换它。现在，你可以用 Connect AUX-2 把一台设备从报废堆里拯救出来，或者把它从某个糟糕的专有云中拉回来，重新*置于*你的掌控之下（如果你这么做了，请一定告诉我们！）。无论是功放、串口设备还是传感器——AUX-2 都有一个接口能把它接入你的智能系统。

## 被遗忘的音频设备变智能了

市面上有很多被忽视的音频设备，音质出色，而且在本地二手市场上能以极低的价格淘到。这类设备很多都带有光纤数字音频输入（一种通过光纤线缆以光的形式传输声音的接口）和串口控制端口（一种用于命令的双向连接）。通过同时连接两者，Connect AUX-2 可以轻松把这些经典设备变成足以媲美大多数智能扬声器的东西。

光纤音频为设备带来纯净、无损的 CD 级音质。而串口则让你能够控制音量、音源和电源，甚至从待机状态也能控制。这还让你可以关掉某些音频设备上维护不善的智能功能——这些功能在联网待机时往往浪费大量电能。而 AUX-2 的功耗从不超过一两瓦 🤏

AUX-2 的数模转换器（DAC）——也就是把数字音频转换成声音的芯片——比 Voice Preview Edition 中使用的那个有了不小的提升，让你可以把它插入几乎任何 AUX 接口 😁 它的数字输出是真正的明星，让你自托管的 FLAC 音乐库能够以完美的清晰度播放。它还能感知音频线是模拟还是数字的，并自动把播放切换到正确的输出。

<p class="img"><img src="/home-assistant/images/blog/2026-11-no-device-left-behind-home-assistant-connect-aux-2/aux-2-music-assistant.webp" alt="Music Assistant grouping Connect AUX-2 with two Apple HomePods and a WiiM Amp Pro"/>许多扬声器通过 AUX-2 同步播放</p>

<a href="https://www.music-assistant.io/" target="_blank" rel="noopener">Music Assistant</a> 是让整套系统如虎添翼的关键。它支持市面上 <a href="https://www.music-assistant.io/music-providers/" target="_blank" rel="noopener">几乎所有的流媒体服务</a>，还支持本地文件，把它们整合成一个统一的曲库，并始终选择质量最好的文件在 AUX-2 上播放。如果你有一段时间没用过 Music Assistant 了，那么在过去几个月里它取得了巨大的进步。具体来说，它引入了新的 <a href="https://www.sendspin-audio.com/" target="_blank" rel="noopener">Sendspin 协议</a>，现在可以跨智能扬声器品牌同步音频。这意味着你可以把多个 AUX-2 组合在一起同步播放音乐，或者把它们与 HomePod、Sonos 扬声器等配对使用。看来声音也能穿越围墙花园 🎶

## 串口给你真正的控制权

说实话，你不会仅仅因为某个应用很难用就去更换你的太阳能逆变器或崭新的电视。但我们可以替换掉那个应用，顺便把你的数据也拿回来。几十年来，串口一直藏在这类设备的背面，而专业控制系统多年来依赖的正是它。我们甚至找到了将它与 Modbus 配合使用的方法（更多内容请看我们的深度解析 👇）。

Home Assistant 已经支持一份快速增长的串口设备列表，而且它们的设置和使用极其简单。由于自带两个接口，你可以同时控制两台设备。只需为你的串口设备准备合适的线缆，插入 AUX-2，然后在 Home Assistant 中添加对应的集成即可。有些设备需要先在其设置中开启串口控制，然后就大功告成了。所以，如果你受够了你的 LG 电视监听你的家，就把它从网络中断开，改用 [LG TV 串口集成](/home-assistant/integrations/lg_tv_rs232/) 😏

{% note title="Serial technical deep dive" icon="mdi:serial-port" %}

*这对串口开发者来说是有用的信息，但大多数人大概可以跳过这一段。*

首先，我们选择了 RS-232 标准，因为它在我们测试的设备上是最常见的接口，但我们也发现了连接 RS-485 设备的方法。具体来说，使用 USB 接口搭配一个 15 美元的 RS-485 适配器，你就可以轻松连接 Modbus 设备。有了这两种标准，大多数串口设备都可以连接。

另一个选择是 3.5 mm 串口接口，让你可以用已有的音频线缆连接 AV 功放和电视。别担心，出厂时我们在 3.5 mm 串口上贴了贴纸，以免人们把它误当成音频接口（这大概不会造成问题……但最好还是别试 😬）。

其他设备会使用 DB9、RJ11、mini-DIN 等等，不胜枚举。我们曾尝试在背面加入其他接口（特别是想塞进 DB9），但最终发现转换线缆是应对这种多样性的更好方案。测试中我们还注意到，有些线缆会交换 RX 和 TX 的功能，于是我们决定在底部增加拨动开关，让人们可以放心购买任何线缆，确信它能正常工作（无需拆开检查 ✂️）。

{% endnote %}

## Z-Wave 放在最佳位置

我们的 Zigbee 和 Z-Wave 适配器是市面上最强大的产品之一，在覆盖范围、简便性和可靠性方面都处于领先地位。但有时你的 Home Assistant 系统位于地下室或厚墙之后，而我们的 Connect ZWA-2 和 ZBT-2 只能通过 USB 工作，这意味着你被束缚在那个不太理想的位置。Connect AUX-2 让这些适配器可以放置在家中任何有网络连接的地方。

***需要注意的重要一点：*** 我们已经用这种方案测试 Z-Wave 好几个月了，效果非常好。Zigbee 仍然很新，所以我们目前没有在营销页面上宣传这项功能。它确实能用，但我们希望有更多人测试之后，再宣传它适合日常使用。所以，任何能够测试的人，请在评论中告诉我们你的体验。

我们强烈建议通过有线连接使用这些设备，而 PoE 能带来非常简洁的部署方案。虽然也可以使用 Wi-Fi（我们对 Connect ZWA-2 的测试显示[延迟仅有轻微增加](/home-assistant/blog/2025/10/13/portable-z-wave-with-wifi-and-poe/#performance)），但仍然存在不稳定的可能，或者在 Zigbee 的情况下干扰会增加。

<p class="img"><img src="/home-assistant/images/blog/2026-11-no-device-left-behind-home-assistant-connect-aux-2/aux-2-zwa-2.webp" alt="Connect AUX-2 with a Connect ZWA-2 plugged into its USB port, using a single Ethernet cable for power and data"/>PoE 让你获得相当干净的双线缆方案。</p>

我们一直没能搞定的是 Thread 连接；它对延迟实在太敏感，无法通过网络连接可靠运行。理论上，可以把 Connect ZBT-2 和 AUX-2 组合起来，做成一个独立于 Home Assistant 系统运行的 OpenThread 边界路由器，但这需要对串口通信进行大规模重写，而这项工作甚至还没有开始。

## 替换你的蓝牙枢纽

各种智能家居设备都在使用蓝牙；有些甚至让人以为它们云端连接的枢纽是连接它们的唯一方式。事实上，蓝牙设备直接连接到 Home Assistant 时往往工作得更好。Connect AUX-2 是我们首款专门用于连接蓝牙设备的设备（在 Home Assistant 中称为[蓝牙代理](/home-assistant/connectivity/bluetooth/#bluetooth-proxy-remote-adapter)）。

<p class="img"><img src="/home-assistant/images/blog/2026-11-no-device-left-behind-home-assistant-connect-aux-2/aux-2-bluetooth.webp" alt="Close-up of the Connect AUX-2 circuit board with its metal Bluetooth antenna on the right"/>右边那块金属是一根非常强大的天线。</p>

无需刷机或配置：当你把 AUX-2 添加到 Home Assistant 时，它就会开始发现你家中周围的蓝牙设备。它配备了一根优化过的天线，你可以在家中放置多个以改善蓝牙连接。此外，当你使用以太网时，它就不再需要在 Wi-Fi 和蓝牙之间共享同一根天线，确保天线专注于本职工作。

## 为折腾而生

和所有官方 Home Assistant 设备一样，我们把 Connect AUX-2 打造成一款可以随意折腾的设备。它完全解锁，随时可以尝试新固件。想把它变成专用的 Squeezelite 或 Snapcast 串流器？尽情发挥吧 🛠️

AUX-2 上的 Grove 接口提供了一种无需拆机就能为设备添加传感器的简便方法。它支持 GPIO 和 I2C 传感器，可以通过 AUX-2 测量温度、湿度或光照等。这些读数随后会显示在 Home Assistant 中，你可以在仪表盘和自动化中使用它们。例如，如果你正在用 AUX-2 监控机架上的不间断电源（UPS）或配电单元（PDU），为什么不加一个温度传感器来关注它的散热呢？这一切只需一个 5 美元的传感器和一点 ESPHome 构建就能实现。

<p class="img"><img src="/home-assistant/images/blog/2026-11-no-device-left-behind-home-assistant-connect-aux-2/aux-2-bottom.webp" alt="The underside of Connect AUX-2 showing four Phillips head screws and the RS-232 TX/RX swap switches"/>这几颗螺丝是你与内部构造之间唯一的阻隔。</p>

一如既往，我们从不使用卡扣或胶水；只需四颗十字螺丝，你就可以把整台设备拆开。我们还会发布所有 PCB 和 3D 打印文件，为改装社区助力。

## 哦对了……它有 PoE

我们最近四款产品可能都跳过了以太网供电（PoE），但 AUX-2 是*四合一产品*……所以按我们的计算，我们现在 PoE 和非 PoE 设备正好各占一半 😉 开个玩笑，我们知道你们当中有多少人热爱 PoE，我们自己也是忠实粉丝。对于刚接触它的人来说，PoE 允许你用一根以太网线缆同时向设备传输电力*和*数据，这意味着你可以把它放在任何能布线的地方，而无需附近有电源插座。对于安装人员或 DIY 高手来说，它提供了极佳的灵活性，而我们觉得这款设备与它完美契合，因为你可以用 AUX-2 做一些非常高级的事情。

<p class="img"><img src="/home-assistant/images/blog/2026-11-no-device-left-behind-home-assistant-connect-aux-2/aux-2-poe.webp" alt="The back of Connect AUX-2 with a reset button, USB-C power port, and PoE Ethernet port"/>用 USB 或 PoE 供电，用以太网或 Wi-Fi 连接。</p>

我们为把它做对付出了大量努力：我们在各种硬件上测试了 PoE 接口，确保它工作可靠，即使面对挑剔的网络设备也是如此。所以我们学到了很多，并能把经验应用到未来的产品中。现在我们只需要确保市场需求足够大。

## 为每个人而打造

Connect AUX-2 对每个人来说都有点用处，但如果它超出了你的需求，那也没关系。你可能只想为你的 Connect ZWA-2 提供 PoE，或者需要一个蓝牙枢纽的替代品。我们的硬件始终着眼于推动开发，今年串口功能突飞猛进、更多 Zigbee 适配器现在可以通过网络工作，这些都不是巧合。这些能力现在已经内置于 ESPHome 和 Home Assistant 中，所以你可以 DIY 一个适合自己的方案。

正如我们常说的，购买我们的产品就是在为开发投资。这就是这个社区的力量：每个人都能从我们共同构建的东西中受益。而我们都有着同一个目标——充分利用家中已有的设备。所以，快到评论区告诉我们你用 AUX-2 做出了什么吧！
