---
title: "Supervisor 加入派对"
description: "为庆祝 Home Assistant 7 周年，我们准备了一些 Supervisor 更新展示给大家。"
date: 2020-09-16 00:00:00
date_formatted: "September 16, 2020"
comments: true
author: Joakim Sørensen
author_twitter: ludeeus
categories: Announcements
og_image: /images/blog/2020-09-16-supervisor-joins-the-party/social.png
---
Supervisor 负责管理您的系统，让您可以安心管理您的家。它是 Home Assistant Operating System 跳动的心脏，确保您的系统保持安全并及时更新。当出现问题时，Supervisor 会帮助您恢复系统。

今年早些时候，我们限制了 Supervisor 所支持系统的范围。这让我们有机会投入更多时间和资源来提升稳定性、易用性改进以及新功能。

## 崩溃报告

Supervisor 现在可以与开发 Supervisor 的 Home Assistant 开发者共享匿名化的诊断信息和崩溃信息。此选项当然是自愿开启的，默认处于禁用状态。启用后，您无需手动提交 issue 即可上报问题！

![诊断图示](/home-assistant/images/blog/2020-09-16-supervisor-joins-the-party/diagnostics.png)

自我们推出此功能以来，已收到超过 25,000 个事件，生成了大约 120 个独立问题。我们已经修复了其中 80 多个问题！每次发布都因这些报告而包含修复，使 Supervisor 更加稳定；这充分展示了它的强大之处。

特别感谢 [Sentry][sentry] 为这一出色功能提供支持并赞助。

<blockquote>
   "准确的信息是激励的关键部分。" - Mary Ann Allison
</blockquote>

## 通过全新的看门狗功能提升附加组件的可用性

Home Assistant 的附加组件让您可以轻松运行第三方应用程序。这些应用程序将受益于与您管理 Home Assistant 安装相同的管理功能。

附加组件开发者可以通过全新的"watchdog"（看门狗）附加组件选项为其附加组件激活额外功能。这实现了应用级别的监控，并允许 Supervisor 按照开发者指定的方式检查附加组件是否正常运行。

并非所有附加组件都具有此功能，而且附加组件仍可能陷入无法自行恢复的问题，导致应用程序无法按预期工作甚至崩溃。为此，我们为高级用户引入了一个新的看门狗开关。其功能类似于 Docker 的健康检查，但在容器之外运行，因此是一个更稳健的选择。

![看门狗图示](/home-assistant/images/blog/2020-09-16-supervisor-joins-the-party/watchdog.png)

当为某个附加组件启用看门狗后，如果该附加组件停止运行，无论原因如何（崩溃/手动停止），Supervisor 都会自动重启它。看门狗并不知道您是在测试附加组件还是在尝试不同的选项，因此它可能会在您不需要时进行重启。您应该只在完成附加组件的设置并希望确保其全天候运行之后，才启用看门狗。

<blockquote>
   "永不停歇，永不停止。" - Conner4Real
</blockquote>

## 网络管理器

呼声最高的功能来了！您现在可以从 Supervisor 界面管理网络设置。以前，您必须折腾"nmcli"，或者经历从 U 盘导入配置文件这一繁琐过程，才能为您的 Home Assistant 安装设置静态 IP 地址。随着 Supervisor 网络管理器的推出，现在可以直接在 Home Assistant UI 的 Supervisor 面板中进行处理。您可以在系统标签页下找到它。

![对话框图示](/home-assistant/images/blog/2020-09-16-supervisor-joins-the-party/dialog.png)

这只是让高级主机管理更易于使用的开始，而且它仅触及我们未来所能实现功能的一小部分。对 Wi-Fi 和蓝牙的支持将作为易用性改进的一部分稍后推出。

<blockquote>
   "天哪，终于等到了。" - @cogneato
</blockquote>

## Observer 插件

Supervisor 还通过"插件"提供若干其他服务。插件是微服务，用于添加功能以帮助运行 Home Assistant + 附加组件并管理您的系统。最新添加的插件是 [Observer 插件][observer]。Observer 负责监视 Supervisor。它在端口 `4357`（HELP）上提供一个诊断门户。万一您失去对 Supervisor 的访问权限，可以前往 Observer 门户获取 Supervisor 的状态和日志，诊断问题所在（并与我们分享）。将其作为 Web 门户的好处是，您不再需要为设备连接显示器和键盘，也不需要了解 Linux 命令即可获取信息。

这是第一个版本，未来将扩展更多信息和功能。

![Observer 图示](/home-assistant/images/blog/2020-09-16-supervisor-joins-the-party/observer.png)

<blockquote>
   "有而不用，胜过用而无有。" - Franz Kafka
</blockquote>

## 改进的音频

今年年初，我们基于 [PulseAudio][pulseaudio] 构建了一个带有中央声音服务器的新音频层。有了这套系统，所有附加组件和 Home Assistant 可以同时使用音频设备，已配对的蓝牙音箱也能完美工作。

![音频图示](/home-assistant/images/blog/2020-09-16-supervisor-joins-the-party/audio.png)

未来我们将致力于通过 UI 公开更多此类功能，例如控制音量。命令行界面已支持大部分功能，可通过 SSH & Web Terminal 附加组件访问并输入 `ha audio --help` 使用。

<p class='img'>
   <img src='/home-assistant/images/blog/2020-09-16-supervisor-joins-the-party/spotify.png' alt='Screenshot of Spotify connected to Home Assistant as audio output.'>
   来自 Community Add-Ons 的 <a href="https://github.com/hassio-addons/addon-spotify-connect">Spotify Connect 附加组件</a> 允许通过 Home Assistant 播放 Spotify
</p>

## 改进的 mDNS

您网络中的主机名通常以 `.local` 结尾，例如 `http://homeassistant.local:8123`. 这是一项名为 mDNS 的功能。对于 Home Assistant OS 和 Supervised 系统，它的表现一直不尽如人意。这是使用 Docker 层来驱动系统所带来的副作用。

去年我们推出了基于 [CoreDNS][coredns] 的新 DNS 后端。今年，我们为 DNS 插件扩展了 mDNS 支持，并将所有来自 mDNS 的组播流量转发到 Supervisor 的内部网络。

这意味着我们现在在各处都支持 `.local` 域名，并且在整个系统中（包括 Home Assistant 和所有附加组件）都是透明的。

<blockquote>
   "这不是 DNS。绝不可能是 DNS。原来是 DNS。" - 匿名
</blockquote>

## 就这些！

Supervisor 已经进行了大量更新。说到底，我们希望您不会注意到其中任何一项。因为如果 Supervisor 尽职尽责，您就可以专注于家庭自动化，而无需担心系统维护。

[coredns]: https://coredns.io/
[observer]: https://github.com/home-assistant/plugin-observer
[sentry]: http://sentry.io/
[pulseaudio]: https://www.freedesktop.org/wiki/Software/PulseAudio/About/
