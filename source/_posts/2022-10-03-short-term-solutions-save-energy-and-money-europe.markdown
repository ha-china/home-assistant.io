---
title: Short-term solutions on how to use smart home tech to save energy and money in Europe
description: "Overview of things that Europeans can do to start saving energy and money today – even if they rent a home."
date: 2022-10-03 00:00:00
date_formatted: "October 3, 2022"
author: Paulus Schoutsen
author_twitter: balloob
categories: Announcements
og_image: /images/blog/2022-10-03-short-term-solutions-save-energy-and-money-europe/shelly-trv.png
---
欧洲已进入能源危机，电价和天然气价格正在飙升。每千瓦时 1 欧元、每立方米天然气 3.40 欧元的价格已屡见不鲜。人们纷纷向 Home Assistant 社区的朋友们求助，询问如何节省能源。随着冬季临近，他们希望在天气真正变冷之前就能找到可用的解决方案。

这篇文章旨在概述欧洲人今天就可以开始节省能源和金钱的方法——即使是租房居住的人也适用。重点针对使用暖气片以及连接恒温器的锅炉的家庭。

供暖是一个复杂的话题，读完这篇文章后你可能仍会有疑问。欢迎加入 Home Assistant 社区，一起讨论如何节省能源（提问前请务必先搜索）。欢迎加入[论坛][forums]的能源分类，或到我们 [Discord 聊天服务器][discord]的 #energy 频道来聊聊。

## 掌控你的供暖

冬季，你的大部分能源消耗都用于为房屋供暖。

用天然气为房屋供暖比用电更高效，除非你使用热泵。所以不要关掉燃气供暖改用电暖器，那样会花掉你多得多的钱。

节省供暖能源有两种方法。第一种是投资更高效的制热技术，并改善房屋保温以保持温暖。比如安装热泵、改善保温、更换更厚的窗户。这些在冬季来临之前都无法实现，因此不在本文讨论范围内。

第二种节省能源的方法是减少使用量。各国政府一直建议降低家中整体温度，但温度调得太低可能会冷得有点过头。相反，你可以更聪明地为房屋供暖：安装智能恒温器、温度传感器和恒温暖气阀（TRV）。

<p class='img'>
<img src='/images/blog/2022-10-03-short-term-solutions-save-energy-and-money-europe/shelly-trv.png'>
Shelly TRV 的照片
</p>

## 智能恒温器

恒温器的工作原理是测量温度。如果当前温度低于用户设定的目标温度，它就会开启供暖，直到房屋达到合适的温度。

如果你是租房居住，可以跳过这一节，因为更换恒温器通常不是一个可行的选择。

恒温器帮你节省最多能源的方式是控制锅炉，最好是控制锅炉的水温。加热水才是能源消耗的主要来源，所以你不会希望锅炉把水加热到超过达到目标温度所需的温度。

恒温器测量的是恒温器设备所在位置的温度。如果恒温器挂在家里最晚变暖的地方，它可能会导致供暖过度。智能恒温器可以解决这个问题：它允许你配对额外的温度传感器，报告家中不同房间的温度。这样恒温器就能更早关闭供暖。

支持远程控制的智能恒温器还有一个额外的好处：如果你意识到自己不会在预定时间回家，你可以随时更改温度。

如果你打算长期使用并想要最简单的方案，你应该投资一个属于供暖/制冷生态系统且带有 API 的智能恒温器。优化供暖能耗非常复杂，并不是 Home Assistant 开箱即用就能做好的事情。不如让生态系统来管理这些。API 让你仍然可以从 Home Assistant 观察和影响它，以整合生态系统无法感知的在家状态和其他数据点。

