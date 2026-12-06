---
title: "Hacktoberfest 2020"
description: "It is October and Hacktoberfest started! Home Assistant participates again this year, and you?"
date: 2020-10-01 00:00:00
date_formatted: "October 1, 2020"
author: Franck Nijhof
author_twitter: frenck
categories: Community
og_image: /images/blog/2020-10-01-hacktoberfest-2020/social.png
---
<img src='/images/blog/2020-10-01-hacktoberfest-2020/social.png' class='no-shadow'>

十月已经开始，这意味着：[Hacktoberfest][hacktoberfest] 来了！

Hacktoberfest 是一项为期一个月的全球开源庆祝活动，面向所有人开放。无论你是开发者、正在学习编程的学生、文档撰写者还是设计师，你都可以帮助推动像 Home Assistant 这样的开源项目的发展。

参与 Hacktoberfest 并提交四个 GitHub 拉取请求，你将获得一件免费 T 恤，或者——今年新增的选项——种下一棵树。我们鼓励各种背景和技能水平的人完成 Hacktoberfest 挑战。

和往年一样，Home Assistant 也参与 Hacktoberfest。

## 可以做些什么？

那么，你决定为自己赢得那件免费的 Hacktoberfest T 恤了吗？太好了！我们整理了许多任务/建议/缺陷，非常希望得到大家的帮助。你可以通过筛选/搜索带有 [`hacktoberfest` 标签][all] 的议题来找到它们。

- **[Core 的 Hacktoberfest 议题][core]**
  
  例如，帮助我们[将 unittest 测试迁移到 pytest 风格的测试][testcase]函数，或者在[配置流程翻译][translations]中尽可能多地使用引用。

- **[Frontend 的 Hacktoberfest 议题][frontend]**
  
  我们需要一些帮助来[将所有 `paper-dialogs` 迁移到 `ha-dialogs`][paper]。

- **[Documentation 的 Hacktoberfest 议题][docs]**

  [查找并修复我们网站上的失效链接][links]，或者帮助完成[为每个集成添加正确的 IoT Class][class]。

或者查看[所有 Home Assistant 项目][all]中的全部 Hacktoberfest 议题。

此外，我们最近举办了["What the heck?!"月][wth-blog]。在这个月里，我们的社区报告了大量建议和不满。虽然这些议题可能尚未被批准为变更，但它们可能是贡献社区所需功能的绝佳灵感来源。请查看 [WTH 社区论坛帖子][wth]。

## 但是，我不是开发者？！

如果你不是开发者，或者对 git、GitHub 和开源整体来说还是新手，撰写文档是一个很好的入门方式。一种相对简单的贡献方式，是审阅你正在使用或熟悉的集成的文档，检查内容是否仍然是最新的，以及是否存在拼写/语法错误。

我们网站上的每一个文档页面右上角都有一个"Edit this page on GitHub"链接。通过该链接，你可以修改该页面上的文本并提出改进建议。

在我们的社区论坛上，有一份很好的分步指南介绍其工作原理：[在 GitHub 上编辑文档并创建拉取请求][docs-how-to]。

那么，你还在等什么？在 [Hacktoberfest][hacktoberfest] 网站上注册并开始动手吧！如果你有任何问题，欢迎来我们的 [Discord 聊天服务器](/join-chat)。我们设有专门的开发者频道，并乐于为你提供帮助。

Hacktoberfest 快乐 🎉

[all]: https://github.com/search?q=is%3Aissue+is%3Aopen+sort%3Aupdated-desc+label%3Ahacktoberfest+org%3Ahome-assistant
[brands]: https://github.com/home-assistant/brands/issues?q=is%3Aissue+is%3Aopen+sort%3Aupdated-desc+label%3Ahacktoberfest
[class]: https://github.com/home-assistant/home-assistant.io/issues/14661
[core]: https://github.com/home-assistant/core/issues?q=is%3Aissue+is%3Aopen+sort%3Aupdated-desc+label%3Ahacktoberfest
[docs-how-to]: https://community.home-assistant.io/t/editing-the-documentation-and-creating-a-pull-request-on-github/9573
[docs]: https://github.com/home-assistant/home-assistant.io/issues?q=is%3Aissue+is%3Aopen+sort%3Aupdated-desc+label%3Ahacktoberfest
[frontend]: https://github.com/home-assistant/frontend/issues?q=is%3Aissue+is%3Aopen+sort%3Aupdated-desc+label%3Ahacktoberfest
[hacktoberfest]: https://hacktoberfest.digitalocean.com/
[links]: https://github.com/home-assistant/home-assistant.io/issues/14663
[paper]: https://github.com/home-assistant/frontend/issues/6138
[testcase]: https://github.com/home-assistant/core/issues?q=is%3Aissue+is%3Aopen+sort%3Aupdated-desc+label%3Aunittest.TestCase
[translations]: https://github.com/home-assistant/core/issues/40578
[wth-blog]: https://www.home-assistant.io/blog/2020/08/18/the-month-of-what-the-heck/
[wth]: https://community.home-assistant.io/c/what-the-heck/52/l/latest?order=votes
