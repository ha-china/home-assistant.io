---
title: "更新的发布计划"
description: "我们将在每个版本标记为正式版之前，增加为期一周的测试期。"
date: 2018-03-24 00:01:00
date_formatted: "March 24, 2018"
author: Paulus Schoutsen
author_twitter: balloob
categories: Announcements
og_image: /images/blog/2018-03-release-schedule/social.png
---

所以这个周末我们要稍微改变一下节奏。今天我们没有发布新版本，而是发布了新版本的测试版：0.66.0.beta0。经过一周的测试期后，该版本将被提升为新的稳定版。在测试版发布期间，我们仍会照常接受针对下一个版本的 dev 分支的贡献。

<p class='img'>
<img
    src='/home-assistant/images/blog/2018-03-release-schedule/release-schedule-diagram.png'
    alt='Diagram showing the updates release cycle containing a week extra time before release.'
>
新发布计划的示意图
</p>

目标是让首次发布的版本更加稳定，无需随后紧急发布修复补丁。所以如果你想更快地体验新功能，并且不介意偶尔遇到一些 bug，今天就加入测试渠道吧：

 - Hass.io 用户可以在系统设置中启用 dev 渠道。
 - 对于 Docker 用户，测试版将以 `rc` 标签发布。
 - 测试版也会发布到 PyPi。由于是测试版，除非在安装命令中明确指定，否则 Pip 不会安装它：`pip3 install --pre --upgrade homeassistant`。

测试版的文档可以在 [https://rc.home-assistant.io/](https://rc.home-assistant.io/) 找到。

如果你发现预发布版本的代码或文档有问题，请在[合适的地方](/home-assistant/help/#bugs-feature-requests-and-alike)提交 issue，或者更好的做法是，提交一个 pull request 来修复它。
