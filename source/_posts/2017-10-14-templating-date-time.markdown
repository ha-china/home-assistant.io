---
title: "模板、日期和时间"
description: "在 Home Assistant 中使用模板获取秒和年份。"
date: 2017-10-15 08:00:00 +0200
date_formatted: "October 15, 2017"
author: Fabian Affolter
categories: Community
og_image: /images/blog/2017-10-template/social.png
---

这个 [Pull Request](https://github.com/home-assistant/home-assistant/pull/9868) 清楚地展示了当文档不够完善时会发生什么。简而言之，它涉及[模板](/home-assistant/docs/configuration/templating/)，以及当功能没有文档说明时，人们会如何开始想出各种有创意的解决办法。假设我们想要当前的年份，有几种可选的方法：

- 使用 [`rest` 传感器](/home-assistant/integrations/rest) 和 `value_template:` 查询 [JSON Test](http://date.jsontest.com/)。
- 使用 [`time_date` 传感器](/home-assistant/integrations/time_date) 和模板 {% raw %}`{{ strptime(states('sensor.date'), '%Y-%m-%d').year }}`{% endraw %}。
- 用某种语言 X 编写一个脚本，并通过 [`command` 传感器](/home-assistant/integrations/sensor.command_line/) 使用它，或者将 `date +"%Y"` 用作 `command:`。

<!--more-->

我们想要更简单的方式，对吧？[模板](/home-assistant/docs/configuration/templating/)提供了 `now()` 和 `utcnow()`。在这篇博文中我们将使用 `now()`，但同样适用于 `utcnow()`。我们的文档中写道：

<blockquote>
  `now()` 将渲染为您所在时区的当前时间。
</blockquote>

嗯……好吧，这是个开始。那如何获取年份呢？{% raw %}`{{ now() }}`{% endraw %} 会给你 `2017-10-14 20:27:23.700401+02:00`，这远远超出了我们想要的内容。作为用户，你不想深入代码，但解决方案恰恰就在代码里。{% raw %}`{{ now() }}`{% endraw %} 会返回一个 [Python `datetime` 对象](https://docs.python.org/3.6/library/datetime.html#datetime.datetime)。这意味着你可以在模板中访问的内容比想象中更多：

- 时间相关：`now().microsecond`、`now().second`、`now().minute` 和 `now().hour`
- 日期相关：`now().day`、`now().month` 和 `now().year`
- 其他：`now().weekday()` 和 `now().isoweekday()`

获取年份可以写成：{% raw %}`{{ now().year }}`{% endraw %}。我想 `now().resolution`、`now().min` 和 `now().max` 应该也很少有用到的情况。

[Hacktoberfest](/home-assistant/blog/2017/09/29/hacktoberfest/) 仍在进行中。为文档做贡献非常简单。如果你知道一个不错的[技巧](/home-assistant/examples/)，想帮助改进某个平台的页面，或者只是想修复一个错别字，那就请动手吧。我们的[网站/文档部分](/home-assistant/developers/documentation/)包含一些要求，这些要求定义在[文档标准](/home-assistant/developers/documentation/standards/)和"[创建页面](/home-assistant/developers/documentation/create_page/)"文档中，其中还有其他有用的细节。

感谢 [Egor Tsinko](https://github.com/etsinko) 让我们注意到这个问题。
