---
layout: post
title: "Music Assistant 的下一个重磅功能"
description: "Spotify Connect、Assist 流媒体播放、播客、有声书、Apple Music、完整 EQ 等更多功能！"
date: 2025-03-05 00:00:01
date_formatted: "March 5, 2025"
updated: 2026-11-24 00:00:00
updated_formatted: "November 24, 2026"
author: Marcel van der Veldt
comments: true
og_image: /images/blog/2025-03-music-assistant/art.jpg
---
<p><img src='/home-assistant/images/blog/2025-03-music-assistant/art.jpg' alt="Music Assistants next big hit" class='no-shadow' /></p>

{% note title="Update" %}
从 Home Assistant 2026.11 开始，HACS 已作为[市场](/home-assistant/integrations/marketplace/)内置于 Home Assistant 中。本文描述的是撰写时 HACS 的情况。
{% endnote %}

在过去几个月里，[Music Assistant](https://www.music-assistant.io/) 一直表现出色，新功能不断涌现，稳定性大幅提升，贡献者队伍也在不断壮大，持续推动项目向前发展。如果你还[不熟悉 Music Assistant](/home-assistant/blog/2024/05/09/music-assistant-2/#what-is-music-assistant)，它可以将来自主流音频流媒体服务商和本地文件的媒体库合并在一起，让你在最流行的智能音箱上播放这些内容。自我们[上次更新](/home-assistant/blog/2024/05/09/music-assistant-2/)以来，Music Assistant 已经发布了几个重要版本，而最近这次或许就是我们的白金唱片 💿，2.4 版本带来了大量新功能。如果你错过了之前的几次更新，下面是其中最重要的新增内容。

**目录**
- [针对 Assist 优化](#say-my-name)
- [外部音频与 Spotify Connect](#across-the-universe)
- [播客与有声书](#radio-ga-ga)
- [更多播放器与服务商](#new-sensation)
- [均衡器控制与功能](#all-about-that-bass)
- [Home Assistant 改进](#master-of-puppets)
- [更稳定的流媒体播放](#d-d-dont-dont-stop-the-beat)
- [立即获取 Music Assistant 2.4！](#drop-it-like-its-hot)

<!--more-->

### "Say My Name"
<h4 style="margin-top: -1em; opacity: .67;">针对 Assist 优化</h4>
<p class="img"><img src='/home-assistant/images/blog/2025-03-music-assistant/voice_ma.jpg' alt="audiobooks page"/>我们本该把它叫做 Hi-Fi 版</p>

最新版本为 [Assist](/home-assistant/voice_control/) 设备（例如 [Home Assistant Voice Preview Edition](/home-assistant/voice-pe/)）带来了一些重大进步。我们一直与 [ESPHome](https://esphome.io/) 团队紧密合作，以确保最佳的音频流媒体播放体验，这让 Assist 设备成为了非常出色的媒体播放器。社区甚至添加了一些出色的功能，让你可以[完全用语音控制媒体播放器](https://github.com/music-assistant/voice-support)，包括选择歌曲、艺术家等。Voice Preview Edition 配备了高品质 DAC，可通过其 3.5mm 接口提供非常纯净的音频播放，让你向连接的音箱串流无损音频（这台 59 美元的设备让我的一些昂贵 Hi-Fi 设备都相形见绌！）。

### "Across the Universe"
<h4 style="margin-top: -1em; opacity: .67;">外部音频与 Spotify Connect</h4>
<p class="img"><img src='/home-assistant/images/blog/2025-03-music-assistant/spotify_connect.jpg' alt="Spotify Connect on a Voice PE"/>Voice Preview Edition 上的 Spotify Connect</p>

最新版本的另一个功能是支持"外部音频源"，它可以由播放器本身提供（源控制），也可以通过插件提供。首个提供此功能的插件是 Spotify Connect。这是在 Music Assistant 中使用 Spotify 最简单的方式，可以在任何播放器上启用。这使得任何 Music Assistant 支持的设备都成为 Spotify Connect 支持的设备（可以确认，Voice Preview Edition 非常适合此用途）。[要开始使用](https://www.music-assistant.io/plugins/spotify-connect/)，请前往 Music Assistant 的设置，添加 Spotify Connect 插件，选择你希望它使用的设备，然后在 Spotify 中你就会看到该设备作为一个播放器。请注意，Spotify Connect 需要 Premium 账户才能使用。

我们的目标是未来添加更多此类插件（AirPlay，有人想要吗？）。我们也在努力让整个设置过程变得非常简单，特别是对于那些使用 Voice Preview Edition、可能不需要 Music Assistant 每一项功能、但仍想要这种简单投放能力的用户。

### "Radio Ga Ga"
<h4 style="margin-top: -1em; opacity: .67;">播客与有声书</h4>

<p class="img"><img src='/home-assistant/images/blog/2025-03-music-assistant/audiobooks.png' alt="audiobooks page"/>整本书的进度会被跟踪，各章节清晰显示</p>

你的媒体库一下子变大了许多！Music Assistant 现已原生支持播客和有声书。对于播客，我们添加了多个服务商，包括 [Subsonic](https://www.music-assistant.io/music-providers/subsonic/)、[YouTube](https://www.music-assistant.io/music-providers/youtube-music/) 和 [RSS 订阅源](https://www.music-assistant.io/music-providers/podcastfeed/)。有声书可以通过两个全新的服务商添加：[Audible](https://www.music-assistant.io/music-providers/audible/) 和 [Audiobookshelf](https://www.music-assistant.io/music-providers/audiobookshelf/)，也可以直接从本地文件导入。有声书播放会将整本书显示为一条进度条，用圆点标示每一章（即使这本书被分成多个文件），让你能够清楚地跟踪自己的进度。整个核心都经过了调整，以便更好地跟踪你在任何媒体中的进度，因此你总能从上次中断的地方继续。

<p class="img"><img src='/home-assistant/images/blog/2025-03-music-assistant/continue.png' alt="Continue listening section"/>主页上的"继续收听"部分可让你回到上次中断的地方</p>

### "New Sensation"
<h4 style="margin-top: -1em; opacity: .67;">更多播放器与服务商</h4>

在上篇博文发布后不久，我们添加了对 [Apple Music](https://www.music-assistant.io/music-providers/apple-music/) 的支持，这是评论区中被请求最多的功能之一。我们还添加了其他几个新服务商，包括 [iBroadcast](https://www.music-assistant.io/music-providers/ibroadcast/) 和 [SiriusXM](https://www.music-assistant.io/music-providers/siriusxm/)。在新硬件支持方面，我们添加了对 [Bluesound](https://www.music-assistant.io/player-support/bluesound/) 播放器的支持。如果你有喜爱的服务商或播放器并希望看到它出现在 Music Assistant 中，可以[提出请求](https://github.com/orgs/music-assistant/discussions?discussions_q=sort%3Atop)——但更好的是[加入我们一起开发它](https://github.com/music-assistant/server)！

### "All About That Bass"
<h4 style="margin-top: -1em; opacity: .67;">均衡器控制与功能</h4>

<p class="img"><img src='/home-assistant/images/blog/2025-03-music-assistant/eq.png' alt="PEQ page"/>创建你自己的 EQ 设置，或为你的音箱导入现成设置</p>

在发布 2.0 时，设备只有基本的低音和高音控制，但借助我们新的[可配置 DSP](https://www.music-assistant.io/audiopipeline/)（数字信号处理器），你现在可以以前所未有的方式精细调整音频。这包括输入和输出增益，以及一个强大的[参数均衡器](https://www.music-assistant.io/dsp/parametriceq/)，可针对每个播放器单独应用 📈。你可以点击质量指示图标，方便地查看整个音频管线。

<p><img src='/home-assistant/images/blog/2025-03-music-assistant/audio_path.png' alt="Music Assistants next big hit" class='no-shadow' /></p>

另一个实用的新功能是"[不要停止音乐](https://www.music-assistant.io/usage/#:~:text=Don%27t%20Stop%20The%20Music%20(DSTM))"模式，即使你的播放队列结束后，音乐也会继续播放，从你的媒体库中播放相似的歌曲。另一种让音乐持续播放的方式是通过许多流行操作系统内置的锁屏和小组件控件，它们现在可以控制 Music Assistant。

### "Master of Puppets"
<h4 style="margin-top: -1em; opacity: .67;">Home Assistant 改进</h4>

Home Assistant 从一开始就被设计为与 Music Assistant 无缝协作，而且这种协作只会越来越好。在 [Home Assistant 2024.12 版本](/home-assistant/blog/2024/12/04/release-202412/#new-integrations)中，我们送给社区一份圣诞礼物——Music Assistant 从 HACS 迁移为原生集成（[如果你还没有迁移，请尽快迁移](https://www.music-assistant.io/integration/migrate/)）。

现在许多人会先将所有播放器添加到 Music Assistant，然后再将 Music Assistant 集成到 Home Assistant，从而无需单独添加每台设备。最新版本增加了将任何播放器控制（包括音量或开/关）外包给 Home Assistant 实体的功能。将两者结合使用还有其他好处，例如 Music Assistant 可以在播报后[恢复音频播放](https://www.music-assistant.io/integration/announcements/)，或者使用 Assist 查找并播放歌曲（[无论是否使用 LLM](https://github.com/music-assistant/voice-support)）。

### "D-D-Don't Don't Stop the Beat"
<h4 style="margin-top: -1em; opacity: .67;">更稳定的流媒体播放</h4>

每个版本最重要的目标之一就是提升所有服务商和播放器的流媒体播放稳定性。每个版本我们都在改进稳定性，而且自上篇文章以来，大量新用户的加入帮助我们发现并修复了许多 bug。几乎每个服务商在稳定性、速度和质量方面都有不错的改进。仅在下一个补丁版本 2.4.3 中，我们就改进了较慢网络连接下的流媒体播放性能。我们的目标是让音乐永不停止。

## "Praise You" - 🙏

衷心感谢每一位为本次发布做出贡献的人——无论是通过代码、测试还是反馈。正是你们的支持，让 Music Assistant 不断进化，成为在你的播放器上管理音乐的终极工具。

## "Drop It Like It's Hot"
<h3 style="margin-top: -1em; opacity: .67;">立即获取 Music Assistant 2.4！</h3>

如果你还没有更新，现在就是时候了！如果你还没有使用过它，可以将 Music Assistant 作为 Home Assistant 附加组件安装，

[<img src='https://my.home-assistant.io/badges/supervisor_addon.svg' style='border: 0;box-shadow: none;' alt="!Open your Home Assistant instance and show the dashboard of an add-on.">](https://my.home-assistant.io/redirect/supervisor_addon/?addon=d5369777_music_assistant)

有关 Music Assistant 入门的更多信息，请[阅读文档](https://www.music-assistant.io/installation/)。

有反馈或想做出贡献？欢迎加入我们在 GitHub 和 Discord 上不断壮大的社区！

祝你聆听愉快！
