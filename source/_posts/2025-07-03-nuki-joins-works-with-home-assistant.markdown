---
layout: post
title: "Nuki 加入 Works with Home Assistant"
description: "三种新型锁具即将加入，均经过我们团队认证，为您带来与 Home Assistant 搭配使用的最佳体验"
date: 2025-07-03 00:00:01
date_formatted: "July 3, 2025"
author: Miranda Bishop
comments: true
categories: Works-with-Home-Assistant
og_image: /images/blog/2025-07-nuki/art.jpg
---
<img src='/home-assistant/images/blog/2025-07-nuki/art.jpg' style='border: 0;box-shadow: none;' alt="Nuki Joins Works with Home Assistant">

我们非常高兴地欢迎 [Nuki](https://nuki.io/) 加入 [Works with Home Assistant](https://works-with.home-assistant.io/) 计划！Nuki 打造了一些外观时尚的智能门锁，可以安装到大多数门上（甚至可以安装在现有门锁之上）。他们不断开拓新颖而令人兴奋的功能，同时也使用我们所支持的开放标准。Nuki 今天为该计划带来了三种不同的门锁类型，全部经过我们团队的认证，以在 Home Assistant 中提供尽可能最佳的体验。<!--more-->

## 探寻他们的起源

Nuki 创立于十多年前，他们的第一款智能门锁被称为"神奇黑盒子"。正是这款屡获殊荣的设计，演变成了如今时尚的 Nuki 智能门锁。这个品牌由 Martin 和 Jürgen 兄弟二人创立，一切都在家族中传承。由于厌倦了运动时携带门钥匙的麻烦，兄弟俩发起了一次成功的 Kickstarter 众筹，并从此不断创新。他们在奥地利设计智能门锁，并在欧洲制造。他们的门锁在欧洲各地均有销售，并于七月初在美国推出了 Nuki Smart Lock。

Nuki 设备已通过认证，可与 [Home Assistant Matter 集成](/home-assistant/integrations/matter/)配合使用，该集成现已[获得官方认证](/home-assistant/blog/2025/03/10/matter-certification/)。与所有"Works with"认证设备一样，Nuki 门锁优先考虑本地控制，因此您无需依赖云连接即可管理日常家庭安全。

<div class="alert">
    <p>"加入'Works with Home Assistant'计划对我们来说是合乎逻辑的一步。我们坚信开放生态系统的力量，以及将控制权交给客户的重要性。Home Assistant 代表着一个致力于创新和定制的充满活力的社区，我们非常高兴能让我们的产品与这一愿景保持一致。这一集成确保我们的客户能够使用他们信赖的产品，打造他们想要的智能家居。'Works with Home Assistant'认证让客户确信 Nuki 的产品已经过兼容性测试，并能提供流畅的集成体验。"</p>
<em style="text-align: right; display: block;">- Nuki 产品负责人 Matthias Kerstner。</em>
</div>

## 设备

<p class='img'><img src='/home-assistant/images/blog/2025-07-nuki/lock.jpg' style='border: 0;box-shadow: none;' alt="Smart lock pro">这款门锁转动的头衔比转动锁舌还快</p>

如果您还不知道，Works with Home Assistant 与其他认证计划的不同之处在于，产品会经过严格的内部测试，以确保开箱即用、无缝运行。加入的任何公司还承诺提供长期支持和固件更新，同时在 Home Assistant 社区中发挥积极作用。Works with Home Assistant 由 [Open Home Foundation](https://www.openhomefoundation.org/) 运营，[Home Assistant Link](/home-assistant/cloud/)（前身为 Home Assistant Cloud）订阅者的支持为这项工作提供了资金。

我们的团队已经对 Nuki 门锁进行了一段时间的测试，并认证了以下支持 Matter-over-Thread 的设备。需要注意的是，要设置门锁、进行校准并激活 Matter，您需要使用 Nuki 应用。不过，使用这些门锁并没有强制要求注册云账户或账户。一旦设备激活并通过 Matter 连接，您就可以完全通过 Home Assistant 来管理它，甚至可以删除该应用。

{% include integrations/device_list.html brand="nuki" %}

## 疯狂的速度，名副其实

获得认证的设备包括两款圆柱形型号：Nuki Smart Lock Pro 和 Nuki Smart Lock Ultra，两者均配备无刷电机和三档速度设置。其中最快的一档被称为"Insane（疯狂）"设置。这种超快设置适合赶时间的人，但您也可以选择"standard（标准）"或"gentle（轻柔）"档，以更从容的速度运行。轻柔档也非常适合安静地解锁，这样如果您在夜班后或清晨慢跑后回家，就不会打扰到他人。

我们很喜欢这些圆柱形设备配备可充电电池，以减少电子垃圾。每款圆柱形门锁都提供白色和黑色两种饰环选择，因此您可以搭配现有的五金件或家居风格。Nuki Smart Lock Pro 可以改装在现有门锁之上，而 Nuki Smart Lock Ultra 则自带锁芯。

如果您在寻找一款可靠的入门级选择，Nuki Smart Lock Go 是一个不错的选择，它使用四节 AA 电池。Smart Lock Go 和 Smart Lock Pro 都可以在五分钟内安装完成，无需钻孔或特殊工具，这意味着即使是租房居住，您也可能安装智能门锁。Works with Home Assistant 致力于为社区提供更多选择，而 Nuki 正在扩展智能门锁的产品阵容。

## 无钥匙的未来

上述所有型号均可本地运行，因为这是"Works with"计划的要求，以确保您在智能家居中感到安全放心。不过，一些用户可能也希望远程访问这些设备，以便为客人、承包商、家人或朋友开门。如果您需要远程访问，可以通过 Nuki 应用提供，也可以通过您的 Home Assistant 系统实现，例如使用 [Home Assistant Link](/home-assistant/cloud/)（它既支持 Home Assistant 的开发，也有助于为该计划带来更多"Works with"合作伙伴 🤝）。

我们非常兴奋地欢迎 Nuki 加入我们的认证设备行列，并期待看到社区将他们的智能门锁与智能家居其他部分集成时想出的各种用例。

### WORKS WITH HOME ASSISTANT 常见问题

***问：如果我有一款设备未列在"Works with Home Assistant"之下，这是否意味着它不受支持？***

答：大多数 Nuki 门锁都可以通过 Matter 与 Home Assistant 配合使用，我们甚至试用了几款较旧的门锁，效果良好。不过，我们仅对上面列出的设备进行了正式测试和认证。如果此列表中缺少其他设备，只是意味着它尚未经过我们团队的测试，或者不符合该计划的要求。它可能运行良好，并可能在以后加入测试计划，或者它可能通过我们目前在该计划中不测试的其他连接类型工作。

***问：那么，Works with 计划的意义是什么？***

答：它突出展示了我们已知能与 Home Assistant 良好配合的设备，以及那些对持续支持这些设备做出长期承诺的品牌。我们寻找的是那些会将其核心功能引入 Home Assistant、无需云登录即可本地运行并长期坚持这样做的品牌。

***问：这些设备是如何测试的？***

答：此列表中的所有设备均使用带有内置 Thread 边界路由器的标准 Home Assistant Yellow 以及我们的[认证 Matter 集成](/home-assistant/integrations/matter/)进行测试。如果您使用其他集线器、边界路由器设置或集成，也没有问题。我们针对这些进行测试，因为这是我们团队在生态系统内进行认证的最有效方式。

***问：你们会向该计划添加更多 Nuki 设备吗？***

答：Nuki 目前销售的所有门锁现在都已在"Works with"计划中呈现。我们非常高兴能与 Nuki 团队建立紧密的合作关系，共同致力于即将发布的产品，或添加此处尚未列出的其他产品。
