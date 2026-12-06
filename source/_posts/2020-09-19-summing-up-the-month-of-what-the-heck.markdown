---
layout: post
title: Summing-up the month of 'What the heck?!'
description: All good things come to an end, including the month of 'What the heck?!'. So, how was this first edition?
date: 2020-09-19 00:00:00
date_formatted: "September 19, 2020"
author: Franck Nijhof
author_twitter: frenck
comments: true
categories: Announcements
og_image: /images/blog/2020-08-18-the-month-of-what-the-heck/social.png
---
<a href='https://community.home-assistant.io/c/what-the-heck/52'><img src='/images/blog/2020-08-18-the-month-of-what-the-heck/social.png' class='no-shadow'></a>

一个月前，我写了[一篇博客文章][kickoff]，开启了我们有史以来第一个月的"What the heck?!"（WTH）活动！这是一次没有任何期望的实验，因为我们以前从未做过类似的事情。但是 WTH，为什么不试试呢。😁

而今天，我想我们真的可以说：天下没有不散的筵席。

这是精彩的一个月！在 [WTH 论坛][forum]中总共创建了 746 个主题，累计收到了超过 4,500 条帖子。所有这些主题的内容都太棒了！显然，你们都认同这一点，因为这些帖子获得了惊人的 2,600 个点赞。

关于内容，真是令人惊叹！其中有很多非常好的反馈。这些吐槽让很多人产生了共鸣："对啊！这到底是怎么回事？！"更重要的是，开发者们也参与进来了！

开发者们深入研究并开始解决和修复问题！在撰写本文时，已经有 68 个针对这些 WTH 的代码更改的 pull request。其中很多已经随 [0.115 生日版本][release]发布。

## 那么，修复了哪些内容？

让我们快速浏览一下被报告并已修复/处理/改进的内容（排名不分先后）：

- [重复的自动化按钮](https://community.home-assistant.io/t/duplicate-automation-button/219646)
- [管理侧边栏/菜单项（隐藏/添加/移动）](https://community.home-assistant.io/t/manage-sidebar-menu-items-hide-add-move/219476)
- [不再需要魔法来启用模板](https://community.home-assistant.io/t/stop-requiring-magic-to-enable-templates/219523)
- [WTH 在运行 NGINX HA 代理时为什么不能使用更新按钮](https://community.home-assistant.io/t/wth-can-i-not-use-the-update-button-while-running-an-nginx-ha-proxy/221061)
- [到底怎么才能设置这个用户头像？](https://community.home-assistant.io/t/how-the-heck-can-i-set-this-user-picture/219511)
- [为什么就没有官方的 macOS 桌面应用？！](https://community.home-assistant.io/t/why-the-heck-isnt-there-any-official-macos-desktop-app/221014)
- [到底是什么打开了我的灯？](https://community.home-assistant.io/t/what-the-heck-turned-my-light-on/219488)
- [单独重新加载集成](https://community.home-assistant.io/t/reload-integrations-indiviudally/220478)
- [为什么不存在针对状态属性的触发器平台？](https://community.home-assistant.io/t/why-doesnt-a-trigger-platform-for-state-attributes-exist/219651)
- [WTH 为什么不能在模板编辑器中永久删除 jinja2 教程](https://community.home-assistant.io/t/wth-why-cant-i-permanently-delete-jinja2-tutorial-in-the-template-editor/220486)
- [WTH 为什么管理员不能更改用户的密码](https://community.home-assistant.io/t/wth-why-cant-an-administrator-change-a-users-password/219971)
- [WTH：我们能不能看到是哪个触发器触发了自动化？](https://community.home-assistant.io/t/wth-cant-we-see-which-trigger-fired-an-automation/220888)
- [在 Supervisor 中设置静态 IP](https://community.home-assistant.io/t/set-static-ip-in-supervisor/219780)
- [WTH：为什么在自动化中不能只使用"for"而不定义"to"状态？](https://community.home-assistant.io/t/wth-why-can-t-i-use-for-without-defining-a-to-state-in-automations/222137)
- [在 data_template 中除了值之外，还可以对键进行模板化的选项](https://community.home-assistant.io/t/option-to-template-the-keys-in-data-template-in-addition-to-only-values/219513)
- [WTH Slack 不支持用户名/图标自定义](https://community.home-assistant.io/t/wth-slack-no-username-icon-customization/220227)
- [开发者工具 –> 模板 – WTH 为什么不能自动刷新？！](https://community.home-assistant.io/t/dev-tools-template-wth-isnt-it-refreshing-automatically/219542)
- [为什么对 configuration.yaml 的每一次更改都需要重启？](https://community.home-assistant.io/t/why-the-heck-is-a-restart-needed-for-each-an-every-change-to-configuration-yaml/219630)（部分已解决，已经取得了很大进展）
- [WTH 按下更新按钮为什么没有确认提示](https://community.home-assistant.io/t/wth-do-pressing-update-button-doesnt-have-confirmation/219628)
- [WTH 为什么不能点击对话框外部来关闭对话框？](https://community.home-assistant.io/t/wth-cant-i-click-outside-of-a-dialog-to-close-the-dialog/222756)

这个列表还不完整，但已经能让人大致了解这一个月的情况。我们认为这是一项了不起的成就。如果你对 GitHub 比较熟悉，可以找到[WTH 月份期间提交的所有 pull request][prs]，因为它们都被标记为"WTH"。

## 关闭 WTH 论坛与 Hacktoberfest

如前所述，天下没有不散的筵席。我们将关闭 WTH 论坛。这意味着不能再创建新的 WTH 主题，但所有内容仍将保持可见。

Hacktoberfest 即将到来，该论坛中的所有现有数据都能切实帮助推动这项活动。对于开发者来说，这是在十月份寻找贡献机会的绝佳资源。所以，虽然我们关闭了它，但我们希望会有更多问题得到解决。

为什么不一直举办这个 WTH 活动呢？嗯，因为它会随着时间推移失去效力。对比月初和月末的活跃速度，这一点现在已经显现出来了。

不过，让我们看看明年是否可以再来一次。也许，我们可以在 2021 年把它与 Hacktoberfest 结合起来？

你这个 WTH 月过得怎么样？我们应该再来一次吗？

[forum]: https://community.home-assistant.io/c/what-the-heck/52
[hacktoberfest]: https://hacktoberfest.digitalocean.com
[kickoff]: /blog/2020/08/18/the-month-of-what-the-heck/
[prs]: https://github.com/search?o=desc&q=org%3Ahome-assistant+label%3AWTH+is%3Apr&s=created&type=Issues
[release]: /blog/2020/09/17/release-115/