如果你想完全掌控供暖的每一个环节，就不必走生态系统的路线，而是投资可本地控制的恒温器、温度传感器和 TRV，并用 Home Assistant 把它们连接起来。[这里有一个入门示例。](https://community.home-assistant.io/t/smart-heating-scheduler-for-home-assistant-extra-multi-zones-version/237966)

### 推荐的恒温器

很难在这里给出单一的产品推荐，因为供暖配置千差万别，而且我们也不知道哪种方案在所有情况下都效果最好。请务必确认恒温器与你的锅炉或其他供暖系统兼容。

Home Assistant 核心开发者 Frenck 几个月前为自己的家研究过这个话题，最终选择了 [Plugwise](https://www.plugwise.com/)。它可以控制他的锅炉和暖气片，并带有可与 Home Assistant 集成的本地 API。

另一个流行的方案是 [Homematic IP](https://homematic-ip.com)。它同样带有可与 Home Assistant 集成的本地 API。

在 Home Assistant，我们更倾向于可本地工作的设备。任何把你的数据存储在云端的设备，最终都需要找到收回数据托管成本的方式。这也意味着如果公司倒闭，这些设备往往会停止工作。不过，我们理解你今天的首要任务是节省能源。如果上述方案不太适合你的家，你也可以考虑 [Netatmo](https://www.netatmo.com) 或 [Tado](https://www.tado.com)。

我们不推荐 Google Nest，因为它的生态系统功能不够完善，不支持 TRV。

## 恒温暖气阀（TRV）

TRV 会用智能旋钮替换暖气片上现有的旋钮。租房也适用：搬家时把旧旋钮换回去即可。安装通常只需 5 分钟。

TRV 的工作原理类似于家里的恒温器，只是作用在暖气片层面：你设定想要达到的温度，它会打开/关闭暖气片以达到受控温度。

拥有 TRV 后，你可以根据自己的日程和/或计划用途来调节各个房间的温度，比如只在早晨和就寝前给浴室供暖。

TRV 应该用于让房间加入或退出供暖。由于加热锅炉中的水仍然是最大的能源消耗，你不应该用 TRV 关闭家中所有暖气片或降低全屋温度。这应该在锅炉层面完成（通常通过恒温器）。让锅炉保持加热房屋至所需温度所需的正确（且不过高的）温度，是你能采取的最大节能举措。

### 推荐的 TRV

我们推荐的三款智能恒温器都属于包含 TRV 的产品系列。如果你选择了其中之一，我们建议你留在该生态系统内。

我们推荐两款设备。它们都可以独立工作，同时也带有本地 API，可以接入 Home Assistant。

#### Shelly TRV

这款设备可独立工作，无需网关。官方宣称电池续航为 2 年。它提供本地 API，并与 Home Assistant 完美集成。

[购买 Shelly TRV](https://shop.shelly.cloud/shelly-trv-wifi-smart-home-automation)

<lite-youtube videoid="9M1EVjEaHfI" videotitle="Home Assistant Shelly TRV integration"></lite-youtube>

#### Aqara Smart Radiator Thermostat E1

它是刚刚发布的新产品。这款 TRV 可以通过 Zigbee 直接从 Home Assistant 控制，或通过 Aqara 网关控制。该网关可以通过 [HomeKit Controller 集成](/integrations/homekit_controller/)与 Home Assistant 本地集成。

注意：厂商宣称该设备未来将支持 Matter。从他们的文档来看，尚不清楚该设备是通过 Thread 支持 Matter，还是需要通过他们的网关来以 Matter 方式暴露设备。我们押注是后者，因为他们对 HomeKit 也是这么做的。

[购买 Aqara Smart Radiator Thermostat E1](https://www.aqara.com/eu/product/radiator-thermostat-e1)

<lite-youtube videoid="ibFYGcAzyDM" videotitle="Simple Smart Home Heating In Minutes!"></lite-youtube>

## 可以节省能源的自动化

一旦你能够控制恒温器和 TRV，就可以通过自动化供暖来节省能源。以下是 5 个有助于此的实用自动化。

<lite-youtube videoid="W9BdVneXTO8" videotitle="Save Energy and Costs with Home Assistant! 5 Tips!"></lite-youtube>

## 总结

遗憾的是，没有一个放之四海而皆准的节能方案。希望上述概述和技巧能帮你度过这个冬天。

如果还有不清楚的地方，欢迎加入论坛的能源分类，或到我们 Discord 聊天服务器的 #energy 频道来聊聊。

[forums]: https://community.home-assistant.io/c/energy/57
[discord]: /join-chat/
