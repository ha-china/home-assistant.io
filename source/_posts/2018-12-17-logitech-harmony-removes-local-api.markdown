---
title: "[Update: resolved, API reinstated and commitment to keep it around] Logitech Harmony removes local API"
description: "Logitech has disabled the local API of the Harmony Hub with their latest software update. For privacy and speed it is important that home automation devices communicate locally, without data leaving the network."
date: 2018-12-17 00:01:00
date_formatted: "December 17, 2018"
author: Paulus Schoutsen
author_twitter: balloob
categories: Public-Service-Announcement
---
**更新 6（12 月 21 日）：** 好消息！Logitech 已[在论坛帖子中宣布](https://community.logitech.com/s/question/0D55A00008D4bZ4SAJ/harmony-hub-firmware-update-fixes-vulnerabilities)，推出了 XMPP Beta Program，可以安装一个开发者固件版本，将 XMPP API 恢复为原来的样子，包括其中的安全漏洞。请注意，安装此版本将使您的保修失效。

Logitech 还在开发修复这些漏洞的新版集线器固件。这很棒，也恢复了我们对 Logitech 的信任。感谢 Logitech 转变态度并与用户合作。

<p class='img'>
  <img src='/images/blog/2018-12-logitech-harmony-removes-local-api/firmware.png' alt='Screenshot of the developer-only firmware reinstating the local XMPP API. Also includes a disclaimer that it voids your warranty.'>
  恢复本地 XMPP API 的仅限开发者使用的固件。安装后将使保修失效。
</p>

发现这些安全漏洞的网络安全公司 Tenable 已发布[一份研究公告](https://www.tenable.com/security/research/tra-2018-47)，详细说明了这些问题以及披露时间线。

**更新 7（12 月 21 日）：** 更好的消息！Harmony 的一位成员[在我们的论坛上发帖](https://community.home-assistant.io/t/logitechs-stance-on-local-apis/85842/18?u=balloob)表示，他们现在致力于继续维护其本地 XMPP API。

我们将与 Logitech 核实此帖子是否为官方声明，如果是，我们将把 Home Assistant 的实现恢复为使用 XMPP API。在此之前，我们不期望自 0.84.3 以来我们一直在使用的 websocket API 在我们迁移回去之前消失或发生变化，因此如果您的 Harmony 设置目前正常工作，请不要做任何更改。（已核实，该账号关联 logitech.com 电子邮件地址）

<p class='img'>
  <a href='https://community.home-assistant.io/t/logitechs-stance-on-local-apis/85842/18?u=balloob'><img src='/images/blog/2018-12-logitech-harmony-removes-local-api/forum-post-5.png' alt='Screenshot of someone from Harmony stating that they are going to keep the local XMPP API around.'></a>
  Harmony 员工在 Home Assistant 论坛上的帖子。
</p>

_原帖：_

<!--more-->

Logitech 在其最新软件更新（v4.15.206）中禁用了 Harmony Hub 的本地 API。出于隐私和速度的考虑，家庭自动化设备在本地进行通信、数据不离开网络非常重要。随着 Logitech Harmony Hub 的最新更新，这已不再可能。

我们希望这是他们方面的疏忽，并会很快恢复。我们已联系 Logitech 寻求澄清，并将在获得信息后更新此帖子。在问题解决之前，我们不再推荐购买或使用 Logitech 产品。

**更新 1（12 月 17 日）：** 我们的询问仍未得到回应，但 Twitter 用户 [@FlorianNoack](https://twitter.com/FlorianNoack/status/1074744105002037248?s=09) 在[他们论坛的一个帖子](https://community.logitech.com/s/question/0D55A00008D1oIoSAJ/firmware-update-blocked-api-access)中（点击几次"More answers"后可见）发现了 Logitech 的回复：

<p class='img'>
  <a href='https://community.logitech.com/s/question/0D55A00008D1oIoSAJ/firmware-update-blocked-api-access'><img src='/images/blog/2018-12-logitech-harmony-removes-local-api/forum-post.png' alt='Screenshot of a forum post by a Logitech employee saying that the Harmony team is aware of the feedback and it will provide an update shortly.'></a>
  Harmony 团队成员的论坛帖子。
</p>

**更新 2（12 月 18 日）：** 同一位员工现在[在他们的论坛上创建了一个新帖子](https://community.logitech.com/s/question/0D55A00008D2zYDSAZ/harmony-hub-fw-415206)（我们推测是为了获得更多关注）。消息仍然是更多细节将很快公布。

<p class='img'>
  <a href='https://community.logitech.com/s/question/0D55A00008D2zYDSAZ/harmony-hub-fw-415206'><img src='/images/blog/2018-12-logitech-harmony-removes-local-api/forum-post-2.png' alt='Screenshot of a forum post by a Logitech employee saying that a few customers are experiencing issues with certain configurations and that they follow up soon with more details.'></a>
  Harmony 团队成员的帖子。
</p>

**更新 3（12 月 18 日）：** Twitter 用户 [@ChadBeattie](https://twitter.com/ChadBeattie/status/1074770135121125376) 发现似乎存在第二个未公开的本地 API，Logitech Harmony iOS 应用正在使用它。Home Assistant 开发者 [@ehendrix23] 正在研究更新 PyHarmony 库以使用它。如果您想参与开发，请加入[我们的聊天](/join-chat/)中的 #devs_backend。我们无法保证它一定能工作，但如果我们能让它工作，我们将发布热修复版本。

[@ehendrix23]: https://github.com/ehendrix23

**更新 4（12 月 18 日）：** Logitech 尚未就基于 XMPP 的本地 API 的未来发表任何消息。Home Assistant 开发者 [@ehendrix23] 在 [@chadcb] 以及此帖子评论中其他出色人士的帮助下，成功弄清了 Logitech Harmony 的本地 websocket API 的工作原理，Logitech Harmony iOS 应用也使用该 API。目前已有一个开放的 [Home Assistant 拉取请求](https://github.com/home-assistant/home-assistant/pull/19440)，用于更新 Harmony 集成以使用它。此 PR 目前正在测试中，如果一切顺利，将于 19 日作为热修复发布。

<p class='img'>
  <a href='https://github.com/home-assistant/home-assistant/pull/19440'><img src='/images/blog/2018-12-logitech-harmony-removes-local-api/pull-request.png' alt='Screenshot of GitHub.com showing a pull request to Home Assistant to update their Logitech Harmony integration to use the local websocket API.'></a>
  [@ehendrix23] 提出的使用基于本地 websockets 的 API 的拉取请求。
</p>

[@chadcb]: https://github.com/chadcb

**更新 5（12 月 19 日）：** Logitech 已在[他们的论坛](https://community.logitech.com/s/question/0D55A00008D4bZ4SAJ/harmony-hub-firmware-update-fixes-vulnerabilities)上发布了官方回应。他们声称，在收到一家第三方网络安全公司的报告后，他们移除了本地 XMPP API。我们无法核实这是否属实。XMPP API 自[至少 2013 年](https://github.com/jterrace/pyharmony)起就已存在，并已在全世界的智能家居中得到广泛采用。他们在论坛帖子中写道，他们知道该 API 正在被使用，却没有考虑提供任何形式的事先通知，这证明他们是智能家居中不可靠的一环。

<blockquote class="twitter-tweet" data-conversation="none" data-lang="en"><p lang="en" dir="ltr">We have no plans to reenable access to private APIs</p>&mdash; Todd Walker (@ToddW_Logitech) <a href="https://twitter.com/ToddW_Logitech/status/1075225822850560000?ref_src=twsrc%5Etfw">December 19, 2018</a>
</blockquote>

我们今天将发布一个热修复，将我们的集成迁移到他们的 iOS 应用所使用的另一个本地 API。预计它在未来的某个时候也会遭遇同样的命运。

<p class='img'>
  <a href='https://community.logitech.com/s/question/0D55A00008D4bZ4SAJ/harmony-hub-firmware-update-fixes-vulnerabilities'><img src='/images/blog/2018-12-logitech-harmony-removes-local-api/forum-post-3.png' alt='Screenshot of a forum post by a Logitech employee saying that the local API was removed after a report from a third-party cyber security firm.'></a>
  Harmony 团队成员的帖子。
</p>

**更新 6（12 月 19 日）：** Home Assistant 0.84.4 已发布，包含修复。Logitech Harmony 集成重新可以工作（暂时？）。我们已切换到他们的本地 websocket API。

### 恢复软件更新

{% note %}
如果您正在使用 Home Assistant，请考虑升级到 0.84.4，而不是降级您的集线器。
{% endnote %}

如果您已将 Harmony Hub 更新到 v4.15.206，您可能已经注意到 Home Assistant 以及其他与本地 API 通信的产品已停止工作。别担心，（仍然？）可以使用以下步骤降级到之前的版本（来源：[Reddit 1](https://www.reddit.com/r/homeassistant/comments/a6u6ep/psa_harmony_hub_firmware_v415206_breaksremoves/)、[Reddit 2](https://www.reddit.com/r/homeassistant/comments/a6u6ep/psa_harmony_hub_firmware_v415206_breaksremoves/eby89t8/)）：

1. 下载 [MyHarmony Computer Application](https://support.myharmony.com/en-us/download)。
2. 启动 MyHarmony 应用。
3. 在窗口内点击任何位置之前：
   - Windows 用户：按 Alt+F9。
   - Mac 用户：按 Fn+Option+F9 或 Option+F9（取决于 Mac 型号，两者均可）。
4. 滚动窗口以找到您的 Harmony 型号。
5. 为相应的型号选择"Factory Reset"。这不会立即执行任何操作。
6. 将显示完成恢复出厂设置的步骤 1-4。我们只执行步骤 1。这里的"Restore"意为"Rollback"（回滚）。
7. 通过 micro-USB 将您的 Harmony hub 连接到 PC。
几分钟后，MyHarmony 将检测到它，并显示遥控器型号、固件版本和硬件版本。Restore 1. 按钮将被启用。
1. 点击"Restore"并等待。（这是第一次它实际说明这是回滚操作！）
2. 完成后，您的固件版本应为 4.15.193。将 hub 从 PC 断开连接，并将其放回原处。
最后也是最重要的一步：阻止 Harmony hub 访问这些域名，或完全阻止其访问互联网。我使用了 1. DD-WRT 的 Access Restrictions 功能来禁用所有互联网访问，因为我的具体实现完全基于内网。效果因人而异。
    - svcs.myharmony.com
    - content.dhg.myharmony.com
    - logging.dhg.myharmony.com
    - myharmony.com
    - sus.dhg.myharmony.com
