---
layout: post
title: "Music Assistant 2.0：你的音乐，你的播放器"
description: "将多个音乐库连接到几乎任何智能音箱。"
date: 2024-05-09 00:00:01
date_formatted: "May 9, 2024"
updated: 2026-11-24 00:00:00
updated_formatted: "November 24, 2026"
author: Marcel van der Veldt
comments: true
og_image: /images/blog/2024-05-music-assistant/art.jpg
---
<p><img src='/home-assistant/images/blog/2024-05-music-assistant/art.jpg' class='no-shadow' /></p>

{% note title="Update" %}
从 Home Assistant 2026.11 开始，HACS 已作为[市场](/home-assistant/integrations/marketplace/)内置于 Home Assistant 中。本文描述的是撰写时的 HACS。
{% endnote %}

今天，整整五年前，我，Marcel，开始开发 [Music Assistant](https://music-assistant.io/)。它最初只是一个用于同步播放列表、以便在流媒体服务商之间切换的快速脚本，后来却成长为一个独立的庞然大物。

Music Assistant 是我想称之为"音乐库管理器"的东西——它让你完全掌控在自己的播放器上播放属于你的音乐。正如 Home Assistant 将你所有的设备和服务集中起来协同工作一样，Music Assistant 对你的音乐来源和智能音频播放设备也做着同样的事情。

如果你想直接体验 Music Assistant 而不阅读它是什么（是的，我们知道有你这样的人！）：
{% my supervisor_addon badge addon="d5369777_music_assistant" repository_url="https://github.com/music-assistant/home-assistant-addon" %}

<!--more-->

## Rainbow Connection
<h3 style="margin-top: -1em; opacity: .67;">什么是 Music Assistant？</h3>

**你的音乐，你的播放器。** 点击即播。本应如此简单。

<p class="img"><img src='/home-assistant/images/blog/2024-05-music-assistant/how-it-works.jpg'/>从音源到 Music Assistant 再到音箱</p>

#### 随时随地连接并播放
Music Assistant 允许你快速连接一些 <a href="https://music-assistant.io/music-providers/">最受欢迎的流媒体服务商</a>（如 Spotify 和 Tidal）以及你的本地媒体文件。导入你喜欢的曲目、艺人、专辑和播放列表，并全部显示正确的封面图。

它支持最普遍的 <a href="https://music-assistant.io/player-support/">流媒体协议和设备</a>，如 Airplay、Cast 和 DLNA，让你几乎可以在任何设备上播放媒体——如果一台旧音箱不支持新的服务，Music Assistant 可以让它重获新生。

[阅读更多...](#freedom-of-choice)

#### 具备高级功能的统一音乐库
你的本地和云端音乐库将被无缝合并。如果同一首曲目存在于多个位置，它只会显示一次，同时帮你找到音质最高的版本。你甚至可以使用同一服务商的多个账号，让家中的每个人都能把自己的播放列表放在同一个地方。

它可以将支持的播放器分组以实现同步播放。它还支持交叉淡入淡出和音量归一化等高级播放功能——无论设备本身是否支持。

[阅读更多...](#come-together)

#### 为 Home Assistant 而生
将其与 Home Assistant 集成相连接——自动化和语音控制让整个体验更上一层楼。

[阅读更多...](#we-are-family)

## Start me up
<h3 style="margin-top: -1em; opacity: .67;">如何安装 Music Assistant</h3>

经过与出色的社区多年的开发和测试，我们终于可以说它已经可以日常使用了。

<p class="img"><img src='/home-assistant/images/blog/2024-05-music-assistant/start-me-up.png'/></p>

尽管 Music Assistant 是一个 HA 附加组件，但它可以通过 [HACS](https://hacs.xyz/) 从头到尾完成安装。你只需安装该集成，它会自动为你安装并管理附加组件。该集成让你可以通过自动化和语音控制来控制你的设备。

{% my supervisor_addon badge addon="d5369777_music_assistant" repository_url="https://github.com/music-assistant/home-assistant-addon" %}

_Music Assistant 以 <a href="https://www.home-assistant.io/addons">Home Assistant 附加组件</a> 的形式分发——这是我们用第三方应用轻松扩展 Home Assistant 安装的方式。若要以 Docker 容器方式安装，请遵循 <a href="https://music-assistant.io/installation/#tertiary-installation-method-docker-image">MA 安装说明</a>。_

## Fight the power
<h3 style="margin-top: -1em; opacity: .67;">为什么选择 Music Assistant？</h3>

我开发 Music Assistant 的初衷，是对市面上主流选择的不满；

*   你买入了某个一体化生态系统（如 Sonos），然后由该生态系统决定现在和将来支持哪些音乐来源。
    
*   你选择了某个流媒体服务商，然后不知怎么地，这个服务商决定你在哪里/如何播放他们的音乐。
    
*   你想在流媒体服务商之间切换，同时保留你精心整理的播放列表，无论你想用哪个服务商来播放。
    
*   你还有辛苦翻录成高质量文件并存储在本地的 CD 音乐收藏，你想播放它们，甚至可能与流媒体服务商的内容混合播放。
    
*   又或者你属于不想订阅任何服务的用户，拥有精心整理的本地媒体收藏，想在这些闪亮的新播放设备上播放。
    
当我们为音乐或设备付费时，不应该被任意的限制所束缚。我们正慢慢走向一个围墙花园更多、供应商锁定更严重的世界，是时候夺回控制权了。

<p class="img"><img src='/home-assistant/images/blog/2024-05-music-assistant/fight-the-power.jpg'/><i>在 Google Home 上播放 Tidal</i></p>

我花了很长时间和不少自己的钱去研究填补这些空白的现有方案。它们要么昂贵，要么封闭，要么缺乏家庭认可度——或者兼而有之。

## Freedom of choice
<h3 style="margin-top: -1em; opacity: .67;">连接任意音源，随处播放</h3>

Music Assistant 连接你喜爱的流媒体服务商和本地音乐文件，让你几乎可以在过去 20 年里的任何联网播放设备上播放它们。它基本上就是一个把音乐协议 A 转换为音箱/播放器协议 B 的翻译器。

<p class="img"><img src='/home-assistant/images/blog/2024-05-music-assistant/freedom-of-choice.png'/></p>

例如，我在客厅有一套传统功放加音箱的组合，可以播放高质量的音乐，我可以坐下来聆听每一个细节。我在非常嘈杂的厨房里有 Sonos 音箱，还有一些只支持 Airplay 的 DIY 音箱。我可以把音乐播放到所有这些音箱上，而不被任何单一生态系统束缚。

有人可能会说，避免所有这些烦恼的最好方法就是买入像 Sonos 这样的生态系统，让它完全替你打理这一切。虽然我是 Sonos 的忠实粉丝（并且我会因为易用性向朋友和家人推荐它们），但我并不喜欢随之而来的供应商锁定。如果 Sonos 或某个流媒体服务决定分道扬镳，我不必被挡在我的音乐之外。此外，他们并不生产每个价位的产品，这意味着你无法享受市面上新的更高保真或更实惠的硬件。

## Come together
<h3 style="margin-top: -1em; opacity: .67;">将所有音乐统一到一个库中</h3>

在同一个界面中，我既可以把孩子的音乐串流到他们的音箱，也可以把我最喜爱的高解析度音乐串流到我的高保真设备上。这是一个一体化界面。再也不需要五个不同的应用来让家里多个地方开始播放，也不需要为了访问别人的播放列表而切换登录者。

<p class="img"><img src='/home-assistant/images/blog/2024-05-music-assistant/come-together.png'/></p>

当你在 Music Assistant 中搜索时，它会搜索你所有的音乐库。每个流媒体服务，或你添加的本地文件，都可以选择用于播放。

## We are family
<h3 style="margin-top: -1em; opacity: .67;">为 Home Assistant 而生</h3>

Music Assistant 一直与 Home Assistant 紧密相连（下文会详述）。我现在甚至为 [Nabu Casa](https://www.nabucasa.com/) 工作，部分原因就是我在 Music Assistant 上的工作（不过现在我是负责 Matter 的人）。

<p class="img"><img src='/home-assistant/images/blog/2024-05-music-assistant/we-are-family.png'/></p>

由于这种紧密的联系，Home Assistant 与 Music Assistant 无缝衔接，解锁了多项高级功能。MA 的播放器会暴露给 HA，并可以通过你的仪表盘、自动化和脚本进行控制。这让 HA 用户能够控制他们的音乐播放器，并使用 MA 强大的音乐搜索功能。播放器可以提供 TTS（文字转语音）播报，并可以由连接到 Home Assistant 的语音助手控制。

## Liner notes

于是，[整整五年前](<https://github.com/music-assistant/server/commit/75adea9721fa1f1b7225515087c81edd979fcc8f>)，我开始开发 Music Assistant，最初只是为了我个人的使用。它始于一次学习练习——多亏了它，我学会了 asyncio Python 编程以及 Vue 前端框架。我把项目放在 GitHub 上只是为了托管代码，并没有真正打算让别人使用。

在某个时刻，我清楚地意识到确实存在真实的需求，于是我发布了一些关于如何安装它的信息，这获得了一点关注。2022 年 6 月，我们发布了 Music Assistant 的 1.0 版本，虽然它还很粗糙，但已经适合许多用户使用。我们甚至组织了一场由 Home Assistant 主持的直播"[Let's get Loud](https://www.youtube.com/watch?v=SEH-DxOsywg)"，以宣传 [ESPHome 的音频支持](https://esphome.io/components/media_player/i2s_audio.html)，以及将这三个开源项目结合在一起时你能构建的超酷的东西。

1.0 版本并不像我们希望的那样完美。它存在一些结构性问题，特别是在 Home Assistant 中作为自定义组件运行时。HA 的创建目的是为你提供自动化家居的最佳体验；它从未针对实时音频串流进行优化。除此之外，在某个时刻，两个项目的依赖冲突严重到 Music Assistant 在 2023 年 3 月的 HA 版本中完全无法工作。

在最初的 1.0 版本发布六个月后，这个项目看起来快要死掉了，所以我决定重新开始，回到起点。MA 的引擎需要成为自己独立的组件，负责为你提供最佳的流媒体音乐体验（其中音质和延迟非常重要），而 HA 端则应负责自动化你的房屋和音乐。

于是，Music Assistant Server 诞生了。它是一个独立的应用程序，你可以在 docker（或 Home Assistant 附加组件）中运行，全部通过 HACS 集成连接到 HA。该项目被拆分为多个自包含的部分。

Music Assistant Server 拥有自己的网页界面，一个用 Vue 编写的现代界面。得益于 HA 的附加组件系统，这个网页界面可以从 HA 安全访问。该网页界面是一个渐进式 Web 应用（PWA），因此你也可以直接访问它并[将其安装到你的设备上](https://support.google.com/chrome/answer/9658361?hl=en-GB&co=GENIE.Platform=Desktop)。我们还有一个（实验性的）[桌面应用](https://music-assistant.io/companion-app/)。

在过去的一年里，我们与数量惊人的 beta 测试者一起不断迭代。所以，虽然从技术上讲这是 2.0 版本，但对我个人而言，这才是第一个真正的版本，因为它终于让人感觉良好，并且拥有了正确的基础。同样令人欣喜的是，我们为项目吸引了贡献者，他们帮助创建和维护音乐集成，同时提供支持或翻译。更令人兴奋的是，一些非常重大的功能流媒体服务即将到来。我衷心感谢所有帮助这个版本落地的人。
