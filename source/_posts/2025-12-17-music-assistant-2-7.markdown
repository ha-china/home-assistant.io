---
layout: post
title: "Music Assistant 2.7 —— 接管电波"
description: "界面全面焕新，新增功能与服务提供方，并带来自研流媒体协议——这是我们迄今为止最大的一次更新！"
date: 2025-12-17 00:00:00
date_formatted: "December 17, 2025"
author: Marcel van der Veldt
comments: true
og_image: /images/blog/2025-12-music-assistant-2-7/art.webp
---
<img src='/home-assistant/images/blog/2025-12-music-assistant-2-7/art.webp' style='border: 0;box-shadow: none;' alt="Music Assistant is taking over the airwaves">

过去几个月，我们在幕后忙碌创作，为一场盛大的高潮蓄势。今天，[Music Assistant](https://www.music-assistant.io/) 迄今最大的一次更新终于正式登场。在 **2.7 版本**中，Music Assistant 迎来了全面的视觉焕新、一份榜单级的新功能与新提供方阵容，以及我们亲自*打造*的全新流媒体协议。

当然，你可以直接更新并体验所有精彩的新内容，而不必读完本文，但那样你可能会错过一些"深藏的宝藏"。事实上，这篇博客甚至无法涵盖全部内容（真的有这么多），所以如果有什么我们遗漏的，欢迎在评论区为我们高歌一曲！
<!--more-->

### 目录

- [Marvin 加入团队](#with-a-little-help-from-my-friends)
- [视觉焕新](#everything-in-its-right-place)
- [用户与登录](#bulletproof)
- [远程音乐串流](#around-the-world)
- [Sendspin 亮相](#spin-me-right-round)
- [AirPlay 新增功能](#aeroplane)
- [歌词支持](#sing)
- [智能淡入淡出](#smooth-operator)
- [还有更多](#all-the-small-things)
- [加入音频革命](#rebel-yell)

## "With a Little Help from My Friends"

**Marvin 加入团队**

Music Assistant 迎来了 Open Home Foundation 的第一位全职员工。不，不是我！我的本职工作是领导基金会的[生态系统部门](https://www.openhomefoundation.org/structure/)（涵盖基金会所有非 Home Assistant 本体的软件项目）。[Marvin](https://github.com/MarvinSchenkel) 将在新的一年加入基金会，全职投入 Music Assistant 的开发，负责项目的日常运营。Marvin 已经为该项目贡献了三年，参与了项目的方方面面，尤其是 Apple Music 和 YouTube 提供方。

不用担心，我对自己的音频设备相当痴迷，仍会继续捣鼓我的这个小宠物项目 😁。

## "Everything in Its Right Place"

**视觉焕新**

<p class="img">
    <img src="/home-assistant/images/blog/2025-12-music-assistant-2-7/overhaul.webp" alt="Screenshot of the Music Assistant app with an overhauled user interface">
    一次应得的视觉焕新
</p>

Music Assistant 加入基金会带给我们的远不止一个美好的*开放之家*；它为项目指明了更清晰的方向，还带来了专家级的帮助。有些人认为 Music Assistant 的短板在于其 UI 和 UX，而在 2.7 版本中，我们开始对其进行大刀阔斧的改造，让它看起来和你的音乐一样动听！

这只是漫长进程的开端，因此请期待每次更新都带来更多打磨。你可能首先注意到的是屏幕左侧可折叠的导航栏，它看起来与另一位"助手"颇为相似 😉。现在它直观多了，尤其是对新用户而言。设置页面也通过面包屑导航变得更容易浏览。

本次更新的最大明星是新的内置播放器，它让你可以在正在用来搜寻下一首曲目的浏览器中直接听音乐。非常适合在把歌曲发送到家中所有音箱之前，先确认一下下一首歌是否适合全家收听。

## "Bulletproof"

**用户与登录**

<p class="img">
    <img src="/home-assistant/images/blog/2025-12-music-assistant-2-7/login.webp" alt="Screenshot of the Music Assistant app with it's new login functionality">
    全家共用的用户配置文件！
</p>

我们实现的许多新功能，都离不开某种形式的登录与身份验证。这是一项呼声很高的功能，因为即使是家中的安全也不容忽视。我们知道偶尔登录一次可能有点小麻烦，但我们已尽力让它尽可能不打扰你，甚至实现了一种将你的 Home Assistant 登录用作"单点登录"的方式。

现在你可以拥有不同的用户配置文件，各自拥有自己的音乐提供方。再也不用让四个 Tidal 账号挤在一起，把"播放列表"标签页弄得杂乱无章。你甚至可以指定谁能访问每个音箱；告别孩子们在你绩效评估时在你的办公室音箱上播放《Demon Hunters》的日子吧 😅。在设置中，前往"用户管理"部分，即可添加和编辑你的新用户。

## "Around the world"

**远程音乐串流**

<p class="img">
    <img src="/home-assistant/images/blog/2025-12-music-assistant-2-7/flow.webp" alt="Diagram of how Music Assistant handles remote music streaming">
    无论何地，无论何时
</p>

新的登录界面带来的功能之一就是远程音乐串流——没错，只要能连上互联网，就能随时随地使用 Music Assistant。我们创建了一个[新的 Web 应用](https://app.music-assistant.io/)，让你在外出时也能远程连接。

它利用 Home Assistant Link（前身为 Home Assistant Cloud）内置的多媒体串流能力（WebRTC），将音频从你的 Music Assistant 服务器路由到你所在的任何地方。使用此功能无需 [Home Assistant Link 订阅](/home-assistant/cloud/)；特别感谢 Nabu Casa 免费向我们的用户提供其基础设施。Home Assistant Link 订阅用户可以获得更强大的路由能力，在更多地方改善串流体验。该订阅同时也支持 Music Assistant 的全职开发 🙏。

这种连接是点对点且端到端加密的，也就是说没人会知道你在听 ABBA 😊。我不会说它已经准备好取代你现在的音乐流媒体服务，但它是在朋友家播放你的 FLAC 文件的绝佳方式。你甚至可以打开两个 Web 应用实例，串流到两台设备，它们会保持同步……*这到底是怎么做到的？*

## "Spin me right round"

**Sendspin 亮相**

一段时间以来，Music Assistant 团队一直在寻找将音频、专辑封面和其他音乐可视化内容串流到家中的各种设备的最佳方式。市面上有一些在音频串流方面做着很酷事情的项目，但没有一个符合我们的需求。所以，既然它不存在，那就该动手建造了。

隆重推出 **Sendspin**，一个全新的多媒体串流与同步协议。它完全开源且可免费使用。Sendspin 可以串流高保真音频、专辑封面和可视化数据，并自动适配每台设备的能力。想象一下：电子墨水屏展示专辑封面，多个音箱同步播放，智能灯随节奏脉动。

目前使用它的最佳方式是通过浏览器，或运行测试版固件的 [Home Assistant Voice Preview Edition](/home-assistant/voice-pe/)。我们构建了在支持 Google Cast 的音箱上使用 Sendspin 的实验性功能（我们也计划对支持 AirPlay 的音箱做同样的事），这将使 Sendspin 能与大量不同的硬件配合工作。

特别感谢 Open Home Foundation 的 [Maxim](https://github.com/maximmaxim345) 和 [Kevin](https://github.com/kahrendt)，他们为 Sendspin 的实现发挥了*关键*作用。尽管它今天已经能做一些令人印象深刻的事情，但它仍是一个技术预览版，而这次公告是我们**向所有开发者和 DIY 音频爱好者的召集令**——[我们需要你的帮助来构建和测试它](https://www.sendspin-audio.com/)。规范就在这里，开始用它构建吧！

人生中最美好的事物都值得分享，你的音乐也应该像我们所热爱的软件一样自由开放。所以，转动那张唱片 💿，放下唱针，让音乐传遍你的整个家。

## "Aeroplane"

**AirPlay 新增功能**

我们最近增加了对外部音源的支持，首先是 Spotify Connect。这让你可以从 Spotify 应用串流音频到你的 Music Assistant 服务器，再由它发送到你所有的音箱，即使它们不支持 Spotify Connect。我们现在增加了向 Music Assistant 发送 AirPlay 音频的能力，然后你可以把它发送到家中的任何地方。

我们现在还支持将 AirPlay 2 音箱作为播放器提供方，这意味着所有支持 AirPlay 2 的音箱（如 HomePod）之间可以实现完美同步的音频。我们建议阅读文档中的限制说明，因为并非所有 AirPlay 2 设备都是生而平等的 🤦‍♂️。

## "Sing"

**歌词支持**

<p class="img">
    <img src="/home-assistant/images/blog/2025-12-music-assistant-2-7/lyrics.webp" alt="Screenshot of the Music Assistant player with lyrics alongside album art">
    卡拉OK时间到！
</p>

再也不用猜测 Kurt 在《Smells Like Teen Spirit》里唱的是什么了。从 Music Assistant 2.6 开始，你可以看到正在播放歌曲的歌词。如果歌词提供方支持，还可以让歌词与时间同步，更像卡拉OK。打开队列菜单即可找到歌词，它位于"歌词"标签页中（只有当曲目名称、艺术家和专辑与歌词提供方匹配时，该标签页才会出现）。我们从支持 LRCLIB 开始，之后又增加了 Tidal 歌词同步、Genius 歌词以及本地 LRC 文件。

## "Smooth operator"

**智能淡入淡出**

<p class="img">
    <img src="/home-assistant/images/blog/2025-12-music-assistant-2-7/crossfade.webp" alt="Screenshot of the Music Assistant app showing the smart fades setting">
    让你的播放列表天衣无缝
</p>

Music Assistant 现在是你的私人驻家 DJ，能将一首歌完美地过渡到下一首，而且与 DJ 不同的是，它总是接受你的点歌 😎。本次最新更新加入了*智能淡入淡出*，它会考虑每首歌的 BPM，让歌曲之间的交叉淡入淡出听起来更自然。要开启它，请前往你选择的播放器，向下滚动到"音频"部分，选择"启用智能淡入淡出"。

## "All the small things"

**还有更多**

这些更新没有一个是*小事*，但篇幅有限，以下是其余的热门榜单：

- 现在有 DSP 预设，可以快速保存和应用自定义配置。  
- 可以记录和分享你的收听历史，新增了 scrobbling 功能，支持 LastFM、ListenBrainz 和 Subsonic。  
- 新增了多个播放器提供方，包括 Yamaha MusicCast 以及运行 Media Assistant 的 Roku 设备。  
- 新增 VBAN 作为新的输入提供方。
- 新的电台和播客提供方包括 Radio Paradise、Podcast Index、BBC Sounds、gPodder、iTunes Podcasts、Dl.fm 和 ARD Audiothek。  
- 无法追随 Phish 的巡演？幸运的是，新的 Phish.in 提供方帮你搞定。如果你想要更多现场音乐，还有 Nugs.net。  
- 另一个很酷的音频大杂烩是 Internet Archive，它现在可以作为提供方添加。  
- 日本最大的流媒体平台之一 Niconico 已作为音频提供方加入 ㊗️。

## "Rebel yell"
  
**加入音频革命**

<p class="img">
    <img src="/home-assistant/images/blog/2025-12-music-assistant-2-7/playing.webp" alt="Google Nest Hub playing Music Assistant alongside a Home Assistant Voice Preview Edition">
    Music Assistant 也支持投屏！
</p>

你的音乐，你的播放器——是时候夺回对你音乐以及你想播放它的设备的控制权了。如果你是 Music Assistant 的新手，请查看[如何开始使用](https://www.music-assistant.io/)。虽然我们对这些新功能感到兴奋，但我们不会按下暂停键。我们期待在评论区或 [Discord](https://discord.com/invite/kaVm8hGpne) 上听到你的反馈。
